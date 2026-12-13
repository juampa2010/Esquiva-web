(()=>{var eu="160";var cm=0,rf=1,hm=2;var Gd=1,um=2,Zi=3,Ss=0,rn=1,Mn=2;var Di=0,Vr=1,Un=2,af=3,of=4,fm=5,Js=100,dm=101,pm=102,lf=103,cf=104,mm=200,gm=201,xm=202,ym=203,lh=204,ch=205,_m=206,vm=207,Mm=208,Em=209,Sm=210,bm=211,Tm=212,wm=213,Am=214,Rm=0,Cm=1,Pm=2,nl=3,Im=4,Lm=5,Dm=6,Nm=7,Vd=0,Um=1,Om=2,Ms=0,tu=1,nu=2,iu=3,Qa=4,Fm=5,su=6;var Wd=300,qr=301,Yr=302,hh=303,uh=304,Fl=306,tr=1e3,gi=1001,fh=1002,Cn=1003,hf=1004;var wc=1005;var ni=1006,Bm=1007;var Ua=1008;var Es=1009,zm=1010,Hm=1011,ru=1012,Xd=1013,_s=1014,vs=1015,yi=1016,qd=1017,Yd=1018,Qs=1020,km=1021,xi=1023,Gm=1024,Vm=1025,js=1026,Zr=1027,Wm=1028,Zd=1029,Xm=1030,Jd=1031,$d=1033,Ac=33776,Rc=33777,Cc=33778,Pc=33779,uf=35840,ff=35841,df=35842,pf=35843,Kd=36196,mf=37492,gf=37496,xf=37808,yf=37809,_f=37810,vf=37811,Mf=37812,Ef=37813,Sf=37814,bf=37815,Tf=37816,wf=37817,Af=37818,Rf=37819,Cf=37820,Pf=37821,Ic=36492,If=36494,Lf=36495,qm=36283,Df=36284,Nf=36285,Uf=36286;var il=2300,sl=2301,Lc=2302,Of=2400,Ff=2401,Bf=2402;var Qd=3e3,er=3001,Ym=3200,Zm=3201,jd=0,Jm=1,ii="",Jt="srgb",Ki="srgb-linear",au="display-p3",Bl="display-p3-linear",rl="linear",Ct="srgb",al="rec709",ol="p3";var vr=7680;var zf=519,$m=512,Km=513,Qm=514,ep=515,jm=516,e0=517,t0=518,n0=519,dh=35044,zl=35048;var Hf="300 es",ph=1035,$i=2e3,ll=2001,bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,Ra=Math.PI/180,Oa=180/Math.PI;function Ni(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function ou(n,e){return(n%e+e)%e}function i0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function s0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function r0(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function a0(n,e=1){return e-Math.abs(ou(n,e*2)-e)}function o0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function l0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function c0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function h0(n,e){return n+Math.random()*(e-n)}function u0(n){return n*(.5-Math.random())}function f0(n){n!==void 0&&(kf=n);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(n){return n*Ra}function p0(n){return n*Oa}function mh(n){return(n&n-1)===0&&n!==0}function m0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g0(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),f=a((e+i)/2),h=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*h,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*h,o*c);break;case"ZXZ":n.set(l*h,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ja={DEG2RAD:Ra,RAD2DEG:Oa,generateUUID:Ni,clamp:Qt,euclideanModulo:ou,mapLinear:i0,inverseLerp:s0,lerp:Ca,damp:r0,pingpong:a0,smoothstep:o0,smootherstep:l0,randInt:c0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:mh,ceilPowerOfTwo:m0,floorPowerOfTwo:cl,setQuaternionFromProperEuler:g0,normalize:At,denormalize:Li},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],y=r[4],b=r[7],P=r[2],A=r[5],R=r[8];return s[0]=a*x+o*v+l*P,s[3]=a*m+o*y+l*A,s[6]=a*d+o*b+l*R,s[1]=c*x+f*v+h*P,s[4]=c*m+f*y+h*A,s[7]=c*d+f*b+h*R,s[2]=u*x+p*v+g*P,s[5]=u*m+p*y+g*A,s[8]=u*d+p*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*s,p=c*s-a*l,g=t*h+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new ht;function tp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x0(){let n=hl("canvas");return n.style.display="block",n}var Gf={};function Pa(n){n in Gf||(Gf[n]=!0,console.warn(n))}var Vf=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wf=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bo={[Ki]:{transfer:rl,primaries:al,toReference:n=>n,fromReference:n=>n},[Jt]:{transfer:Ct,primaries:al,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Bl]:{transfer:rl,primaries:ol,toReference:n=>n.applyMatrix3(Wf),fromReference:n=>n.applyMatrix3(Vf)},[au]:{transfer:Ct,primaries:ol,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wf),fromReference:n=>n.applyMatrix3(Vf).convertLinearToSRGB()}},y0=new Set([Ki,Bl]),St={enabled:!0,_workingColorSpace:Ki,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!y0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=bo[e].toReference,r=bo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return bo[n].primaries},getTransfer:function(n){return n===ii?rl:bo[n].transfer}};function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mr===void 0&&(Mr=hl("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=hl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wr(t[i]/255)*255):t[i]=Wr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,fl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ni(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Uc(r[a].image)):s.push(Uc(r[a]))}else s=Uc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v0=0,si=class n extends bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,r=gi,s=ni,a=Ua,o=xi,l=Es,c=n.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ni(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===er?Jt:ii),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?er:Qd}set encoding(e){Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===er?Jt:ii}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Wd;si.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,P=(d+1)/2,A=(f+u)/4,R=(h+x)/4,z=(g+m)/4;return y>b&&y>P?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=R/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=z/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=R/s,r=z/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(u-f)/v,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends bs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Pa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===er?Jt:ii),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new si(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dl=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xh=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==u||c!==p||f!==g){let m=1-o,d=l*u+c*p+f*g+h*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,d*v);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let b=o*v;if(l=l*m+u*b,c=c*m+p*b,f=f*m+g*b,h=h*m+x*b,m===1-o){let P=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=P,c*=P,f*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*h+l*p-c*u,e[t+1]=l*g+f*u+c*h-o*p,e[t+2]=c*g+f*p+o*u-l*h,e[t+3]=f*g-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),h=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"YZX":this._x=u*f*h+c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h-u*p*g;break;case"XZY":this._x=u*f*h-c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*f,this.y=i+l*f+o*c-s*h,this.z=r+l*h+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new I,Xf=new Ts,nr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(s,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),wo.subVectors(this.max,va),Er.subVectors(e.a,va),Sr.subVectors(e.b,va),br.subVectors(e.c,va),ps.subVectors(Sr,Er),ms.subVectors(br,Sr),Ws.subVectors(Er,br);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ws.z,Ws.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ws.z,0,-Ws.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ws.y,Ws.x,0];return!Fc(t,Er,Sr,br,wo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Er,Sr,br,wo))?!1:(Ao.crossVectors(ps,ms),t=[Ao.x,Ao.y,Ao.z],Fc(t,Er,Sr,br,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vi=[new I,new I,new I,new I,new I,new I,new I,new I],di=new I,To=new nr,Er=new I,Sr=new I,br=new I,ps=new I,ms=new I,Ws=new I,va=new I,wo=new I,Ao=new I,Xs=new I;function Fc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xs.fromArray(n,s);let o=r.x*Math.abs(Xs.x)+r.y*Math.abs(Xs.y)+r.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var M0=new nr,Ma=new I,Bc=new I,ir=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):M0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Bc)),this.expandByPoint(Ma.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wi=new I,zc=new I,Ro=new I,gs=new I,Hc=new I,Co=new I,kc=new I,Fa=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zc.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(zc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=gs.dot(this.direction),l=-gs.dot(Ro),c=gs.lengthSq(),f=Math.abs(1-a*a),h,u,p,g;if(f>0)if(h=a*l-o,u=a*o-l,g=s*f,h>=0)if(u>=-g)if(u<=g){let x=1/f;h*=x,u*=x,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zc).addScaledVector(Ro,u),p}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,r,s){Hc.subVectors(t,e),Co.subVectors(i,e),kc.crossVectors(Hc,Co);let a=this.direction.dot(kc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gs.subVectors(this.origin,e);let l=o*this.direction.dot(Co.crossVectors(gs,Co));if(l<0)return null;let c=o*this.direction.dot(Hc.cross(gs));if(c<0||l+c>a)return null;let f=-o*gs.dot(kc);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class n{constructor(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m)}set(e,t,i,r,s,a,o,l,c,f,h,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*h,g=o*f,x=o*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*h,g=c*f,x=c*h;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*h,g=c*f,x=c*h;t[0]=u-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*h,g=o*f,x=o*h;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*h+g,t[10]=u-x*h}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+x,t[5]=a*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,S0)}lookAt(e,t,i){let r=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),xs.crossVectors(i,Gn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),xs.crossVectors(i,Gn)),xs.normalize(),Po.crossVectors(Gn,xs),r[0]=xs.x,r[4]=Po.x,r[8]=Gn.x,r[1]=xs.y,r[5]=Po.y,r[9]=Gn.y,r[2]=xs.z,r[6]=Po.z,r[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],b=i[11],P=i[15],A=r[0],R=r[4],z=r[8],M=r[12],S=r[1],U=r[5],H=r[9],Z=r[13],L=r[2],B=r[6],G=r[10],j=r[14],te=r[3],ee=r[7],ce=r[11],le=r[15];return s[0]=a*A+o*S+l*L+c*te,s[4]=a*R+o*U+l*B+c*ee,s[8]=a*z+o*H+l*G+c*ce,s[12]=a*M+o*Z+l*j+c*le,s[1]=f*A+h*S+u*L+p*te,s[5]=f*R+h*U+u*B+p*ee,s[9]=f*z+h*H+u*G+p*ce,s[13]=f*M+h*Z+u*j+p*le,s[2]=g*A+x*S+m*L+d*te,s[6]=g*R+x*U+m*B+d*ee,s[10]=g*z+x*H+m*G+d*ce,s[14]=g*M+x*Z+m*j+d*le,s[3]=v*A+y*S+b*L+P*te,s[7]=v*R+y*U+b*B+P*ee,s[11]=v*z+y*H+b*G+P*ce,s[15]=v*M+y*Z+b*j+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*o*u+i*c*u+r*o*p-i*l*p)+x*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*f-s*l*f)+m*(+t*c*h-t*o*p-s*a*h+i*a*p+s*o*f-i*c*f)+d*(-r*o*f-t*l*h+t*o*u+r*a*h-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=h*m*c-x*u*c+x*l*p-o*m*p-h*l*d+o*u*d,y=g*u*c-f*m*c-g*l*p+a*m*p+f*l*d-a*u*d,b=f*x*c-g*h*c+g*o*p-a*x*p-f*o*d+a*h*d,P=g*h*l-f*x*l-g*o*u+a*x*u+f*o*m-a*h*m,A=t*v+i*y+r*b+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=v*R,e[1]=(x*u*s-h*m*s-x*r*p+i*m*p+h*r*d-i*u*d)*R,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*d+i*l*d)*R,e[3]=(h*l*s-o*u*s-h*r*c+i*u*c+o*r*p-i*l*p)*R,e[4]=y*R,e[5]=(f*m*s-g*u*s+g*r*p-t*m*p-f*r*d+t*u*d)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*d-t*l*d)*R,e[7]=(a*u*s-f*l*s+f*r*c-t*u*c-a*r*p+t*l*p)*R,e[8]=b*R,e[9]=(g*h*s-f*x*s-g*i*p+t*x*p+f*i*d-t*h*d)*R,e[10]=(a*x*s-g*o*s+g*i*c-t*x*c-a*i*d+t*o*d)*R,e[11]=(f*o*s-a*h*s-f*i*c+t*h*c+a*i*p-t*o*p)*R,e[12]=P*R,e[13]=(f*x*r-g*h*r+g*i*u-t*x*u-f*i*m+t*h*m)*R,e[14]=(g*o*r-a*x*r-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*h*r-f*o*r+f*i*l-t*h*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,h=o+o,u=s*c,p=s*f,g=s*h,x=a*f,m=a*h,d=o*h,v=l*c,y=l*f,b=l*h,P=i.x,A=i.y,R=i.z;return r[0]=(1-(x+d))*P,r[1]=(p+b)*P,r[2]=(g-y)*P,r[3]=0,r[4]=(p-b)*A,r[5]=(1-(u+d))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+y)*R,r[9]=(m-v)*R,r[10]=(1-(u+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Tr.set(r[0],r[1],r[2]).length(),a=Tr.set(r[4],r[5],r[6]).length(),o=Tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);let c=1/s,f=1/a,h=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=f,pi.elements[5]*=f,pi.elements[6]*=f,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=$i){let l=this.elements,c=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),u=(i+r)/(i-r),p,g;if(o===$i)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ll)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=$i){let l=this.elements,c=1/(t-e),f=1/(i-r),h=1/(a-s),u=(t+e)*c,p=(i+r)*f,g,x;if(o===$i)g=(a+s)*h,x=-2*h;else if(o===ll)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new I,pi=new Gt,E0=new I(0,0,0),S0=new I(1,1,1),xs=new I,Po=new I,Gn=new I,qf=new Gt,Yf=new Ts,pl=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pl.DEFAULT_ORDER="XYZ";var ml=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b0=0,Zf=new I,wr=new Ts,Xi=new Gt,Io=new I,Ea=new I,T0=new I,w0=new Ts,Jf=new I(1,0,0),$f=new I(0,1,0),Kf=new I(0,0,1),A0={type:"added"},R0={type:"removed"},an=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new pl,i=new Ts,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ht}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ea,Io,this.up):Xi.lookAt(Io,Ea,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Xi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(A0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,T0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new I(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new I,qi=new I,Gc=new I,Yi=new I,Ar=new I,Rr=new I,Qf=new I,Vc=new I,Wc=new I,Xc=new I,Lo=!1,Ks=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mi.subVectors(r,t),qi.subVectors(i,t),Gc.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(qi),l=mi.dot(Gc),c=qi.dot(qi),f=qi.dot(Gc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getUV(e,t,i,r,s,a,o,l){return Lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lo=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static isFrontFacing(e,t,i,r){return mi.subVectors(i,t),qi.subVectors(e,t),mi.cross(qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ar.subVectors(r,i),Rr.subVectors(s,i),Vc.subVectors(e,i);let l=Ar.dot(Vc),c=Rr.dot(Vc);if(l<=0&&c<=0)return t.copy(i);Wc.subVectors(e,r);let f=Ar.dot(Wc),h=Rr.dot(Wc);if(f>=0&&h<=f)return t.copy(r);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Ar,a);Xc.subVectors(e,s);let p=Ar.dot(Xc),g=Rr.dot(Xc);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Rr,o);let m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return Qf.subVectors(s,r),o=(h-f)/(h-f+(p-g)),t.copy(r).addScaledVector(Qf,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(i).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Do={h:0,s:0,l:0};function qc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=ou(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=qc(a,s,e+1/3),this.g=qc(a,s,e),this.b=qc(a,s,e-1/3)}return St.toWorkingColorSpace(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=Nc(e.r),this.g=Nc(e.g),this.b=Nc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return St.fromWorkingColorSpace(_n.copy(this),e),Math.round(Qt(_n.r*255,0,255))*65536+Math.round(Qt(_n.g*255,0,255))*256+Math.round(Qt(_n.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,r=_n.g,s=_n.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Jt){St.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,r=_n.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Do);let i=Ca(ys.h,Do.h,t),r=Ca(ys.s,Do.s,t),s=Ca(ys.l,Do.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new De;De.NAMES=np;var C0=0,Ui=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Vr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lh&&(i.blendSrc=this.blendSrc),this.blendDst!==ch&&(i.blendDst=this.blendDst),this.blendEquation!==Js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ot=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new I,No=new oe,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dh&&(e.usage=this.usage),e}};var gl=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xl=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var P0=0,ti=new Gt,Yc=new an,Cr=new I,Vn=new nr,Sa=new nr,sn=new I,Ut=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?xl:gl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Vn.min,Sa.min),Vn.expandByPoint(sn),sn.addVectors(Vn.max,Sa.max),Vn.expandByPoint(sn)):(Vn.expandByPoint(Sa.min),Vn.expandByPoint(Sa.max))}Vn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)sn.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(e,c),sn.add(Cr)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],f=[];for(let S=0;S<o;S++)c[S]=new I,f[S]=new I;let h=new I,u=new I,p=new I,g=new oe,x=new oe,m=new oe,d=new I,v=new I;function y(S,U,H){h.fromArray(r,S*3),u.fromArray(r,U*3),p.fromArray(r,H*3),g.fromArray(a,S*2),x.fromArray(a,U*2),m.fromArray(a,H*2),u.sub(h),p.sub(h),x.sub(g),m.sub(g);let Z=1/(x.x*m.y-m.x*x.y);isFinite(Z)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Z),v.copy(p).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(Z),c[S].add(d),c[U].add(d),c[H].add(d),f[S].add(v),f[U].add(v),f[H].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,U=b.length;S<U;++S){let H=b[S],Z=H.start,L=H.count;for(let B=Z,G=Z+L;B<G;B+=3)y(i[B+0],i[B+1],i[B+2])}let P=new I,A=new I,R=new I,z=new I;function M(S){R.fromArray(s,S*3),z.copy(R);let U=c[S];P.copy(U),P.sub(R.multiplyScalar(R.dot(U))).normalize(),A.crossVectors(z,U);let Z=A.dot(f[S])<0?-1:1;l[S*4]=P.x,l[S*4+1]=P.y,l[S*4+2]=P.z,l[S*4+3]=Z}for(let S=0,U=b.length;S<U;++S){let H=b[S],Z=H.start,L=H.count;for(let B=Z,G=Z+L;B<G;B+=3)M(i[B+0]),M(i[B+1]),M(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,f=new I,h=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let d=0;d<f;d++)u[g++]=c[p++]}return new Dt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],h=s[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new Gt,qs=new Fa,Uo=new ir,ed=new I,Pr=new I,Ir=new I,Lr=new I,Zc=new I,Oo=new I,Fo=new oe,Bo=new oe,zo=new oe,td=new I,nd=new I,id=new I,Ho=new I,ko=new I,Q=class extends an{constructor(e=new Ut,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Oo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],h=s[l];f!==0&&(Zc.fromBufferAttribute(h,e),a?Oo.addScaledVector(Zc,f):Oo.addScaledVector(Zc.sub(t),f))}t.add(Oo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),qs.copy(e.ray).recast(e.near),!(Uo.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Uo,ed)===null||qs.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(jf.copy(s).invert(),qs.copy(e.ray).applyMatrix4(jf),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,P=y;b<P;b+=3){let A=o.getX(b),R=o.getX(b+1),z=o.getX(b+2);r=Go(this,d,e,i,c,f,h,A,R,z),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);r=Go(this,a,e,i,c,f,h,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,P=y;b<P;b+=3){let A=b,R=b+1,z=b+2;r=Go(this,d,e,i,c,f,h,A,R,z),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,b=m+2;r=Go(this,a,e,i,c,f,h,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function I0(n,e,t,i,r,s,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ss,o),l===null)return null;ko.copy(o),ko.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:n}}function Go(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Pr),n.getVertexPosition(l,Ir),n.getVertexPosition(c,Lr);let f=I0(n,e,t,i,Pr,Ir,Lr,Ho);if(f){r&&(Fo.fromBufferAttribute(r,o),Bo.fromBufferAttribute(r,l),zo.fromBufferAttribute(r,c),f.uv=Ks.getInterpolation(Ho,Pr,Ir,Lr,Fo,Bo,zo,new oe)),s&&(Fo.fromBufferAttribute(s,o),Bo.fromBufferAttribute(s,l),zo.fromBufferAttribute(s,c),f.uv1=Ks.getInterpolation(Ho,Pr,Ir,Lr,Fo,Bo,zo,new oe),f.uv2=f.uv1),a&&(td.fromBufferAttribute(a,o),nd.fromBufferAttribute(a,l),id.fromBufferAttribute(a,c),f.normal=Ks.getInterpolation(Ho,Pr,Ir,Lr,td,nd,id,new I),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Ks.getNormal(Pr,Ir,Lr,h.normal),f.face=h}return f}var En=class n extends Ut{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(h,2));function g(x,m,d,v,y,b,P,A,R,z,M){let S=b/R,U=P/z,H=b/2,Z=P/2,L=A/2,B=R+1,G=z+1,j=0,te=0,ee=new I;for(let ce=0;ce<G;ce++){let le=ce*U-Z;for(let Se=0;Se<B;Se++){let $=Se*S-H;ee[x]=$*v,ee[m]=le*y,ee[d]=L,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[d]=A>0?1:-1,f.push(ee.x,ee.y,ee.z),h.push(Se/R),h.push(1-ce/z),j+=1}}for(let ce=0;ce<z;ce++)for(let le=0;le<R;le++){let Se=u+le+B*ce,$=u+le+B*(ce+1),he=u+(le+1)+B*(ce+1),Re=u+(le+1)+B*ce;l.push(Se,$,Re),l.push($,he,Re),te+=6}o.addGroup(p,te,M),p+=te,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=Jr(n[t]);for(let r in i)e[r]=i[r]}return e}function L0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ip(n){return n.getRenderTarget()===null?n.outputColorSpace:St.workingColorSpace}var Cs={clone:Jr,merge:Rn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yl=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends yl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Nr=1,yh=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let s=new vn(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let a=new vn(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new vn(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new vn(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new vn(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_l=class extends si{constructor(e,t,i,r,s,a,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:qr,super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_h=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Pa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===er?Jt:ii),this.texture=new _l(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new En(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Di});s.uniforms.tEquirect.value=t;let a=new Q(r,s),o=t.minFilter;return t.minFilter===Ua&&(t.minFilter=ni),new yh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Jc=new I,U0=new I,O0=new ht,Ji=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Jc.subVectors(i,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O0.getNormalMatrix(e),r=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new ir,Vo=new I,Ba=class{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],f=r[5],h=r[6],u=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],v=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-s,u-c,m-p,b-d).normalize(),i[1].setComponents(l+s,u+c,m+p,b+d).normalize(),i[2].setComponents(l+a,u+f,m+g,b+v).normalize(),i[3].setComponents(l-a,u-f,m-g,b-v).normalize(),i[4].setComponents(l-o,u-h,m-x,b-y).normalize(),t===$i)i[5].setComponents(l+o,u+h,m+x,b+y).normalize();else if(t===ll)i[5].setComponents(o,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vo.x=r.normal.x>0?e.max.x:e.min.x,Vo.y=r.normal.y>0?e.max.y:e.min.y,Vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function F0(n,e){let t=e.isWebGL2,i=new WeakMap;function r(c,f){let h=c.array,u=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,u),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,f,h){let u=f.array,p=f._updateRange,g=f.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&g.length===0&&n.bufferSubData(h,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):n.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);f&&(n.deleteBuffer(f.buffer),i.delete(c))}function l(c,f){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,r(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,f),h.version=c.version}}return{get:a,remove:o,update:l}}var ws=class n extends Ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,h=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<f;d++){let v=d*u-a;for(let y=0;y<c;y++){let b=y*h-s;g.push(b,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+c*d,b=v+c*(d+1),P=v+1+c*(d+1),A=v+1+c*d;p.push(y,b,A),p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`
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
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,Bg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:H0,alphamap_pars_fragment:k0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:q0,batching_vertex:Y0,begin_vertex:Z0,beginnormal_vertex:J0,bsdfs:$0,iridescence_fragment:K0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Ig,envmap_vertex:vg,fog_vertex:Mg,fog_pars_vertex:Eg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Tg,lightmap_fragment:wg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Og,lights_physical_pars_fragment:Fg,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:Hg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:$g,morphcolor_vertex:Kg,morphnormal_vertex:Qg,morphtarget_pars_vertex:jg,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:vx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Ex,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:Tx,skinnormal_vertex:wx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Nx,uv_vertex:Ux,worldpos_vertex:Ox,background_vert:Fx,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:kx,cube_frag:Gx,depth_vert:Vx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:Kx,meshbasic_frag:Qx,meshlambert_vert:jx,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ry,meshphong_frag:ay,meshphysical_vert:oy,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},Ee={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ii={basic:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Rn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Rn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Rn([Ee.points,Ee.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Rn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Rn([Ee.common,Ee.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Rn([Ee.sprite,Ee.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Rn([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Rn([Ee.lights,Ee.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ii.physical={uniforms:Rn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Wo={r:0,b:0,g:0};function xy(n,e,t,i,r,s,a){let o=new De(0),l=s===!0?0:1,c,f,h=null,u=0,p=null;function g(m,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Fl)?(f===void 0&&(f=new Q(new En(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Jr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=St.getTransfer(y.colorSpace)!==Ct,(h!==y||u!==y.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,p=n.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Q(new ws(2,2),new $t({name:"BackgroundMaterial",uniforms:Jr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=St.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,d){m.getRGB(Wo,ip(n)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function yy(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=m(null),c=l,f=!1;function h(L,B,G,j,te){let ee=!1;if(a){let ce=x(j,G,B);c!==ce&&(c=ce,p(c.object)),ee=d(L,j,G,te),ee&&v(L,j,G,te)}else{let ce=B.wireframe===!0;(c.geometry!==j.id||c.program!==G.id||c.wireframe!==ce)&&(c.geometry=j.id,c.program=G.id,c.wireframe=ce,ee=!0)}te!==null&&t.update(te,n.ELEMENT_ARRAY_BUFFER),(ee||f)&&(f=!1,z(L,B,G,j),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(L){return i.isWebGL2?n.bindVertexArray(L):s.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function x(L,B,G){let j=G.wireframe===!0,te=o[L.id];te===void 0&&(te={},o[L.id]=te);let ee=te[B.id];ee===void 0&&(ee={},te[B.id]=ee);let ce=ee[j];return ce===void 0&&(ce=m(u()),ee[j]=ce),ce}function m(L){let B=[],G=[],j=[];for(let te=0;te<r;te++)B[te]=0,G[te]=0,j[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:j,object:L,attributes:{},index:null}}function d(L,B,G,j){let te=c.attributes,ee=B.attributes,ce=0,le=G.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=te[Se],Re=ee[Se];if(Re===void 0&&(Se==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),Se==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),he===void 0||he.attribute!==Re||Re&&he.data!==Re.data)return!0;ce++}return c.attributesNum!==ce||c.index!==j}function v(L,B,G,j){let te={},ee=B.attributes,ce=0,le=G.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=ee[Se];he===void 0&&(Se==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),Se==="instanceColor"&&L.instanceColor&&(he=L.instanceColor));let Re={};Re.attribute=he,he&&he.data&&(Re.data=he.data),te[Se]=Re,ce++}c.attributes=te,c.attributesNum=ce,c.index=j}function y(){let L=c.newAttributes;for(let B=0,G=L.length;B<G;B++)L[B]=0}function b(L){P(L,0)}function P(L,B){let G=c.newAttributes,j=c.enabledAttributes,te=c.attributeDivisors;G[L]=1,j[L]===0&&(n.enableVertexAttribArray(L),j[L]=1),te[L]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,B),te[L]=B)}function A(){let L=c.newAttributes,B=c.enabledAttributes;for(let G=0,j=B.length;G<j;G++)B[G]!==L[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function R(L,B,G,j,te,ee,ce){ce===!0?n.vertexAttribIPointer(L,B,G,te,ee):n.vertexAttribPointer(L,B,G,j,te,ee)}function z(L,B,G,j){if(i.isWebGL2===!1&&(L.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let te=j.attributes,ee=G.getAttributes(),ce=B.defaultAttributeValues;for(let le in ee){let Se=ee[le];if(Se.location>=0){let $=te[le];if($===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let he=$.normalized,Re=$.itemSize,Be=t.get($);if(Be===void 0)continue;let Ie=Be.buffer,Ye=Be.type,je=Be.bytesPerElement,ze=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||$.gpuType===Xd);if($.isInterleavedBufferAttribute){let Ke=$.data,N=Ke.stride,_e=$.offset;if(Ke.isInstancedInterleavedBuffer){for(let re=0;re<Se.locationSize;re++)P(Se.location+re,Ke.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let re=0;re<Se.locationSize;re++)b(Se.location+re);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let re=0;re<Se.locationSize;re++)R(Se.location+re,Re/Se.locationSize,Ye,he,N*je,(_e+Re/Se.locationSize*re)*je,ze)}else{if($.isInstancedBufferAttribute){for(let Ke=0;Ke<Se.locationSize;Ke++)P(Se.location+Ke,$.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ke=0;Ke<Se.locationSize;Ke++)b(Se.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Ke=0;Ke<Se.locationSize;Ke++)R(Se.location+Ke,Re/Se.locationSize,Ye,he,Re*je,Re/Se.locationSize*Ke*je,ze)}}else if(ce!==void 0){let he=ce[le];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Se.location,he);break;case 3:n.vertexAttrib3fv(Se.location,he);break;case 4:n.vertexAttrib4fv(Se.location,he);break;default:n.vertexAttrib1fv(Se.location,he)}}}}A()}function M(){H();for(let L in o){let B=o[L];for(let G in B){let j=B[G];for(let te in j)g(j[te].object),delete j[te];delete B[G]}delete o[L]}}function S(L){if(o[L.id]===void 0)return;let B=o[L.id];for(let G in B){let j=B[G];for(let te in j)g(j[te].object),delete j[te];delete B[G]}delete o[L.id]}function U(L){for(let B in o){let G=o[B];if(G[L.id]===void 0)continue;let j=G[L.id];for(let te in j)g(j[te].object),delete j[te];delete G[L.id]}}function H(){Z(),f=!0,c!==l&&(c=l,p(c.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:Z,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:b,disableUnusedAttributes:A}}function _y(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,h){n.drawArrays(s,f,h),t.update(h,s,1)}function l(f,h,u){if(u===0)return;let p,g;if(r)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,f,h,u),t.update(h,s,u)}function c(f,h,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u;g++)this.render(f[g],h[g]);else{p.multiDrawArraysWEBGL(s,f,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];t.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function vy(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,b=a||e.has("OES_texture_float"),P=y&&b,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:A}}function My(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Ji,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{let v=s?0:i,y=v*4,b=d.clippingState||null;l.value=b,b=f(g,u,y,p);for(let P=0;P!==y;++P)b[P]=t[P];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ey(n){let e=new WeakMap;function t(a,o){return o===hh?a.mapping=qr:o===uh&&(a.mapping=Yr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===hh||o===uh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _h(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var $r=class extends yl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hr=4,sd=[.125,.215,.35,.446,.526,.582],$s=20,$c=new $r,rd=new De,Kc=null,Qc=0,jc=0,Zs=(1+Math.sqrt(5))/2,Ur=1/Zs,ad=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Zs,Ur),new I(0,Zs,-Ur),new I(Ur,0,Zs),new I(-Ur,0,Zs),new I(Zs,Ur,0),new I(-Zs,Ur,0)],Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,Qc,jc),e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:yi,format:xi,colorSpace:Ki,depthBuffer:!1},r=od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sy(s)),this._blurMaterial=by(s,e,t)}return r}_compileMaterial(e){let t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,i,r){let o=new vn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(rd),f.toneMapping=Ms,f.autoClear=!1;let p=new ot({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Q(new En,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(rd),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;Xo(r,v*y,d>2?y:0,y,y),f.setRenderTarget(r),x&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===qr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Xo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$c)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(r-1)%ad.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Q(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$s-1),x=s/g,m=isFinite(s)?1+Math.floor(f*x):$s;m>$s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let d=[],v=0;for(let R=0;R<$s;++R){let z=R/x,M=Math.exp(-z*z/2);d.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let b=this._sizeLods[r],P=3*b*(r>y-Hr?r-y+Hr:0),A=4*(this._cubeSize-b);Xo(t,P,A,3*b,2*b),l.setRenderTarget(t),l.render(h,$c)}};function Sy(n){let e=[],t=[],i=[],r=n,s=n-Hr+1+sd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Hr?l=sd[a-n+Hr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,z=A>2?0:-1,M=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];v.set(M,x*g*A),y.set(u,m*g*A);let S=[A,A,A,A,A,A];b.set(S,d*g*A)}let P=new Ut;P.setAttribute("position",new Dt(v,x)),P.setAttribute("uv",new Dt(y,m)),P.setAttribute("faceIndex",new Dt(b,d)),e.push(P),r>Hr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function od(n,e,t){let i=new Pn(n,e,t);return i.texture.mapping=Fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function by(n,e,t){let i=new Float32Array($s),r=new I(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lu(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ld(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function cd(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function Ty(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===hh||l===uh,f=l===qr||l===Yr;if(c||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Kr(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||f&&h&&r(h)){t===null&&(t=new Kr(n));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function r(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function wy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ay(n,e,t,i){let r={},s=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(h){let u=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,b=v.length;y<b;y+=3){let P=v[y+0],A=v[y+1],R=v[y+2];u.push(P,A,A,R,R,P)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let P=y+0,A=y+1,R=y+2;u.push(P,A,A,R,R,P)}}else return;let m=new(tp(u)?xl:gl)(u,1);m.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function f(h){let u=s.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function Ry(n,e,t,i){let r=i.isWebGL2,s;function a(p){s=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function f(p,g){n.drawElements(s,g,o,p*l),t.update(g,s,1)}function h(p,g,x){if(x===0)return;let m,d;if(r)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](s,g,o,p*l,x),t.update(g,s,x)}function u(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(s,g,0,o,p,0,x);let d=0;for(let v=0;v<x;v++)d+=g[v];t.update(d,s,1)}}this.setMode=a,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=u}function Cy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Py(n,e){return n[0]-e[0]}function Iy(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Ly(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new Ft,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,f,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=p!==void 0?p.length:0,x=s.get(f);if(x===void 0||x.count!==g){let L=function(){H.dispose(),s.delete(f),f.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let v=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,b=f.morphAttributes.color!==void 0,P=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],R=f.morphAttributes.color||[],z=0;v===!0&&(z=1),y===!0&&(z=2),b===!0&&(z=3);let M=f.attributes.position.count*z,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let U=new Float32Array(M*S*4*g),H=new dl(U,M,S,g);H.type=vs,H.needsUpdate=!0;let Z=z*4;for(let B=0;B<g;B++){let G=P[B],j=A[B],te=R[B],ee=M*S*4*B;for(let ce=0;ce<G.count;ce++){let le=ce*Z;v===!0&&(a.fromBufferAttribute(G,ce),U[ee+le+0]=a.x,U[ee+le+1]=a.y,U[ee+le+2]=a.z,U[ee+le+3]=0),y===!0&&(a.fromBufferAttribute(j,ce),U[ee+le+4]=a.x,U[ee+le+5]=a.y,U[ee+le+6]=a.z,U[ee+le+7]=0),b===!0&&(a.fromBufferAttribute(te,ce),U[ee+le+8]=a.x,U[ee+le+9]=a.y,U[ee+le+10]=a.z,U[ee+le+11]=te.itemSize===4?a.w:1)}}x={count:g,texture:H,size:new oe(M,S)},s.set(f,x),f.addEventListener("dispose",L)}let m=0;for(let v=0;v<u.length;v++)m+=u[v];let d=f.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",u),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=u===void 0?0:u.length,g=i[f.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[f.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=u[y]}g.sort(Iy);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Py);let x=f.morphAttributes.position,m=f.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=o[y],P=b[0],A=b[1];P!==Number.MAX_SAFE_INTEGER&&A?(x&&f.getAttribute("morphTarget"+y)!==x[P]&&f.setAttribute("morphTarget"+y,x[P]),m&&f.getAttribute("morphNormal"+y)!==m[P]&&f.setAttribute("morphNormal"+y,m[P]),r[y]=A,d+=A):(x&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),m&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),r[y]=0)}let v=f.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Dy(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var vl=class extends si{constructor(e,t,i,r,s,a,o,l,c,f){if(f=f!==void 0?f:js,f!==js&&f!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===js&&(i=_s),i===void 0&&f===Zr&&(i=Qs),super(null,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rp=new si,ap=new vl(1,1);ap.compareFunction=ep;var op=new dl,lp=new xh,cp=new _l,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function na(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hd[r];if(s===void 0&&(s=new Float32Array(r),hd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;pd.set(i),n.uniformMatrix2fv(this.addr,!1,pd),en(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),en(t,i)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;fd.set(i),n.uniformMatrix4fv(this.addr,!1,fd),en(t,i)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?ap:rp;t.setTexture2D(e||s,r)}function $y(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||lp,r)}function Ky(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||cp,r)}function Qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||op,r)}function jy(n){switch(n){case 5126:return Ny;case 35664:return Uy;case 35665:return Oy;case 35666:return Fy;case 35674:return By;case 35675:return zy;case 35676:return Hy;case 5124:case 35670:return ky;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Qy}}function e_(n,e){n.uniform1fv(this.addr,e)}function t_(n,e){let t=na(e,this.size,2);n.uniform2fv(this.addr,t)}function n_(n,e){let t=na(e,this.size,3);n.uniform3fv(this.addr,t)}function i_(n,e){let t=na(e,this.size,4);n.uniform4fv(this.addr,t)}function s_(n,e){let t=na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r_(n,e){let t=na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function a_(n,e){let t=na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o_(n,e){n.uniform1iv(this.addr,e)}function l_(n,e){n.uniform2iv(this.addr,e)}function c_(n,e){n.uniform3iv(this.addr,e)}function h_(n,e){n.uniform4iv(this.addr,e)}function u_(n,e){n.uniform1uiv(this.addr,e)}function f_(n,e){n.uniform2uiv(this.addr,e)}function d_(n,e){n.uniform3uiv(this.addr,e)}function p_(n,e){n.uniform4uiv(this.addr,e)}function m_(n,e,t){let i=this.cache,r=e.length,s=Hl(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||rp,s[a])}function g_(n,e,t){let i=this.cache,r=e.length,s=Hl(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lp,s[a])}function x_(n,e,t){let i=this.cache,r=e.length,s=Hl(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||cp,s[a])}function y_(n,e,t){let i=this.cache,r=e.length,s=Hl(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||op,s[a])}function __(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},Mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function md(n,e){n.seq.push(e),n.map[e.id]=e}function v_(n,e,t){let i=n.name,r=i.length;for(eh.lastIndex=0;;){let s=eh.exec(i),a=eh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){md(t,c===void 0?new vh(o,n,e):new Mh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Eh(o),md(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);v_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function gd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var M_=37297,E_=0;function S_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function b_(n){let e=St.getPrimaries(St.workingColorSpace),t=St.getPrimaries(n),i;switch(e===t?i="":e===ol&&t===al?i="LinearDisplayP3ToLinearSRGB":e===al&&t===ol&&(i="LinearSRGBToLinearDisplayP3"),n){case Ki:case Bl:return[i,"LinearTransferOETF"];case Jt:case au:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+S_(n.getShaderSource(e),a)}else return r}function T_(n,e){let t=b_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function w_(n,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="OptimizedCineon";break;case Qa:t="ACESFilmic";break;case su:t="AgX";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function A_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(kr).join(`
`)}function R_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(kr).join(`
`)}function C_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function P_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function kr(n){return n!==""}function yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _d(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(n){return n.replace(I_,D_)}var L_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function D_(n,e){let t=rt[e];if(t===void 0){let i=L_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(N_,U_)}function U_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Md(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===um?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function F_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case Fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function z_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vd:e="ENVMAP_BLENDING_MULTIPLY";break;case Um:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function H_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function k_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=O_(t),c=F_(t),f=B_(t),h=z_(t),u=H_(t),p=t.isWebGL2?"":A_(t),g=R_(t),x=C_(s),m=r.createProgram(),d,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),v.length>0&&(v+=`
`)):(d=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),v=[p,Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Sh(a),a=yd(a,t),a=_d(a,t),o=Sh(o),o=yd(o,t),o=_d(o,t),a=vd(a),o=vd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+d+a,P=y+v+o,A=gd(r,r.VERTEX_SHADER,b),R=gd(r,r.FRAGMENT_SHADER,P);r.attachShader(m,A),r.attachShader(m,R),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function z(H){if(n.debug.checkShaderErrors){let Z=r.getProgramInfoLog(m).trim(),L=r.getShaderInfoLog(A).trim(),B=r.getShaderInfoLog(R).trim(),G=!0,j=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,A,R);else{let te=xd(r,A,"vertex"),ee=xd(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+te+`
`+ee)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(L===""||B==="")&&(j=!1);j&&(H.diagnostics={runnable:G,programLog:Z,vertexShader:{log:L,prefix:d},fragmentShader:{log:B,prefix:v}})}r.deleteShader(A),r.deleteShader(R),M=new Xr(r,m),S=P_(r,m)}let M;this.getUniforms=function(){return M===void 0&&z(this),M};let S;this.getAttributes=function(){return S===void 0&&z(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(m,M_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var G_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Th(e),t.set(e,i)),i}},Th=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function V_(n,e,t,i,r,s,a){let o=new ml,l=new bh,c=[],f=r.isWebGL2,h=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,S,U,H,Z){let L=H.fog,B=Z.geometry,G=M.isMeshStandardMaterial?H.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),te=j&&j.mapping===Fl?j.image.height:null,ee=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=ce!==void 0?ce.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let $,he,Re,Be;if(ee){let Tn=Ii[ee];$=Tn.vertexShader,he=Tn.fragmentShader}else $=M.vertexShader,he=M.fragmentShader,l.update(M),Re=l.getVertexShaderID(M),Be=l.getFragmentShaderID(M);let Ie=n.getRenderTarget(),Ye=Z.isInstancedMesh===!0,je=Z.isBatchedMesh===!0,ze=!!M.map,Ke=!!M.matcap,N=!!j,_e=!!M.aoMap,re=!!M.lightMap,ge=!!M.bumpMap,ie=!!M.normalMap,Ge=!!M.displacementMap,Ce=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,V=M.anisotropy>0,pe=M.clearcoat>0,fe=M.iridescence>0,ue=M.sheen>0,Fe=M.transmission>0,Te=V&&!!M.anisotropyMap,Le=pe&&!!M.clearcoatMap,We=pe&&!!M.clearcoatNormalMap,nt=pe&&!!M.clearcoatRoughnessMap,de=fe&&!!M.iridescenceMap,Et=fe&&!!M.iridescenceThicknessMap,pt=ue&&!!M.sheenColorMap,Qe=ue&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,Ue=!!M.specularColorMap,st=!!M.specularIntensityMap,wt=Fe&&!!M.transmissionMap,Xt=Fe&&!!M.thicknessMap,lt=!!M.gradientMap,Me=!!M.alphaMap,F=M.alphaTest>0,we=!!M.alphaHash,Ae=!!M.extensions,Ze=!!B.attributes.uv1,Xe=!!B.attributes.uv2,Pt=!!B.attributes.uv3,It=Ms;return M.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(It=n.toneMapping),{isWebGL2:f,shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:he,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:Be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:je,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ki,map:ze,matcap:Ke,envMap:N,envMapMode:N&&j.mapping,envMapCubeUVHeight:te,aoMap:_e,lightMap:re,bumpMap:ge,normalMap:ie,displacementMap:u&&Ge,emissiveMap:Ce,normalMapObjectSpace:ie&&M.normalMapType===Jm,normalMapTangentSpace:ie&&M.normalMapType===jd,metalnessMap:T,roughnessMap:E,anisotropy:V,anisotropyMap:Te,clearcoat:pe,clearcoatMap:Le,clearcoatNormalMap:We,clearcoatRoughnessMap:nt,iridescence:fe,iridescenceMap:de,iridescenceThicknessMap:Et,sheen:ue,sheenColorMap:pt,sheenRoughnessMap:Qe,specularMap:Ve,specularColorMap:Ue,specularIntensityMap:st,transmission:Fe,transmissionMap:wt,thicknessMap:Xt,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Vr,alphaMap:Me,alphaTest:F,alphaHash:we,combine:M.combine,mapUv:ze&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:re&&x(M.lightMap.channel),bumpMapUv:ge&&x(M.bumpMap.channel),normalMapUv:ie&&x(M.normalMap.channel),displacementMapUv:Ge&&x(M.displacementMap.channel),emissiveMapUv:Ce&&x(M.emissiveMap.channel),metalnessMapUv:T&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:Te&&x(M.anisotropyMap.channel),clearcoatMapUv:Le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&x(M.sheenRoughnessMap.channel),specularMapUv:Ve&&x(M.specularMap.channel),specularColorMapUv:Ue&&x(M.specularColorMap.channel),specularIntensityMapUv:st&&x(M.specularIntensityMap.channel),transmissionMapUv:wt&&x(M.transmissionMap.channel),thicknessMapUv:Xt&&x(M.thicknessMap.channel),alphaMapUv:Me&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:Xe,vertexUv3s:Pt,pointsUvs:Z.isPoints===!0&&!!B.attributes.uv&&(ze||Me),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:Z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mn,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ae&&M.extensions.derivatives===!0,extensionFragDepth:Ae&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ae&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ae&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function b(M){let S=g[M.type],U;if(S){let H=Ii[S];U=Cs.clone(H.uniforms)}else U=M.uniforms;return U}function P(M,S){let U;for(let H=0,Z=c.length;H<Z;H++){let L=c[H];if(L.cacheKey===S){U=L,++U.usedTimes;break}}return U===void 0&&(U=new k_(n,S,M,s),c.push(U)),U}function A(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:z}}function W_(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function X_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,u,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function o(h,u,p,g,x,m){let d=a(h,u,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,u,p,g,x,m){let d=a(h,u,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,u){t.length>1&&t.sort(h||X_),i.length>1&&i.sort(u||Ed),r.length>1&&r.sort(u||Ed)}function f(){for(let h=e,u=n.length;h<u;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function q_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Sd,n.set(i,[a])):r>=s.length?(a=new Sd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Y_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var J_=0;function $_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function K_(n,e){let t=new Y_,i=Z_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new I);let s=new I,a=new Gt,o=new Gt;function l(f,h){let u=0,p=0,g=0;for(let H=0;H<9;H++)r.probe[H].set(0,0,0);let x=0,m=0,d=0,v=0,y=0,b=0,P=0,A=0,R=0,z=0,M=0;f.sort($_);let S=h===!0?Math.PI:1;for(let H=0,Z=f.length;H<Z;H++){let L=f[H],B=L.color,G=L.intensity,j=L.distance,te=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=B.r*G*S,p+=B.g*G*S,g+=B.b*G*S;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(L.sh.coefficients[ee],G);M++}else if(L.isDirectionalLight){let ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let ce=L.shadow,le=i.get(L);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,r.directionalShadow[x]=le,r.directionalShadowMap[x]=te,r.directionalShadowMatrix[x]=L.shadow.matrix,b++}r.directional[x]=ee,x++}else if(L.isSpotLight){let ee=t.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(B).multiplyScalar(G*S),ee.distance=j,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,r.spot[d]=ee;let ce=L.shadow;if(L.map&&(r.spotLightMap[R]=L.map,R++,ce.updateMatrices(L),L.castShadow&&z++),r.spotLightMatrix[d]=ce.matrix,L.castShadow){let le=i.get(L);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,r.spotShadow[d]=le,r.spotShadowMap[d]=te,A++}d++}else if(L.isRectAreaLight){let ee=t.get(L);ee.color.copy(B).multiplyScalar(G),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),r.rectArea[v]=ee,v++}else if(L.isPointLight){let ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity*S),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let ce=L.shadow,le=i.get(L);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,le.shadowCameraNear=ce.camera.near,le.shadowCameraFar=ce.camera.far,r.pointShadow[m]=le,r.pointShadowMap[m]=te,r.pointShadowMatrix[m]=L.shadow.matrix,P++}r.point[m]=ee,m++}else if(L.isHemisphereLight){let ee=t.get(L);ee.skyColor.copy(L.color).multiplyScalar(G*S),ee.groundColor.copy(L.groundColor).multiplyScalar(G*S),r.hemi[y]=ee,y++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=p,r.ambient[2]=g;let U=r.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==v||U.hemiLength!==y||U.numDirectionalShadows!==b||U.numPointShadows!==P||U.numSpotShadows!==A||U.numSpotMaps!==R||U.numLightProbes!==M)&&(r.directional.length=x,r.spot.length=d,r.rectArea.length=v,r.point.length=m,r.hemi.length=y,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+R-z,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=d,U.rectAreaLength=v,U.hemiLength=y,U.numDirectionalShadows=b,U.numPointShadows=P,U.numSpotShadows=A,U.numSpotMaps=R,U.numLightProbes=M,r.version=J_++)}function c(f,h){let u=0,p=0,g=0,x=0,m=0,d=h.matrixWorldInverse;for(let v=0,y=f.length;v<y;v++){let b=f[v];if(b.isDirectionalLight){let P=r.directional[u];P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),u++}else if(b.isSpotLight){let P=r.spot[g];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let P=r.rectArea[x];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let P=r.point[p];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let P=r.hemi[m];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:r}}function bd(n,e){let t=new K_(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(h){i.push(h)}function o(h){r.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q_(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new bd(n,e),t.set(s,[l])):a>=o.length?(l=new bd(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var wh=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function tv(n,e,t){let i=new Ba,r=new oe,s=new oe,a=new Ft,o=new wh({depthPacking:Zm}),l=new Ah,c={},f=t.maxTextureSize,h={[Ss]:rn,[rn]:Ss,[Mn]:Mn},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:j_,fragmentShader:ev}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Q(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let d=this.type;this.render=function(A,R,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Di),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=d!==Zi&&this.type===Zi,L=d===Zi&&this.type!==Zi;for(let B=0,G=A.length;B<G;B++){let j=A[B],te=j.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let ee=te.getFrameExtents();if(r.multiply(ee),s.copy(te.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ee.x),r.x=s.x*ee.x,te.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ee.y),r.y=s.y*ee.y,te.mapSize.y=s.y)),te.map===null||Z===!0||L===!0){let le=this.type!==Zi?{minFilter:Cn,magFilter:Cn}:{};te.map!==null&&te.map.dispose(),te.map=new Pn(r.x,r.y,le),te.map.texture.name=j.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();let ce=te.getViewportCount();for(let le=0;le<ce;le++){let Se=te.getViewport(le);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),H.viewport(a),te.updateMatrices(j,le),i=te.getFrustum(),b(R,z,te.camera,j,this.type)}te.isPointLightShadow!==!0&&this.type===Zi&&v(te,z),te.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,U)};function v(A,R){let z=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,z,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,z,p,x,null)}function y(A,R,z,M){let S=null,U=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=z.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,Z=R.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let B=L[Z];B===void 0&&(B=S.clone(),L[Z]=B,R.addEventListener("dispose",P)),S=B}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Zi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=z}return S}function b(A,R,z,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Zi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),L=A.material;if(Array.isArray(L)){let B=Z.groups;for(let G=0,j=B.length;G<j;G++){let te=B[G],ee=L[te.materialIndex];if(ee&&ee.visible){let ce=y(A,ee,M,S);A.onBeforeShadow(n,A,R,z,Z,ce,te),n.renderBufferDirect(z,null,Z,ce,A,te),A.onAfterShadow(n,A,R,z,Z,ce,te)}}}else if(L.visible){let B=y(A,L,M,S);A.onBeforeShadow(n,A,R,z,Z,B,null),n.renderBufferDirect(z,null,Z,B,A,null),A.onAfterShadow(n,A,R,z,Z,B,null)}}let H=A.children;for(let Z=0,L=H.length;Z<L;Z++)b(H[Z],R,z,M,S)}function P(A){A.target.removeEventListener("dispose",P);for(let z in c){let M=c[z],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function nv(n,e,t){let i=t.isWebGL2;function r(){let F=!1,we=new Ft,Ae=null,Ze=new Ft(0,0,0,0);return{setMask:function(Xe){Ae!==Xe&&!F&&(n.colorMask(Xe,Xe,Xe,Xe),Ae=Xe)},setLocked:function(Xe){F=Xe},setClear:function(Xe,Pt,It,tn,Tn){Tn===!0&&(Xe*=tn,Pt*=tn,It*=tn),we.set(Xe,Pt,It,tn),Ze.equals(we)===!1&&(n.clearColor(Xe,Pt,It,tn),Ze.copy(we))},reset:function(){F=!1,Ae=null,Ze.set(-1,0,0,0)}}}function s(){let F=!1,we=null,Ae=null,Ze=null;return{setTest:function(Xe){Xe?je(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Xe){we!==Xe&&!F&&(n.depthMask(Xe),we=Xe)},setFunc:function(Xe){if(Ae!==Xe){switch(Xe){case Rm:n.depthFunc(n.NEVER);break;case Cm:n.depthFunc(n.ALWAYS);break;case Pm:n.depthFunc(n.LESS);break;case nl:n.depthFunc(n.LEQUAL);break;case Im:n.depthFunc(n.EQUAL);break;case Lm:n.depthFunc(n.GEQUAL);break;case Dm:n.depthFunc(n.GREATER);break;case Nm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Xe}},setLocked:function(Xe){F=Xe},setClear:function(Xe){Ze!==Xe&&(n.clearDepth(Xe),Ze=Xe)},reset:function(){F=!1,we=null,Ae=null,Ze=null}}}function a(){let F=!1,we=null,Ae=null,Ze=null,Xe=null,Pt=null,It=null,tn=null,Tn=null;return{setTest:function(Lt){F||(Lt?je(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Lt){we!==Lt&&!F&&(n.stencilMask(Lt),we=Lt)},setFunc:function(Lt,wn,Pi){(Ae!==Lt||Ze!==wn||Xe!==Pi)&&(n.stencilFunc(Lt,wn,Pi),Ae=Lt,Ze=wn,Xe=Pi)},setOp:function(Lt,wn,Pi){(Pt!==Lt||It!==wn||tn!==Pi)&&(n.stencilOp(Lt,wn,Pi),Pt=Lt,It=wn,tn=Pi)},setLocked:function(Lt){F=Lt},setClear:function(Lt){Tn!==Lt&&(n.clearStencil(Lt),Tn=Lt)},reset:function(){F=!1,we=null,Ae=null,Ze=null,Xe=null,Pt=null,It=null,tn=null,Tn=null}}}let o=new r,l=new s,c=new a,f=new WeakMap,h=new WeakMap,u={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,P=null,A=null,R=null,z=null,M=new De(0,0,0),S=0,U=!1,H=null,Z=null,L=null,B=null,G=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ee=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(ce)[1]),te=ee>=1):ce.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),te=ee>=2);let le=null,Se={},$=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Re=new Ft().fromArray($),Be=new Ft().fromArray(he);function Ie(F,we,Ae,Ze){let Xe=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(F,Pt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<Ae;It++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(we,0,n.RGBA,1,1,Ze,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(we+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return Pt}let Ye={};Ye[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),je(n.DEPTH_TEST),l.setFunc(nl),Ce(!1),T(rf),je(n.CULL_FACE),ie(Di);function je(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function ze(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ke(F,we){return p[F]!==we?(n.bindFramebuffer(F,we),p[F]=we,i&&(F===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=we),F===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=we)),!0):!1}function N(F,we){let Ae=x,Ze=!1;if(F)if(Ae=g.get(we),Ae===void 0&&(Ae=[],g.set(we,Ae)),F.isWebGLMultipleRenderTargets){let Xe=F.texture;if(Ae.length!==Xe.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,It=Xe.length;Pt<It;Pt++)Ae[Pt]=n.COLOR_ATTACHMENT0+Pt;Ae.length=Xe.length,Ze=!0}}else Ae[0]!==n.COLOR_ATTACHMENT0&&(Ae[0]=n.COLOR_ATTACHMENT0,Ze=!0);else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Ze=!0);Ze&&(t.isWebGL2?n.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function _e(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let re={[Js]:n.FUNC_ADD,[dm]:n.FUNC_SUBTRACT,[pm]:n.FUNC_REVERSE_SUBTRACT};if(i)re[lf]=n.MIN,re[cf]=n.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(re[lf]=F.MIN_EXT,re[cf]=F.MAX_EXT)}let ge={[mm]:n.ZERO,[gm]:n.ONE,[xm]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[Sm]:n.SRC_ALPHA_SATURATE,[Mm]:n.DST_COLOR,[_m]:n.DST_ALPHA,[ym]:n.ONE_MINUS_SRC_COLOR,[ch]:n.ONE_MINUS_SRC_ALPHA,[Em]:n.ONE_MINUS_DST_COLOR,[vm]:n.ONE_MINUS_DST_ALPHA,[bm]:n.CONSTANT_COLOR,[Tm]:n.ONE_MINUS_CONSTANT_COLOR,[wm]:n.CONSTANT_ALPHA,[Am]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(F,we,Ae,Ze,Xe,Pt,It,tn,Tn,Lt){if(F===Di){d===!0&&(ze(n.BLEND),d=!1);return}if(d===!1&&(je(n.BLEND),d=!0),F!==fm){if(F!==v||Lt!==U){if((y!==Js||A!==Js)&&(n.blendEquation(n.FUNC_ADD),y=Js,A=Js),Lt)switch(F){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,P=null,R=null,z=null,M.set(0,0,0),S=0,v=F,U=Lt}return}Xe=Xe||we,Pt=Pt||Ae,It=It||Ze,(we!==y||Xe!==A)&&(n.blendEquationSeparate(re[we],re[Xe]),y=we,A=Xe),(Ae!==b||Ze!==P||Pt!==R||It!==z)&&(n.blendFuncSeparate(ge[Ae],ge[Ze],ge[Pt],ge[It]),b=Ae,P=Ze,R=Pt,z=It),(tn.equals(M)===!1||Tn!==S)&&(n.blendColor(tn.r,tn.g,tn.b,Tn),M.copy(tn),S=Tn),v=F,U=!1}function Ge(F,we){F.side===Mn?ze(n.CULL_FACE):je(n.CULL_FACE);let Ae=F.side===rn;we&&(Ae=!Ae),Ce(Ae),F.blending===Vr&&F.transparent===!1?ie(Di):ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),o.setMask(F.colorWrite);let Ze=F.stencilWrite;c.setTest(Ze),Ze&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),V(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?je(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(F){H!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),H=F)}function T(F){F!==cm?(je(n.CULL_FACE),F!==Z&&(F===rf?n.cullFace(n.BACK):F===hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),Z=F}function E(F){F!==L&&(te&&n.lineWidth(F),L=F)}function V(F,we,Ae){F?(je(n.POLYGON_OFFSET_FILL),(B!==we||G!==Ae)&&(n.polygonOffset(we,Ae),B=we,G=Ae)):ze(n.POLYGON_OFFSET_FILL)}function pe(F){F?je(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function fe(F){F===void 0&&(F=n.TEXTURE0+j-1),le!==F&&(n.activeTexture(F),le=F)}function ue(F,we,Ae){Ae===void 0&&(le===null?Ae=n.TEXTURE0+j-1:Ae=le);let Ze=Se[Ae];Ze===void 0&&(Ze={type:void 0,texture:void 0},Se[Ae]=Ze),(Ze.type!==F||Ze.texture!==we)&&(le!==Ae&&(n.activeTexture(Ae),le=Ae),n.bindTexture(F,we||Ye[F]),Ze.type=F,Ze.texture=we)}function Fe(){let F=Se[le];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(F){Re.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Re.copy(F))}function wt(F){Be.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Be.copy(F))}function Xt(F,we){let Ae=h.get(we);Ae===void 0&&(Ae=new WeakMap,h.set(we,Ae));let Ze=Ae.get(F);Ze===void 0&&(Ze=n.getUniformBlockIndex(we,F.name),Ae.set(F,Ze))}function lt(F,we){let Ze=h.get(we).get(F);f.get(we)!==Ze&&(n.uniformBlockBinding(we,Ze,F.__bindingPointIndex),f.set(we,Ze))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,Se={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,P=null,A=null,R=null,z=null,M=new De(0,0,0),S=0,U=!1,H=null,Z=null,L=null,B=null,G=null,Re.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:je,disable:ze,bindFramebuffer:Ke,drawBuffers:N,useProgram:_e,setBlending:ie,setMaterial:Ge,setFlipSided:Ce,setCullFace:T,setLineWidth:E,setPolygonOffset:V,setScissorTest:pe,activeTexture:fe,bindTexture:ue,unbindTexture:Fe,compressedTexImage2D:Te,compressedTexImage3D:Le,texImage2D:Ve,texImage3D:Ue,updateUBOMapping:Xt,uniformBlockBinding:lt,texStorage2D:pt,texStorage3D:Qe,texSubImage2D:We,texSubImage3D:nt,compressedTexSubImage2D:de,compressedTexSubImage3D:Et,scissor:st,viewport:wt,reset:Me}}function iv(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):hl("canvas")}function x(T,E,V,pe){let fe=1;if((T.width>pe||T.height>pe)&&(fe=pe/Math.max(T.width,T.height)),fe<1||E===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ue=E?cl:Math.floor,Fe=ue(fe*T.width),Te=ue(fe*T.height);h===void 0&&(h=g(Fe,Te));let Le=V?g(Fe,Te):h;return Le.width=Fe,Le.height=Te,Le.getContext("2d").drawImage(T,0,0,Fe,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Fe+"x"+Te+")."),Le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return mh(T.width)&&mh(T.height)}function d(T){return o?!1:T.wrapS!==gi||T.wrapT!==gi||T.minFilter!==Cn&&T.minFilter!==ni}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==Cn&&T.minFilter!==ni}function y(T){n.generateMipmap(T)}function b(T,E,V,pe,fe=!1){if(o===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=E;if(E===n.RED&&(V===n.FLOAT&&(ue=n.R32F),V===n.HALF_FLOAT&&(ue=n.R16F),V===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ue=n.R8UI),V===n.UNSIGNED_SHORT&&(ue=n.R16UI),V===n.UNSIGNED_INT&&(ue=n.R32UI),V===n.BYTE&&(ue=n.R8I),V===n.SHORT&&(ue=n.R16I),V===n.INT&&(ue=n.R32I)),E===n.RG&&(V===n.FLOAT&&(ue=n.RG32F),V===n.HALF_FLOAT&&(ue=n.RG16F),V===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RGBA){let Fe=fe?rl:St.getTransfer(pe);V===n.FLOAT&&(ue=n.RGBA32F),V===n.HALF_FLOAT&&(ue=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ue=Fe===Ct?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function P(T,E,V){return v(T,V)===!0||T.isFramebufferTexture&&T.minFilter!==Cn&&T.minFilter!==ni?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function A(T){return T===Cn||T===hf||T===wc?n.NEAREST:n.LINEAR}function R(T){let E=T.target;E.removeEventListener("dispose",R),M(E),E.isVideoTexture&&f.delete(E)}function z(T){let E=T.target;E.removeEventListener("dispose",z),U(E)}function M(T){let E=i.get(T);if(E.__webglInit===void 0)return;let V=T.source,pe=u.get(V);if(pe){let fe=pe[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(T),Object.keys(pe).length===0&&u.delete(V)}i.remove(T)}function S(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let V=T.source,pe=u.get(V);delete pe[E.__cacheKey],a.memory.textures--}function U(T){let E=T.texture,V=i.get(T),pe=i.get(E);if(pe.__webglTexture!==void 0&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(V.__webglFramebuffer[fe]))for(let ue=0;ue<V.__webglFramebuffer[fe].length;ue++)n.deleteFramebuffer(V.__webglFramebuffer[fe][ue]);else n.deleteFramebuffer(V.__webglFramebuffer[fe]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[fe])}else{if(Array.isArray(V.__webglFramebuffer))for(let fe=0;fe<V.__webglFramebuffer.length;fe++)n.deleteFramebuffer(V.__webglFramebuffer[fe]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let fe=0;fe<V.__webglColorRenderbuffer.length;fe++)V.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[fe]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let fe=0,ue=E.length;fe<ue;fe++){let Fe=i.get(E[fe]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),a.memory.textures--),i.remove(E[fe])}i.remove(E),i.remove(T)}let H=0;function Z(){H=0}function L(){let T=H;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),H+=1,T}function B(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function G(T,E){let V=i.get(T);if(T.isVideoTexture&&Ge(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let pe=T.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(V,T,E);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function j(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Re(V,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function te(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Re(V,T,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function ee(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Be(V,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let ce={[tr]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},le={[Cn]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[wc]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Bm]:n.LINEAR_MIPMAP_NEAREST,[Ua]:n.LINEAR_MIPMAP_LINEAR},Se={[$m]:n.NEVER,[n0]:n.ALWAYS,[Km]:n.LESS,[ep]:n.LEQUAL,[Qm]:n.EQUAL,[t0]:n.GEQUAL,[jm]:n.GREATER,[e0]:n.NOTEQUAL};function $(T,E,V){if(V?(n.texParameteri(T,n.TEXTURE_WRAP_S,ce[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ce[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ce[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==gi||E.wrapT!==gi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==Cn&&E.minFilter!==ni&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Cn||E.minFilter!==wc&&E.minFilter!==Ua||E.type===vs&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===yi&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function he(T,E){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",R));let pe=E.source,fe=u.get(pe);fe===void 0&&(fe={},u.set(pe,fe));let ue=B(E);if(ue!==T.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),fe[ue].usedTimes++;let Fe=fe[T.__cacheKey];Fe!==void 0&&(fe[T.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(E)),T.__cacheKey=ue,T.__webglTexture=fe[ue].texture}return V}function Re(T,E,V){let pe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=n.TEXTURE_3D);let fe=he(T,E),ue=E.source;t.bindTexture(pe,T.__webglTexture,n.TEXTURE0+V);let Fe=i.get(ue);if(ue.version!==Fe.__version||fe===!0){t.activeTexture(n.TEXTURE0+V);let Te=St.getPrimaries(St.workingColorSpace),Le=E.colorSpace===ii?null:St.getPrimaries(E.colorSpace),We=E.colorSpace===ii||Te===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let nt=d(E)&&m(E.image)===!1,de=x(E.image,nt,!1,r.maxTextureSize);de=Ce(E,de);let Et=m(de)||o,pt=s.convert(E.format,E.colorSpace),Qe=s.convert(E.type),Ve=b(E.internalFormat,pt,Qe,E.colorSpace,E.isVideoTexture);$(pe,E,Et);let Ue,st=E.mipmaps,wt=o&&E.isVideoTexture!==!0&&Ve!==Kd,Xt=Fe.__version===void 0||fe===!0,lt=P(E,de,Et);if(E.isDepthTexture)Ve=n.DEPTH_COMPONENT,o?E.type===vs?Ve=n.DEPTH_COMPONENT32F:E.type===_s?Ve=n.DEPTH_COMPONENT24:E.type===Qs?Ve=n.DEPTH24_STENCIL8:Ve=n.DEPTH_COMPONENT16:E.type===vs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===js&&Ve===n.DEPTH_COMPONENT&&E.type!==ru&&E.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=_s,Qe=s.convert(E.type)),E.format===Zr&&Ve===n.DEPTH_COMPONENT&&(Ve=n.DEPTH_STENCIL,E.type!==Qs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Qs,Qe=s.convert(E.type))),Xt&&(wt?t.texStorage2D(n.TEXTURE_2D,1,Ve,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ve,de.width,de.height,0,pt,Qe,null));else if(E.isDataTexture)if(st.length>0&&Et){wt&&Xt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Ue=st[Me],wt?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,pt,Qe,Ue.data):t.texImage2D(n.TEXTURE_2D,Me,Ve,Ue.width,Ue.height,0,pt,Qe,Ue.data);E.generateMipmaps=!1}else wt?(Xt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,pt,Qe,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,de.width,de.height,0,pt,Qe,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){wt&&Xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ve,st[0].width,st[0].height,de.depth);for(let Me=0,F=st.length;Me<F;Me++)Ue=st[Me],E.format!==xi?pt!==null?wt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ue.width,Ue.height,de.depth,pt,Ue.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Ve,Ue.width,Ue.height,de.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ue.width,Ue.height,de.depth,pt,Qe,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Ve,Ue.width,Ue.height,de.depth,0,pt,Qe,Ue.data)}else{wt&&Xt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Ue=st[Me],E.format!==xi?pt!==null?wt?t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,pt,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,pt,Qe,Ue.data):t.texImage2D(n.TEXTURE_2D,Me,Ve,Ue.width,Ue.height,0,pt,Qe,Ue.data)}else if(E.isDataArrayTexture)wt?(Xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ve,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,pt,Qe,de.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,de.width,de.height,de.depth,0,pt,Qe,de.data);else if(E.isData3DTexture)wt?(Xt&&t.texStorage3D(n.TEXTURE_3D,lt,Ve,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,pt,Qe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,de.width,de.height,de.depth,0,pt,Qe,de.data);else if(E.isFramebufferTexture){if(Xt)if(wt)t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height);else{let Me=de.width,F=de.height;for(let we=0;we<lt;we++)t.texImage2D(n.TEXTURE_2D,we,Ve,Me,F,0,pt,Qe,null),Me>>=1,F>>=1}}else if(st.length>0&&Et){wt&&Xt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Ue=st[Me],wt?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,pt,Qe,Ue):t.texImage2D(n.TEXTURE_2D,Me,Ve,pt,Qe,Ue);E.generateMipmaps=!1}else wt?(Xt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Qe,de)):t.texImage2D(n.TEXTURE_2D,0,Ve,pt,Qe,de);v(E,Et)&&y(pe),Fe.__version=ue.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Be(T,E,V){if(E.image.length!==6)return;let pe=he(T,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let ue=i.get(fe);if(fe.version!==ue.__version||pe===!0){t.activeTexture(n.TEXTURE0+V);let Fe=St.getPrimaries(St.workingColorSpace),Te=E.colorSpace===ii?null:St.getPrimaries(E.colorSpace),Le=E.colorSpace===ii||Fe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let We=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,de=[];for(let Me=0;Me<6;Me++)!We&&!nt?de[Me]=x(E.image[Me],!1,!0,r.maxCubemapSize):de[Me]=nt?E.image[Me].image:E.image[Me],de[Me]=Ce(E,de[Me]);let Et=de[0],pt=m(Et)||o,Qe=s.convert(E.format,E.colorSpace),Ve=s.convert(E.type),Ue=b(E.internalFormat,Qe,Ve,E.colorSpace),st=o&&E.isVideoTexture!==!0,wt=ue.__version===void 0||pe===!0,Xt=P(E,Et,pt);$(n.TEXTURE_CUBE_MAP,E,pt);let lt;if(We){st&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,Ue,Et.width,Et.height);for(let Me=0;Me<6;Me++){lt=de[Me].mipmaps;for(let F=0;F<lt.length;F++){let we=lt[F];E.format!==xi?Qe!==null?st?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,0,0,we.width,we.height,Qe,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,0,0,we.width,we.height,Qe,Ve,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,Ue,we.width,we.height,0,Qe,Ve,we.data)}}}else{lt=E.mipmaps,st&&wt&&(lt.length>0&&Xt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,Ue,de[0].width,de[0].height));for(let Me=0;Me<6;Me++)if(nt){st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de[Me].width,de[Me].height,Qe,Ve,de[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ue,de[Me].width,de[Me].height,0,Qe,Ve,de[Me].data);for(let F=0;F<lt.length;F++){let Ae=lt[F].image[Me].image;st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,0,0,Ae.width,Ae.height,Qe,Ve,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,Ue,Ae.width,Ae.height,0,Qe,Ve,Ae.data)}}else{st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe,Ve,de[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ue,Qe,Ve,de[Me]);for(let F=0;F<lt.length;F++){let we=lt[F];st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,0,0,Qe,Ve,we.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,Ue,Qe,Ve,we.image[Me])}}}v(E,pt)&&y(n.TEXTURE_CUBE_MAP),ue.__version=fe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ie(T,E,V,pe,fe,ue){let Fe=s.convert(V.format,V.colorSpace),Te=s.convert(V.type),Le=b(V.internalFormat,Fe,Te,V.colorSpace);if(!i.get(E).__hasExternalTextures){let nt=Math.max(1,E.width>>ue),de=Math.max(1,E.height>>ue);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ue,Le,nt,de,E.depth,0,Fe,Te,null):t.texImage2D(fe,ue,Le,nt,de,0,Fe,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ie(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,0,ge(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let pe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||ie(E)){let fe=E.depthTexture;fe&&fe.isDepthTexture&&(fe.type===vs?pe=n.DEPTH_COMPONENT32F:fe.type===_s&&(pe=n.DEPTH_COMPONENT24));let ue=ge(E);ie(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,pe,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,pe,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let pe=ge(E);V&&ie(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):ie(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let pe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let fe=0;fe<pe.length;fe++){let ue=pe[fe],Fe=s.convert(ue.format,ue.colorSpace),Te=s.convert(ue.type),Le=b(ue.internalFormat,Fe,Te,ue.colorSpace),We=ge(E);V&&ie(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Le,E.width,E.height):ie(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let pe=i.get(E.depthTexture).__webglTexture,fe=ge(E);if(E.depthTexture.format===js)ie(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(E.depthTexture.format===Zr)ie(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ze(T){let E=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");je(E.__webglFramebuffer,T)}else if(V){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[pe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(T,E,V){let pe=i.get(T);E!==void 0&&Ie(pe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ze(T)}function N(T){let E=T.texture,V=i.get(T),pe=i.get(E);T.addEventListener("dispose",z),T.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=E.version,a.memory.textures++);let fe=T.isWebGLCubeRenderTarget===!0,ue=T.isWebGLMultipleRenderTargets===!0,Fe=m(T)||o;if(fe){V.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Te]=[];for(let Le=0;Le<E.mipmaps.length;Le++)V.__webglFramebuffer[Te][Le]=n.createFramebuffer()}else V.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Te=0;Te<E.mipmaps.length;Te++)V.__webglFramebuffer[Te]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ue)if(r.drawBuffers){let Te=T.texture;for(let Le=0,We=Te.length;Le<We;Le++){let nt=i.get(Te[Le]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&ie(T)===!1){let Te=ue?E:[E];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Le=0;Le<Te.length;Le++){let We=Te[Le];V.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Le]);let nt=s.convert(We.format,We.colorSpace),de=s.convert(We.type),Et=b(We.internalFormat,nt,de,We.colorSpace,T.isXRRenderTarget===!0),pt=ge(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Et,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,V.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),$(n.TEXTURE_CUBE_MAP,E,Fe);for(let Te=0;Te<6;Te++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[Te][Le],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Le);else Ie(V.__webglFramebuffer[Te],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);v(E,Fe)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let Te=T.texture;for(let Le=0,We=Te.length;Le<We;Le++){let nt=Te[Le],de=i.get(nt);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),$(n.TEXTURE_2D,nt,Fe),Ie(V.__webglFramebuffer,T,nt,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),v(nt,Fe)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Te,pe.__webglTexture),$(Te,E,Fe),o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[Le],T,E,n.COLOR_ATTACHMENT0,Te,Le);else Ie(V.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,Te,0);v(E,Fe)&&y(Te),t.unbindTexture()}T.depthBuffer&&ze(T)}function _e(T){let E=m(T)||o,V=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let pe=0,fe=V.length;pe<fe;pe++){let ue=V[pe];if(v(ue,E)){let Fe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Te=i.get(ue).__webglTexture;t.bindTexture(Fe,Te),y(Fe),t.unbindTexture()}}}function re(T){if(o&&T.samples>0&&ie(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],V=T.width,pe=T.height,fe=n.COLOR_BUFFER_BIT,ue=[],Fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(T),Le=T.isWebGLMultipleRenderTargets===!0;if(Le)for(let We=0;We<E.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let We=0;We<E.length;We++){ue.push(n.COLOR_ATTACHMENT0+We),T.depthBuffer&&ue.push(Fe);let nt=Te.__ignoreDepthValues!==void 0?Te.__ignoreDepthValues:!1;if(nt===!1&&(T.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Le&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[We]),nt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Fe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Fe])),Le){let de=i.get(E[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,pe,0,0,V,pe,fe,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let We=0;We<E.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,Te.__webglColorRenderbuffer[We]);let nt=i.get(E[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}}function ge(T){return Math.min(r.maxSamples,T.samples)}function ie(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(T){let E=a.render.frame;f.get(T)!==E&&(f.set(T,E),T.update())}function Ce(T,E){let V=T.colorSpace,pe=T.format,fe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ph||V!==Ki&&V!==ii&&(St.getTransfer(V)===Ct?o===!1?e.has("EXT_sRGB")===!0&&pe===xi?(T.format=ph,T.minFilter=ni,T.generateMipmaps=!1):E=ul.sRGBToLinear(E):(pe!==xi||fe!==Es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=L,this.resetTextureUnits=Z,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=te,this.setTextureCube=ee,this.rebindTextures=Ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ie}function sv(n,e,t){let i=t.isWebGL2;function r(s,a=ii){let o,l=St.getTransfer(a);if(s===Es)return n.UNSIGNED_BYTE;if(s===qd)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Yd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===zm)return n.BYTE;if(s===Hm)return n.SHORT;if(s===ru)return n.UNSIGNED_SHORT;if(s===Xd)return n.INT;if(s===_s)return n.UNSIGNED_INT;if(s===vs)return n.FLOAT;if(s===yi)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===km)return n.ALPHA;if(s===xi)return n.RGBA;if(s===Gm)return n.LUMINANCE;if(s===Vm)return n.LUMINANCE_ALPHA;if(s===js)return n.DEPTH_COMPONENT;if(s===Zr)return n.DEPTH_STENCIL;if(s===ph)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Wm)return n.RED;if(s===Zd)return n.RED_INTEGER;if(s===Xm)return n.RG;if(s===Jd)return n.RG_INTEGER;if(s===$d)return n.RGBA_INTEGER;if(s===Ac||s===Rc||s===Cc||s===Pc)if(l===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Ac)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Ac)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Rc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Cc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===uf||s===ff||s===df||s===pf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===uf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ff)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===df)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===mf||s===gf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===mf)return l===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===gf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===xf||s===yf||s===_f||s===vf||s===Mf||s===Ef||s===Sf||s===bf||s===Tf||s===wf||s===Af||s===Rf||s===Cf||s===Pf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===xf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===yf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===_f)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===vf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ef)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Tf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===wf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Af)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Cf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Pf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ic||s===If||s===Lf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Ic)return l===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===If)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===qm||s===Df||s===Nf||s===Uf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Ic)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Df)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Nf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Uf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Qs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var Rh=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ch=class extends bs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,v=[],y=[],b=new oe,P=null,A=new vn;A.layers.enable(1),A.viewport=new Ft;let R=new vn;R.layers.enable(2),R.viewport=new Ft;let z=[A,R],M=new Rh;M.layers.enable(1),M.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=v[$];return he===void 0&&(he=new Ia,v[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=v[$];return he===void 0&&(he=new Ia,v[$]=he),he.getGripSpace()},this.getHand=function($){let he=v[$];return he===void 0&&(he=new Ia,v[$]=he),he.getHandSpace()};function H($){let he=y.indexOf($.inputSource);if(he===-1)return;let Re=v[he];Re!==void 0&&(Re.update($.inputSource,$.frame,c||a),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",L);for(let $=0;$<v.length;$++){let he=y[$];he!==null&&(y[$]=null,v[$].disconnect(he))}S=null,U=null,e.setRenderTarget(m),p=null,u=null,h=null,r=null,d=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Pn(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Es,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,Re=null,Be=null;x.depth&&(Be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Zr:js,Re=x.stencil?Qs:_s);let Ie={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};h=new XRWebGLBinding(r,t),u=h.createProjectionLayer(Ie),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Pn(u.textureWidth,u.textureHeight,{format:xi,type:Es,depthTexture:new vl(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ye=e.properties.get(d);Ye.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function L($){for(let he=0;he<$.removed.length;he++){let Re=$.removed[he],Be=y.indexOf(Re);Be>=0&&(y[Be]=null,v[Be].disconnect(Re))}for(let he=0;he<$.added.length;he++){let Re=$.added[he],Be=y.indexOf(Re);if(Be===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(Re),Be=Ye;break}else if(y[Ye]===null){y[Ye]=Re,Be=Ye;break}if(Be===-1)break}let Ie=v[Be];Ie&&Ie.connect(Re)}}let B=new I,G=new I;function j($,he,Re){B.setFromMatrixPosition(he.matrixWorld),G.setFromMatrixPosition(Re.matrixWorld);let Be=B.distanceTo(G),Ie=he.projectionMatrix.elements,Ye=Re.projectionMatrix.elements,je=Ie[14]/(Ie[10]-1),ze=Ie[14]/(Ie[10]+1),Ke=(Ie[9]+1)/Ie[5],N=(Ie[9]-1)/Ie[5],_e=(Ie[8]-1)/Ie[0],re=(Ye[8]+1)/Ye[0],ge=je*_e,ie=je*re,Ge=Be/(-_e+re),Ce=Ge*-_e;he.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ce),$.translateZ(Ge),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let T=je+Ge,E=ze+Ge,V=ge-Ce,pe=ie+(Be-Ce),fe=Ke*ze/E*T,ue=N*ze/E*T;$.projectionMatrix.makePerspective(V,pe,fe,ue,T,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function te($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;M.near=R.near=A.near=$.near,M.far=R.far=A.far=$.far,(S!==M.near||U!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,U=M.far);let he=$.parent,Re=M.cameras;te(M,he);for(let Be=0;Be<Re.length;Be++)te(Re[Be],he);Re.length===2?j(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),ee($,M,he)};function ee($,he,Re){Re===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Oa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)};let ce=null;function le($,he){if(f=he.getViewerPose(c||a),g=he,f!==null){let Re=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Be=!1;Re.length!==M.cameras.length&&(M.cameras.length=0,Be=!0);for(let Ie=0;Ie<Re.length;Ie++){let Ye=Re[Ie],je=null;if(p!==null)je=p.getViewport(Ye);else{let Ke=h.getViewSubImage(u,Ye);je=Ke.viewport,Ie===0&&(e.setRenderTargetTextures(d,Ke.colorTexture,u.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(d))}let ze=z[Ie];ze===void 0&&(ze=new vn,ze.layers.enable(Ie),ze.viewport=new Ft,z[Ie]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(M.matrix.copy(ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Be===!0&&M.cameras.push(ze)}}for(let Re=0;Re<v.length;Re++){let Be=y[Re],Ie=v[Re];Be!==null&&Ie!==void 0&&Ie.update(Be,he,c||a)}ce&&ce($,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let Se=new sp;Se.setAnimationLoop(le),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}};function av(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ip(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ov(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function c(v,y){let b=r[v.id];b===void 0&&(g(v),b=f(v),r[v.id]=b,v.addEventListener("dispose",m));let P=y.program;i.updateUBOMapping(v,P);let A=e.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function f(v){let y=h();v.__bindingPointIndex=y;let b=n.createBuffer(),P=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=r[v.id],b=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=b.length;A<R;A++){let z=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,S=z.length;M<S;M++){let U=z[M];if(p(U,A,M,P)===!0){let H=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value],L=0;for(let B=0;B<Z.length;B++){let G=Z[B],j=x(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+L,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,b,P){let A=v.value,R=y+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let z=P[R];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return P[R]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function g(v){let y=v.uniforms,b=0,P=16;for(let R=0,z=y.length;R<z;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,U=M.length;S<U;S++){let H=M[S],Z=Array.isArray(H.value)?H.value:[H.value];for(let L=0,B=Z.length;L<B;L++){let G=Z[L],j=x(G),te=b%P;te!==0&&P-te<j.boundary&&(b+=P-te),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=j.storage}}}let A=b%P;return A>0&&(b+=P-A),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var za=class{constructor(e={}){let{canvas:t=x0(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=Ms,this.toneMappingExposure=1;let y=this,b=!1,P=0,A=0,R=null,z=-1,M=null,S=new Ft,U=new Ft,H=null,Z=new De(0),L=0,B=t.width,G=t.height,j=1,te=null,ee=null,ce=new Ft(0,0,B,G),le=new Ft(0,0,B,G),Se=!1,$=new Ba,he=!1,Re=!1,Be=null,Ie=new Gt,Ye=new oe,je=new I,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return R===null?j:1}let N=i;function _e(w,k){for(let Y=0;Y<w.length;Y++){let J=w[Y],q=t.getContext(J,k);if(q!==null)return q}return null}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eu}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),N=_e(k,w),N===null)throw _e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let re,ge,ie,Ge,Ce,T,E,V,pe,fe,ue,Fe,Te,Le,We,nt,de,Et,pt,Qe,Ve,Ue,st,wt;function Xt(){re=new wy(N),ge=new vy(N,re,e),re.init(ge),Ue=new sv(N,re,ge),ie=new nv(N,re,ge),Ge=new Cy(N),Ce=new W_,T=new iv(N,re,ie,Ce,ge,Ue,Ge),E=new Ey(y),V=new Ty(y),pe=new F0(N,ge),st=new yy(N,re,pe,ge),fe=new Ay(N,pe,Ge,st),ue=new Dy(N,fe,pe,Ge),pt=new Ly(N,ge,T),nt=new My(Ce),Fe=new V_(y,E,V,re,ge,st,nt),Te=new av(y,Ce),Le=new q_,We=new Q_(re,ge),Et=new xy(y,E,V,ie,ue,u,l),de=new tv(y,ue,ge),wt=new ov(N,Ge,ge,ie),Qe=new _y(N,re,Ge,ge),Ve=new Ry(N,re,Ge,ge),Ge.programs=Fe.programs,y.capabilities=ge,y.extensions=re,y.properties=Ce,y.renderLists=Le,y.shadowMap=de,y.state=ie,y.info=Ge}Xt();let lt=new Ch(y,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(B,G,!1))},this.getSize=function(w){return w.set(B,G)},this.setSize=function(w,k,Y=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,G=k,t.width=Math.floor(w*j),t.height=Math.floor(k*j),Y===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*j,G*j).floor()},this.setDrawingBufferSize=function(w,k,Y){B=w,G=k,j=Y,t.width=Math.floor(w*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,k,Y,J){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,k,Y,J),ie.viewport(S.copy(ce).multiplyScalar(j).floor())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,k,Y,J){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,k,Y,J),ie.scissor(U.copy(le).multiplyScalar(j).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){ie.setScissorTest(Se=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(w=!0,k=!0,Y=!0){let J=0;if(w){let q=!1;if(R!==null){let Pe=R.texture.format;q=Pe===$d||Pe===Jd||Pe===Zd}if(q){let Pe=R.texture.type,ke=Pe===Es||Pe===_s||Pe===ru||Pe===Qs||Pe===qd||Pe===Yd,qe=Et.getClearColor(),Je=Et.getClearAlpha(),at=qe.r,et=qe.g,it=qe.b;ke?(p[0]=at,p[1]=et,p[2]=it,p[3]=Je,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=at,g[1]=et,g[2]=it,g[3]=Je,N.clearBufferiv(N.COLOR,0,g))}else J|=N.COLOR_BUFFER_BIT}k&&(J|=N.DEPTH_BUFFER_BIT),Y&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Le.dispose(),We.dispose(),Ce.dispose(),E.dispose(),V.dispose(),ue.dispose(),st.dispose(),wt.dispose(),Fe.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Tn),lt.removeEventListener("sessionend",Lt),Be&&(Be.dispose(),Be=null),wn.stop()};function Me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=Ge.autoReset,k=de.enabled,Y=de.autoUpdate,J=de.needsUpdate,q=de.type;Xt(),Ge.autoReset=w,de.enabled=k,de.autoUpdate=Y,de.needsUpdate=J,de.type=q}function we(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){let k=w.target;k.removeEventListener("dispose",Ae),Ze(k)}function Ze(w){Xe(w),Ce.remove(w)}function Xe(w){let k=Ce.get(w).programs;k!==void 0&&(k.forEach(function(Y){Fe.releaseProgram(Y)}),w.isShaderMaterial&&Fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Y,J,q,Pe){k===null&&(k=ze);let ke=q.isMesh&&q.matrixWorld.determinant()<0,qe=rm(w,k,Y,J,q);ie.setMaterial(J,ke);let Je=Y.index,at=1;if(J.wireframe===!0){if(Je=fe.getWireframeAttribute(Y),Je===void 0)return;at=2}let et=Y.drawRange,it=Y.attributes.position,Yt=et.start*at,kn=(et.start+et.count)*at;Pe!==null&&(Yt=Math.max(Yt,Pe.start*at),kn=Math.min(kn,(Pe.start+Pe.count)*at)),Je!==null?(Yt=Math.max(Yt,0),kn=Math.min(kn,Je.count)):it!=null&&(Yt=Math.max(Yt,0),kn=Math.min(kn,it.count));let nn=kn-Yt;if(nn<0||nn===1/0)return;st.setup(q,J,qe,Y,Je);let Gi,Ht=Qe;if(Je!==null&&(Gi=pe.get(Je),Ht=Ve,Ht.setIndex(Gi)),q.isMesh)J.wireframe===!0?(ie.setLineWidth(J.wireframeLinewidth*Ke()),Ht.setMode(N.LINES)):Ht.setMode(N.TRIANGLES);else if(q.isLine){let ct=J.linewidth;ct===void 0&&(ct=1),ie.setLineWidth(ct*Ke()),q.isLineSegments?Ht.setMode(N.LINES):q.isLineLoop?Ht.setMode(N.LINE_LOOP):Ht.setMode(N.LINE_STRIP)}else q.isPoints?Ht.setMode(N.POINTS):q.isSprite&&Ht.setMode(N.TRIANGLES);if(q.isBatchedMesh)Ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Ht.renderInstances(Yt,nn,q.count);else if(Y.isInstancedBufferGeometry){let ct=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ec=Math.min(Y.instanceCount,ct);Ht.renderInstances(Yt,nn,Ec)}else Ht.render(Yt,nn)};function Pt(w,k,Y){w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,So(w,k,Y),w.side=Ss,w.needsUpdate=!0,So(w,k,Y),w.side=Mn):So(w,k,Y)}this.compile=function(w,k,Y=null){Y===null&&(Y=w),m=We.get(Y),m.init(),v.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(y._useLegacyLights);let J=new Set;return w.traverse(function(q){let Pe=q.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let qe=Pe[ke];Pt(qe,Y,q),J.add(qe)}else Pt(Pe,Y,q),J.add(Pe)}),v.pop(),m=null,J},this.compileAsync=function(w,k,Y=null){let J=this.compile(w,k,Y);return new Promise(q=>{function Pe(){if(J.forEach(function(ke){Ce.get(ke).currentProgram.isReady()&&J.delete(ke)}),J.size===0){q(w);return}setTimeout(Pe,10)}re.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let It=null;function tn(w){It&&It(w)}function Tn(){wn.stop()}function Lt(){wn.start()}let wn=new sp;wn.setAnimationLoop(tn),typeof self!="undefined"&&wn.setContext(self),this.setAnimationLoop=function(w){It=w,lt.setAnimationLoop(w),w===null?wn.stop():wn.start()},lt.addEventListener("sessionstart",Tn),lt.addEventListener("sessionend",Lt),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,R),m=We.get(w,v.length),m.init(),v.push(m),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),$.setFromProjectionMatrix(Ie),Re=this.localClippingEnabled,he=nt.init(this.clippingPlanes,Re),x=Le.get(w,d.length),x.init(),d.push(x),Pi(w,k,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(te,ee),this.info.render.frame++,he===!0&&nt.beginShadows();let Y=m.state.shadowsArray;if(de.render(Y,w,k),he===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Et.render(x,w),m.setupLights(y._useLegacyLights),k.isArrayCamera){let J=k.cameras;for(let q=0,Pe=J.length;q<Pe;q++){let ke=J[q];Qu(x,w,ke,ke.viewport)}}else Qu(x,w,k);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,k),st.resetDefaultState(),z=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Pi(w,k,Y,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){J&&je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let ke=ue.update(w),qe=w.material;qe.visible&&x.push(w,ke,qe,Y,je.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let ke=ue.update(w),qe=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),je.copy(w.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),je.copy(ke.boundingSphere.center)),je.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(qe)){let Je=ke.groups;for(let at=0,et=Je.length;at<et;at++){let it=Je[at],Yt=qe[it.materialIndex];Yt&&Yt.visible&&x.push(w,ke,Yt,Y,je.z,it)}}else qe.visible&&x.push(w,ke,qe,Y,je.z,null)}}let Pe=w.children;for(let ke=0,qe=Pe.length;ke<qe;ke++)Pi(Pe[ke],k,Y,J)}function Qu(w,k,Y,J){let q=w.opaque,Pe=w.transmissive,ke=w.transparent;m.setupLightsView(Y),he===!0&&nt.setGlobalState(y.clippingPlanes,Y),Pe.length>0&&sm(q,Pe,k,Y),J&&ie.viewport(S.copy(J)),q.length>0&&Eo(q,k,Y),Pe.length>0&&Eo(Pe,k,Y),ke.length>0&&Eo(ke,k,Y),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function sm(w,k,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Pe=ge.isWebGL2;Be===null&&(Be=new Pn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?yi:Es,minFilter:Ua,samples:Pe?4:0})),y.getDrawingBufferSize(Ye),Pe?Be.setSize(Ye.x,Ye.y):Be.setSize(cl(Ye.x),cl(Ye.y));let ke=y.getRenderTarget();y.setRenderTarget(Be),y.getClearColor(Z),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let qe=y.toneMapping;y.toneMapping=Ms,Eo(w,Y,J),T.updateMultisampleRenderTarget(Be),T.updateRenderTargetMipmap(Be);let Je=!1;for(let at=0,et=k.length;at<et;at++){let it=k[at],Yt=it.object,kn=it.geometry,nn=it.material,Gi=it.group;if(nn.side===Mn&&Yt.layers.test(J.layers)){let Ht=nn.side;nn.side=rn,nn.needsUpdate=!0,ju(Yt,Y,J,kn,nn,Gi),nn.side=Ht,nn.needsUpdate=!0,Je=!0}}Je===!0&&(T.updateMultisampleRenderTarget(Be),T.updateRenderTargetMipmap(Be)),y.setRenderTarget(ke),y.setClearColor(Z,L),y.toneMapping=qe}function Eo(w,k,Y){let J=k.isScene===!0?k.overrideMaterial:null;for(let q=0,Pe=w.length;q<Pe;q++){let ke=w[q],qe=ke.object,Je=ke.geometry,at=J===null?ke.material:J,et=ke.group;qe.layers.test(Y.layers)&&ju(qe,k,Y,Je,at,et)}}function ju(w,k,Y,J,q,Pe){w.onBeforeRender(y,k,Y,J,q,Pe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(y,k,Y,J,w,Pe),q.transparent===!0&&q.side===Mn&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,y.renderBufferDirect(Y,k,J,q,w,Pe),q.side=Ss,q.needsUpdate=!0,y.renderBufferDirect(Y,k,J,q,w,Pe),q.side=Mn):y.renderBufferDirect(Y,k,J,q,w,Pe),w.onAfterRender(y,k,Y,J,q,Pe)}function So(w,k,Y){k.isScene!==!0&&(k=ze);let J=Ce.get(w),q=m.state.lights,Pe=m.state.shadowsArray,ke=q.state.version,qe=Fe.getParameters(w,q.state,Pe,k,Y),Je=Fe.getProgramCacheKey(qe),at=J.programs;J.environment=w.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||J.environment),at===void 0&&(w.addEventListener("dispose",Ae),at=new Map,J.programs=at);let et=at.get(Je);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===ke)return tf(w,qe),et}else qe.uniforms=Fe.getUniforms(w),w.onBuild(Y,qe,y),w.onBeforeCompile(qe,y),et=Fe.acquireProgram(qe,Je),at.set(Je,et),J.uniforms=qe.uniforms;let it=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(it.clippingPlanes=nt.uniform),tf(w,qe),J.needsLights=om(w),J.lightsStateVersion=ke,J.needsLights&&(it.ambientLightColor.value=q.state.ambient,it.lightProbe.value=q.state.probe,it.directionalLights.value=q.state.directional,it.directionalLightShadows.value=q.state.directionalShadow,it.spotLights.value=q.state.spot,it.spotLightShadows.value=q.state.spotShadow,it.rectAreaLights.value=q.state.rectArea,it.ltc_1.value=q.state.rectAreaLTC1,it.ltc_2.value=q.state.rectAreaLTC2,it.pointLights.value=q.state.point,it.pointLightShadows.value=q.state.pointShadow,it.hemisphereLights.value=q.state.hemi,it.directionalShadowMap.value=q.state.directionalShadowMap,it.directionalShadowMatrix.value=q.state.directionalShadowMatrix,it.spotShadowMap.value=q.state.spotShadowMap,it.spotLightMatrix.value=q.state.spotLightMatrix,it.spotLightMap.value=q.state.spotLightMap,it.pointShadowMap.value=q.state.pointShadowMap,it.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=et,J.uniformsList=null,et}function ef(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function tf(w,k){let Y=Ce.get(w);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function rm(w,k,Y,J,q){k.isScene!==!0&&(k=ze),T.resetTextureUnits();let Pe=k.fog,ke=J.isMeshStandardMaterial?k.environment:null,qe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ki,Je=(J.isMeshStandardMaterial?V:E).get(J.envMap||ke),at=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),it=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,kn=!!Y.morphAttributes.color,nn=Ms;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Gi=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ht=Gi!==void 0?Gi.length:0,ct=Ce.get(J),Ec=m.state.lights;if(he===!0&&(Re===!0||w!==M)){let ei=w===M&&J.id===z;nt.setState(J,w,ei)}let qt=!1;J.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Ec.state.version||ct.outputColorSpace!==qe||q.isBatchedMesh&&ct.batching===!1||!q.isBatchedMesh&&ct.batching===!0||q.isInstancedMesh&&ct.instancing===!1||!q.isInstancedMesh&&ct.instancing===!0||q.isSkinnedMesh&&ct.skinning===!1||!q.isSkinnedMesh&&ct.skinning===!0||q.isInstancedMesh&&ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ct.instancingColor===!1&&q.instanceColor!==null||ct.envMap!==Je||J.fog===!0&&ct.fog!==Pe||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==nt.numPlanes||ct.numIntersection!==nt.numIntersection)||ct.vertexAlphas!==at||ct.vertexTangents!==et||ct.morphTargets!==it||ct.morphNormals!==Yt||ct.morphColors!==kn||ct.toneMapping!==nn||ge.isWebGL2===!0&&ct.morphTargetsCount!==Ht)&&(qt=!0):(qt=!0,ct.__version=J.version);let Gs=ct.currentProgram;qt===!0&&(Gs=So(J,k,q));let nf=!1,_a=!1,Sc=!1,xn=Gs.getUniforms(),Vs=ct.uniforms;if(ie.useProgram(Gs.program)&&(nf=!0,_a=!0,Sc=!0),J.id!==z&&(z=J.id,_a=!0),nf||M!==w){xn.setValue(N,"projectionMatrix",w.projectionMatrix),xn.setValue(N,"viewMatrix",w.matrixWorldInverse);let ei=xn.map.cameraPosition;ei!==void 0&&ei.setValue(N,je.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&xn.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xn.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,_a=!0,Sc=!0)}if(q.isSkinnedMesh){xn.setOptional(N,q,"bindMatrix"),xn.setOptional(N,q,"bindMatrixInverse");let ei=q.skeleton;ei&&(ge.floatVertexTextures?(ei.boneTexture===null&&ei.computeBoneTexture(),xn.setValue(N,"boneTexture",ei.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(xn.setOptional(N,q,"batchingTexture"),xn.setValue(N,"batchingTexture",q._matricesTexture,T));let bc=Y.morphAttributes;if((bc.position!==void 0||bc.normal!==void 0||bc.color!==void 0&&ge.isWebGL2===!0)&&pt.update(q,Y,Gs),(_a||ct.receiveShadow!==q.receiveShadow)&&(ct.receiveShadow=q.receiveShadow,xn.setValue(N,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Vs.envMap.value=Je,Vs.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),_a&&(xn.setValue(N,"toneMappingExposure",y.toneMappingExposure),ct.needsLights&&am(Vs,Sc),Pe&&J.fog===!0&&Te.refreshFogUniforms(Vs,Pe),Te.refreshMaterialUniforms(Vs,J,j,G,Be),Xr.upload(N,ef(ct),Vs,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Xr.upload(N,ef(ct),Vs,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xn.setValue(N,"center",q.center),xn.setValue(N,"modelViewMatrix",q.modelViewMatrix),xn.setValue(N,"normalMatrix",q.normalMatrix),xn.setValue(N,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ei=J.uniformsGroups;for(let Tc=0,lm=ei.length;Tc<lm;Tc++)if(ge.isWebGL2){let sf=ei[Tc];wt.update(sf,Gs),wt.bind(sf,Gs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gs}function am(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function om(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,k,Y){Ce.get(w.texture).__webglTexture=k,Ce.get(w.depthTexture).__webglTexture=Y;let J=Ce.get(w);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,k){let Y=Ce.get(w);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Y=0){R=w,P=k,A=Y;let J=!0,q=null,Pe=!1,ke=!1;if(w){let Je=Ce.get(w);Je.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(N.FRAMEBUFFER,null),J=!1):Je.__webglFramebuffer===void 0?T.setupRenderTarget(w):Je.__hasExternalTextures&&T.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);let at=w.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ke=!0);let et=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[k])?q=et[k][Y]:q=et[k],Pe=!0):ge.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?q=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[Y]:q=et,S.copy(w.viewport),U.copy(w.scissor),H=w.scissorTest}else S.copy(ce).multiplyScalar(j).floor(),U.copy(le).multiplyScalar(j).floor(),H=Se;if(ie.bindFramebuffer(N.FRAMEBUFFER,q)&&ge.drawBuffers&&J&&ie.drawBuffers(w,q),ie.viewport(S),ie.scissor(U),ie.setScissorTest(H),Pe){let Je=Ce.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Je.__webglTexture,Y)}else if(ke){let Je=Ce.get(w.texture),at=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Y||0,at)}z=-1},this.readRenderTargetPixels=function(w,k,Y,J,q,Pe,ke){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe){ie.bindFramebuffer(N.FRAMEBUFFER,qe);try{let Je=w.texture,at=Je.format,et=Je.type;if(at!==xi&&Ue.convert(at)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let it=et===yi&&(re.has("EXT_color_buffer_half_float")||ge.isWebGL2&&re.has("EXT_color_buffer_float"));if(et!==Es&&Ue.convert(et)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===vs&&(ge.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!it){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&Y>=0&&Y<=w.height-q&&N.readPixels(k,Y,J,q,Ue.convert(at),Ue.convert(et),Pe)}finally{let Je=R!==null?Ce.get(R).__webglFramebuffer:null;ie.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(w,k,Y=0){let J=Math.pow(2,-Y),q=Math.floor(k.image.width*J),Pe=Math.floor(k.image.height*J);T.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,w.x,w.y,q,Pe),ie.unbindTexture()},this.copyTextureToTexture=function(w,k,Y,J=0){let q=k.image.width,Pe=k.image.height,ke=Ue.convert(Y.format),qe=Ue.convert(Y.type);T.setTexture2D(Y,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment),k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,q,Pe,ke,qe,k.image.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,w.x,w.y,k.mipmaps[0].width,k.mipmaps[0].height,ke,k.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,ke,qe,k.image),J===0&&Y.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(w,k,Y,J,q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pe=w.max.x-w.min.x+1,ke=w.max.y-w.min.y+1,qe=w.max.z-w.min.z+1,Je=Ue.convert(J.format),at=Ue.convert(J.type),et;if(J.isData3DTexture)T.setTexture3D(J,0),et=N.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)T.setTexture2DArray(J,0),et=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let it=N.getParameter(N.UNPACK_ROW_LENGTH),Yt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),kn=N.getParameter(N.UNPACK_SKIP_PIXELS),nn=N.getParameter(N.UNPACK_SKIP_ROWS),Gi=N.getParameter(N.UNPACK_SKIP_IMAGES),Ht=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,w.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,w.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,w.min.z),Y.isDataTexture||Y.isData3DTexture?N.texSubImage3D(et,q,k.x,k.y,k.z,Pe,ke,qe,Je,at,Ht.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(et,q,k.x,k.y,k.z,Pe,ke,qe,Je,Ht.data)):N.texSubImage3D(et,q,k.x,k.y,k.z,Pe,ke,qe,Je,at,Ht),N.pixelStorei(N.UNPACK_ROW_LENGTH,it),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kn),N.pixelStorei(N.UNPACK_SKIP_ROWS,nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gi),q===0&&J.generateMipmaps&&N.generateMipmap(et),ie.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ie.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,ie.reset(),st.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===au?"display-p3":"srgb",t.unpackColorSpace=St.workingColorSpace===Bl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?er:Qd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===er?Jt:Ki}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ph=class extends za{};Ph.prototype.isWebGL1Renderer=!0;var Ml=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},El=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new I,Ha=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ka=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,ba=new I,Fr=new I,Br=new I,zr=new oe,Ta=new oe,hp=new Gt,qo=new I,wa=new I,Yo=new I,Td=new oe,th=new oe,wd=new oe,Sl=class extends an{constructor(e=new ka){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new El(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Ha(i,3,0,!1)),Or.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=Or,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Br.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Zo(qo.set(-.5,-.5,0),Br,a,Fr,r,s),Zo(wa.set(.5,-.5,0),Br,a,Fr,r,s),Zo(Yo.set(.5,.5,0),Br,a,Fr,r,s),Td.set(0,0),th.set(1,0),wd.set(1,1);let o=e.ray.intersectTriangle(qo,wa,Yo,!1,ba);if(o===null&&(Zo(wa.set(-.5,.5,0),Br,a,Fr,r,s),th.set(0,1),o=e.ray.intersectTriangle(qo,Yo,wa,!1,ba),o===null))return;let l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:Ks.getInterpolation(ba,qo,wa,Yo,Td,th,wd,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zo(n,e,t,i,r,s){zr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ta.x=s*zr.x-r*zr.y,Ta.y=r*zr.x+s*zr.y):Ta.copy(zr),n.copy(e),n.x+=Ta.x,n.y+=Ta.y,n.applyMatrix4(hp)}var Ga=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ad=new I,Rd=new I,Cd=new Gt,nh=new Fa,Jo=new ir,Ih=class extends an{constructor(e=new Ut,t=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ad.fromBufferAttribute(t,r-1),Rd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ad.distanceTo(Rd);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;Cd.copy(r).invert(),nh.copy(e.ray).applyMatrix4(Cd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,f=new I,h=new I,u=new I,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){let P=g.getX(y),A=g.getX(y+1);if(c.fromBufferAttribute(m,P),f.fromBufferAttribute(m,A),nh.distanceSqToSegment(c,f,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(u);z<e.near||z>e.far||t.push({distance:z,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){if(c.fromBufferAttribute(m,y),f.fromBufferAttribute(m,y+1),nh.distanceSqToSegment(c,f,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},Pd=new I,Id=new I,bl=class extends Ih{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Pd.fromBufferAttribute(t,r),Id.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pd.distanceTo(Id);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ld=new Gt,Lh=new Fa,$o=new ir,Ko=new I,Va=class extends an{constructor(e=new Ut,t=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,e.ray.intersectsSphere($o)===!1)return;Ld.copy(r).invert(),Lh.copy(e.ray).applyMatrix4(Ld);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);Ko.fromBufferAttribute(h,m),Dd(Ko,m,l,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,x=p;g<x;g++)Ko.fromBufferAttribute(h,g),Dd(Ko,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Dd(n,e,t,i,r,s,a){let o=Lh.distanceSqToPoint(n);if(o<t){let l=new I;Lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Tl=class extends si{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],u=i[r+1]-f,p=(a-f)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new oe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],s=[],a=[],o=new I,l=new Gt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Qt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wa=class extends ri{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*h+this.aX,c=u*h+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dh=class extends Wa{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,h){let u=(a-s)/c-(o-s)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,p*=f,r(a,o,u,p)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Qo=new I,ih=new cu,sh=new cu,rh=new cu,Nh=class extends ri{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(Qo.subVectors(r[0],r[1]).add(r[0]),c=Qo);let h=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Qo.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ih.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,g,x,m),sh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,g,x,m),rh.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),sh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),rh.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(ih.calc(l),sh.calc(l),rh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function lv(n,e){let t=1-n;return t*t*e}function cv(n,e){return 2*(1-n)*n*e}function hv(n,e){return n*n*e}function La(n,e,t,i){return lv(n,e)+cv(n,t)+hv(n,i)}function uv(n,e){let t=1-n;return t*t*t*e}function fv(n,e){let t=1-n;return 3*t*t*n*e}function dv(n,e){return 3*(1-n)*n*n*e}function pv(n,e){return n*n*n*e}function Da(n,e,t,i,r){return uv(n,e)+fv(n,t)+dv(n,i)+pv(n,r)}var wl=class extends ri{constructor(e=new oe,t=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Da(e,r.x,s.x,a.x,o.x),Da(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uh=class extends ri{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Da(e,r.x,s.x,a.x,o.x),Da(e,r.y,s.y,a.y,o.y),Da(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends ri{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oh=class extends ri{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends ri{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(La(e,r.x,s.x,a.x),La(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fh=class extends ri{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(La(e,r.x,s.x,a.x),La(e,r.y,s.y,a.y),La(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Nd(o,l.x,c.x,f.x,h.x),Nd(o,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Dh,CatmullRomCurve3:Nh,CubicBezierCurve:wl,CubicBezierCurve3:Uh,EllipseCurve:Wa,LineCurve:Al,LineCurve3:Oh,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Fh,SplineCurve:Cl}),zh=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Bh[r.type]().fromJSON(r))}return this}},Xa=class extends zh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Al(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Rl(this.currentPoint.clone(),new oe(e,t),new oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new wl(this.currentPoint.clone(),new oe(e,t),new oe(i,r),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Wa(e,t,i,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pl=class n extends Ut{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Qt(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],f=1/t,h=new I,u=new oe,p=new I,g=new I,x=new I,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=i+v*f*r,b=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*P,a.push(h.x,h.y,h.z),u.x=v/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=l[3*A+0]*b,z=l[3*A+1],M=l[3*A+0]*P;c.push(R,z,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,P=b,A=b+e.length,R=b+e.length+1,z=b+1;s.push(P,A,z),s.push(R,z,A)}this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Qi=class n extends Pl{constructor(e=1,t=1,i=4,r=8){let s=new Xa;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Il=class n extends Ut{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,f=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wn=class n extends Ut{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],h=[],u=[],p=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(p,2));function v(){let b=new I,P=new I,A=0,R=(t-e)/i;for(let z=0;z<=s;z++){let M=[],S=z/s,U=S*(t-e)+e;for(let H=0;H<=r;H++){let Z=H/r,L=Z*l+o,B=Math.sin(L),G=Math.cos(L);P.x=U*B,P.y=-S*i+m,P.z=U*G,h.push(P.x,P.y,P.z),b.set(B,R,G).normalize(),u.push(b.x,b.y,b.z),p.push(Z,1-S),M.push(g++)}x.push(M)}for(let z=0;z<r;z++)for(let M=0;M<s;M++){let S=x[M][z],U=x[M+1][z],H=x[M+1][z+1],Z=x[M][z+1];f.push(S,U,Z),f.push(U,H,Z),A+=6}c.addGroup(d,A,0),d+=A}function y(b){let P=g,A=new oe,R=new I,z=0,M=b===!0?e:t,S=b===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let H=0;H<=r;H++){let L=H/r*l+o,B=Math.cos(L),G=Math.sin(L);R.x=M*G,R.y=m*S,R.z=M*B,h.push(R.x,R.y,R.z),u.push(0,S,0),A.x=B*.5+.5,A.y=G*.5*S+.5,p.push(A.x,A.y),g++}for(let H=0;H<r;H++){let Z=P+H,L=U+H;b===!0?f.push(L,L+1,Z):f.push(L+1,L,Z),z+=3}c.addGroup(d,z,b===!0?1:2),d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ji=class n extends Wn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class n extends Ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),f(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,b=new I,P=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],P),l(y,b,P,v)}function l(v,y,b,P){let A=P+1,R=[];for(let z=0;z<=A;z++){R[z]=[];let M=v.clone().lerp(b,z/A),S=y.clone().lerp(b,z/A),U=A-z;for(let H=0;H<=U;H++)H===0&&z===A?R[z][H]=M:R[z][H]=M.clone().lerp(S,H/U)}for(let z=0;z<A;z++)for(let M=0;M<2*(A-z)-1;M++){let S=Math.floor(M/2);M%2===0?(u(R[z][S+1]),u(R[z+1][S]),u(R[z][S])):(u(R[z][S+1]),u(R[z+1][S+1]),u(R[z+1][S]))}}function c(v){let y=new I;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(v),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function f(){let v=new I;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let b=m(v)/2/Math.PI+.5,P=d(v)/Math.PI+.5;a.push(b,1-P)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],P=a[v+4],A=Math.max(y,b,P),R=Math.min(y,b,P);A>.9&&R<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new I,y=new I,b=new I,P=new I,A=new oe,R=new oe,z=new oe;for(let M=0,S=0;M<s.length;M+=9,S+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),A.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),z.set(a[S+4],a[S+5]),P.copy(v).add(y).add(b).divideScalar(3);let U=m(P);x(A,S+0,v,U),x(R,S+2,y,U),x(z,S+4,b,U)}}function x(v,y,b,P){P<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var As=class extends Xa{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Xa().fromJSON(r))}return this}},mv={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=up(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,f,h,u,p;if(i&&(s=vv(n,e,s,t)),n.length>80*t){o=c=n[0],l=f=n[1];for(let g=t;g<r;g+=t)h=n[g],u=n[g+1],h<o&&(o=h),u<l&&(l=u),h>c&&(c=h),u>f&&(f=u);p=Math.max(c-o,f-l),p=p!==0?32767/p:0}return Ya(s,a,t,o,l,p,0),a}};function up(n,e,t,i,r){let s,a;if(r===Iv(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Ud(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Ud(s,n[s],n[s+1],a);return a&&kl(a,a.next)&&(Ja(a),a=a.next),a}function sr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(kl(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ya(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Tv(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?xv(n,i,r,s):gv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ja(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=yv(sr(n),e,t),Ya(n,e,t,i,r,s,2)):a===2&&_v(n,e,t,i,r,s):Ya(sr(n),e,t,i,r,s,1);break}}}function gv(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=p&&Gr(r,o,s,l,a,c,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(kt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,f=r.y,h=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=f<h?f<u?f:u:h<u?h:u,x=o>l?o>c?o:c:l>c?l:c,m=f>h?f>u?f:u:h>u?h:u,d=Hh(p,g,e,t,i),v=Hh(x,m,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=d&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Gr(o,f,l,h,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Gr(o,f,l,h,c,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Gr(o,f,l,h,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Gr(o,f,l,h,c,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yv(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!kl(r,s)&&fp(r,i,i.next,s)&&Za(r,s)&&Za(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ja(i),Ja(i.next),i=n=s),i=i.next}while(i!==n);return sr(i)}function _v(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rv(a,o)){let l=dp(a,o);a=sr(a,a.next),l=sr(l,l.next),Ya(a,e,t,i,r,s,0),Ya(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function vv(n,e,t,i){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=up(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Av(c));for(r.sort(Mv),s=0;s<r.length;s++)t=Ev(r[s],t);return t}function Mv(n,e){return n.x-e.x}function Ev(n,e){let t=Sv(n,e);if(!t)return e;let i=dp(t,n);return sr(i,i.next),sr(t,t.next)}function Sv(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,f=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Gr(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Za(t,n)&&(h<f||h===f&&(t.x>r.x||t.x===r.x&&bv(r,t)))&&(r=t,f=h)),t=t.next;while(t!==o);return r}function bv(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function Tv(n,e,t,i){let r=n;do r.z===0&&(r.z=Hh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,wv(r)}function wv(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Hh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Av(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gr(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Rv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cv(n,e)&&(Za(n,e)&&Za(e,n)&&Pv(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||kl(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function kl(n,e){return n.x===e.x&&n.y===e.y}function fp(n,e,t,i){let r=el(kt(n,e,t)),s=el(kt(n,e,i)),a=el(kt(t,i,n)),o=el(kt(t,i,e));return!!(r!==s&&a!==o||r===0&&jo(n,t,e)||s===0&&jo(n,i,e)||a===0&&jo(t,n,i)||o===0&&jo(t,e,i))}function jo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function el(n){return n>0?1:n<0?-1:0}function Cv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Za(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function Pv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dp(n,e){let t=new kh(n.i,n.x,n.y),i=new kh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ud(n,e,t,i){let r=new kh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Iv(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Na=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Od(e),Fd(i,e);let a=e.length;t.forEach(Od);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Fd(i,t[l]);let o=mv.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Od(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var rr=class n extends Ut{constructor(e=new As([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Lv,y,b=!1,P,A,R,z;d&&(y=d.getSpacedPoints(f),b=!0,u=!1,P=d.computeFrenetFrames(f,!1),A=new I,R=new I,z=new I),u||(m=0,p=0,g=0,x=0);let M=o.extractPoints(c),S=M.shape,U=M.holes;if(!Na.isClockWise(S)){S=S.reverse();for(let N=0,_e=U.length;N<_e;N++){let re=U[N];Na.isClockWise(re)&&(U[N]=re.reverse())}}let Z=Na.triangulateShape(S,U),L=S;for(let N=0,_e=U.length;N<_e;N++){let re=U[N];S=S.concat(re)}function B(N,_e,re){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(_e,re)}let G=S.length,j=Z.length;function te(N,_e,re){let ge,ie,Ge,Ce=N.x-_e.x,T=N.y-_e.y,E=re.x-N.x,V=re.y-N.y,pe=Ce*Ce+T*T,fe=Ce*V-T*E;if(Math.abs(fe)>Number.EPSILON){let ue=Math.sqrt(pe),Fe=Math.sqrt(E*E+V*V),Te=_e.x-T/ue,Le=_e.y+Ce/ue,We=re.x-V/Fe,nt=re.y+E/Fe,de=((We-Te)*V-(nt-Le)*E)/(Ce*V-T*E);ge=Te+Ce*de-N.x,ie=Le+T*de-N.y;let Et=ge*ge+ie*ie;if(Et<=2)return new oe(ge,ie);Ge=Math.sqrt(Et/2)}else{let ue=!1;Ce>Number.EPSILON?E>Number.EPSILON&&(ue=!0):Ce<-Number.EPSILON?E<-Number.EPSILON&&(ue=!0):Math.sign(T)===Math.sign(V)&&(ue=!0),ue?(ge=-T,ie=Ce,Ge=Math.sqrt(pe)):(ge=Ce,ie=T,Ge=Math.sqrt(pe/2))}return new oe(ge/Ge,ie/Ge)}let ee=[];for(let N=0,_e=L.length,re=_e-1,ge=N+1;N<_e;N++,re++,ge++)re===_e&&(re=0),ge===_e&&(ge=0),ee[N]=te(L[N],L[re],L[ge]);let ce=[],le,Se=ee.concat();for(let N=0,_e=U.length;N<_e;N++){let re=U[N];le=[];for(let ge=0,ie=re.length,Ge=ie-1,Ce=ge+1;ge<ie;ge++,Ge++,Ce++)Ge===ie&&(Ge=0),Ce===ie&&(Ce=0),le[ge]=te(re[ge],re[Ge],re[Ce]);ce.push(le),Se=Se.concat(le)}for(let N=0;N<m;N++){let _e=N/m,re=p*Math.cos(_e*Math.PI/2),ge=g*Math.sin(_e*Math.PI/2)+x;for(let ie=0,Ge=L.length;ie<Ge;ie++){let Ce=B(L[ie],ee[ie],ge);Ie(Ce.x,Ce.y,-re)}for(let ie=0,Ge=U.length;ie<Ge;ie++){let Ce=U[ie];le=ce[ie];for(let T=0,E=Ce.length;T<E;T++){let V=B(Ce[T],le[T],ge);Ie(V.x,V.y,-re)}}}let $=g+x;for(let N=0;N<G;N++){let _e=u?B(S[N],Se[N],$):S[N];b?(R.copy(P.normals[0]).multiplyScalar(_e.x),A.copy(P.binormals[0]).multiplyScalar(_e.y),z.copy(y[0]).add(R).add(A),Ie(z.x,z.y,z.z)):Ie(_e.x,_e.y,0)}for(let N=1;N<=f;N++)for(let _e=0;_e<G;_e++){let re=u?B(S[_e],Se[_e],$):S[_e];b?(R.copy(P.normals[N]).multiplyScalar(re.x),A.copy(P.binormals[N]).multiplyScalar(re.y),z.copy(y[N]).add(R).add(A),Ie(z.x,z.y,z.z)):Ie(re.x,re.y,h/f*N)}for(let N=m-1;N>=0;N--){let _e=N/m,re=p*Math.cos(_e*Math.PI/2),ge=g*Math.sin(_e*Math.PI/2)+x;for(let ie=0,Ge=L.length;ie<Ge;ie++){let Ce=B(L[ie],ee[ie],ge);Ie(Ce.x,Ce.y,h+re)}for(let ie=0,Ge=U.length;ie<Ge;ie++){let Ce=U[ie];le=ce[ie];for(let T=0,E=Ce.length;T<E;T++){let V=B(Ce[T],le[T],ge);b?Ie(V.x,V.y+y[f-1].y,y[f-1].x+re):Ie(V.x,V.y,h+re)}}}he(),Re();function he(){let N=r.length/3;if(u){let _e=0,re=G*_e;for(let ge=0;ge<j;ge++){let ie=Z[ge];Ye(ie[2]+re,ie[1]+re,ie[0]+re)}_e=f+m*2,re=G*_e;for(let ge=0;ge<j;ge++){let ie=Z[ge];Ye(ie[0]+re,ie[1]+re,ie[2]+re)}}else{for(let _e=0;_e<j;_e++){let re=Z[_e];Ye(re[2],re[1],re[0])}for(let _e=0;_e<j;_e++){let re=Z[_e];Ye(re[0]+G*f,re[1]+G*f,re[2]+G*f)}}i.addGroup(N,r.length/3-N,0)}function Re(){let N=r.length/3,_e=0;Be(L,_e),_e+=L.length;for(let re=0,ge=U.length;re<ge;re++){let ie=U[re];Be(ie,_e),_e+=ie.length}i.addGroup(N,r.length/3-N,1)}function Be(N,_e){let re=N.length;for(;--re>=0;){let ge=re,ie=re-1;ie<0&&(ie=N.length-1);for(let Ge=0,Ce=f+m*2;Ge<Ce;Ge++){let T=G*Ge,E=G*(Ge+1),V=_e+ge+T,pe=_e+ie+T,fe=_e+ie+E,ue=_e+ge+E;je(V,pe,fe,ue)}}}function Ie(N,_e,re){l.push(N),l.push(_e),l.push(re)}function Ye(N,_e,re){ze(N),ze(_e),ze(re);let ge=r.length/3,ie=v.generateTopUV(i,r,ge-3,ge-2,ge-1);Ke(ie[0]),Ke(ie[1]),Ke(ie[2])}function je(N,_e,re,ge){ze(N),ze(_e),ze(ge),ze(_e),ze(re),ze(ge);let ie=r.length/3,Ge=v.generateSideWallUV(i,r,ie-6,ie-3,ie-2,ie-1);Ke(Ge[0]),Ke(Ge[1]),Ke(Ge[3]),Ke(Ge[1]),Ke(Ge[2]),Ke(Ge[3])}function ze(N){r.push(l[N*3+0]),r.push(l[N*3+1]),r.push(l[N*3+2])}function Ke(N){s.push(N.x),s.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Dv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Bh[r.type]().fromJSON(r)),new n(i,e.options)}},Lv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],f=e[r*3+1];return[new oe(s,a),new oe(o,l),new oe(c,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-h),new oe(u,1-g),new oe(x,1-d)]:[new oe(o,1-l),new oe(f,1-h),new oe(p,1-g),new oe(m,1-d)]}};function Dv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class n extends qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ai=class n extends qa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rs=class n extends Ut{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],f=[],h=e,u=(t-e)/r,p=new I,g=new oe;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let d=s+m/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}h+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,b=v+i+1,P=v+i+2,A=v+1;o.push(y,b,A),o.push(b,P,A)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vt=class n extends Ut{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new I,u=new I,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,b=0;d===0&&a===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let A=P/t;h.x=-e*Math.cos(r+A*s)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(r+A*s)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(A+b,1-y),v.push(c++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let y=f[d][v+1],b=f[d][v],P=f[d+1][v],A=f[d+1][v+1];(d!==0||a>0)&&p.push(y,b,A),(d!==i-1||l<Math.PI)&&p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ll=class n extends qa{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},on=class n extends Ut{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],f=new I,h=new I,u=new I;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,v=(r+1)*p+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_i=class extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function tl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ea=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gh=class extends ea{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ff:s=e,o=2*t-i;break;case Bf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ff:a=e,l=2*i-t;break;case Bf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let P=0;P!==o;++P)s[P]=d*a[f+P]+v*a[c+P]+y*a[l+P]+b*a[h+P];return s}},Vh=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),h=1-f;for(let u=0;u!==o;++u)s[u]=a[c+u]*h+a[l+u]*f;return s}},Wh=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case il:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Nv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=sl;var ar=class extends vi{};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=il;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends vi{};Xh.prototype.ValueTypeName="color";var qh=class extends vi{};qh.prototype.ValueTypeName="number";var Yh=class extends ea{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Ts.slerpFlat(s,0,a,c-o,a,c,l);return s}},$a=class extends vi{InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.DefaultInterpolation=sl;$a.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends vi{};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=il;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends vi{};Zh.prototype.ValueTypeName="vector";var Jh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},Uv=new Jh,$h=class{constructor(e){this.manager=e!==void 0?e:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$h.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Nl=class extends Ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new Gt,Bd=new I,zd=new I,Ul=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hd=new Gt,Aa=new I,oh=new I,Kh=class extends Ul{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Aa),oh.copy(i.position),oh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(oh),i.updateMatrixWorld(),r.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd)}},lr=class extends Ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qh=class extends Ul{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ol=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=kd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function kd(){return(typeof performance=="undefined"?Date:performance).now()}var hu="\\[\\]\\.:\\/",Ov=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Fv="[^"+hu.replace("\\.","")+"]",Bv=/((?:WC+[\/:])*)/.source.replace("WC",uu),zv=/(WCOD+)?/.source.replace("WCOD",Fv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Gv=new RegExp("^"+Bv+zv+Hv+kv+"$"),Vv=["material","materials","bones","map"],jh=class{constructor(e,t,i){let r=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(e){let t=Gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Vv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=jh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eu);var Gl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xv=new $r(-1,1,1,-1,0,1),fu=class extends Ut{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}},qv=new fu,Ps=class{constructor(e){this._mesh=new Q(qv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vl=class extends Xn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cs.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ps(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var eo=class extends Xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Wl=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Xl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(Gl),this.copyPass.material.blending=Di,this.clock=new Ol}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}eo!==void 0&&(a instanceof eo?i=!0:a instanceof Wl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ql=class extends Xn{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var pp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ia=class n extends Xn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(s,a,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Pn(s,a,{type:yi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Pn(s,a,{type:yi});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}let o=pp;this.highPassUniforms=Cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Gl;this.copyUniforms=Cs.clone(f.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Un,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new oe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};ia.BlurDirectionX=new oe(1,0);ia.BlurDirectionY=new oe(0,1);var mp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yl=class extends Xn{constructor(){super();let e=mp;this.uniforms=Cs.clone(e.uniforms),this.material=new Dl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zl=class extends Qr{constructor(e=null){super();let t=new En;t.deleteAttribute("uv");let i=new ft({side:rn}),r=new ft,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new lr(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Q(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Q(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Q(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let f=new Q(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let h=new Q(t,r);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let u=new Q(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new Q(t,r);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new Q(t,sa(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Q(t,sa(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new Q(t,sa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let d=new Q(t,sa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let v=new Q(t,sa(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new Q(t,sa(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function sa(n){let e=new ot;return e.color.setScalar(n),e}function du(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},c={},f=[],h=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,y=o.length;v<y;v++){let b=o[v],P=n.attributes[b];l[b]=new Dt(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let A=n.morphAttributes[b];A&&(c[b]=new Dt(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let p=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=p*x;for(let v=0;v<s;v++){let y=i?i.getX(v):v,b="";for(let P=0,A=o.length;P<A;P++){let R=o[P],z=n.getAttribute(R),M=z.itemSize;for(let S=0;S<M;S++)b+=`${~~(z[h[S]](y)*x+m)},`}if(b in t)f.push(t[b]);else{for(let P=0,A=o.length;P<A;P++){let R=o[P],z=n.getAttribute(R),M=n.morphAttributes[R],S=z.itemSize,U=l[R],H=c[R];for(let Z=0;Z<S;Z++){let L=h[Z],B=u[Z];if(U[B](a,z[L](y)),M)for(let G=0,j=M.length;G<j;G++)H[G][B](a,M[G][L](y))}}t[b]=a,f.push(a),a++}}let d=n.clone();for(let v in n.attributes){let y=l[v];if(d.setAttribute(v,new Dt(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),v in c)for(let b=0;b<c[v].length;b++){let P=c[v][b];d.morphAttributes[v][b]=new Dt(P.array.slice(0,a*P.itemSize),P.itemSize,P.normalized)}}return d.setIndex(f),d}var zs={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},ls=zs.get("lang",0);ls>=0&&ls<=2||(ls=0);document.documentElement.lang=["es","en","zh"][ls];var gp={"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y chatarra":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y jefes distintos":["New scenery, enemies and bosses","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u9996\u9886"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},se=n=>ls&&gp[n]?gp[n][ls-1]:n,He=(n,...e)=>se(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),Eu="ui-monospace,Menlo,Consolas,monospace",cn=null;function Pp(){if(!cn)try{cn=new(window.AudioContext||window.webkitAudioContext)}catch{}cn&&cn.state==="suspended"&&cn.resume()}function Rt(n,e,t,i,r){if(!cn)return;let s=cn.currentTime,a=cn.createOscillator(),o=cn.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(cn.destination),a.start(s),a.stop(s+e)}function Bi(n){if(!cn)return;let e=cn.currentTime,t=cn.sampleRate*.35|0,i=cn.createBuffer(1,t,cn.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=cn.createBufferSource(),a=cn.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(cn.destination),s.start(e)}var $l=1,xt=()=>($l=$l*16807%2147483647,($l-1)/2147483646),X=(n,e)=>n+(e-n)*xt(),$e=(n,e,t)=>n<e?e:n>t?t:n,W={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},be=11,bn=12,hr=22,gt=150,gr=-3,co=40,ro=-2.6,yt=-19,_t=2.1,Ls=0,xp=0,Su=0,dr=zs.get("h3d_comfort",!1),io=1,lc=document.getElementById("g"),ts,mt,Ln,ur,cc,Ai,Ip,pu,dt=new I;function Is(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function ao(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,c=a*a*(3-2*a),f=o*o*(3-2*o),h=l*l*(3-2*l),u=(p,g,x)=>p+(g-p)*x;return u(u(u(Is(i,r,s),Is(i+1,r,s),c),u(Is(i,r+1,s),Is(i+1,r+1,s),c),f),u(u(Is(i,r,s+1),Is(i+1,r,s+1),c),u(Is(i,r+1,s+1),Is(i+1,r+1,s+1),c),f),h)}function xr(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*ao(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function us(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new Tl(r);return i!==!1&&(s.colorSpace=Jt),s.anisotropy=4,s}function Yv(){return us(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Zv(){return us(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Lp(n){let e=n||ho[0],t=e.seed||0;return us(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let c=l/s*Math.PI,f=Math.cos(c),h=Math.sin(c);for(let u=0;u<r;u++){let p=u/r*Math.PI*2,g=h*Math.cos(p)*2.2,x=h*Math.sin(p)*2.2,m=f*2.2,d=xr(g+3+t,m,x,4),v=xr(g*1.7-5,m*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(f*2.4+(d-.5)*1.6,2)),b=Math.max(0,d-.42)*2.4*(.35+y),P=Math.max(0,v-.5)*2*y,A=(l*r+u)*4;for(let R=0;R<3;R++)o[A+R]=Math.min(255,e.bg[R]+e.ca[R]*b+e.cb[R]*P+e.bg[R]*y*1.5);o[A+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let c=Math.random()*r,f=Math.random()*s,h=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(c,f,h,0,7),i.fill()}})}function mu(n,e){return us(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Dp(n){let e=n||ho[0],t=e.p0,i=e.p1;return us(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let c=0;c<a;c++)for(let f=0;f<s;f++){let h=f/s*8,u=c/a*4,p=xr(h,u*3.2+xr(h*.5,u,1,3)*2.5,1.7,5),g=(c*s+f)*4;for(let x=0;x<3;x++)l[g+x]=t[x]+(i[x]-t[x])*Math.min(1,p*1.25);l[g+3]=255}r.putImageData(o,0,0)})}function Jv(){return us(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=xr(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),c=(s*e+a)*4;r[c]=30+200*l,r[c+1]=120+135*l,r[c+2]=40+80*l,r[c+3]=255}n.putImageData(i,0,0)})}var ho=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],hc={},uo=-1,bu,Kl,Tu,Np,hn={};function $v(){let n=us(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=ao(d/9,1,1)*.7+ao(d/40,2,2)*.5,y=d<30||d>x-20?0:v*.85;g.fillStyle=`rgba(255,${200+v*40|0},${150+v*60|0},${y})`,g.fillRect(d,0,1,m)}}),e=new Rs(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let g=0;g<t.count;g++){let x=Math.hypot(i.getX(g),i.getY(g));t.setXY(g,(x-330)/290,.5)}let r=new Q(e,new ot({map:n,transparent:!0,side:Mn,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),hn.rings=r;let s=new bt,a=new ft({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new Q(new on(120,14,16,64),a));for(let g=0;g<4;g++){let x=new Q(new Wn(5,5,240,10),a);x.rotation.z=g*Math.PI/4,s.add(x)}s.add(new Q(new Vt(34,32,16),a));for(let g=0;g<24;g++){let x=g/24*Math.PI*2,m=new Q(new Vt(3.5,8,6),new ot({color:vt(g%3?10479871:16765562,3),toneMapped:!1,fog:!1}));m.position.set(Math.cos(x)*134,Math.sin(x)*134,0),s.add(m)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),hn.station=s;let o=new bt;o.add(new Q(new Vt(110,48,24),new ot({color:0,fog:!1})));let l=us(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=d/x,y=.6+.4*ao(d/7,3,3),b=Math.pow(1-v,1.6)*y*(v<.03?v/.03:1);g.fillStyle=`rgba(255,${170+85*(1-v)|0},${90+140*(1-v)|0},${b})`,g.fillRect(d,0,1,m)}}),c=new Rs(125,420,160,1),f=c.attributes.uv,h=c.attributes.position;for(let g=0;g<f.count;g++){let x=Math.hypot(h.getX(g),h.getY(g));f.setXY(g,(x-125)/295,.5)}let u=new Q(c,new ot({map:l,color:vt(16777215,1.6),transparent:!0,side:Mn,blending:Un,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let p=fn(16756848,700,.35);p.material.fog=!1,o.add(p),o.position.set(-260,210,-1150),hn.blackhole=o;for(let g in hn)hn[g].visible=!1,mt.add(hn[g])}function yp(n){if(!Bu||n===uo)return;uo=n;let e=ho[n],t=hc[n]||(hc[n]={sky:Lp(e),planet:e.planetR?Dp(e):null});Fs.material.map=t.sky,Fs.material.needsUpdate=!0,mt.fog.color.set(e.fog),bu.color.set(e.hemi),Kl.color.set(e.sun),Bs.visible=e.sunSize>0,Bs.material.color=vt(e.sun,2),Bs.scale.set(e.sunSize,e.sunSize,1),ci.visible=e.planetR>0,e.planetR&&(Tu.material.map=t.planet,Tu.material.needsUpdate=!0,ci.scale.setScalar(e.planetR),ci.position.set(...e.planetPos),Np.material.color=vt(e.atm,2));for(let i in hn)hn[i].visible=e.extra===i;e.extra==="rings"&&(hn.rings.position.copy(ci.position),hn.rings.scale.setScalar(e.planetR))}var K={},vt=(n,e)=>new De(n).multiplyScalar(e);function Kv(){let n=mu("#c9d2de","rgba(40,50,70,.55)"),e=mu("#3a4152","rgba(0,0,0,.6)"),t=mu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=tr,K.hull=new ft({color:16777215,map:n,metalness:.78,roughness:.3}),K.hullDark=new ft({color:16777215,map:e,metalness:.85,roughness:.38}),K.wing=new ft({color:15265526,map:n,metalness:.75,roughness:.32,side:Mn}),K.glass=new _i({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),K.enemy=new ft({color:16777215,map:t,metalness:.8,roughness:.35}),K.elite=new ft({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),K.raptor=new ft({color:13818084,map:n,metalness:.75,roughness:.3}),K.raptorDark=new ft({color:5923444,map:e,metalness:.85,roughness:.35}),K.raptorRed=new ft({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),K.redGlass=new _i({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),K.eliteGlass=new _i({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),K.purpleGlow=new ot({color:vt(11824127,3),toneMapped:!1}),K.engineGlow=new ot({color:vt(16747066,2),toneMapped:!1}),K.enemyWing=new ft({color:9081510,map:e,metalness:.85,roughness:.4,side:Mn}),K.cyan=new ot({color:vt(2289919,3),toneMapped:!1}),K.mag=new ot({color:vt(16722902,3),toneMapped:!1}),K.nozzle=new ot({color:vt(16734936,1.1),toneMapped:!1}),K.red=new ot({color:vt(16724804,4),toneMapped:!1}),K.orange=new ot({color:vt(16747050,3.5),toneMapped:!1}),K.green=new ot({color:vt(3800968,3),toneMapped:!1}),K.yellow=new ot({color:vt(16769354,3),toneMapped:!1}),K.white=new ot({color:vt(16777215,3),toneMapped:!1}),K.gold=new ft({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),K.rock=new ft({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),K.lava=new ft({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),K.gate=new ft({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),K.wall=new ft({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:Mn}),K.wall.map.wrapS=K.wall.map.wrapT=tr,K.wall.map.repeat.set(1,18),K.wall.map.needsUpdate=!0,K.blob=new _i({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:Jv(),emissiveIntensity:.55,sheen:.5,sheenColor:new De(10158020)}),K.tentacle=new _i({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),K.tentacleHot=new _i({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),K.eye=new ft({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),K.pupil=new ft({color:328965,roughness:.1,metalness:.3}),K.core=new ft({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),K.ringFx=new ot({color:vt(16777215,1.5),transparent:!0,opacity:.5,blending:Un,depthWrite:!1,toneMapped:!1,side:Mn})}function fn(n,e,t){let i=new Sl(new ka({map:Ip,color:vt(n,2),transparent:!0,opacity:t==null?1:t,blending:Un,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var Yn={};function Qv(){if(Yn.hull)return Yn;let n=new As;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),Yn.hull=new rr(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new As;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),Yn.spine=new rr(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new As;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),Yn.fin=new rr(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),Yn.canopy=new Vt(.3,20,12),Yn.engine=new Wn(.22,.27,1.1,16),Yn.nozzle=new Wn(.19,.19,.05,16),Yn.gun=new Wn(.05,.06,1,8),Yn.edge=new En(1,.035,.06),Yn.halo=new on(2.1,.06,8,64),Yn}var wu=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function jv(n){let e="fm"+n;if(K[e])return K[e];let t=wu[n];return K[e]={hull:t.hull?new ft({color:t.hull,roughness:.45,metalness:.7}):K.raptor,acc:t.hull?new ot({color:vt(t.acc,2),toneMapped:!1}):K.red}}function eM(n,e){e=n?0:(e|0)%wu.length;let t=wu[e],i=jv(e),r=Qv(),s=new bt,a=n?K.purpleGlow:i.acc,o=n?K.elite:i.hull,l=new Q(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let c=new Q(r.spine,n?K.raptorDark:K.raptorRed);c.rotation.x=Math.PI/2,c.position.y=.38,s.add(c);let f=new Q(r.canopy,n?K.eliteGlass:K.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let u of[1,-1]){let p=[.5*u,.7],g=[2.75*u,-.65],x=g[0]-p[0],m=g[1]-p[1],d=Math.hypot(x,m),v=new Q(r.edge,a);v.scale.x=d,v.position.set((p[0]+g[0])/2,.14,(p[1]+g[1])/2),v.rotation.y=-Math.atan2(m,x),s.add(v);let y=new Q(r.fin,K.raptorDark);y.rotation.set(0,Math.PI/2,u*.38),y.position.set(.62*u,.3,-.6),s.add(y);let b=new Q(r.engine,K.raptorDark);b.rotation.x=Math.PI/2,b.position.set(.55*u,.05,-1.45),s.add(b);let P=new Q(r.nozzle,K.engineGlow);P.rotation.x=Math.PI/2,P.position.set(.55*u,.05,-2.01),s.add(P);let A=fn(n?11824127:16742954,1.1,.55);A.position.set(.55*u,.05,-2.3),s.add(A);let R=new Q(r.gun,K.raptorDark);R.rotation.x=Math.PI/2,R.position.set(2.78*u,.1,-.55),s.add(R);let z=new Q(Yn.canopy,a);z.scale.setScalar(.22),z.position.set(2.78*u,.1,-.03),s.add(z)}if(n){let u=new Q(r.halo,K.purpleGlow);u.rotation.x=Math.PI/2,s.add(u),s.userData.halo=u}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=s.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),s.add(u)}if(t.ring){let u=new Q(Mt("fring",()=>new on(2.4,.14,8,40)),a);u.position.z=-.3,s.add(u)}if(t.fwd&&s.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=s.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let p=u.clone();p.position.x=-2.2,s.add(u,p)}if(t.saucer){let u=new Q(Mt("fsauc",()=>new Vt(2.2,20,10)),o);u.scale.set(1,.28,1),s.add(u);let p=new Q(Mt("fdome",()=>new Vt(.8,14,8)),a);p.position.y=.55,p.scale.set(1,.5,1),s.add(p)}if(t.arrow){let u=new Q(Mt("farrow",()=>new ji(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,s.add(u)}if(t.droop&&s.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let p=new Q(Mt("fpod",()=>new En(.8,.8,2.6)),o);p.position.set(u*1.6,-.2,-.5),s.add(p);let g=new Q(Mt("fpodl",()=>new En(.1,.1,2)),a);g.position.set(u*1.6,.25,-.5),s.add(g)}}let h=new bt;return h.add(s),h.userData.inner=s,h}var Au=[];function tM(){for(let n=0;n<6;n++){let e=new es(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=du(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){dt.fromBufferAttribute(t,s).normalize();let a=xr(dt.x*1.6+r,dt.y*1.6,dt.z*1.6,4),o=ao(dt.x*5+r,dt.y*5,dt.z*5),l=Math.max(0,.62-xr(dt.x*2.4-r,dt.y*2.4,dt.z*2.4,2))*.5,c=.78+.55*a-l*.5+o*.05;t.setXYZ(s,dt.x*c*(n%2?1.15:1),dt.y*c*.9,dt.z*c);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Dt(i,3)),e.computeVertexNormals(),Au.push(e)}}function nM(n){let e=new bt;e.add(new Q(new on(n,.2,16,72),K.gold));let t=new Q(new on(n-.28,.045,8,72),K.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new Q(new En(.5,.5,.5),K.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new Q(new Vt(.12,8,6),K.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=fn(16767050,n*3.2,.25);return e.add(i),e}function iM(n){let e=xM[n||"shield"],t="pk_"+(n||"shield");K[t]=K[t]||new ft({color:e,emissive:e,emissiveIntensity:1.1,metalness:.2,roughness:.2}),K[t+"r"]=K[t+"r"]||new ot({color:vt(e,1.6),toneMapped:!1});let i=new bt,r;if(n==="cred"){r=new Q(Mt("pkcoin",()=>new Wn(.8,.8,.2,24)),K[t]),r.rotation.x=Math.PI/2;let a=new Q(Mt("pkcoin2",()=>new Wn(.5,.5,.24,24)),K[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new Q(Mt("pkbomb",()=>new Vt(.7,16,12)),K[t]);let a=new Q(Mt("pkfuse",()=>new Wn(.08,.08,.5,6)),K[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new Q(Mt("pkclock",()=>new on(.6,.12,8,24)),K[t]);let a=new Q(Mt("pkhand",()=>new En(.08,.5,.08)),K[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new bt;for(let a of[-.45,0,.45]){let o=new Q(Mt("pkbolt",()=>new Qi(.12,.8,4,8)),K[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else r=new Q(new ai(.75,0),K[t]);i.add(r);let s=new Q(Mt("pkring",()=>new on(1.25,.05,8,48)),K[t+"r"]);return i.add(s),i.add(fn(e,3,.45)),i.userData.spin=[r,s],i}function sM(n){let e=new bt,t=n.gap,i=-be-4,r=be+4,s=-bn-4,a=bn+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let g of l){let x=g[2]-g[0],m=g[3]-g[1];if(x<.1||m<.1)continue;let d=new Q(new En(x,m,o),K.gate);d.position.set((g[0]+g[2])/2,-(g[1]+g[3])/2,0),e.add(d)}let c=t[2]-t[0],f=t[3]-t[1],h=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[g,x,m,d]of[[c,.12,h,u+f/2],[c,.12,h,u-f/2],[.12,f,h-c/2,u],[.12,f,h+c/2,u]]){let v=new Q(new En(Math.min(g,60),Math.min(x,60),o+.1),K.orange);v.position.set(m,d,0),e.add(v)}let p=new Q(new ws(Math.min(c,40),Math.min(f,40)),new ot({color:vt(3800968,.6),transparent:!0,opacity:.06,blending:Un,depthWrite:!1,toneMapped:!1}));return p.position.set(h,u,0),e.add(p),e}var On=null,Si=null,Ql=null,Mi=null;function rM(){let n=new bt,e=new _i({color:4928696,emissive:1839200,emissiveIntensity:.35,roughness:.32,metalness:.25,flatShading:!0,envMapIntensity:.25,clearcoat:.4}),t=new ft({color:9075967,emissive:2759312,emissiveIntensity:.3,roughness:.3,metalness:.3,flatShading:!0}),i=new Q(new ai(5.5,0),e);i.scale.set(1,1.35,1),n.add(i);let r=new Q(new es(1.6,1),new ot({color:vt(16727968,1.2),toneMapped:!1}));r.position.z=4.6,n.add(r);let s=new bt;for(let f=0;f<6;f++){let h=f/6*Math.PI*2,u=new Q(new ji(.9,4.2,5),t);u.position.set(Math.cos(h)*3.2,6.8,Math.sin(h)*3.2),u.rotation.z=-Math.cos(h)*.35,u.rotation.x=Math.sin(h)*.35,s.add(u)}n.add(s);let a=new bt;for(let f=0;f<8;f++){let h=f/8*Math.PI*2,u=new Q(new ai(1,0),t);u.scale.set(.7,2.4,.7),u.position.set(Math.cos(h)*10,Math.sin(h*2)*1.5,Math.sin(h)*10),u.rotation.z=h,a.add(u)}n.add(a);let o=new ot({color:vt(10128639,1.1),toneMapped:!1,transparent:!0,opacity:.55}),l=new Q(new on(8.2,.08,6,80),o),c=l.clone();return l.rotation.x=Math.PI/2.4,c.rotation.y=Math.PI/2.6,n.add(l,c),n.userData={core:i,heart:r,crown:s,orbit:a,r1:l,r2:c},n}function aM(){let n=new bt;Si=new es(8.5,4),Si.deleteAttribute("uv"),Si.deleteAttribute("normal"),Si=du(Si);let e=Si.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)dt.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(dt.z,dt.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(dt.y)/Math.PI;Si.setAttribute("uv",new Dt(t,2)),Ql=Float32Array.from(e.array),Si.computeVertexNormals();let i=new Q(Si,K.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new Q(new Vt(1.5,24,16),K.eye);l.position.set(o*3,2,7.2),n.add(l);let c=new Q(new Vt(.7,16,12),K.pupil);c.position.set(o*3,2,8.4),c.scale.set(1,1.5,.5),n.add(c)}n.userData.pupils=n.children.filter(o=>o.material===K.pupil);let r=new Q(new on(2.2,.35,10,40,Math.PI),K.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new bt;mt.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let c=0;c<18;c++){let f=new Q(new Vt(1.1-c*.048,16,12),K.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}function uc(){if(!mt)return;ln&&mt.remove(ln);let n=ye.p.shipSel,e=ye.p.ships[n],t=vo(n);ln=Kp(n,t.tier,e.parts,_o[ye.p.paint][1],vc[ye.p.trail][1]),mt.add(ln)}var fr,so,Os,Ds,Fs,ci,Bs,ln,gu,is,Ns,Up=[],la,fc,Bu=!1,Ru=2500;function oM(){ts=new za({canvas:lc,antialias:!0,powerPreference:"high-performance"}),ts.toneMapping=Qa,ts.toneMappingExposure=1.05,ts.outputColorSpace=Jt,mt=new Qr,mt.fog=new Ml(658210,70,gt+40),Ln=new vn(80,1,.1,3e3);let n=new Kr(ts);mt.environment=n.fromScene(new Zl,.04).texture,Ip=Yv(),pu=Zv(),Kv(),tM(),Fs=new Q(new Vt(1500,48,24),new ot({map:(hc[0]={sky:Lp(ho[0]),planet:Dp(ho[0])}).sky,side:rn,fog:!1,toneMapped:!1})),mt.add(Fs);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let h=0;h<3e3;h++){dt.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([dt.x,dt.y,dt.z],h*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],h*3)}let i=new Ut;i.setAttribute("position",new Dt(e,3)),i.setAttribute("color",new Dt(t,3)),mt.add(new Va(i,new jr({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:pu,transparent:!0,depthWrite:!1,fog:!1,blending:Un}))),ci=new bt;let r=Tu=new Q(new Vt(260,64,32),new ft({map:hc[0].planet,roughness:.9,metalness:0,fog:!1}));ci.add(r);let s=Np=fn(4892927,640,.55);s.material.fog=!1,ci.add(s),ci.position.set(-420,-320,-1050),mt.add(ci),Bs=fn(16769712,420,.9),Bs.material.fog=!1,Bs.position.set(700,520,-1300),mt.add(Bs),bu=new Nl(9087231,1706786,.55),mt.add(bu);let a=new ta(16773340,1.9);a.position.set(30,40,20),mt.add(a);let o=new ta(6258175,1.6);o.position.set(-30,10,-60),mt.add(o),Kl=new ta(16763024,1.1),Kl.position.set(700,520,-1300),mt.add(Kl),la=new lr(16752704,0,60,1.6),mt.add(la),fc=new lr(16728016,3,10,2),mt.add(fc),Ai=new bt,mt.add(Ai),uc(),fr=new Q(new Il(1.2,32),new ot({color:0,transparent:!0,opacity:.45,depthWrite:!1})),fr.rotation.x=-Math.PI/2,mt.add(fr),Ds=new bt;{let h=new Q(new ai(.55,1),K.hullDark);h.scale.set(1,.6,1.4),Ds.add(h);let u=new Q(new Vt(.18,10,8),K.cyan);u.position.z=-.6,Ds.add(u),Ds.add(fn(2289919,1.6,.7))}mt.add(Ds),is=new Ut,is.setAttribute("position",new Dt(new Float32Array(Ru*3),3).setUsage(zl)),is.setAttribute("color",new Dt(new Float32Array(Ru*3),3).setUsage(zl)),gu=new Va(is,new jr({size:.9,map:pu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Un,toneMapped:!1})),gu.frustumCulled=!1,mt.add(gu);let l=new Float32Array(260*6),c=new Ut;c.setAttribute("position",new Dt(l,3).setUsage(zl)),Ns=new bl(c,new Ga({color:vt(10475775,1.2),transparent:!0,opacity:.35,blending:Un,depthWrite:!1,toneMapped:!1})),Ns.frustumCulled=!1,Ns.userData.p=[];for(let h=0;h<260;h++)Ns.userData.p.push([X(-40,40),X(-40,40),X(0,gt)]);mt.add(Ns);let f=us(256,256,(h,u)=>{h.fillStyle="#000",h.fillRect(0,0,u,u),h.strokeStyle="rgba(80,200,255,.9)",h.lineWidth=3,h.strokeRect(1,1,u-2,u-2),h.strokeStyle="rgba(80,200,255,.25)",h.lineWidth=1,h.beginPath(),h.moveTo(u/2,0),h.lineTo(u/2,u),h.moveTo(0,u/2),h.lineTo(u,u/2),h.stroke()});f.wrapS=f.wrapT=tr,f.repeat.set(15,40),so=new Q(new ws(90,240),new ft({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),so.rotation.x=-Math.PI/2,so.position.set(0,ro-.02,-90),mt.add(so),Os=new Q(new ws(90,240),new ot({map:f,color:vt(4245759,.55),transparent:!0,opacity:.55,blending:Un,depthWrite:!1,toneMapped:!1})),Os.rotation.x=-Math.PI/2,Os.position.set(0,ro,-90),mt.add(Os);for(let h of[-1,1]){let u=new Q(new ws(gt+60,30),K.wall);u.rotation.y=Math.PI/2,u.position.set(h*(be+5),10,-gt/2+20),u.visible=!1,mt.add(u),Up.push(u)}ur=new Xl(ts),ur.addPass(new ql(mt,Ln)),cc=new ia(new oe(256,256),.8,.45,.9),ur.addPass(cc),ur.addPass(new Yl),$v(),Bu=!0,uo=0,zu()}function zu(){if(!ts)return;let n=parseFloat(lc.style.width),e=parseFloat(lc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*io;ts.setPixelRatio(t),ts.setSize(n,e,!1),ur.setPixelRatio(t),ur.setSize(n,e),cc.resolution.set(n*t/2,e*t/2);let i=n/e,r=$e(9.5/21/i,Math.tan(ja.degToRad(28)),Math.tan(ja.degToRad(40)));Ln.aspect=i,Ln.fov=ja.radToDeg(2*Math.atan(r)),Ln.updateProjectionMatrix()}function to(n,e,t){if(!Ln||(dt.set(n,-e,-t).project(Ln),dt.z>1||dt.z<-1))return null;let i=Math.max(1,t+hr),r=xe/(2*Math.tan(ja.degToRad(Ln.fov/2))*i);return[(dt.x*.5+.5)*D,(-dt.y*.5+.5)*xe,r]}var jl=0,_p={};function Mt(n,e){return _p[n]||(_p[n]=e())}function lM(){let n=new bt;K.mineBody=K.mineBody||new ft({color:3158845,metalness:.85,roughness:.3}),K.mineLight=K.mineLight||new ot({color:vt(16722490,2.4),toneMapped:!1}),n.add(new Q(Mt("mineS",()=>new es(.85,1)),K.mineBody));let e=Mt("mineP",()=>new ji(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new Q(e,K.mineBody);dt.set(...r).normalize(),s.position.copy(dt).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new I(0,1,0),dt),n.add(s)}let t=new Q(Mt("mineL",()=>new Vt(.28,10,8)),K.mineLight);t.position.set(0,.7,.45),n.add(t);let i=fn(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function cM(){let n=new bt;K.cellMat=K.cellMat||new ot({color:vt(3800968,2.2),toneMapped:!1});let e=new Q(Mt("cellO",()=>new ai(.8,0)),K.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(fn(3800968,3.4,.6)),n.userData.spin=e,n}function hM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"||n.type==="core"){let t=Au[Math.abs(Math.round(n.r*977+(n.x||0)*13))%Au.length];if(e=new Q(t,n.type==="core"?K.core:n.comet?K.ice=K.ice||new ft({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?K.lava:K.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=fn(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=eM(n.elite,n.v|0),e.scale.setScalar(n.elite?1.75:1.5)):n.type==="ring"?e=nM(n.r):n.type==="pow"?(n.pk||(n.pk=Hp()),e=iM(n.pk)):n.type==="mine"?e=lM():n.type==="cell"?e=cM():n.type==="gate"&&(e=sM(n));if(e.userData.o=n,Ai.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"){let t=new Q(Mt("ring",()=>new Rs(.92,1,64)),K.ringFx.clone());t.material.color=vt(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"?16722490:n.type==="fighter"?16731498:16751150,1.4),Ai.add(t),n.ringM=t}return e}function vp(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new Q(Mt("elaser",()=>new Qi(.12,2.6,4,6)),K.orange),t.add(fn(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new Q(Mt("ebeam",()=>new Qi(.1,3.6,4,6)),K.purpleGlow),t.add(fn(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new bt;let i=new Q(Mt("emis",()=>new Wn(.16,.2,1.4,10)),K.raptorDark);t.add(i);let r=new Q(Mt("emistip",()=>new ji(.17,.5,10)),K.red);r.position.y=.95,t.add(r);let s=fn(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new Q(Mt("eplasma",()=>new on(.55,.16,8,24)),K.green),t.add(fn(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){K.spore=K.spore||new ft({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new bt;let i=new Q(Mt("spore",()=>new es(.55,1)),K.spore);t.add(i);for(let r=0;r<6;r++){let s=new Q(Mt("sporek",()=>new ji(.14,.5,5)),K.spore);dt.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(dt).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new I(0,1,0),dt),t.add(s)}t.userData.tumble=1}else e&&n.kind==="shard"&&(K.shard=K.shard||new ft({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new Q(Mt("shard",()=>new ai(.45,0)),K.shard),t.scale.set(1,3,1),t.userData.orient=1);if(t){let i=new Q(Mt("ring",()=>new Rs(.92,1,64)),K.ringFx.clone());return i.material.color=vt(16747050,1.4),Ai.add(i),n.ringM=i,Ai.add(t),n.mesh=t,t}if(e){K.orb=K.orb||new ot({color:vt(16724821,1.15),toneMapped:!1}),t=new Q(Mt("eshot",()=>new Vt(.55,14,10)),K.orb),t.add(fn(16724821,1.9,.35));let i=new Q(Mt("ring",()=>new Rs(.92,1,64)),K.ringFx.clone());i.material.color=vt(16724821,1.4),Ai.add(i),n.ringM=i}else n.target?(t=new Q(Mt("missile",()=>new Qi(.14,.9,4,8)),K.cyan),t.add(fn(2289919,2.2,.9))):t=new Q(Mt("bolt",()=>new Qi(.07,1.6,4,6)),n.mult?K.yellow:K.cyan);return t.rotation.x=Math.PI/2,Ai.add(t),n.mesh=t,t}function no(n){n&&(n.userData.f=jl)}function uM(n){if(!Bu)return;jl++;let e=me===ks||me===ya||me===Mo,t=me!==Bn&&!e;if(me===Bn||e)Ls+=(0-Ls)*.05,Su=0,Ln.position.set(Ls,10.5,20),Ln.lookAt(0,-2,-38);else{let h=-(O.y*.5+-1),u=-O.zs;Ln.position.set(Ls,h+10,u+16),Ln.lookAt(Ls*.9,h+8,u-30),dr||Ln.rotateZ(Su)}fa>0&&!dr&&(Ln.position.x+=X(-.35,.35),Ln.position.y+=X(-.35,.35)),yp(me===Bn||e?0:Nn%5),hn.blackhole&&hn.blackhole.visible&&(hn.blackhole.userData.disk.rotation.z+=n*.15),hn.station&&hn.station.visible&&(hn.station.rotation.z+=n*.03),Fs.rotation.y+=n*.004,Fs.rotation.x=.25,ci.rotation.y+=n*.01,ci.children[0].rotation.y+=n*.02;let i=me===Bn&&ga==="3d"||me===yo||me===Tt||me===Qn||me===xa&&bi;if(ln.visible=i&&!(cs>0&&Math.floor(cs*12)%2),me===Bn)ln.position.set(0,12.6,5),ln.rotation.set(.35,Ne*.6,Math.sin(Ne*.8)*.15),ln.scale.setScalar(.9);else{let h=O.roll>0?(1-O.roll/.6)*Math.PI*2:0;ln.scale.setScalar(.82),ln.position.set(O.x,-O.y,-O.zs),ln.rotation.set(-.05-(O.tz-O.zs)*.03,-O.bank*.25,-O.bank*2.2+h)}for(let h of ln.userData.flames){let u=(h.material.color.r>1.5?1.05:.55)*(1+Math.sin(Ne*50+h.id)*.1+(me===Tt?.12:0));h.scale.set(u,u,1)}{let h=ln.userData.shield.material.uniforms;h.time.value=Ne,h.opacity.value=O.roll>0?.8:po>0?.45+Math.sin(Ne*6)*.1:cs>0?.35*(1+Math.sin(Ne*30)):0}u1(n),Ds.visible=me!==Bn&&i&&tt(14)>0,Ds.position.set(O.x+3.4,-O.y+1.4+Math.sin(Ne*3)*.3,-O.zs+.5),Ds.rotation.z=Ne*2,fr.visible=ln.visible&&me!==Bn,fr.position.set(O.x,ro+.03,-O.zs);{let h=(_t-O.y)/(_t-yt);fr.scale.set(1.3-h*.5,1-h*.35,1),fr.material.opacity=.5-h*.3}fc.position.set(ln.position.x,ln.position.y,ln.position.z+2.4),fc.intensity=i?1.2:0,Os.material.map.offset.y=(Os.material.map.offset.y+n*(t?Kn:6)/6)%1,Os.material.color=vt(ne&&t?new De(ne.col).getHex():4245759,.55),Os.position.x=so.position.x=Ls*.5;{let h=t&&ne&&ne.kind==="nebula";if(mt.fog.near=h?4:70,mt.fog.far=h?46:gt+40,h){mt.fog.color.set(460303),Fs.material.color.setScalar(.18),ci.visible=!1,Bs.visible=!1;for(let u in hn)hn[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,Fs.material.color.setScalar(1);let u=uo;uo=-1,yp(u)}}for(let h of Up)h.visible=t&&ne&&ne.kind==="trench",h.material.map.offset.y=Ne*Kn/18%1;for(let h of Oe){let u=hM(h);if(no(u),u.position.set(h.x,-h.y,-h.z),u.visible=h.type==="gate"?h.z>O.zs-1.5:h.z>O.zs-.8,h.type==="rock"||h.type==="core")u.rotation.set(h.ax||0,h.ay||0,0);else if(h.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=Ne*3),dt.set(O.x+(h.arrived?0:(h.x-O.x)*.5),-O.y,-O.zs),u.lookAt(dt),u.rotateZ(-(h.bank||0)*1.2+(h.pat===1||h.dive||h.evT>0?h.spin:0));else if(h.type==="ring")u.rotation.z=h.az||0;else if(h.type==="pow")u.userData.spin[0].rotation.y=Ne*2,u.userData.spin[1].rotation.x=Ne*1.5;else if(h.type==="mine")u.rotation.set(Ne*.7+h.ph,Ne*.5,0),u.userData.blink.material.opacity=Math.sin(Ne*(h.armed?18:6)+h.ph)>0?.9:.15;else if(h.type==="cell")u.userData.spin.rotation.y=Ne*2.5;else if(h.type==="gate"&&h.slide){let p=(h.gap[0]+h.gap[2])/2;u.position.x=p-(h.gx0==null?h.gx0=p:h.gx0)}if(h.ringM){no(h.ringM);let p=$e(1-h.z/70,0,1),g=h.type==="pow"||h.type==="cell",x=Math.hypot(h.x-O.x,h.y-O.y)<(h.r||1)+2.2,m=h.z-O.zs;h.ringM.visible=h.type!=="ring"&&m>-1&&m<30&&(g||x),h.ringM.position.set(h.x,ro+.05,-h.z),h.ringM.rotation.x=-Math.PI/2;let d=(h.r||1)*1.1;h.ringM.scale.set(d,d,1),h.ringM.material.opacity=g?.55:.5+.4*Math.sin(Ne*14)}if(h.type==="ring"&&h.mesh){let p=Math.abs(h.x-O.x),g=p<h.r-.2&&h.z<40;h.mesh.children[1].material=g?K.green:K.yellow}}for(let h of pn){let u=vp(h,!1);no(u),u.position.set(h.x,-h.y,-h.z),h.target&&(dt.set(h.vx||0,-(h.vy||0),-h.vz).normalize(),u.quaternion.setFromUnitVectors(new I(0,1,0),dt))}for(let h of zi){let u=vp(h,!0);if(no(u),u.position.set(h.x,-h.y,-h.z),u.visible=h.z>O.zs-.8,u.userData.orient&&(dt.set(h.vx,-h.vy,-h.vz).normalize(),u.quaternion.setFromUnitVectors(new I(0,1,0),dt)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=Ne*9),u.userData.tumble&&u.rotation.set(Ne*3,Ne*2,0),h.ringM){no(h.ringM);let p=$e(1-h.z/60,0,1);h.ringM.visible=h.z>O.zs-1&&h.z<O.zs+30&&Math.hypot(h.x-O.x,h.y-O.y)<2.5,h.ringM.position.set(h.x,ro+.05,-h.z),h.ringM.rotation.x=-Math.PI/2,h.ringM.scale.set(.8,.8,1),h.ringM.material.opacity=.6*p+.2}}if(ve){On||(On=aM(),mt.add(On)),On.visible=!0,On.scale.setScalar(1.05),On.position.set(ve.x,-ve.y,-ve.z),On.rotation.set(Math.sin(ve.t*.7)*.12,Math.sin(ve.t*.5)*.25,Math.sin(ve.t*.4)*.08);let h=Si.attributes.position,u=ve.t,p=ve.phase===3?.16:.1,g=ve.variant===1;for(let x=0;x<h.count;x++){let m=Ql[x*3],d=Ql[x*3+1],v=Ql[x*3+2],y=g?1+.32*Math.pow(Math.abs(Math.sin(m*1.1)*Math.sin(d*1.3)*Math.sin(v*.9+u*.6)),.6):1+p*Math.sin(m*.55+u*2.2)*Math.sin(d*.6+u*1.7)+.05*Math.sin(v*1.3+u*4);h.setXYZ(x,m*y,d*y*.9,v*y)}h.needsUpdate=!0,jl%3===0&&Si.computeVertexNormals(),K.blob.color.set(ve.variant===1?ve.phase===2?4080214:ve.phase===3?10103910:4927390:ve.phase===2?7307142:ve.phase===3?14239546:3134315),K.blob.roughness=ve.variant===1?.38:.5,K.blob.metalness=ve.variant===1?.35:.05,K.blob.emissiveIntensity=(ve.phase===3?.22+Math.sin(u*8)*.08:ve.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(ve.variant?.5:1),K.blob.envMapIntensity=ve.variant?.12:.25,K.blob.clearcoat=ve.variant?.3:.6,On.userData.tentG.visible=!ve.variant,ve.tent&&On.userData.tent.forEach((x,m)=>{let d=ve.tent[m];x.forEach((v,y)=>{let b=d.pts[y];b&&v.position.set(b[0],-b[1],-b[2]),v.material=d.state===1||d.state===2?K.tentacleHot:K.tentacle})});for(let x of On.userData.pupils){let m=x.position.x>0?1:-1;x.position.set(m*3+$e((O.x-ve.x)*.05,-.6,.6),2+$e((ve.y-O.y)*.05,-.6,.6),8.4)}if(ve.variant){On.visible=!1,Mi||(Mi=rM(),mt.add(Mi));let x=Mi.userData,m=ve.t;Mi.visible=!0,Mi.position.set(ve.x,-ve.y,-ve.z),Mi.rotation.set(Math.sin(m*.5)*.15,m*.25,0),x.orbit.rotation.y=m*(ve.phase===3?1.6:.8),x.r1.rotation.z=m*.9,x.r2.rotation.x=m*.7,x.crown.rotation.y=-m*.6,x.heart.scale.setScalar(1+Math.sin(m*(ve.phase===3?9:4))*.15),x.heart.visible=ve.phase!==2,x.core.material.emissiveIntensity=ve.phase===3?.55:.3}else Mi&&(Mi.visible=!1)}else On&&(On.visible=!1,On.userData.tentG.visible=!1),Mi&&(Mi.visible=!1);let r=is.attributes.position.array,s=is.attributes.color.array,a=0,o=new De;for(let h of Ti){if(a>=Ru)break;let u=1-h.t/h.life;r[a*3]=h.x,r[a*3+1]=-h.y,r[a*3+2]=-h.z,o.set(h.col).multiplyScalar(2.2*u),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}is.setDrawRange(0,a),is.attributes.position.needsUpdate=!0,is.attributes.color.needsUpdate=!0;let l=Ns.geometry.attributes.position.array,c=t&&me!==Qn?Kn*1.4:8,f=t?2+Kn*.12:.6;Ns.userData.p.forEach((h,u)=>{me!==Qn&&(h[2]-=c*n),h[2]<-hr+1&&(h[2]+=gt+hr,h[0]=X(-40,40),h[1]=X(-40,40),Math.abs(h[0])<9&&Math.abs(h[1])<12&&(h[0]+=18*Math.sign(h[0]||1))),l.set([h[0],-h[1],-h[2],h[0],-h[1],-(h[2]+f)],u*6)}),Ns.geometry.attributes.position.needsUpdate=!0,la.intensity=Math.max(0,la.intensity-n*160);for(let h=Ai.children.length-1;h>=0;h--){let u=Ai.children[h];u.userData.f!==jl&&Ai.remove(u)}ur.render(n)}function fM(n,e,t,i){la.position.set(n,-e,-t),la.intensity=i?260:120}function ae(n,e,t,i,r,s,a,o,l){if(C.globalAlpha=o==null?1:o,C.font=`${a||"bold"} ${i}px ${Eu}`,C.textAlign=s||"center",C.textBaseline="middle",l){let c=C.measureText(n).width;c>l&&(i=Math.max(i*.62,i*l/c),C.font=`${a||"bold"} ${i}px ${Eu}`)}C.lineJoin="round",C.strokeStyle="rgba(0,0,0,.75)",C.lineWidth=Math.max(1.5,i*.2),C.strokeText(n,e,t,l||void 0),C.fillStyle=r,C.fillText(n,e,t,l||void 0),C.globalAlpha=1}function _c(n,e,t,i,r){C.save(),C.shadowColor=r,C.shadowBlur=i*.6,ae(n,e,t,i,r),C.restore(),ae(n,e,t,i,"#fff","center","bold",.85)}function fo(n,e,t){C.font=`${t}px ${Eu}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;C.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var gn=[];function rs(n,e,t,i,r,s){let a=s||_*62,o=_*11.5;C.save(),C.strokeStyle=i,C.lineWidth=2.5*zt,C.shadowColor=i,C.shadowBlur=_*3,C.fillStyle="rgba(10,14,30,.75)",C.beginPath(),C.roundRect(e-a/2,t-o/2,a,o,o/2),C.fill(),C.stroke(),C.restore(),ae(se(n),e,t+1,_*4.6,"#fff"),gn.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var Mp=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],xu=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],dM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Op=n=>{var e;return se(xu[n%xu.length])+((e=dM[Math.floor(n/xu.length)])!=null?e:" +")};function Fp(n){let e=Math.floor(n/5),t=n%5;if(e===1)return t===0?{name:"Campo de minas",goal:()=>He("Cruza el campo minado: {0} s",90),kind:"mines",time:90,col:W.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>He("Recoge {0} celdas de energ\xEDa",28),kind:"cells",need:28,total:42,col:W.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>He("Derriba {0} interceptores en {1} s",7,150),kind:"hunt",need:7,time:150,col:W.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>He("Sobrevive a ciegas: {0} s",90),kind:"nebula",time:90,col:W.cyan,sec:e}:{name:He("{0} colosal","VORMULH"),boss:"VORMULH",goal:()=>se("Derrota al Tit\xE1n de cristal"),kind:"boss",variant:1,col:W.pur,sec:e};if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>He("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:W.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>He("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:W.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>He("Derriba {0} cazas",r),kind:"squad",need:r,col:W.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>se("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:W.grn,sec:e}}let i=Mp[e%Mp.length];return{name:He("{0} colosal",i),boss:i,goal:()=>se("Derrota al Tit\xE1n"),kind:"boss",col:W.grn,sec:e}}var zn=zs.get("h3d",{stars:[],best:[]});Array.isArray(zn.stars)||(zn.stars=[]);Array.isArray(zn.best)||(zn.best=[]);var yr=10,Bp=()=>{let n=0;for(;n<yr&&zn.stars[n]>0;)n++;return n},Zn=Math.floor(Bp()/5),dc=0,Bn=0,yo=1,Tt=2,xa=3,Qn=4,me=Bn,Nn=0,ne=null,Ne=0,Kt=0,ui=3,cs=0,bi=!1,Cu="",zp=0,O={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Oe=[],pn=[],zi=[],Ti=[],pM=[],pr=[],mn=[],jn=!1,oo=0,yu=0,Sn=0,Kn=34,Oi=()=>null;var mM=()=>null,ns={},ec={atk:1,spd:1},Ep=0,aa=1,ss=1,pc=0,ca=3,po=0,mo=!1,mc=0,tc=0,nc=0,ic=0,ha=0,fi=0,lo=0,ua=0,mr=0,Wt=0,Ri=0,Nt=0,ve=null,gM=0,fa=0,da=0;function sc(n){n>=yr&&(n=yr-1),Nn=n,ne=Fp(n),$l=1234+n*977,dc=0,ln&&uc(),me=yo,Ne=0,Kt=0,window.__h3dRefresh(),pc=Zu.reduce((e,t)=>e+(t|0),0),aa=Math.pow((1+.5*tt(6))/(1-.1*tt(0))*(1+.6*Math.min(1,tt(7))+.3*(tt(7)>=2))*(1+.3*tt(8))*(1+.25*tt(9)+.25*tt(14)),.6),ss=1+Math.min(.9,pc*.035);{let e=ne.sec,t=vo(ye.p.shipSel);aa*=1+.15*e,ss=Math.min(2.4,ss*(1+.12*e)),ec={atk:t.v[0]/1e3,spd:t.v[2]/300},ca=3+tt(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),Ep=Math.max(0,(t.v[1]-800)/120)}ui=ca,po=[0,4,7,10][tt(1)]+Ep,mo=tt(12)>0,mc=0,tc=0,nc=2,ic=0,ha=0,cs=0,bi=!1,O={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},fi=tt(15)>0?1:0,lo=0,ua=0,mr=0,Oe=[],pn=[],zi=[],Ti=[],pr=[],mn=[],jn=!1,Wt=0,Ri=0,Nt=0,ve=null,Sn=.6,Kn=Math.min(58,34*(1+.05*ne.sec)),fa=0,ne.kind==="boss"&&(ve={variant:ne.variant||0,x:0,y:-2,z:105,hp:Math.round((ne.variant?640:560)*aa),max:Math.round((ne.variant?640:560)*aa),phase:1,t:0,cores:[],fireT:2})}var xM={shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function Hp(){let n=xt()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function yM(n){let e=n.pk;if(Kt+=150,Rt(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*(ne.sec|0);os("cr",t),ha=ha|0,dn(He("+{0} cr\xE9ditos",t),n.x,n.y,0,W.yel)}else e==="bomb"?(fi=Math.min(3,fi+1),dn(se("+1 BOMBA"),n.x,n.y,0,W.red)):e==="slow"?(ua=5,dn(se("C\xC1MARA LENTA"),n.x,n.y,0,W.pur)):e==="triple"&&(mr=8,dn(se("TRIPLE DISPARO"),n.x,n.y,0,W.cyan))}function kp(){if(!(fi<=0||me!==Tt)){fi--,da=.5,fa=.4,Bi(.35),Rt(90,.6,"sawtooth",.08,40);for(let n of Oe)!n.dead&&n.z<gt&&n.z>O.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine")&&(n.hp=0,Hu(n,1,1));for(let n of zi)n.done=n.dead=!0;zi=[],ve&&Gp(Math.round(ve.max*.08)),dn(se("\xA1BOMBA!"),O.x,O.y-3,0,W.org)}}function dn(n,e,t,i,r){pr.push({s:n,x:e,y:t,z:i,col:r,t:0})}function Ci(n,e,t,i,r){fM(n,e,t,(r||22)>40);for(let s=0;s<(r||22);s++)Ti.push({x:n,y:e,z:t,vx:X(-9,9),vy:X(-9,9),vz:X(-14,10),t:0,life:X(.5,1.1),col:i})}var _u="";function rc(n){if(!(cs>0||O.roll>0||po>0)){if(n&&(_u=n),mo){mo=!1,mc=[0,40,30,20][tt(12)],cs=.6,dn(se("\xA1ABSORBIDO!"),O.x,O.y-2,0,W.cyan),Rt(900,.2,"sine",.05,300);return}ui--,cs=1.3,fa=.35,da=.25,Bi(.22),Rt(140,.3,"sawtooth",.07,50),dn(se("\xA1IMPACTO!"),O.x,O.y-2,0,W.red),ui<=0&&(Ci(O.x,O.y,0,W.cyan,70),Ci(O.x,O.y,0,W.org,50),wi(!1,se("\xA1Sin escudos!")+(_u?" \xB7 "+He("te alcanz\xF3: {0}",se(_u)):"")))}}function wi(n,e){if(me!==Tt)return;Kt=Math.round(Kt),bi=n,Cu=e||"",me=xa,zp=0;let t=Math.min(3,Math.max(1,ui)),i=!(zn.stars[Nn]>0);if(ha=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*ne.sec)*1.8),n&&ne.kind==="boss"?(os("nuc",2+ne.sec),os("frag",1+Math.floor(ne.sec/2)),ns={nuc:2+ne.sec,frag:1+Math.floor(ne.sec/2)},i&&(os("plan",1),ns.lic=1),dc+=80):n&&Math.random()<.35&&(os("nuc",1),ns={nuc:1}),xc="",ma((n?60+6*Nn+(i?30:0):8)+dc),Dn(),n){let r=t;Kt+=ui*500,zn.stars[Nn]=Math.max(zn.stars[Nn]||0,r),zn.best[Nn]=Math.max(zn.best[Nn]||0,Kt),zs.set("h3d",zn),Rt(523,.12,"square",.06),setTimeout(()=>Rt(659,.12,"square",.06),120),setTimeout(()=>Rt(784,.25,"square",.06),240)}}function _M(){if(!ne)return 0;let n=ne.kind;return n==="rocks"||n==="mines"||n==="nebula"?Ne/ne.time:n==="rings"||n==="cells"||n==="trench"?Nt/(ne.total||ne.len||1):n==="squad"||n==="hunt"?Wt/ne.need:n==="boss"&&ve?1-ve.hp/ve.max:0}function vM(){if(!ne||ne.kind==="boss")return!1;let n=Math.min(2,Math.floor(_M()*3));if(n>(ne.wave||0)){ne.wave=n,ne.calm=Ne+3,ne.bannerT=Ne+2.6,Rt(660,.2,"square",.05,990);for(let e=0;e<2;e++)Oe.push({type:"pow",yset:1,x:X(-be*.6,be*.6),y:X(yt+2,_t-1),z:gt+e*25,r:1.2,ax:0,ay:0})}return Ne<(ne.calm||0)}function MM(n){var t;if(Sn-=n,Sn>0)return;if(vM()){Sn=.3;return}let e=ne.kind;if(e==="rocks"){let i=xt()<.35,r=i?X(2.2,3):X(1,1.7),s=xt()<.55,a=X(-be,be),o=X(yt,_t),l=gt/Kn,c=s?X(-14,14):0,f=s?-X(10,22):0;if(Oe.push({type:"rock",yset:1,x:a+c,y:o+f,z:gt,r,hp:i?3:1,big:i,hot:s&&xt()<.5,m:Oi(r),ax:X(0,6),ay:X(0,6),sx:X(-3,3),sy:X(-3,3),vx:-c/l,vy:-f/l,curve:X(-1.5,1.5)}),xt()<.2*ss){let h=-X(8,16);Oe.push({type:"rock",yset:1,hot:!0,x:O.x+X(-1,1),y:O.y+h,z:gt,r:1.3,hp:1,m:Oi(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-h/l})}xt()<.08*(1+.5*tt(3))&&Oe.push({type:"pow",yset:1,x:X(-be*.8,be*.8),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),Sn=X(.13,.3)*(1-Math.min(.45,Ne/ne.time*.5))*(ne.sec===0?1.9:1.3)/ss,Ne>6&&Ne-(ne.lastF||0)>11&&!Oe.some(h=>h.type==="fighter")&&(ne.lastF=Ne,ra(pc>=18?4:3,0,30,50))}else if(e==="rings")if(Nt<ne.total){let i=Oe.filter(h=>h.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=Nt*.7+(ne.ringPh=(t=ne.ringPh)!=null?t:X(0,6)),o=xt()<.25,l=$e((yt+_t)/2+Math.sin(a*.9)*(_t-yt)*.38+(o?X(-5,5):X(-2,2)),yt+1.5,_t-1),c=$e(Math.cos(a*.6)*be*.7+(o?X(-5,5):X(-1.5,1.5)),-be*.85,be*.85),f=Nt>4&&xt()<.4;Oe.push({type:"ring",yset:1,x:c,y:l,z:gt,r:2.7,m:mM(2.7),az:0,vx:f?X(-2.2,2.2):0,vy:f?X(-1.8,1.8):0,orb:Nt>8&&xt()<.3?X(1.5,2.5):0,cx0:c,cy0:l}),(Nt===2||Nt===9)&&!Oe.some(h=>h.elite)&&Sp(),Nt%6===4&&Oe.filter(h=>h.type==="fighter").length<3&&ra(3,Nt%2,30,52),Nt++,Sn=1.45;for(let h=0;h<2;h++)Oe.push({type:"rock",x:X(-be,be),y:X(-bn,bn),z:gt+X(10,40),r:1.2,hp:1,m:Oi(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else Oe.some(i=>i.type==="ring")?Sn=.5:wi(Ri>=ne.need,Ri>=ne.need?"":He("ANILLOS {0}/{1}",Ri,ne.need)+" \xB7 "+He("Te faltaron {0} anillos: pasa por el centro",ne.need-Ri));else if(e==="squad"){if(Oe.filter(i=>i.type==="fighter").length<6&&Nt<ne.need+20){let r=X(-4,4),s=X(-8,2),a=Nt%3;ra(5,a),Nt+=5,Sn=4.5}else Sn=.5;xt()<.3&&Oe.push({type:"rock",x:X(-be,be),y:X(-bn,bn),z:gt,r:1,hp:1,m:Oi(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(Nt<ne.len){let i=Nt%6,r=X(-be*.6,be*.6),s=X(-bn*.6,bn*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],c=X(yt+l,_t+.4-l*.6);a=[r-o,c-l,r+o,c+l],Oe.push({type:"gate",x:0,y:0,z:gt,gap:a,slide:Nt>14&&i===5?X(-3,3):0,ph:X(0,6)}),Nt++,Sn=Math.max(.75,1.25-Nt*.015),Nt%5===3&&!Oe.some(f=>f.type==="fighter")&&ra(Nt>15?3:2,0,30,52),Nt%4===2&&Oe.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:gt+6,r:1.2,ax:0,ay:0})}else Oe.some(i=>i.type==="gate")?Sn=.5:wi(!0);else if(e==="mines"){let i=xt()<.3,r=i?3+Math.floor(xt()*3):1,s=X(-be,be),a=X(yt+1,_t-.5),o=xt()<.5;for(let l=0;l<r;l++)Oe.push({type:"mine",yset:1,x:$e(s+(o?(l-(r-1)/2)*3:0),-be,be),y:$e(a+(o?0:(l-(r-1)/2)*2.6),yt,_t),z:gt+l*(o?0:2),r:1.1,hp:1,ph:X(0,6),hunter:xt()<.35});xt()<.06*(1+.5*tt(3))&&Oe.push({type:"pow",yset:1,x:X(-be*.8,be*.8),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),Sn=X(.28,.5)*(1-Math.min(.35,Ne/90))/ss}else if(e==="cells"){Nt<ne.total&&Ne-(ne.lastCell||0)>1.6&&(ne.lastCell=Ne,Nt++,Oe.push({type:"cell",yset:1,x:X(-be*.85,be*.85),y:X(yt+1,_t-.3),z:gt,r:1,ax:0,ay:0}));let i=xt()<.5?1:-1,r=gt/Kn,s=i*X(16,24),a=-X(6,16),o=X(-be,be),l=X(yt,_t);Ne>5&&Ne-(ne.lastF||0)>13&&!Oe.some(c=>c.type==="fighter")&&(ne.lastF=Ne,ra(3,1,30,50)),Oe.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:gt,r:X(.9,1.5),hp:1,m:Oi(1.2),ax:X(0,6),ay:X(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),Sn=X(.22,.4)/ss,Nt>=ne.total&&!Oe.some(c=>c.type==="cell")&&wi(Wt>=ne.need,Wt>=ne.need?"":He("CELDAS {0}/{1}",Wt,ne.need)+" \xB7 "+He("Te faltaron {0} celdas de energ\xEDa",ne.need-Wt))}else if(e==="hunt"){Oe.filter(i=>i.elite).length<(Ne>30?2:1)&&Wt+Oe.filter(i=>i.elite).length<ne.need+2&&Sp();for(let i of Oe)i.elite&&!i.dead&&i.z<gt-10&&i.z>30&&xt()<.025&&Oe.push({type:"mine",yset:1,x:i.x,y:$e(i.y,yt,_t),z:i.z,r:1.1,hp:1,ph:X(0,6),hunter:!1});xt()<.25&&Oe.push({type:"rock",x:X(-be,be),y:X(-bn,bn),z:gt,r:1,hp:1,m:Oi(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),xt()<.04*(1+.5*tt(3))&&Oe.push({type:"pow",yset:1,x:X(-be*.7,be*.7),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),Sn=X(.3,.6)}else if(e==="nebula"){let i=xt();if(i<.62){let r=X(1,2);Oe.push({type:"rock",yset:1,x:X(-be,be),y:X(yt,_t),z:gt,r,hp:r>1.6?2:1,m:Oi(r),ax:X(0,6),ay:X(0,6),sx:X(-2,2),sy:X(-2,2),vx:X(-1.5,1.5),vy:0})}else if(i<.8)Oe.push({type:"mine",yset:1,x:X(-be,be),y:X(yt+1,_t-.5),z:gt,r:1.1,hp:1,ph:X(0,6),hunter:!1});else if(i<.86&&Ne-(ne.lastGate||-9)>3){ne.lastGate=Ne;let r=4.2,s=4,a=X(-be*.5,be*.5),o=X(yt+s,_t+.4-s*.6);Oe.push({type:"gate",x:0,y:0,z:gt,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}xt()<.05*(1+.5*tt(3))&&Oe.push({type:"pow",yset:1,x:X(-be*.7,be*.7),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),Sn=X(.25,.45)/ss}else e==="boss"&&(ve&&!Oe.some(i=>i.type==="fighter")&&Ne>3&&Ne-(ve.lastAdd||0)>7&&(ve.lastAdd=Ne,ra(ve.phase===3?4:3,1,26,44)),xt()<.35&&Oe.push({type:"rock",x:X(-be,be),y:X(-bn,bn),z:gt,r:1.1,hp:1,m:Oi(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),xt()<.05*(1+.5*tt(3))&&Oe.push({type:"pow",x:X(-be*.7,be*.7),y:X(-bn*.7,bn*.7),z:gt,r:1.2,ax:0,ay:0}),Sn=X(.5,.9))}function ra(n,e,t,i){let r=[...Array(n).keys()].sort(()=>xt()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(xt()*5))%5,c=(r[s]+.5)/n;Oe.push({type:"fighter",pat:l,x:o*(be+6+X(0,6)),y:-X(2,7),z:gt+s*18+X(0,12)+(e===1?Math.abs(a)*6:0),bx:$e(-be+1+c*(2*be-2)+X(-1,1),-be+1,be-1),by:X(yt+1,_t-1),r:2.4,hp:3,m:null,v:Math.floor(xt()*10),hold:X(t||30,i||55)*1.5,t:0,fireT:X(.8,2.4),dive:0,ph:s*1.3+X(0,2),diveAt:X(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function Sp(){Oe.push({type:"fighter",elite:!0,pat:5,x:X(-3,3),y:-12,z:gt+20,bx:0,by:-3,r:2.6,hp:ne&&ne.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:X(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var EM=["laser","laser","laser","missile","plasma"];function Jn(n,e,t,i,r,s,a){let o=Math.max(1,(t-O.zs)/s);a=a||"orb",zi.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"?.6:.7,hp:a==="missile"?1:0,t:0})}function SM(n){let e=n;me===Tt&&ua>0&&(ua-=n,n*=.5),me===Tt&&mr>0&&(mr-=e),me===Tt&&tt(15)>0&&fi<1&&(lo+=e,lo>=[0,90,70,50][tt(15)]&&(lo=0,fi=1,dn(se("\xA1BOMBA LISTA!"),O.x,O.y-2,0,W.org))),Ne+=n,gM+=n,me===yo&&Ne>2.4&&(me=Tt,Ne=0);for(let s of pM)s[2]-=n*(me===Tt?Kn*1.6:12),s[2]<-hr+1&&(s[2]+=gt+hr,s[0]=X(-60,60),s[1]=X(-80,80));let t=O.tx-O.x,i=O.ty-O.y,r=1-Math.exp(-e*14*(1+.12*tt(4))*ec.spd);O.x+=t*r,O.y+=i*r,O.zs+=(O.tz-O.zs)*r,O.bank+=(-t*.12-O.bank)*r,O.x=$e(O.x,-be,be),O.y=$e(O.y,yt,_t),O.zs=$e(O.zs,gr,co);for(let s of Oe)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=Hp()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=yt+1+(s.y+bn)/(2*bn)*(_t-yt-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*aa)))),s.type==="fighter"?s.y=$e(s.y,yt-2,_t):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=$e(s.y,yt,_t));Ls+=(O.x*.9-Ls)*(1-Math.exp(-n*5)),xp+=(O.y*.3-4.5-xp)*(1-Math.exp(-n*5)),Su=dr?0:O.bank*.25,O.roll>0&&(O.roll-=n),O.rollCd>0&&(O.rollCd-=n),cs>0&&(cs-=n),fa>0&&(fa-=n),da>0&&(da-=n);for(let s of Ti)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Kn*.5)*n;Ti=Ti.filter(s=>s.t<s.life);for(let s of pr)s.t+=n;if(pr=pr.filter(s=>s.t<1.1),me===Tt){if(MM(n),po>0&&(po-=n),!mo&&tt(12)>0&&(mc-=n,mc<=0&&(mo=!0)),tt(11)>0&&ui<ca&&(tc+=n,tc>=[0,60,45,30][tt(11)]&&(tc=0,ui++,dn(se("+1 ESCUDO"),O.x,O.y-2,0,W.grn))),yu-=n,yu<=0&&!jn){yu=.16*(1-.1*tt(0));let s=tt(8),a=O.x,o=O.y;pn.push({x:a-.9,y:o,z:O.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:O.zs+1.5,vz:120,pierce:s}),tt(7)>=1&&pn.push({x:a-2.3,y:o,z:O.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:O.zs+1,vz:120,vx:3,pierce:s}),tt(7)>=2&&pn.push({x:a,y:o-.4,z:O.zs+2,vz:125,pierce:s}),mr>0&&pn.push({x:a,y:o,z:O.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:O.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:O.zs+2,vz:130,pierce:s+1,mult:1}),Rt(880,.04,"square",.012,600)}if(tt(9)>0&&(nc-=n,nc<=0)){nc=[0,6,4.5,3][tt(9)];let s=null,a=1e9;for(let o of Oe)if((o.type==="fighter"||o.type==="rock"||o.type==="core")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-O.x,o.y-O.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&ve&&ve.phase!==2&&(s=ve),s&&(pn.push({x:O.x,y:O.y,z:O.zs+1,vx:X(-12,12),vy:-14,vz:25,target:s,mult:1}),Rt(420,.2,"sawtooth",.03,900))}if(tt(14)>0&&(ic-=n,ic<=0&&(ic=.5/tt(14),pn.push({x:O.x+3.4,y:O.y-1.4,z:O.zs+1,vz:115}))),tt(2)>0)for(let s of Oe)s.type==="pow"&&s.z<45&&(s.x+=(O.x-s.x)*n*.9*tt(2),s.y+=(O.y-s.y)*n*.9*tt(2));if(jn&&(oo-=n,oo<=0&&mn.length<8)){oo=.14;let s=null,a=1e9;for(let o of Oe)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="bossbody")&&o.z>O.zs+4&&o.z<110&&!mn.includes(o)){let l=Math.hypot(o.x-O.x,o.y-O.y)+o.z*.05;l<a&&(a=l,s=o)}ve&&ve.phase!==2&&!mn.some(o=>o===ve)&&ve.z<110&&Math.hypot(ve.x-O.x,ve.y-O.y)+ve.z*.05<a&&(s=ve),s&&(mn.push(s),Rt(1200+mn.length*90,.05,"sine",.04))}for(let s of pn){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,c=a.z-s.z,f=Math.hypot(o,l,c)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,n*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(c/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*n,s.y+=(s.vy||0)*n,s.z+=s.vz*n}for(let s of Oe)if(s.type==="fighter"){s.t+=n;let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=Kn*1.25*n;let u=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*u,s.y+=(s.by-s.y)*u,s.z<=O.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=X(4,9),s.wf=X(.9,1.7),s.wz=X(3,7))}else if(s.dive)s.z-=Kn*1.6*n,s.x+=(O.x-s.x)*n*1.2,s.y+=(O.y-s.y)*Math.min(1,n*2),s.spin+=n*6;else{s.at+=n,s.bx+=(O.x-s.bx)*n*.08,s.bx=$e(s.bx,-be+1,be-1);let u=s.at,p=O.zs+s.hold,g,x,m,d;switch(s.pat){case 1:d=u*2+s.ph,g=s.bx+Math.cos(d)*5.5,x=-5+Math.sin(d)*5,m=p+Math.sin(u*.6+s.ph)*4,s.spin=d;break;case 2:d=u*1.3+s.ph,g=s.bx+Math.sin(u*.7)*5,x=-5-Math.sin(d)*5.5,m=p+Math.cos(d)*10,s.pitch=d;break;case 3:d=u*1.1+s.ph,g=$e(O.x+Math.cos(d)*be*.85,-be-1,be+1),x=-5+Math.sin(u*1.4+s.ph)*5.5,m=p+Math.sin(d)*9;break;case 4:d=u*.9+s.ph,g=Math.sin(d)*(be+.5),x=-5+Math.cos(u*1.8)*5.5,m=p+Math.cos(d)*8;break;default:g=$e(s.bx+Math.sin(u*s.wf+s.ph)*s.wa,-be-1,be+1),x=-5+Math.sin(u*1.3+s.ph)*5,m=p+Math.sin(u*.8+s.ph*1.7)*s.wz*1.5;case 5:d=u*.45+s.ph,g=$e(O.x*.4+Math.sin(u*1.7+s.ph)*(be-1),-be,be),x=-5+Math.cos(u*1.3)*5.5,m=O.zs+30+(Math.sin(d)*.5+.5)*70,s.spin=Math.sin(u*2.5)*2.2;break}if(!s.evT||s.evT<=0){for(let y of pn)if(!y.target&&y.z<s.z&&s.z-y.z<22&&Math.abs(y.x-s.x)<2.6&&Math.abs(y.y-s.y)<3){s.evx=(s.x>=y.x?1:-1)*X(5,8),s.evy=(s.y>=y.y?1:-1)*X(2,4),s.evT=X(.5,.9);break}}s.evT>0&&(s.evT-=n,g+=s.evx,x+=s.evy,s.spin+=n*5*Math.sign(s.evx));let v=Math.min(1,n*3.5);s.x+=(g-s.x)*v,s.y+=($e(x,yt-1,_t)-s.y)*v,s.z+=(m-s.z)*v,s.at>s.diveAt&&(s.dive=1,Jn(s.x,s.y,s.z,O.x,O.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>O.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=X(.85,1.6)*(s.elite?.7:1),s.burst=s.elite?4:3,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let u=s.elite?"beam":EM[Nn%5]||"laser";u==="missile"?s.burst===1&&Jn(s.x,s.y,s.z-1.5,O.x,O.y,20,"missile"):u==="beam"?(Jn(s.x-1.2,s.y,s.z-1.5,O.x-.6,O.y,44,"beam"),Jn(s.x+1.2,s.y,s.z-1.5,O.x+.6,O.y,44,"beam")):Jn(s.x,s.y,s.z-1.5,O.x+X(-.6,.6),O.y+X(-.5,.5),u==="laser"?46:30,u)}Ti.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:W.red}),Rt(330,.06,"triangle",.02,200)}let c=(s.x-a)/n,f=(s.y-o)/n,h=(s.z-l)/n;s.bank=(s.bank||0)+($e(-c*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+($e(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+($e(c*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Kn*n,s.slide){let a=Math.sin(Ne*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else s.type==="core"?(s.a+=n*1.4,s.x=ve.x+Math.cos(s.a)*7.5,s.y=ve.y+Math.sin(s.a*1.3)*3,s.z=ve.z-7+Math.sin(s.a)*5):(s.z-=Kn*n,s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&xt()<.7&&Ti.push({x:s.x+X(-.4,.4)*s.r,y:s.y+X(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:X(.25,.5),col:s.comet?xt()<.5?W.cyan:"#cfefff":xt()<.5?W.org:W.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=$e(s.cx0+Math.cos(s.oa)*s.orb*1.6,-be,be),s.y=$e(s.cy0+Math.sin(s.oa)*s.orb,yt+1,_t-.5)),(s.x>be||s.x<-be)&&(s.vx=-s.vx),s.vy&&(s.y<yt+1||s.y>_t-.5)&&(s.vy=-s.vy)));for(let s of Oe)if(s.type==="mine"&&!s.dead&&s.z>O.zs+2&&s.z<34&&(s.hunter||ne.kind==="hunt")){let a=O.x-s.x,o=O.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}ve&&bM(n);for(let s of pn)if(!s.dead){for(let a of Oe)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,Hu(a,(s.target?3:1)*(1+.5*tt(6))*ec.atk,s.mult||1),s.dead)break}!s.dead&&ve&&ve.phase!==2&&Math.abs(ve.z-s.z)<7&&Math.hypot(ve.x-s.x,ve.y-s.y)<9.5&&(s.dead=!0,Gp((s.target?6:1)*ec.atk)),s.z>gt+10&&(s.dead=!0)}pn=pn.filter(s=>!s.dead);for(let s of Oe)if(!(s.dead||s.type==="core")){if(s.z<=O.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-O.x,s.y-O.y);if(s.type==="ring")a<s.r-.5&&(Ri++,Kt+=300+Math.round((s.r-a)*120),dn(se("\xA1ANILLO!"),s.x,s.y,0,W.yel),Rt(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*tt(2)&&(Wt++,Kt+=200,dn(se("+1 ENERG\xCDA"),s.x,s.y,0,W.grn),Rt(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*tt(2)&&yM(s);else if(s.type==="pow")a<s.r+1.3+1.5*tt(2)&&(ui<ca&&ui++,Kt+=250,dn("+1",s.x,s.y,0,W.grn),Rt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;O.x>o[0]+.9&&O.x<o[2]-.9&&O.y>o[1]+.6&&O.y<o[3]-.6?(Kt+=120,Rt(520,.05,"triangle",.03)):rc("una compuerta"),Ri++}else a<s.r+.65?O.roll>0?(s.dead=!0,Ci(s.x,s.y,0,W.cyan,12)):rc(s.type==="mine"?"una mina":s.type==="fighter"?"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(Kt+=40)}s.z<-hr+2&&(s.dead=!0)}for(let s of zi){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>O.zs+4){let a=Math.max(1,(s.z-O.zs)/20);s.vx+=((O.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((O.y-s.y)/a-s.vy)*Math.min(1,n*2.2),xt()<.8&&Ti.push({x:s.x,y:s.y,z:s.z+.8,vx:X(-1,1),vy:X(-1,1),vz:6,t:0,life:X(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=O.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-O.x,s.y-O.y)<s.r+.45&&(O.roll>0?(dn(se("\xA1DESVIADO!"),O.x,O.y-2,0,W.cyan),pn.push({x:s.x,y:s.y,z:O.zs+.5,vz:90,mult:2}),Rt(1500,.06,"square",.03)):rc({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"un cristal del Tit\xE1n"}[s.kind]||"un disparo del Tit\xE1n")))}for(let s of zi)if(s.kind==="missile"&&!s.dead){for(let a of pn)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<1.1){a.dead=!0,s.dead=!0,Ci(s.x,s.y,s.z,W.org,14),Kt+=60;break}}zi=zi.filter(s=>!s.dead&&s.z>-hr+1),Oe=Oe.filter(s=>!s.dead),(ne.kind==="rocks"||ne.kind==="mines"||ne.kind==="nebula")&&Ne>=ne.time&&wi(!0),ne.kind==="hunt"&&Wt>=ne.need&&wi(!0),ne.kind==="hunt"&&Ne>=ne.time&&Wt<ne.need&&wi(!1,He("INTERCEPTORES {0}/{1}",Wt,ne.need)+" \xB7 "+se("Se acab\xF3 el tiempo")),ne.kind==="squad"&&Wt>=ne.need&&wi(!0),ne.kind==="squad"&&Nt>=ne.need+20&&!Oe.some(s=>s.type==="fighter")&&Wt<ne.need&&wi(!1,He("CAZAS {0}/{1}",Wt,ne.need)+" \xB7 "+He("Escaparon demasiados: te faltaron {0}",ne.need-Wt))}}function Hu(n,e,t){if(n.hp-=e,n.hp>0){Rt(300,.04,"square",.02);return}if(n.dead=!0,mn=mn.filter(i=>i!==n),n.type==="rock"){if(Kt+=(n.big?60:25)*t,Ci(n.x,n.y,n.z,W.org,n.big?26:12),Bi(.07),n.big)for(let i=0;i<3;i++)Oe.push({type:"rock",x:n.x+X(-1,1),y:n.y+X(-1,1),z:n.z,r:1,hp:1,m:Oi(1),ax:0,ay:0,sx:2,sy:2,vx:X(-4,4),vy:X(-4,4)})}else if(n.type==="fighter")Wt++,dc+=3,Kt+=(n.dive?300:150)*t,Ci(n.x,n.y,n.z,W.mag,30),Bi(.1);else if(n.type==="core")Kt+=500,Ci(n.x,n.y,n.z,W.yel,40),Bi(.15);else if(n.type==="mine"){Kt+=80*t,Ci(n.x,n.y,n.z,W.red,28),Bi(.12);for(let i of Oe)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,Hu(i,1,t),dn(se("\xA1EXPLOSI\xD3N EN CADENA!"),i.x,i.y,i.z,W.org))}}function bM(n){let e=ve;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let t=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,Rt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,t=e.ct<1.3?O.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(t-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}if(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2,e.variant||TM(n),e.fireT-=n,e.fireT<=0){if(e.variant===1&&e.phase!==2){let t=e.atk=((e.atk|0)+1)%4;if(t===0){e.fireT=2.2;let i=12,r=Math.floor(xt()*i),s=X(18,30);for(let a=0;a<i;a++)if(a!==r&&a!==(r+1)%i){let o=Math.PI*2*a/i;Jn(e.x,e.y,e.z-4,O.x+Math.cos(o)*5,O.y+Math.sin(o)*4,s,"shard")}}else if(t===1){e.fireT=1.6;for(let i=0;i<6;i++)Jn(e.x+X(-4,4),e.y+X(-3,3),e.z-4,O.x+X(-2.5,2.5),O.y+X(-2,2),22+i*5,"shard")}else if(t===2){e.fireT=1.9;for(let i=0;i<7;i++){let r=-be+i*(2*be/6);Jn(r,yt-4,e.z-10,r+X(-1,1),$e(O.y+X(-1,1),yt,_t),X(24,34),"shard")}}else{e.fireT=e.phase===3?.9:1.3;for(let i=-2;i<=2;i++)Jn(e.x,e.y,e.z-4,O.x+i*3.4+Math.sin(e.t*3)*2,O.y+i%2*2.5,36,"beam")}}else if(e.phase===1){e.fireT=1.8;let t=6,i=X(17,27);for(let r=0;r<t;r++){let s=Math.PI*2*r/t+e.t;Jn(e.x,e.y,e.z-4,O.x+Math.cos(s)*4,O.y+Math.sin(s)*2,i+r,"spore")}Jn(e.x,e.y,e.z-4,O.x,O.y,i+8,"spore")}else if(e.phase===2){e.fireT=1.2;for(let t of Oe)t.type==="core"&&Jn(t.x,t.y,t.z,O.x,O.y,X(28,40),e.variant?"shard":"spore")}else{e.fireT=.9;for(let t=0;t<7;t++){let i=Math.PI*2*t/7+e.t*2;Jn(e.x,e.y,e.z-4,O.x+Math.cos(i)*6,O.y+Math.sin(i)*2,X(20,32),"spore")}}Rt(180,.2,"sawtooth",.04,90)}e.phase===2&&!Oe.some(t=>t.type==="core")&&(e.phase=3,dn(se("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,W.yel),Rt(400,.4,"square",.05,900))}function TM(n){let e=ve;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+xt()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,c=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,h=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-O.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=O.x,t.ty=O.y,t.tz=O.zs,Rt(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),p=u*u*(3-2*u);c+=(t.tx-c)*p,f+=(t.ty-f)*p,h+=(t.tz-h)*p,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);c+=(t.tx-c)*u,f+=(t.ty-f)*u,h+=(t.tz-h)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+xt()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let p=u/17,g=a+r*6,x=o+s*6+2,m=(l+h)/2+3,d=1-p;t.pts.push([d*d*a+2*d*p*g+p*p*c,d*d*o+2*d*p*x+p*p*f,d*d*l+2*d*p*m+p*p*h])}if(me===Tt)for(let u=11;u<18;u++){let p=t.pts[u];if(Math.abs(p[2]-O.zs)<1.8&&Math.hypot(p[0]-O.x,p[1]-O.y)<1.1+(1.1-u*.048)){rc("un tent\xE1culo");break}}}}function Gp(n){let e=ve;if(e.phase!==2){if(e.hp-=n,Kt+=10*n,xt()<.3&&Ci(e.x+X(-4,4),e.y+X(-4,4),e.z-5,W.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,dn(se("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,W.yel),Rt(260,.4,"square",.05,700),mn=mn.filter(t=>t!==e);for(let t=0;t<3;t++)Oe.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:Oi(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(Ci(e.x,e.y,e.z,W.grn,90),Ci(e.x,e.y,e.z,W.yel,60),Bi(.3),Kt+=3e3,ve=null,wi(!0))}}function wM(){if(fi>0||tt(15)>0){let t=_*8,i=xe-_*21,r=fi>0;C.save(),C.globalAlpha=r?.95:.35,C.fillStyle="rgba(255,77,94,.25)",C.strokeStyle=W.red,C.lineWidth=2*zt,C.beginPath(),C.arc(t,i,_*4.6,0,7),C.fill(),C.stroke(),C.restore(),ae("\u{1F4A3}",t,i,_*4.4,"#fff","center","bold",r?1:.4),(fi>1||!r)&&ae(r?"x"+fi:Math.ceil([0,90,70,50][tt(15)]-lo)+"s",t+_*4.5,i-_*3.8,_*2.6,r?W.yel:W.gry)}{let t=_*15;ua>0&&(ae(He("C\xC1MARA LENTA {0} s",Math.ceil(ua)),_*3,t,_*2.8,W.pur,"left"),t+=_*4),mr>0&&ae(He("TRIPLE DISPARO {0} s",Math.ceil(mr)),_*3,t,_*2.8,W.cyan,"left")}if(ne&&ne.bannerT&&Ne<ne.bannerT&&me===Tt){let t=Math.min(1,(ne.bannerT-Ne)*2);_c(He("OLEADA {0}/3",(ne.wave||0)+1),D/2,xe*.3,_*8,W.yel),ae(se("\xA1Respira! Premios a la vista"),D/2,xe*.3+_*8,_*3.4,W.grn,"center","bold",t)}for(let t=0;t<ca;t++){C.strokeStyle=t<ui?W.cyan:"#334",C.fillStyle=t<ui?"rgba(34,240,255,.25)":"transparent",C.lineWidth=2*zt;let i=Math.min(_*5.6,_*26/ca),r=_*5+t*i,s=_*7;C.beginPath(),C.moveTo(r,s-_*2.4),C.lineTo(r+_*2.2,s-_*1.4),C.lineTo(r+_*1.8,s+_*1.4),C.lineTo(r,s+_*2.6),C.lineTo(r-_*1.8,s+_*1.4),C.lineTo(r-_*2.2,s-_*1.4),C.closePath(),C.fill(),C.stroke()}ae(Hn(Math.round(Kt)),D-_*15,_*7,_*5,"#fff","right"),C.strokeStyle="#fff",C.lineWidth=2*zt,C.beginPath(),C.arc(D-_*7,_*7,_*4,0,7),C.stroke(),C.fillStyle="#fff",C.fillRect(D-_*8.4,_*5.2,_*.9,_*3.6),C.fillRect(D-_*6.5,_*5.2,_*.9,_*3.6);let n="",e=0;if(ne.kind==="rocks")n=He("BALIZA {0} s",Math.max(0,Math.ceil(ne.time-Ne))),e=Ne/ne.time;else if(ne.kind==="rings")n=He("ANILLOS {0}/{1}",Ri,ne.need),e=Ri/ne.need;else if(ne.kind==="squad")n=He("CAZAS {0}/{1}",Wt,ne.need),e=Wt/ne.need;else if(ne.kind==="trench"){let t=Math.round(Ri/ne.len*100);n=He("TRINCHERA {0} %",t),e=Ri/ne.len}else ne.kind==="boss"?(n=ne.boss,e=ve?ve.hp/ve.max:0):ne.kind==="mines"||ne.kind==="nebula"?(n=He("BALIZA {0} s",Math.max(0,Math.ceil(ne.time-Ne))),e=Ne/ne.time):ne.kind==="cells"?(n=He("CELDAS {0}/{1}",Wt,ne.need),e=Wt/ne.need):ne.kind==="hunt"&&(n=He("INTERCEPTORES {0}/{1} \xB7 {2} s",Wt,ne.need,Math.max(0,Math.ceil(ne.time-Ne))),e=Wt/ne.need);ae(n,D/2,_*5,_*3.6,ne.col),C.fillStyle="rgba(255,255,255,.12)",C.fillRect(D*.3,_*8,D*.4,_*1.2),C.fillStyle=ne.col,C.fillRect(D*.3,_*8,D*.4*$e(e,0,1),_*1.2);{let t=$u(),i=(O.tz-gr)/(co-gr),r=t.y1-i*(t.y1-t.y0);C.globalAlpha=.35,C.fillStyle="#0a1430",C.beginPath(),C.roundRect(t.x-_*2,t.y0-_*2,_*4,t.y1-t.y0+_*4,_*2),C.fill(),C.globalAlpha=.7,C.strokeStyle=W.cyan,C.lineWidth=1.5*zt,C.stroke(),C.globalAlpha=1,C.fillStyle=W.cyan,C.beginPath(),C.arc(t.x,r,_*2.6,0,7),C.fill(),ae("\u25B2",t.x,t.y0-_*5,_*3,W.cyan),ae("\u25BC",t.x,t.y1+_*5,_*3,W.cyan);let s=(_t-O.y)/(_t-yt);C.globalAlpha=.6,C.fillStyle=W.grn,C.fillRect(_*3,xe*.62-s*xe*.2,_*1.2,s*xe*.2),C.strokeStyle=W.grn,C.strokeRect(_*3,xe*.42,_*1.2,xe*.2),C.globalAlpha=1}C.globalAlpha=O.rollCd>0?.3:.9,C.strokeStyle=W.cyan,C.lineWidth=2*zt,C.beginPath(),C.arc(_*8,xe-_*9,_*4.2,0,7),C.stroke(),ae("\u27F2",_*8,xe-_*9,_*5,W.cyan),C.globalAlpha=1}function AM(){C.save(),C.shadowColor=W.cyan,C.shadowBlur=_*4,ae(se("HORIZONTE"),D/2,xe*.075,_*11,"#E9FDFF"),C.restore(),ae("E S Q U I V A",D/2,xe*.075+_*9,_*3.6,W.yel),ae(se("MODO 3D"),D/2,xe*.075+_*15,_*3.4,W.mag),ae(`\u25C6 ${Hn(Hs("cr"))}`,_*5,_*6,_*3.4,"#FFD23A","left");let n=Bp(),e=2;Zn=$e(Zn,0,e),ae(Zn>=2?se("PACK COMPLETO \xB7 NIVELES 11-100"):He("SECTOR {0} \xB7 {1}",Zn+1,Op(Zn)),D/2,xe*.335,_*3.1,Zn>=2?W.yel:W.gry),Zn>0&&(ae("\u25C0",_*6,xe*.335,_*5,"#fff"),gn.push({id:"secprev",x:0,y:xe*.335-_*5,w:_*14,h:_*10})),Zn<e&&(ae("\u25B6",D-_*6,xe*.335,_*5,"#fff"),gn.push({id:"secnext",x:D-_*14,y:xe*.335-_*5,w:_*14,h:_*10}));let t=xe*.36,i=_*13.4,r=_*11.6;if(Zn>=2){let o=D*.08,l=D*.84,c=i*5-_*2;C.save(),C.strokeStyle=W.yel,C.lineWidth=2*zt,C.shadowColor=W.yel,C.shadowBlur=_*2,C.fillStyle="rgba(6,10,26,.78)",C.beginPath(),C.roundRect(o,t,l,c,_*3),C.fill(),C.stroke(),C.restore(),ae("\u{1F512}",D/2,t+_*12,_*9,W.yel),ae(se("PR\xD3XIMAMENTE"),D/2,t+_*24,_*5,W.yel),[se("90 niveles nuevos, m\xE1s complejos"),se("Escenarios, enemigos y jefes distintos"),se("Nuevas armas y mec\xE1nicas 3D"),se("Llegar\xE1n en futuras versiones, con un coste asociado")].forEach((h,u)=>ae(h,D/2,t+_*(32+u*6),_*2.9,u===3?W.cyan:"#fff","center","normal")),ae(n>=yr?se("\xA1Has superado los 10 niveles gratuitos!"):se("Supera los 10 niveles gratuitos"),D/2,t+c-_*4,_*2.7,W.grn,"center","normal")}else for(let o=0;o<5;o++){let l=Zn*5+o,c=t+o*i,f=Fp(l),h=D*.08,u=D*.84,p=l>=yr;C.save(),C.globalAlpha=p?.45:1,C.strokeStyle=f.col,C.lineWidth=2*zt,C.shadowColor=f.col,C.shadowBlur=_*1.5,C.fillStyle="rgba(6,10,26,.72)",C.beginPath(),C.roundRect(h,c,u,r,_*3),C.fill(),C.stroke(),C.restore(),ae(String(l+1),h+_*6.5,c+r/2,_*(l+1>99?4:5.5),f.col),ae(p?"\u{1F512} "+se(f.name):se(f.name),h+_*13,c+r*.36,_*3.6,"#fff","left"),ae(f.goal(),h+_*13,c+r*.7,_*2.6,W.gry,"left","normal");let g=zn.stars[l]||0;for(let x=0;x<3;x++)ae("\u2605",h+u-_*14+x*_*4.4,c+r*.36,_*3.8,x<g?W.yel:"#333");zn.best[l]&&ae(He("R\xC9CORD {0}",zn.best[l]),h+u-_*3,c+r*.72,_*2.5,W.gry,"right","normal"),p||gn.push({id:"lv"+l,x:h,y:c,w:u,h:r})}let s=t+5*i+_*2;ae(He("Comodidad (c\xE1mara fija): {0}",se(dr?"S\xCD":"NO")),D/2,s,_*3,W.gry,"center","normal"),gn.push({id:"comfort",x:D*.1,y:s-_*3,w:D*.8,h:_*6}),s+=_*4.4,ae(He("Pilotas: {0} \xB7 nivel {1}",se(un[ye.p.shipSel].name),ye.p.ships[ye.p.shipSel].lv),D/2,s,_*2.6,W.gry,"center","normal",.9);let a=Math.min(xe-_*9,s+_*11);rs("TALLER",D*.28,a,W.org,"taller",D*.4),rs("VOLVER",D*.72,a,W.pur,"back",D*.4)}function RM(){C.globalAlpha=.55,C.fillStyle="#000",C.fillRect(0,xe*.27,D,xe*.36),C.globalAlpha=1,_c(He("NIVEL {0}",Nn+1),D/2,xe*.33,_*8,ne.col),ae(He("SECTOR {0} \xB7 {1}",ne.sec+1,Op(ne.sec)),D/2,xe*.295,_*2.8,W.gry),ae(se(ne.name),D/2,xe*.4,_*4.6,"#fff"),ae(ne.goal(),D/2,xe*.45,_*3.6,W.yel);let n=xe*.5;for(let e of fo(se("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),D*.86,_*2.8))ae(e,D/2,n,_*2.8,W.gry,"center","normal"),n+=_*3.8;for(let e of fo(se("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),D*.86,_*2.6))ae(e,D/2,n,_*2.6,W.gry,"center","normal",.7),n+=_*3.6}function CM(){if(C.globalAlpha=.6,C.fillStyle="#000",C.fillRect(0,0,D,xe),C.globalAlpha=1,_c(se(bi?"NIVEL SUPERADO":"NIVEL FALLIDO"),D/2,xe*.22,_*7,bi?W.grn:W.red),!bi&&Cu){let e=Cu.split(" \xB7 ");ae(e[0],D/2,xe*.285,_*3.8,W.yel,"center","bold",1,D*.9),e[1]&&ae(e[1],D/2,xe*.325,_*3,"#fff","center","normal",1,D*.9)}if(bi)for(let e=0;e<3;e++)ae("\u2605",D/2+(e-1)*_*13,xe*.3,_*11,e<Math.max(1,ui)?W.yel:"#333");ae(`${Hn(Math.round(Kt))} ${se("puntos")}`,D/2,xe*.39,_*5,"#fff"),ha&&ae(He("+{0} cr\xE9ditos",Hn(ha*10))+(ns.nuc?He(" \xB7 +{0} n\xFAcleos",ns.nuc):"")+(ns.frag?He(" \xB7 +{0} fragmentos",ns.frag):"")+(ns.lic?He(" \xB7 +{0} licencia de vuelo",ns.lic):""),D/2,xe*.43,_*3.2,"#FFD23A"),xc&&ae(xc,D/2,xe*.465,_*3.4,W.cyan);let n=xe*.52;bi&&Nn+1<yr?(rs("SIGUIENTE",D/2,n,W.grn,"next"),n+=_*15):bi&&(ae(se("\xA1Has superado los 10 niveles gratuitos!"),D/2,n-_*3,_*3.2,W.yel),ae(se("Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado"),D/2,n+_*2,_*2.6,W.gry,"center","normal"),n+=_*12),bi||(rs("REINTENTAR",D/2,n,W.cyan,"retry"),n+=_*15),rs("TALLER",D/2,n,W.org,"taller"),n+=_*15,rs("MEN\xDA",D/2,n,W.pur,"menu")}function PM(){C.globalAlpha=.6,C.fillStyle="#000",C.fillRect(0,0,D,xe),C.globalAlpha=1,_c(se("PAUSA"),D/2,xe*.3,_*9,W.cyan),rs("CONTINUAR",D/2,xe*.45,W.grn,"resume"),rs("TALLER",D/2,xe*.45+_*15,W.org,"taller"),rs("MEN\xDA",D/2,xe*.45+_*30,W.pur,"menu")}var fs=window.EsquivaAndroid||null,Vp=window.parent!==window;if(fs)try{ls=fs.getLang()|0,document.documentElement.lang=["es","en","zh"][ls]}catch{}var pa=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],ku=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],bp=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],gc=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],un=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],Wp=["Ataque","Escudo","Velocidad","Casco"],Pu=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],IM=[10,20,35,50],LM=[0,6,14,30],DM=[0,2e3,6e3,15e3],Gu=["MORRO","ALAS","MOTORES","CA\xD1ONES"],as=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],_o=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],vc=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],Iu=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],NM=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y chatarra","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],Xp=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],UM=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],OM=[1,2,3.2],qp=(n,e)=>Math.round(UM[n]*OM[Math.min(2,e)]/5)*5,Yp=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],FM=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],ye={p:null};function BM(){return un.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function zM(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==un.length)&&(n.ships=BM());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);return n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=$e(n.paint,0,_o.length-1),n.trail=$e(n.trail,0,vc.length-1),n.shipSel=$e(n.shipSel,0,un.length-1),n.ships[n.shipSel].own||(n.shipSel=0),n}function Vu(){let n=null;if(fs)try{n=JSON.parse(fs.getProg())}catch{}return n||(n=zs.get("prog",{})),ye.p=zM(n),ye.p}function Dn(){let n=ye.p,e=vo(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:_o[n.paint][1]||0},n.hull=un[n.shipSel].hull,fs)try{fs.setProg(JSON.stringify(n))}catch{}else{let t=zs.get("prog",{});zs.set("prog",Object.assign(t,n))}}var Hs=n=>n==="cr"?ye.p.scrap*10:ye.p[n]|0;function os(n,e){n==="cr"?ye.p.scrap=Math.max(0,ye.p.scrap+Math.round(e/10)):ye.p[n]=Math.max(0,(ye.p[n]|0)+e)}var Lu=n=>Object.keys(n).every(e=>Hs(e)>=n[e]);function Mc(n){if(!Lu(n))return!1;for(let e in n)os(e,-n[e]);return!0}var Hn=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,ls===0?".":",");function HM(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${Hn(n[e])} ${se(pa.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var vu=n=>Math.round(50+8*Math.pow(n,1.3));function hs(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=vu(e);)t-=vu(e),e++;return{lv:e,into:t,need:e<100?vu(e):0,name:ku[Math.min(10,Math.floor(e/10))]}}var xc="";function ma(n){let e=hs(ye.p.xp).lv;ye.p.xp+=Math.max(0,Math.round(n));let t=hs(ye.p.xp).lv;return t>e&&(ye.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(ye.p.crys+=2,ye.p.plan+=1),xc=He("\xA1RANGO {0}! \xB7 {1}",t,se(hs(ye.p.xp).name))),t>e}function vo(n,e){let t=un[n],i=ye.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,c)=>l+t.gr[c]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,c)=>{let f=(as[c][l]||{}).m;f&&f.forEach((h,u)=>o[u]+=h)}),{tier:s,lv:r,v:a.map((l,c)=>Math.round(l*o[c]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function Wu(n){let e=ye.p.ships[n];if(e.lv>=50)return null;if(e.lv>=IM[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:DM[t],frag:LM[t]}}}return{evolve:!1,cost:{cr:Math.round((150+40*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/4)}}}function kM(n){let e=Wu(n);if(!e||!Mc(e.cost))return!1;let t=ye.p.ships[n];return e.evolve?(t.evo++,ma(80)):(t.lv++,ma(15)),Dn(),!0}function GM(n){let e=un[n],t=hs(ye.p.xp).lv;return ye.p.ships[n].own||t<e.rank||!Mc({plan:e.plans})?!1:(ye.p.ships[n].own=1,Dn(),!0)}function Du(n,e){let t=as[n][e];return e===0||hs(ye.p.xp).lv>=(t.rank||0)||(ye.p.partsOwned[n]||[]).includes(e)}var Zp=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},VM=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},Jp=()=>ye.p.lastChestDay!==Zp(),go=()=>(Jp()?1:0)+(ye.p.artPend|0);function $p(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var Tp={cr:[300,600,1200,2500,5e3,1e4],nuc:[1,2,4,7,12,20],frag:[0,1,3,5,9,16],crys:[0,0,1,2,5,10],plan:[0,0,0,1,2,3],caps:[0,1,1,2,3,4]};function WM(){if(!go())return null;let n=ye.p.chestStreak;Jp()?(ye.p.chestStreak=ye.p.lastChestDay===VM()?ye.p.chestStreak+1:1,n=ye.p.chestStreak,ye.p.lastChestDay=Zp()):ye.p.artPend--;let e=$p(hs(ye.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in Tp){let o=Tp[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;os(a,l),s[a]=l}}return typeof ye.p.cores=="number"&&(ye.p.cores=Math.min(9,ye.p.cores+1)),ye.p.artSeen=!0,ma(20),Dn(),{rar:r,got:s}}function XM(){if(!Mc({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(as.forEach((i,r)=>i.forEach((s,a)=>{Du(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(ye.p.partsOwned[i]=ye.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);os(t,i),e={k:t,n:i}}return ma(5),Dn(),e}var qM=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],wp=[null,11824127,16756768,2883504,16726862],Ap=[null,2757712,9067038,2906746,3811886];function YM(n,e,t){t=t|0;let i=Object.assign({},qM[n]);wp[t]&&(i.glow=wp[t],i.body=new De(i.body).lerp(new De(Ap[t]),.55).getHex(),i.body2=new De(i.body2).lerp(new De(Ap[t]),.35).getHex());let r=e!=null?new De(e).lerp(new De(i.body),.35):new De(i.body);return{body:new ft({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?K.hull.map:null}),body2:new ft({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new ot({color:vt(i.glow,2.6),toneMapped:!1}),dark:new ft({color:789776,roughness:.25,metalness:.3}),panel:new ft({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:K.glass,glowHex:i.glow}}function ZM(n,e,t){return new rr(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function JM(n){let e=new As;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function qn(n,e,t,i){let r=new Q(ZM(JM(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Bt=(n,e,t,i)=>new Q(new En(n,e,t),i),oi=(n,e,t,i,r)=>new Q(new Wn(n,e,t,i),r);function Kp(n,e,t,i,r){let s=un[n],a=YM(e,i,n),o=new bt,l=new bt;o.add(l);let[c,f,h,u]=t||[0,0,0,0],p=[],g=[1,1.35,.85,1.5][c],x=[1,.8,1.35,.7][c],m=[1,.85,1,1.2][f],d=[1,1.5,1,1.25][f];if(e===0){let M=new Q(new ai(1,0),a.body);M.scale.set(2.3*m,.42,2.5*g),l.add(M);let S=new Q(new ai(1,0),a.body2);S.scale.set(.75*x,.6,1.9*g),S.position.y=.18,l.add(S);for(let H of[1,-1]){let Z=oi(.52,.52,.14,8,a.body2);Z.position.set(H*1.05*m,.28,.15),l.add(Z);let L=oi(.42,.42,.16,8,a.glow);L.position.set(H*1.05*m,.29,.15),l.add(L);for(let G=-2;G<=2;G++){let j=Bt(.7,.02,.05,a.dark);j.position.set(H*1.05*m,.38,.15+G*.14),l.add(j)}let B=Bt(.06,.04,.7,a.glow);B.position.set(H*.5,.22,-1.2*g),B.rotation.y=H*.35,l.add(B)}let U=Bt(.5,.05,.12,a.glow);U.position.set(0,.42,-.8*g),l.add(U)}else if(e===1){let M=qn([0,2.6*g,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);M.position.y=-.1,l.add(M);let S=qn([0,1.9*g,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);S.position.y=.3,l.add(S);for(let U of[1,-1]){let H=Bt(.42,.38,3.6,a.body2);H.position.set(U*.95,0,-.1),l.add(H);let Z=qn([.2,.2,2.4*m,-.4*d,2.5*m,-1.6*d,.3,-1.2],.18,a.body,.04);Z.scale.x=U,Z.position.set(0,-.05,.3),l.add(Z);let L=qn([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);L.rotation.set(0,0,U*1.2),L.position.set(U*2.3*m,.2,-.9*d),l.add(L);for(let G=0;G<3;G++){let j=Bt(.06,.05,.5,a.glow);j.position.set(U*(1.2+G*.38)*m,.16,-.4-G*.25),l.add(j)}let B=Bt(.05,.05,1.6,a.glow);B.position.set(U*.7,.24,.2),l.add(B)}}else if(e===2){let M=new Q(new Qi(.62*x,1.9*g,6,14),a.body);M.rotation.x=Math.PI/2,M.position.z=-1.5*g,l.add(M);let S=new Q(new Vt(.4,16,10),a.glass);S.scale.set(1,.7,1.6),S.position.set(0,.48,-2.2*g),l.add(S);let U=Bt(1.1,.7,3.2,a.body);U.position.set(0,.05,.6),l.add(U);let H=Bt(.9,.3,1.6,a.panel);H.position.set(0,.45,.3),l.add(H);for(let L of[1,-1]){let B=qn([.4,.8,2.9*m,1.6*d,3.1*m,1*d,.6,-1.2],.16,a.body,.05);B.scale.x=L,l.add(B);let G=qn([.8,.55,2.4*m,1.25*d,2.45*m,.95*d,.9,-.5],.06,a.panel,0);G.scale.x=L,G.position.y=.12,l.add(G);let j=[.5*L,-.8],te=[2.95*L*m,-1.6*d],ee=te[0]-j[0],ce=te[1]-j[1],le=Bt(Math.hypot(ee,ce),.05,.08,a.glow);le.position.set((j[0]+te[0])/2,.14,(j[1]+te[1])/2),le.rotation.y=-Math.atan2(ce,ee),l.add(le);let Se=oi(.34,.4,1.8,14,a.body2);Se.rotation.x=Math.PI/2,Se.position.set(L*1.25,-.3,.9),l.add(Se);let $=qn([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);$.rotation.set(0,Math.PI/2,L*.25),$.position.set(L*.3,.4,1.6),l.add($);let he=Bt(.06,.1,.35,a.glow);he.position.set(L*.45,1.05,2.3),l.add(he)}let Z=oi(.02,.02,1.6,5,a.body2);Z.rotation.x=Math.PI/2.4,Z.position.set(.6,.5,1.8),l.add(Z)}else{let M=qn([0,2.8*g,.7*x,2.4*g,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*g],.5,a.body,.03);M.position.y=-.25,l.add(M);let S=Bt(1.9,.54,.32,a.body2);S.position.set(0,.02,-.9),S.rotation.y=.35,l.add(S);for(let U=0;U<4;U++){let H=Bt(.32,.03,.5,a.dark);H.position.set(U%2?.2:-.2,.27,.35+Math.floor(U/2)*.58),l.add(H)}for(let U of[1,-1]){let H=oi(.42,.42,1.6,6,a.body);H.rotation.x=Math.PI/2,H.rotation.y=Math.PI/6,H.position.set(U*1.25,.25,.6),l.add(H);let Z=oi(.44,.44,.22,6,a.body2);Z.rotation.x=Math.PI/2,Z.position.set(U*1.25,.25,.25),l.add(Z);let L=qn([.4,-.2,2.3*m,-1*d,2.3*m,-2.1*d,.6,-1.7],.12,a.body,0);L.scale.x=U,L.position.y=-.15,l.add(L);let B=Bt(1.8*m,.05,.1,a.body2);B.position.set(U*1.4*m,-.17,-1.45*d+1.1),B.rotation.y=U*-.45,l.add(B);let G=Bt(.14,.14,1.4,a.body);G.position.set(U*2.15*m,-.08,-.2),l.add(G)}}let v=u===2?a.glow:a.body2,y=[.06,.1,.045,.08][u],b=[1,1,1.5,.9][u];for(let M of[1,-1]){let S=M*[1.6,1.2,1.55,2.15][e]*m,U=e===0?-.9:e===3?-.95:-1,H=oi(y,y*1.2,b,8,v);if(H.rotation.x=Math.PI/2,H.position.set(S,0,U),l.add(H),u===3){let Z=new Q(new Vt(.16,10,8),a.glow);Z.position.set(S,0,U-b/2-.1),l.add(Z)}}let P=[2,3,4,2][h],A=r!=null?r:a.glowHex,R=h===3;for(let M=0;M<P;M++){let S=P===2?M?.55:-.55:P===3?(M-1)*.6:(M-1.5)*.45,U=[2.4,2.45,2.1,2.3][e],H=oi(R?.3:.2,R?.3:.22,.3,12,a.body2);H.rotation.x=Math.PI/2,H.position.set(S,0,U),l.add(H);let Z=oi(R?.24:.15,R?.24:.15,.05,12,new ot({color:vt(R?6737151:A,2),toneMapped:!1}));Z.rotation.x=Math.PI/2,Z.position.set(S,0,U+.16),l.add(Z);let L=fn(R?6737151:A,R?1.2:.9,.4);L.position.set(S,0,U+.45),l.add(L),p.push(L)}if(n===1)for(let M of[1,-1]){let S=Bt(.2,.2,3,a.body2);S.position.set(M*1.75,.05,.7),l.add(S);let U=qn([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);U.rotation.set(0,Math.PI/2,M*-.2),U.position.set(M*1.75,.2,2.2),l.add(U);let H=Bt(.05,.5,.05,a.glow);H.position.set(M*1.85,.7,1.9),l.add(H);let Z=qn([0,.45,.85,0,.7,-.25,0,-.1],.06,a.body,0);Z.scale.x=M,Z.position.set(M*.55,.05,-1.9),l.add(Z);let L=oi(.06,.07,2.4,8,a.body2);L.rotation.x=Math.PI/2,L.position.set(M*.9,-.15,-1.9),l.add(L);let B=Bt(.08,.08,.12,a.glow);B.position.set(M*.9,-.15,-3.15),l.add(B)}else if(n===2){let M=new Q(new ji(.2,2.4,10),a.body2);M.rotation.x=-Math.PI/2,M.position.set(0,.1,-3.3),l.add(M);let S=Bt(.06,.06,.5,a.glow);S.position.set(0,.15,-2.6),l.add(S);for(let Z of[1,-1]){let L=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let G=0;G<3;G++){let j=L[G],te=L[G+1],ee=(te[0]-j[0])*Z,ce=te[1]-j[1],le=Bt(Math.hypot(ee,ce),.06,.09,a.glow);le.position.set((j[0]+te[0])/2*Z,.32,(j[1]+te[1])/2),le.rotation.y=-Math.atan2(ce,ee),l.add(le)}let B=qn([0,0,.9,-.8,.2,-.8],.08,a.body,0);B.scale.x=Z,B.position.set(Z*.35,.05,2),l.add(B)}let U=new Q(new on(.62,.1,8,28),a.body2);U.position.set(0,.1,2.35),l.add(U);let H=new Q(new on(.62,.035,6,28),a.glow);H.position.set(0,.1,2.42),l.add(H)}else if(n===3){let M=new Q(new on(2.55,.09,8,48),a.body2);M.rotation.x=Math.PI/2,M.position.y=.05,l.add(M);let S=new Q(new on(2.55,.035,6,48),a.glow);S.rotation.x=Math.PI/2,S.position.y=.14,l.add(S);for(let U=0;U<4;U++){let H=U*Math.PI/2+Math.PI/4,Z=new Q(new Vt(.2,10,8),a.glow);Z.position.set(Math.cos(H)*2.55,.1,Math.sin(H)*2.55),l.add(Z)}for(let U of[1,-1]){let H=Bt(.3,.55,2.2,a.body);H.position.set(U*1.85,.05,.1),l.add(H);let Z=Bt(.05,.06,1.8,a.glow);Z.position.set(U*2.02,.2,.1),l.add(Z)}}else if(n===4){let M=Bt(.8,.55,1.3,a.body2);M.position.set(0,.6,.8),l.add(M);let S=Bt(.62,.12,.05,a.glow);S.position.set(0,.72,.14),l.add(S);let U=qn([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);U.rotation.set(0,Math.PI/2,0),U.position.set(-.04,.85,1.6),l.add(U);for(let H of[1,-1]){let Z=oi(.28,.32,.25,12,a.body2);Z.position.set(H*1.35,.42,-.3),l.add(Z);for(let B of[-.09,.09]){let G=oi(.045,.05,1.1,6,a.body);G.rotation.x=Math.PI/2,G.position.set(H*1.35+B,.5,-.85),l.add(G)}let L=Bt(.16,.16,3.4,a.body2);L.position.set(H*.75,-.25,.2),l.add(L)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let z=new Q(new Vt(2.6,32,16),new $t({uniforms:{c:{value:new De(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Un,depthWrite:!1}));return z.scale.set(.85,.5,.95),o.add(z),o.userData={flames:p,shield:z,body:l},o}var ks=5,ya=6,Mo=7,ga=new URLSearchParams(location.search).get("mode")||"3d",li=0,Us=0,oa=0,Nu=0,Qp="",ac=0,Ei=null,Rp="",Fn=null,hi=null,_r=0,xo=null,$M=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function cr(n){Qp=n,ac=2.4}function Xu(n){Vu(),Ju(),oa=0,xo=null,hi=null,n==="hangar"?(me=ks,Us=ye.p.shipSel):n==="artifact"?(me=ya,_r=0):n==="rank"?me=Mo:me=Bn}window.__openMode=n=>{ga=n||"3d",Xu(ga)};function qu(){ga!=="3d"?jp():me=Bn}function KM(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=D/e.length;e.forEach((i,r)=>{let s=pa.find(o=>o[0]===i),a=t*r+t/2;ae(s[3],a-_*4.2,n,_*3.4,s[2]),ae(Hn(Hs(i)),a+_*.8,n,_*2.9,"#fff","center")})}function Yu(){C.strokeStyle="#fff",C.lineWidth=2.5*zt,C.beginPath(),C.moveTo(_*9,_*5),C.lineTo(_*5,_*9),C.lineTo(_*9,_*13),C.stroke(),gn.push({id:"hback",x:0,y:0,w:_*16,h:_*18})}function ds(n,e,t,i,r,s){C.save(),C.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,C.strokeStyle=r||"rgba(120,160,255,.35)",C.lineWidth=1.5*zt,C.beginPath(),C.roundRect(n,e,t,i,_*2.5),C.fill(),C.stroke(),C.restore()}function Hi(n,e,t,i,r,s,a,o){C.save(),C.globalAlpha=o?.4:1,C.strokeStyle=s,C.lineWidth=2*zt,C.fillStyle="rgba(10,14,30,.85)",C.beginPath(),C.roundRect(e-i/2,t-r/2,i,r,r/2),C.fill(),C.stroke(),C.restore(),ae(se(n),e,t+1,Math.min(_*3.6,r*.42),o?"#889":"#fff"),o||gn.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var QM=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function jM(n){Yu(),ae(se("TALLER"),D/2,_*9,_*6,W.org),KM(_*17),$M.forEach((t,i)=>{let r=D*(.18+i%3*.32),s=xe*.43+Math.floor(i/3)*_*9;Hi(t,r,s,D*.29,_*7.2,i===li?W.org:"rgba(150,170,220,.5)","tab"+i),i===li&&(C.fillStyle=W.org,C.fillRect(r-D*.1,s+_*3.4,D*.2,_*.5))});let e=xe*.43+_*19;if(li===0?e1(e):li===1?t1(e):li===2?n1(e):li===3?i1(e):li===4?s1(e):r1(e),ac>0){ac-=n;let t=Math.min(1,ac*2);ds(D*.08,xe*.36-_*5,D*.84,_*9,W.yel,.9*t),ae(Qp,D/2,xe*.36,_*3.2,W.yel,"center","bold",t)}}function e1(n){let e=Us,t=un[e],i=ye.p.ships[e],r=vo(e),s=hs(ye.p.xp).lv;ae("\u25C0",_*8,xe*.25,_*7,"#fff"),gn.push({id:"sprev",x:0,y:xe*.16,w:_*16,h:xe*.18}),ae("\u25B6",D-_*8,xe*.25,_*7,"#fff"),gn.push({id:"snext",x:D-_*16,y:xe*.16,w:_*16,h:xe*.18}),ae(se(t.name),D/2,_*24,_*5,"#fff"),ae(He("Nivel {0} / 50",i.lv)+"  "+QM(r.stars),D/2,_*29.5,_*3.4,W.yel),ds(D*.06,xe*.37-_*3,D*.88,_*6,null,.6),ae(se("Forma")+": "+se(Pu[r.tier])+" \xB7 "+se(t.desc),D/2,xe*.37,_*2.7,"#fff","center","normal",1,D*.84);let a=[2600,2100,520,3800],o=n;if(ds(D*.04,o-_*4,D*.92,_*5.4*4+_*2.4,null,.72),Wp.forEach((c,f)=>{ae(se(c),D*.08,o,_*3,"#fff","left","bold",1,D*.25),C.fillStyle="rgba(255,255,255,.1)",C.fillRect(D*.34,o-_*1,D*.42,_*2),C.fillStyle=[W.red,W.cyan,W.grn,W.org][f],C.fillRect(D*.34,o-_*1,D*.42*$e(r.v[f]/a[f],0,1),_*2),ae(Hn(r.v[f]),D*.92,o,_*3.2,"#fff","right"),o+=_*5.4}),o+=_*2,!i.own){let c=s>=t.rank;ae(He("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,se(ku[Math.min(10,Math.floor(t.rank/10))]),t.plans),D/2,o,_*2.8,c?W.grn:W.red,"center","bold",1,D*.9),Hi("DESBLOQUEAR",D/2,o+_*9,D*.6,_*9,W.grn,"sunlock",!c||Hs("plan")<t.plans);return}let l=Wu(e);l?(ae(se("Coste de mejora")+": "+HM(l.cost),D/2,o,_*2.8,Lu(l.cost)?"#fff":W.red,"center","bold",1,D*.9),Hi(l.evolve?"EVOLUCIONAR":"MEJORAR",D*.3,o+_*9,D*.4,_*9,l.evolve?W.pur:W.org,"sup",!Lu(l.cost))):ae(se("\xA1Nivel m\xE1ximo!"),D*.3,o+_*9,_*3.4,W.yel),l&&l.evolve&&ae(He("Evoluciona a {0}",se(Pu[i.evo+1])),D/2,o+_*4.2,_*2.6,W.pur,"center","normal"),Hi(ye.p.shipSel===e?"EN USO":"USAR",D*.73,o+_*9,D*.36,_*9,W.cyan,"suse",ye.p.shipSel===e)}function t1(n){let e=ye.p.shipSel,t=ye.p.ships[e];ae(se(un[e].name),D/2,_*24,_*5,"#fff"),ae(se("Piezas de la nave que est\xE1s usando"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let i=n;Gu.forEach((r,s)=>{let a=t.parts[s],o=as[s][a];ds(D*.05,i-_*4.5,D*.9,_*11),ae(se(r),D/2,i-_*2.2,_*2.5,W.cyan,"center","bold",1,D*.55),ae(se(o.n),D/2,i+_*1.2,_*3.6,"#fff","center","bold",1,D*.55);let l=o.m?o.m.map((c,f)=>c?`+${Math.round(c*100)}% ${se(Wp[f])}`:"").filter(Boolean).join(" \xB7 "):se("Sin bonificaci\xF3n");ae(l,D/2,i+_*4.3,_*2.4,W.grn,"center","normal",1,D*.58),ae("\u25C0",D*.12,i+_*1,_*5,"#fff"),gn.push({id:"pp"+s,x:D*.05,y:i-_*4.5,w:D*.2,h:_*10.5}),ae("\u25B6",D*.88,i+_*1,_*5,"#fff"),gn.push({id:"pn"+s,x:D*.75,y:i-_*4.5,w:D*.2,h:_*10.5}),i+=_*12.5}),ae(se("Las piezas se desbloquean con tu rango o en c\xE1psulas."),D/2,i,_*2.6,W.gry,"center","normal",1,D*.9)}function n1(n){ae(se("TECNOLOG\xCDAS"),D/2,_*24,_*4.6,"#fff"),ae(se("Mejoras generales para todas las naves"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94),C.save(),C.beginPath(),C.rect(0,n-_*5,D,xe-n+_*5),C.clip();let e=_*12.5,t=Math.max(0,Iu.length*e-(xe-n));oa=$e(oa,0,t),Iu.forEach((i,r)=>{let s=n+r*e-oa;if(s<n-e||s>xe+e)return;let a=ye.p.up[r]|0,o=Xp[r];ds(D*.04,s-_*4.8,D*.92,_*11),ae(se(i),D*.08,s-_*1.4,_*3.1,"#fff","left","bold",1,D*.48),ae(se(NM[r]),D*.08,s+_*3,_*2.3,W.gry,"left","normal",1,D*.62);for(let l=0;l<o;l++)C.fillStyle=l<a?W.org:"rgba(255,255,255,.15)",C.fillRect(D*.58+l*_*3,s-_*2.8,_*2.3,_*1.4);if(a<o){let l=qp(r,a)*10;Hi(Hn(l)+" \u25C6",D*.82,s+_*.5,D*.22,_*7,W.yel,"up"+r,Hs("cr")<l)}else ae(se("M\xC1X"),D*.82,s+_*.5,_*3,W.grn)}),C.restore()}function i1(n){ae(se("PINTURA Y ESTELA"),D/2,_*24,_*4.6,"#fff"),ae(se("Gratis: personaliza tu nave como quieras"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let e=n;ae(se("PINTURA"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,_o.forEach((t,i)=>{let r=D*(.12+i%5*.19),s=e+Math.floor(i/5)*_*13;C.beginPath(),C.arc(r,s,_*4.2,0,7),C.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),C.fill(),C.strokeStyle="rgba(255,255,255,.45)",C.lineWidth=1.5*zt,C.stroke(),ye.p.paint===i&&(C.strokeStyle=W.yel,C.lineWidth=3*zt,C.stroke()),ae(se(t[0]),r,s+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),gn.push({id:"paint"+i,x:r-_*5,y:s-_*5,w:_*10,h:_*12})}),e+=_*30,ae(se("ESTELA DE LOS MOTORES"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,vc.forEach((t,i)=>{let r=D*(.12+i*.19);C.beginPath(),C.arc(r,e,_*4.2,0,7),C.fillStyle="#"+t[1].toString(16).padStart(6,"0"),C.fill(),ye.p.trail===i&&(C.strokeStyle="#fff",C.lineWidth=3*zt,C.stroke()),ae(se(t[0]),r,e+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),gn.push({id:"trail"+i,x:r-_*5,y:e-_*5,w:_*10,h:_*12})})}function s1(n){ae(se("C\xC1PSULAS ESPACIALES"),D/2,_*24,_*4.6,"#fff"),ae(He("Tienes {0}",Hs("caps")),D/2,_*29.5,_*3.2,W.org);let e=n,t=fo(se("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),D*.84,_*2.8);ds(D*.05,e-_*3.5,D*.9,t.length*_*4.2+_*2.6,null,.72),t.forEach(i=>{ae(i,D/2,e,_*2.8,"#fff","center","normal"),e+=_*4.2}),Hi("ABRIR C\xC1PSULA",D/2,e+_*8,D*.62,_*10,W.org,"capopen",Hs("caps")<1),xo&&(e+=_*22,ds(D*.1,e-_*6,D*.8,_*12,W.yel),ae(xo,D/2,e,_*3.6,W.yel))}function r1(n){ae(se("TIENDA DE CRISTALES"),D/2,_*24,_*4.6,"#fff"),ae(se("Todo se puede ganar jugando: los cristales solo aceleran"),D/2,_*29.5,_*2.6,W.gry,"center","normal",1,D*.94);let e=n;Yp.forEach((t,i)=>{let r=pa.find(s=>s[0]===t.give[0]);ds(D*.05,e-_*4.2,D*.9,_*8.4),ae(`${r[3]} ${Hn(t.give[1])} ${se(r[1])}`,D*.09,e,_*2.9,r[2],"left","bold",1,D*.6),Hi(`${t.c} \u25C7`,D*.82,e,D*.2,_*6.4,"#7FFFF0","shop"+i,Hs("crys")<t.c),e+=_*9.6}),e+=_*3,ae(se("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),D/2,e,_*2.6,W.yel,"center","bold",1,D*.9),e+=_*6,FM.forEach(t=>{ae(`\u25C7 ${t[1]} \xB7 ${se(t[0])}`,D*.09,e,_*2.7,"#7FFFF0","left","normal",1,D*.62),ae(se(t[2]),D*.91,e,_*2.7,W.gry,"right","normal"),e+=_*5})}function a1(n){let e=Us;if(n==="hback")Dn(),qu();else if(n.startsWith("tab"))li=+n.slice(3),oa=0,xo=null;else if(n==="sprev")Us=(Us+un.length-1)%un.length;else if(n==="snext")Us=(Us+1)%un.length;else if(n==="sup"){let t=Wu(e).evolve;kM(e)&&(cr(t?He("\xA1{0} evoluciona a {1}!",un[e].name,se(Pu[ye.p.ships[e].evo])):He("{0} sube al nivel {1}",un[e].name,ye.p.ships[e].lv)),Bi(.1))}else if(n==="sunlock")GM(e)&&cr(He("\xA1{0} desbloqueada!",un[e].name));else if(n==="suse")ye.p.shipSel=e,Dn(),cr(He("Pilotas la {0}",un[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=ye.p.ships[ye.p.shipSel],r=as[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!Du(t,s));o++);s===i.parts[t]?cr(se("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,Dn());let a=as[t].map((o,l)=>l).filter(o=>!Du(t,o));if(a.length&&s===i.parts[t]){let o=as[t][a[0]];cr(He("Siguiente: {0} (rango {1})",se(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=qp(t,ye.p.up[t]|0);ye.p.scrap>=i&&ye.p.up[t]<Xp[t]&&(ye.p.scrap-=i,ye.p.up[t]++,ma(10),Dn(),cr(He("{0} nivel {1}",se(Iu[t]),ye.p.up[t])))}else if(n.startsWith("paint"))ye.p.paint=+n.slice(5),Dn();else if(n.startsWith("trail"))ye.p.trail=+n.slice(5),Dn();else if(n==="capopen"){let t=XM();t&&(xo=t.part?He("\xA1Pieza nueva: {0} ({1})!",se(as[t.part[0]][t.part[1]].n),se(Gu[t.part[0]])):`+${Hn(t.n)} ${se(pa.find(i=>i[0]===t.k)[1])}`,Bi(.08))}else if(n.startsWith("shop")){let t=Yp[+n.slice(4)];Mc({crys:t.c})&&(os(t.give[0],t.give[1]),Dn(),cr(`+${Hn(t.give[1])} ${se(pa.find(i=>i[0]===t.give[0])[1])}`))}}function o1(n){_r+=n,Yu(),ae(se("ARTEFACTO ALIEN\xCDGENA"),D/2,_*10,_*5,"#C8F7FF");let e=go();if(hi){let t=gc[hi.rar];C.save(),C.shadowColor=t,C.shadowBlur=_*4,ae(se(bp[hi.rar]),D/2,_*18,_*7,t),C.restore();let i=xe*.6;for(let r in hi.got){let s=pa.find(a=>a[0]===r);ae(`${s[3]} +${Hn(hi.got[r])} ${se(s[1])}`,D/2,i,_*3.3,s[2]),i+=_*5.2}typeof ye.p.cores=="number"&&(ae(se("+1 carga de energ\xEDa"),D/2,i,_*3,W.cyan),i+=_*5.2),go()&&Hi("ABRIR OTRO",D/2,xe-_*24,D*.6,_*10,W.grn,"artagain")}else{if(ae(e?He("Tienes {0} para abrir",e):se("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),D/2,_*17,_*3,e?W.grn:W.gry,"center","normal"),e){let s=.6+.4*Math.sin(_r*5);ae(se("Toca el artefacto para abrirlo"),D/2,xe*.55,_*3.4,"#fff","center","bold",s),gn.push({id:"artopen",x:D*.15,y:xe*.2,w:D*.7,h:xe*.4})}let t=$p(hs(ye.p.xp).lv,ye.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=xe*.7;ae(se("PROBABILIDADES SEG\xDAN TU RANGO"),D/2,r,_*2.6,W.gry),r+=_*5,bp.forEach((s,a)=>{let o=D*(.1+a%3*.3)+D*.05,l=r+Math.floor(a/3)*_*6;ae(`${se(s)} ${(t[a]/i*100).toFixed(1)}%`,o+D*.04,l,_*2.5,gc[a])})}Hi("VOLVER",D/2,xe-_*11,D*.6,_*10,W.pur,"hback")}function l1(n){if(n==="hback")qu();else if(n==="artopen"){let e=WM();if(e){hi=e,_r=0;for(let t=0;t<70;t++)Ti.push({x:0,y:-10.8,z:-2,vx:X(-12,12),vy:X(-12,12),vz:X(-12,12),t:0,life:X(.6,1.4),col:gc[e.rar]});Bi(.2),Rt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(hi=null,_r=0)}function c1(){Yu();let n=hs(ye.p.xp);ae(se("RANGO GAL\xC1CTICO"),D/2,_*10,_*6,W.yel),ae(se(n.name),D/2,_*21,_*8,"#fff"),ae(He("Nivel {0}",n.lv),D/2,_*29,_*4.8,W.cyan),C.fillStyle="rgba(255,255,255,.12)",C.fillRect(D*.1,_*33.5,D*.8,_*2.6),C.fillStyle=W.cyan,C.fillRect(D*.1,_*33.5,D*.8*(n.need?n.into/n.need:1),_*2.6),ae(n.need?He("{0} / {1} EXP",Hn(n.into),Hn(n.need)):se("\xA1Rango m\xE1ximo!"),D/2,_*40,_*3.4,"#fff","center","normal");let e=_*47,t=xe-_*35,i=$e((t-e-_*30)/11,_*4,_*6.2),r=Math.min(_*4,i*.7);ds(D*.05,e-i*.7,D*.9,i*11+i*.4,null,.55);let s=e;ku.forEach((o,l)=>{let c=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,h=n.lv>=c&&n.lv<=f;ae(l===10?"100":`${c}-${f}`,D*.1,s,r,h?W.yel:W.gry,"left",h?"bold":"normal"),ae(se(o),D*.36,s,r*1.05,h?W.yel:"#dde","left",h?"bold":"normal",1,D*.56),s+=i}),s+=i*.6,ae(se("PR\xD3XIMOS DESBLOQUEOS"),D/2,s,_*3.6,W.grn),s+=_*6;let a=[];un.forEach(o=>{o.rank>n.lv&&a.push([o.rank,He("Nave {0}",se(o.name))])}),as.forEach((o,l)=>o.forEach(c=>{c.rank>n.lv&&a.push([c.rank,He("{0}: {1}",se(Gu[l]),se(c.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,4).forEach(o=>{ae(`${se("Rango")} ${o[0]} \xB7 ${o[1]}`,D/2,s,_*3.4,"#fff","center","normal",1,D*.9),s+=_*5.2}),fo(se("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),D*.88,_*3).forEach((o,l)=>ae(o,D/2,xe-_*31+l*_*4.2,_*3,W.gry,"center","normal")),Hi("VOLVER",D/2,xe-_*11,D*.6,_*10,W.pur,"hback")}function h1(){let n=new bt,e=new Q(new es(1.4,0),new _i({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new Q(new ai(.8,0),new ot({color:vt(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new Q(new on(2.1+a*.45,.05,8,80),new ot({color:vt(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=fn(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new Q(new Ll(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function u1(n){if(me===ks&&li<=1){let t=li===1?ye.p.shipSel:Us,i=ye.p.ships[t],r=vo(t),s=[t,r.tier,i.parts.join(""),ye.p.paint,ye.p.trail].join("|");s!==Rp&&(Ei&&mt.remove(Ei),Ei=Kp(t,r.tier,i.parts,_o[ye.p.paint][1],vc[ye.p.trail][1]),Rp=s,mt.add(Ei)),Ei.visible=!0,Nu+=n*.5,Ei.position.set(0,11.6,6),Ei.rotation.set(.45,Nu,0),Ei.scale.setScalar(1.05),i.own||Ei.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else Ei&&(Ei.visible=!1);if(me===ya){Fn||(Fn=h1(),mt.add(Fn)),Fn.visible=!hi||_r<.25;let t=hi?gc[hi.rar]:"#66aaff",i=new De(t);Fn.position.set(0,10.8,2),Fn.rotation.y+=n*(go()?.9:.3);let r=go()?1+Math.sin(Ne*4)*.06:1;Fn.scale.setScalar(r*(hi?1+_r*4:1)),Fn.userData.core.material.emissive.copy(i),Fn.userData.inner.material.color.copy(i).multiplyScalar(2.5),Fn.userData.halo.material.color.copy(i).multiplyScalar(2),Fn.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),Fn.userData.shards.forEach((s,a)=>{let o=Ne*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(Ne*2,Ne*3,0)})}else Fn&&(Fn.visible=!1)}var f1={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch("musica.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function jp(){if(Dn(),fs)try{fs.close()}catch{}else if(Vp)try{parent.postMessage({h3d:"close"},"*")}catch{}else location.href="index.html"}function d1(){Dn(),Xu("hangar")}Vu();var Zu=ye.p.up,tt=n=>Zu[n]|0;window.__h3dState=()=>me;window.__h3dRefresh=()=>{Vu(),Zu=ye.p.up,typeof uc=="function"&&uc()};window.__h3dBack=()=>me===Tt?(me=Qn,!0):me===Qn||me===xa||me===yo?(me=Bn,Ju(),!0):me===ks||me===ya||me===Mo?(Dn(),ga!=="3d"?!1:(me=Bn,!0)):!1;var ki=document.getElementById("c"),C=ki.getContext("2d"),D=0,xe=0,_=1,zt=1;function Uu(){zt=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[ki,lc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",D=ki.width=Math.round(i*zt),xe=ki.height=Math.round(t*zt),_=D/100,zu()}window.addEventListener("resize",Uu);function p1(){for(let e of mn){let t=to(e.x,e.y,e.z);if(!t)continue;let i=Math.max(_*3.5,(e.r||8)*t[2]*1.15);C.strokeStyle=W.cyan,C.lineWidth=2.5*zt,C.save(),C.translate(t[0],t[1]),C.rotate(Ne*3),C.beginPath();for(let r=0;r<4;r++)C.rotate(Math.PI/2),C.moveTo(i,i*.45),C.lineTo(i,i),C.lineTo(i*.45,i);C.stroke(),C.restore()}if(jn){let e=to(O.x,O.y,O.zs+30);e&&(C.strokeStyle=W.cyan,C.globalAlpha=.7,C.lineWidth=1.5*zt,C.beginPath(),C.arc(e[0],e[1],_*(11+Math.sin(Ne*10)*2),0,7),C.stroke(),C.globalAlpha=1,ae(`${mn.length}/8`,e[0],e[1]-_*15,_*3.6,W.cyan))}for(let e of pr){let t=to(e.x,e.y-e.t*3,e.z);t&&(C.save(),C.shadowColor=e.col,C.shadowBlur=_*2,ae(e.s,t[0],t[1],_*4.4,e.col,"center","bold",1-e.t/1.1),C.restore())}if(ve&&ve.phase===2){for(let e of Oe)if(e.type==="core"){let t=to(e.x,e.y,e.z),i=to(ve.x,ve.y,ve.z);t&&i&&(C.strokeStyle=W.yel,C.globalAlpha=.45,C.lineWidth=2*zt,C.beginPath(),C.moveTo(t[0],t[1]),C.lineTo(i[0],i[1]),C.stroke(),C.globalAlpha=1)}}let n=C.createRadialGradient(D/2,xe/2,xe*.3,D/2,xe/2,xe*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),C.fillStyle=n,C.fillRect(0,0,D,xe),da>0&&(C.globalAlpha=da*1.4,C.fillStyle=W.red,C.fillRect(0,0,D,xe),C.globalAlpha=1)}function Ju(){Oe=[],pn=[],zi=[],Ti=[],pr=[],mn=[],jn=!1,ve=null}var Ou=performance.now(),Mu=0,Jl=0;function m1(n){if(uM(n),C.clearRect(0,0,D,xe),gn.length=0,me===Bn){AM();return}if(me===ks){jM(n);return}if(me===ya){o1(n);return}if(me===Mo){c1();return}p1(),(me===Tt||me===Qn)&&wM(),me===yo&&RM(),me===xa&&CM(),me===Qn&&PM()}function em(n){let e=(n-Ou)/1e3,t=Math.min(.05,e);Ou=n,me===Tt&&(Mu+=e,Jl++,Jl>=90&&(Jl/Mu<38&&io>.6&&(io=Math.max(.6,io-.2),zu(),io<=.6&&(cc.enabled=!1)),Mu=0,Jl=0));try{me!==Qn&&(me===xa&&(zp+=t),SM(t)),m1(me===Qn?0:t)}catch(i){console.error(i)}requestAnimationFrame(em)}function g1(){Uu(),C.fillStyle="#05081A",C.fillRect(0,0,D,xe),ae(se("Cargando\u2026"),D/2,xe/2,_*4.5,W.cyan),setTimeout(()=>{try{oM()}catch(n){console.error(n),C.fillStyle="#05081A",C.fillRect(0,0,D,xe),fo(se("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),D*.8,_*4).forEach((t,i)=>ae(t,D/2,xe/2+i*_*6,_*4,W.red));return}Uu(),Xu(ga),Ou=performance.now(),requestAnimationFrame(em)},30)}g1();var In=null,Cp=0,yc=null,$n=null,$u=()=>({x:D-_*7,y0:xe*.42,y1:xe*.86});function x1(n,e){let t=$u();return me===Tt&&n>D-_*15&&e>t.y0-_*6&&e<t.y1+_*6}function tm(n){let e=$u(),t=$e((e.y1-n)/(e.y1-e.y0),0,1);O.tz=gr+t*(co-gr)}var y1=()=>be*2.6/D;function oc(n){let e=ki.getBoundingClientRect();return[(n.clientX-e.left)*zt,(n.clientY-e.top)*zt]}function _1(n,e){for(let t=gn.length-1;t>=0;t--){let i=gn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function nm(n){if(Rt(660,.06,"square",.04),me===ks){a1(n);return}if(me===ya){l1(n);return}if(me===Mo){n==="hback"&&qu();return}if(n==="secprev"){Zn--;return}if(n==="secnext"){Zn++;return}n&&n.startsWith("lv")?sc(+n.slice(2)):n==="back"?jp():n==="taller"?d1():n==="comfort"?(dr=!dr,zs.set("h3d_comfort",dr)):n==="next"?Nn+1<yr&&sc(Nn+1):n==="retry"?sc(Nn):n==="menu"?(me=Bn,Ju(),Zn=Math.floor(Nn/5)):n==="resume"&&(me=Tt)}function Ku(){if(mn.length){let n=mn.length;n>=2&&dn(He("\xA1FIJADOS x{0}!",n),O.x,O.y-3,0,W.cyan);for(let e of mn)pn.push({x:O.x,y:O.y,z:O.zs+1,vx:X(-20,20),vy:X(-25,-5),vz:30,target:e,mult:n});Rt(500,.25,"sawtooth",.05,1600)}mn=[],jn=!1}function Fu(){O.rollCd>0||me!==Tt||(O.roll=.6,O.rollCd=2.5*(1-.2*tt(5)),dn(se("\xA1TONEL!"),O.x,O.y-2.5,0,W.wht),Rt(400,.3,"sine",.05,1200))}ki.addEventListener("pointerdown",n=>{Pp(),!fs&&!Vp&&f1.start();let[e,t]=oc(n);if(ki.setPointerCapture(n.pointerId),me===Tt&&Math.hypot(e-(D-_*7),t-_*7)<_*6){me=Qn;return}if(me===Tt&&Math.hypot(e-_*8,t-(xe-_*9))<_*6){Fu();return}if(me===Tt&&fi>0&&Math.hypot(e-_*8,t-(xe-_*21))<_*6){kp();return}if(me!==Tt){$n={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(x1(e,t)){yc=n.pointerId,tm(t);return}let i=performance.now();i-Cp<280&&Fu(),Cp=i,In={id:n.pointerId,x:e,y:t,sx:O.tx,sy:O.ty,still:0,lx:e,ly:t,t:i}});ki.addEventListener("pointermove",n=>{if($n&&n.pointerId===$n.id){let[r,s]=oc(n),a=s-$n.ly,o=r-$n.lx;$n.moved+=Math.abs(o)+Math.abs(a),me===ks&&li===2&&(oa-=a),me===ks&&li<=1&&$n.y<xe*.38&&(Nu+=o*.01),$n.lx=r,$n.ly=s;return}if(yc===n.pointerId&&me===Tt){tm(oc(n)[1]);return}if(!In||n.pointerId!==In.id||me!==Tt)return;let[e,t]=oc(n),i=y1();O.tx=$e(O.tx+(e-In.lx)*i,-be,be),O.ty=$e(O.ty+(t-In.ly)*i*.9,yt,_t),Math.hypot(e-In.lx,t-In.ly)>3*zt&&(In.t=performance.now(),jn&&Ku()),In.lx=e,In.ly=t});var im=n=>{if($n&&n.pointerId===$n.id){let e=$n;if($n=null,e.moved<12*zt){let t=_1(e.x,e.y);t&&nm(t)}return}yc===n.pointerId&&(yc=null),In&&n.pointerId===In.id&&(In=null,jn&&Ku())};ki.addEventListener("pointerup",im);ki.addEventListener("pointercancel",im);setInterval(()=>{In&&me===Tt&&!jn&&performance.now()-In.t>350&&(jn=!0,oo=0,Rt(900,.08,"sine",.04))},50);var Fi={};addEventListener("keydown",n=>{Pp(),Fi[n.key.toLowerCase()]=!0,n.key==="Escape"&&(me===Tt?me=Qn:me===Qn&&(me=Tt)),n.key==="Shift"&&Fu(),(n.key==="b"||n.key==="B")&&kp(),n.key===" "&&me===Tt&&!jn&&(jn=!0,oo=0,n.preventDefault()),n.key==="Enter"&&me===xa&&nm(bi?"next":"retry")});addEventListener("keyup",n=>{Fi[n.key.toLowerCase()]=!1,n.key===" "&&jn&&Ku()});setInterval(()=>{if(me!==Tt)return;let n=.32;(Fi.arrowleft||Fi.a)&&(O.tx=$e(O.tx-n,-be,be)),(Fi.arrowright||Fi.d)&&(O.tx=$e(O.tx+n,-be,be)),Fi.arrowup&&(O.ty=$e(O.ty-n*.8,yt,_t)),Fi.arrowdown&&(O.ty=$e(O.ty+n*.8,yt,_t)),Fi.w&&(O.tz=$e(O.tz+n,gr,co)),Fi.s&&(O.tz=$e(O.tz-n,gr,co))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&me===Tt&&(me=Qn)});window.__h3d={dbg:()=>({SUMUP:pc,DENS:ss,ARMOR:aa,counter:Wt,t:Ne}),startLevel:sc,get state(){return me},set t(n){Ne=n},finish:(n,e)=>wi(n,e),objs:()=>Oe,setShip:(n,e)=>{O.tx=n,O.ty=e}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
