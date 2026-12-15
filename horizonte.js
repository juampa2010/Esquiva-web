(()=>{var Ru="160";var s0=0,Yf=1,r0=2;var Pp=1,a0=2,hs=3,Hs=0,Mn=1,ln=2;var Zi=0,ha=1,Wn=2,Zf=3,Jf=4,o0=5,ur=100,l0=101,c0=102,$f=103,Kf=104,h0=200,u0=201,f0=202,d0=203,Fh=204,Bh=205,p0=206,m0=207,g0=208,y0=209,x0=210,v0=211,_0=212,M0=213,E0=214,S0=0,b0=1,T0=2,Al=3,w0=4,A0=5,R0=6,C0=7,Ip=0,P0=1,I0=2,Fs=0,Cu=1,Pu=2,Iu=3,vo=4,L0=5,Lu=6;var Lp=300,da=301,pa=302,Hh=303,kh=304,hc=306,yr=1e3,Ii=1001,Gh=1002,Vn=1003,jf=1004;var nh=1005;var yi=1006,D0=1007;var no=1008;var Bs=1009,N0=1010,U0=1011,Du=1012,Dp=1013,Os=1014,zs=1015,Di=1016,Np=1017,Up=1018,pr=1020,O0=1021,Li=1023,z0=1024,F0=1025,mr=1026,ma=1027,B0=1028,Op=1029,H0=1030,zp=1031,Fp=1033,ih=33776,sh=33777,rh=33778,ah=33779,Qf=35840,ed=35841,td=35842,nd=35843,Bp=36196,id=37492,sd=37496,rd=37808,ad=37809,od=37810,ld=37811,cd=37812,hd=37813,ud=37814,fd=37815,dd=37816,pd=37817,md=37818,gd=37819,yd=37820,xd=37821,oh=36492,vd=36494,_d=36495,k0=36283,Md=36284,Ed=36285,Sd=36286;var Rl=2300,Cl=2301,lh=2302,bd=2400,Td=2401,wd=2402;var Hp=3e3,gr=3001,G0=3200,V0=3201,kp=0,W0=1,xi="",on="srgb",ds="srgb-linear",Nu="display-p3",uc="display-p3-linear",Pl="linear",Ot="srgb",Il="rec709",Ll="p3";var kr=7680;var Ad=519,X0=512,q0=513,Y0=514,Gp=515,Z0=516,J0=517,$0=518,K0=519,Vh=35044,fc=35048;var Rd="300 es",Wh=1035,fs=2e3,Dl=2001,ks=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,Ja=Math.PI/180,io=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function fn(n,e,t){return Math.max(e,Math.min(t,n))}function Uu(n,e){return(n%e+e)%e}function j0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Q0(n,e,t){return n!==e?(t-n)/(e-n):0}function $a(n,e,t){return(1-t)*n+t*e}function eg(n,e,t,i){return $a(n,e,1-Math.exp(-t*i))}function tg(n,e=1){return e-Math.abs(Uu(n,e*2)-e)}function ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rg(n,e){return n+Math.random()*(e-n)}function ag(n){return n*(.5-Math.random())}function og(n){n!==void 0&&(Cd=n);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(n){return n*Ja}function cg(n){return n*io}function Xh(n){return(n&n-1)===0&&n!==0}function hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ug(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+i)/2),f=a((e+i)/2),c=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*c,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*c,o*h);break;case"ZXZ":n.set(l*c,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*m,l*d,o*h);break;case"YXY":n.set(l*d,o*f,l*m,o*h);break;case"ZYZ":n.set(l*m,l*d,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _o={DEG2RAD:Ja,RAD2DEG:io,generateUUID:Ji,clamp:fn,euclideanModulo:Uu,mapLinear:j0,inverseLerp:Q0,lerp:$a,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:lg,radToDeg:cg,isPowerOfTwo:Xh,ceilPowerOfTwo:hg,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:ug,normalize:Ut,denormalize:Yi},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class n{constructor(e,t,i,r,s,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],c=i[7],u=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],_=r[1],y=r[4],M=r[7],P=r[2],A=r[5],L=r[8];return s[0]=a*x+o*_+l*P,s[3]=a*g+o*y+l*A,s[6]=a*p+o*M+l*L,s[1]=h*x+f*_+c*P,s[4]=h*g+f*y+c*A,s[7]=h*p+f*M+c*L,s[2]=u*x+d*_+m*P,s[5]=u*g+d*y+m*A,s[8]=u*p+d*M+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=f*a-o*h,u=o*l-f*s,d=h*s-a*l,m=t*c+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=c*x,e[1]=(r*h-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ch.makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new Et;function Vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ul(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fg(){let n=Ul("canvas");return n.style.display="block",n}var Pd={};function Ka(n){n in Pd||(Pd[n]=!0,console.warn(n))}var Id=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ld=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jo={[ds]:{transfer:Pl,primaries:Il,toReference:n=>n,fromReference:n=>n},[on]:{transfer:Ot,primaries:Il,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[uc]:{transfer:Pl,primaries:Ll,toReference:n=>n.applyMatrix3(Ld),fromReference:n=>n.applyMatrix3(Id)},[Nu]:{transfer:Ot,primaries:Ll,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Ld),fromReference:n=>n.applyMatrix3(Id).convertLinearToSRGB()}},dg=new Set([ds,uc]),Dt={enabled:!0,_workingColorSpace:ds,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!dg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Jo[e].toReference,r=Jo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Jo[n].primaries},getTransfer:function(n){return n===xi?Pl:Jo[n].transfer}};function ua(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hh(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,Ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gr===void 0&&(Gr=Ul("canvas")),Gr.width=e.width,Gr.height=e.height;let i=Gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ul("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ua(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ua(t[i]/255)*255):t[i]=ua(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,zl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ji(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(uh(r[a].image)):s.push(uh(r[a]))}else s=uh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mg=0,vi=class n extends ks{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,r=Ii,s=yi,a=no,o=Li,l=Bs,h=n.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ji(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===gr?on:xi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Gh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Gh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?gr:Hp}set encoding(e){Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gr?on:xi}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Lp;vi.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,M=(d+1)/2,P=(p+1)/2,A=(f+u)/4,L=(c+x)/4,G=(m+g)/4;return y>M&&y>P?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=L/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=G/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=L/s,r=G/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(c-x)/_,this.z=(u-f)/_,this.w=Math.acos((h+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qh=class extends ks{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ka("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gr?on:xi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new vi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends qh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fl=class extends vi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yh=class extends vi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],f=i[r+2],c=i[r+3],u=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(c!==x||l!==u||h!==d||f!==m){let g=1-o,p=l*u+h*d+f*m+c*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,p*_);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}let M=o*_;if(l=l*g+u*M,h=h*g+d*M,f=f*g+m*M,c=c*g+x*M,g===1-o){let P=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=P,h*=P,f*=P,c*=P}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],f=i[r+3],c=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+f*c+l*d-h*u,e[t+1]=l*m+f*u+h*c-o*d,e[t+2]=h*m+f*d+o*u-l*c,e[t+3]=f*m-o*c-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(r/2),c=o(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"YXZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"ZXY":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"ZYX":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"YZX":this._x=u*f*c+h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c-u*d*m;break;case"XZY":this._x=u*f*c-h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],c=t[10],u=i+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-h)*d,this._z=(a-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(s-h)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-r)/d,this._x=(s+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*l,this._y=r*f+a*l+s*o-i*h,this._z=s*f+a*h+i*l-r*o,this._w=a*f-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-t)*f)/h,u=Math.sin(t*f)/h;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=s*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*f,this.y=i+l*f+o*h-s*c,this.z=r+l*c+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new N,Dd=new Gs,xr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(s,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),Ko.subVectors(this.max,ka),Vr.subVectors(e.a,ka),Wr.subVectors(e.b,ka),Xr.subVectors(e.c,ka),Is.subVectors(Wr,Vr),Ls.subVectors(Xr,Wr),ar.subVectors(Vr,Xr);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-ar.z,ar.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,ar.z,0,-ar.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-ar.y,ar.x,0];return!dh(t,Vr,Wr,Xr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,Vr,Wr,Xr,Ko))?!1:(jo.crossVectors(Is,Ls),t=[jo.x,jo.y,jo.z],dh(t,Vr,Wr,Xr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rs=[new N,new N,new N,new N,new N,new N,new N,new N],Ri=new N,$o=new xr,Vr=new N,Wr=new N,Xr=new N,Is=new N,Ls=new N,ar=new N,ka=new N,Ko=new N,jo=new N,or=new N;function dh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){or.fromArray(n,s);let o=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),h=t.dot(or),f=i.dot(or);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var gg=new xr,Ga=new N,ph=new N,vr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(ph)),this.expandByPoint(Ga.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},as=new N,mh=new N,Qo=new N,Ds=new N,gh=new N,el=new N,yh=new N,so=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mh.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(mh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=Ds.dot(this.direction),l=-Ds.dot(Qo),h=Ds.lengthSq(),f=Math.abs(1-a*a),c,u,d,m;if(f>0)if(c=a*l-o,u=a*o-l,m=s*f,c>=0)if(u>=-m)if(u<=m){let x=1/f;c*=x,u*=x,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-m?(c=Math.max(0,-(-a*s+o)),u=c>0?-s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h):u<=m?(c=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+h):(c=Math.max(0,-(a*s+o)),u=c>0?s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h);else u=a>0?-s:s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(mh).addScaledVector(Qo,u),d}intersectSphere(e,t){as.subVectors(e.center,this.origin);let i=as.dot(this.direction),r=as.dot(as)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-u.z)*c,l=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,l=(e.min.z-u.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,r,s){gh.subVectors(t,e),el.subVectors(i,e),yh.crossVectors(gh,el);let a=this.direction.dot(yh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ds.subVectors(this.origin,e);let l=o*this.direction.dot(el.crossVectors(Ds,el));if(l<0)return null;let h=o*this.direction.dot(gh.cross(Ds));if(h<0||l+h>a)return null;let f=-o*Ds.dot(yh);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class n{constructor(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g)}set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=c,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let u=a*f,d=a*c,m=o*f,x=o*c;t[0]=l*f,t[4]=-l*c,t[8]=h,t[1]=d+m*h,t[5]=u-x*h,t[9]=-o*l,t[2]=x-u*h,t[6]=m+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*c,m=h*f,x=h*c;t[0]=u+x*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*c,m=h*f,x=h*c;t[0]=u-x*o,t[4]=-a*c,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*c,m=o*f,x=o*c;t[0]=l*f,t[4]=m*h-d,t[8]=u*h+x,t[1]=l*c,t[5]=x*h+u,t[9]=d*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,m=o*l,x=o*h;t[0]=l*f,t[4]=x-u*c,t[8]=m*c+d,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*c+m,t[10]=u-x*c}else if(e.order==="XZY"){let u=a*l,d=a*h,m=o*l,x=o*h;t[0]=l*f,t[4]=-c,t[8]=h*f,t[1]=u*c+x,t[5]=a*f,t[9]=d*c-m,t[2]=m*c-d,t[6]=o*f,t[10]=x*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,xg)}lookAt(e,t,i){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ns.crossVectors(i,ii),Ns.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ns.crossVectors(i,ii)),Ns.normalize(),tl.crossVectors(ii,Ns),r[0]=Ns.x,r[4]=tl.x,r[8]=ii.x,r[1]=Ns.y,r[5]=tl.y,r[9]=ii.y,r[2]=Ns.z,r[6]=tl.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],c=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],M=i[11],P=i[15],A=r[0],L=r[4],G=r[8],E=r[12],b=r[1],B=r[5],X=r[9],Q=r[13],O=r[2],W=r[6],Z=r[10],se=r[14],ae=r[3],re=r[7],fe=r[11],ue=r[15];return s[0]=a*A+o*b+l*O+h*ae,s[4]=a*L+o*B+l*W+h*re,s[8]=a*G+o*X+l*Z+h*fe,s[12]=a*E+o*Q+l*se+h*ue,s[1]=f*A+c*b+u*O+d*ae,s[5]=f*L+c*B+u*W+d*re,s[9]=f*G+c*X+u*Z+d*fe,s[13]=f*E+c*Q+u*se+d*ue,s[2]=m*A+x*b+g*O+p*ae,s[6]=m*L+x*B+g*W+p*re,s[10]=m*G+x*X+g*Z+p*fe,s[14]=m*E+x*Q+g*se+p*ue,s[3]=_*A+y*b+M*O+P*ae,s[7]=_*L+y*B+M*W+P*re,s[11]=_*G+y*X+M*Z+P*fe,s[15]=_*E+y*Q+M*se+P*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],c=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*c-r*h*c-s*o*u+i*h*u+r*o*d-i*l*d)+x*(+t*l*d-t*h*u+s*a*u-r*a*d+r*h*f-s*l*f)+g*(+t*h*c-t*o*d-s*a*c+i*a*d+s*o*f-i*h*f)+p*(-r*o*f-t*l*c+t*o*u+r*a*c-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=c*g*h-x*u*h+x*l*d-o*g*d-c*l*p+o*u*p,y=m*u*h-f*g*h-m*l*d+a*g*d+f*l*p-a*u*p,M=f*x*h-m*c*h+m*o*d-a*x*d-f*o*p+a*c*p,P=m*c*l-f*x*l-m*o*u+a*x*u+f*o*g-a*c*g,A=t*_+i*y+r*M+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=_*L,e[1]=(x*u*s-c*g*s-x*r*d+i*g*d+c*r*p-i*u*p)*L,e[2]=(o*g*s-x*l*s+x*r*h-i*g*h-o*r*p+i*l*p)*L,e[3]=(c*l*s-o*u*s-c*r*h+i*u*h+o*r*d-i*l*d)*L,e[4]=y*L,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*L,e[6]=(m*l*s-a*g*s-m*r*h+t*g*h+a*r*p-t*l*p)*L,e[7]=(a*u*s-f*l*s+f*r*h-t*u*h-a*r*d+t*l*d)*L,e[8]=M*L,e[9]=(m*c*s-f*x*s-m*i*d+t*x*d+f*i*p-t*c*p)*L,e[10]=(a*x*s-m*o*s+m*i*h-t*x*h-a*i*p+t*o*p)*L,e[11]=(f*o*s-a*c*s-f*i*h+t*c*h+a*i*d-t*o*d)*L,e[12]=P*L,e[13]=(f*x*r-m*c*r+m*i*u-t*x*u-f*i*g+t*c*g)*L,e[14]=(m*o*r-a*x*r-m*i*l+t*x*l+a*i*g-t*o*g)*L,e[15]=(a*c*r-f*o*r+f*i*l-t*c*l-a*i*u+t*o*u)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,f*o+i,f*l-r*a,0,h*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,c=o+o,u=s*h,d=s*f,m=s*c,x=a*f,g=a*c,p=o*c,_=l*h,y=l*f,M=l*c,P=i.x,A=i.y,L=i.z;return r[0]=(1-(x+p))*P,r[1]=(d+M)*P,r[2]=(m-y)*P,r[3]=0,r[4]=(d-M)*A,r[5]=(1-(u+p))*A,r[6]=(g+_)*A,r[7]=0,r[8]=(m+y)*L,r[9]=(g-_)*L,r[10]=(1-(u+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=qr.set(r[0],r[1],r[2]).length(),a=qr.set(r[4],r[5],r[6]).length(),o=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ci.copy(this);let h=1/s,f=1/a,c=1/o;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=c,Ci.elements[9]*=c,Ci.elements[10]*=c,t.setFromRotationMatrix(Ci),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=fs){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),u=(i+r)/(i-r),d,m;if(o===fs)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Dl)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=fs){let l=this.elements,h=1/(t-e),f=1/(i-r),c=1/(a-s),u=(t+e)*h,d=(i+r)*f,m,x;if(o===fs)m=(a+s)*c,x=-2*c;else if(o===Dl)m=s*c,x=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qr=new N,Ci=new jt,yg=new N(0,0,0),xg=new N(1,1,1),Ns=new N,tl=new N,ii=new N,Nd=new jt,Ud=new Gs,Bl=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],f=r[9],c=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bl.DEFAULT_ORDER="XYZ";var Hl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,Od=new N,Yr=new Gs,os=new jt,nl=new N,Va=new N,_g=new N,Mg=new Gs,zd=new N(1,0,0),Fd=new N(0,1,0),Bd=new N(0,0,1),Eg={type:"added"},Sg={type:"removed"},En=class n extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Bl,i=new Gs,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new Et}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nl.copy(e):nl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Va,nl,this.up):os.lookAt(nl,Va,this.up),this.quaternion.setFromRotationMatrix(os),r&&(os.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(os),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Eg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};En.DEFAULT_UP=new N(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new N,ls=new N,xh=new N,cs=new N,Zr=new N,Jr=new N,Hd=new N,vh=new N,_h=new N,Mh=new N,il=!1,dr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),ls.subVectors(i,t),xh.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(ls),l=Pi.dot(xh),h=ls.dot(ls),f=ls.dot(xh),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;let u=1/c,d=(h*l-o*f)*u,m=(a*f-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getUV(e,t,i,r,s,a,o,l){return il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),il=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),ls.subVectors(e,t),Pi.cross(ls).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Pi.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),il=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Zr.subVectors(r,i),Jr.subVectors(s,i),vh.subVectors(e,i);let l=Zr.dot(vh),h=Jr.dot(vh);if(l<=0&&h<=0)return t.copy(i);_h.subVectors(e,r);let f=Zr.dot(_h),c=Jr.dot(_h);if(f>=0&&c<=f)return t.copy(r);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Zr,a);Mh.subVectors(e,s);let d=Zr.dot(Mh),m=Jr.dot(Mh);if(m>=0&&d<=m)return t.copy(s);let x=d*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(Jr,o);let g=f*m-d*c;if(g<=0&&c-f>=0&&d-m>=0)return Hd.subVectors(s,r),o=(c-f)/(c-f+(d-m)),t.copy(r).addScaledVector(Hd,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=Uu(e,1),t=fn(t,0,1),i=fn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Eh(a,s,e+1/3),this.g=Eh(a,s,e),this.b=Eh(a,s,e-1/3)}return Dt.toWorkingColorSpace(this,r),this}setStyle(e,t=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=hh(e.r),this.g=hh(e.g),this.b=hh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Dt.fromWorkingColorSpace(Dn.copy(this),e),Math.round(fn(Dn.r*255,0,255))*65536+Math.round(fn(Dn.g*255,0,255))*256+Math.round(fn(Dn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Dn.copy(this),t);let i=Dn.r,r=Dn.g,s=Dn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=on){Dt.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,r=Dn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(sl);let i=$a(Us.h,sl.h,t),r=$a(Us.s,sl.s,t),s=$a(Us.l,sl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ge;Ge.NAMES=Wp;var bg=0,$i=class extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=ha,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Bh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ha&&(i.blending=this.blending),this.side!==Hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fh&&(i.blendSrc=this.blendSrc),this.blendDst!==Bh&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Al&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ad&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xe=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new N,rl=new he,Ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vh&&(e.usage=this.usage),e}};var kl=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gl=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Tg=0,gi=new jt,Sh=new En,$r=new N,si=new xr,Wa=new xr,_n=new N,kt=class n extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?Gl:kl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(si.min,Wa.min),si.expandByPoint(_n),_n.addVectors(si.max,Wa.max),si.expandByPoint(_n)):(si.expandByPoint(Wa.min),si.expandByPoint(Wa.max))}si.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)_n.fromBufferAttribute(o,h),l&&($r.fromBufferAttribute(e,h),_n.add($r)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let b=0;b<o;b++)h[b]=new N,f[b]=new N;let c=new N,u=new N,d=new N,m=new he,x=new he,g=new he,p=new N,_=new N;function y(b,B,X){c.fromArray(r,b*3),u.fromArray(r,B*3),d.fromArray(r,X*3),m.fromArray(a,b*2),x.fromArray(a,B*2),g.fromArray(a,X*2),u.sub(c),d.sub(c),x.sub(m),g.sub(m);let Q=1/(x.x*g.y-g.x*x.y);isFinite(Q)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(Q),_.copy(d).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(Q),h[b].add(p),h[B].add(p),h[X].add(p),f[b].add(_),f[B].add(_),f[X].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let b=0,B=M.length;b<B;++b){let X=M[b],Q=X.start,O=X.count;for(let W=Q,Z=Q+O;W<Z;W+=3)y(i[W+0],i[W+1],i[W+2])}let P=new N,A=new N,L=new N,G=new N;function E(b){L.fromArray(s,b*3),G.copy(L);let B=h[b];P.copy(B),P.sub(L.multiplyScalar(L.dot(B))).normalize(),A.crossVectors(G,B);let Q=A.dot(f[b])<0?-1:1;l[b*4]=P.x,l[b*4+1]=P.y,l[b*4+2]=P.z,l[b*4+3]=Q}for(let b=0,B=M.length;b<B;++b){let X=M[b],Q=X.start,O=X.count;for(let W=Q,Z=Q+O;W<Z;W+=3)E(i[W+0]),E(i[W+1]),E(i[W+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,h=new N,f=new N,c=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(f),l.add(f),h.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let p=0;p<f;p++)u[m++]=h[d++]}return new Ht(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let d=h[c];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],c=s[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new jt,lr=new so,al=new vr,Gd=new N,Kr=new N,jr=new N,Qr=new N,bh=new N,ol=new N,ll=new he,cl=new he,hl=new he,Vd=new N,Wd=new N,Xd=new N,ul=new N,fl=new N,k=class extends En{constructor(e=new kt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ol.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let f=o[l],c=s[l];f!==0&&(bh.fromBufferAttribute(c,e),a?ol.addScaledVector(bh,f):ol.addScaledVector(bh.sub(t),f))}t.add(ol)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),lr.copy(e.ray).recast(e.near),!(al.containsPoint(lr.origin)===!1&&(lr.intersectSphere(al,Gd)===null||lr.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(kd.copy(s).invert(),lr.copy(e.ray).applyMatrix4(kd),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,P=y;M<P;M+=3){let A=o.getX(M),L=o.getX(M+1),G=o.getX(M+2);r=dl(this,p,e,i,h,f,c,A,L,G),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);r=dl(this,a,e,i,h,f,c,_,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,P=y;M<P;M+=3){let A=M,L=M+1,G=M+2;r=dl(this,p,e,i,h,f,c,A,L,G),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,M=g+2;r=dl(this,a,e,i,h,f,c,_,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function wg(n,e,t,i,r,s,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Hs,o),l===null)return null;fl.copy(o),fl.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(fl);return h<t.near||h>t.far?null:{distance:h,point:fl.clone(),object:n}}function dl(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,Kr),n.getVertexPosition(l,jr),n.getVertexPosition(h,Qr);let f=wg(n,e,t,i,Kr,jr,Qr,ul);if(f){r&&(ll.fromBufferAttribute(r,o),cl.fromBufferAttribute(r,l),hl.fromBufferAttribute(r,h),f.uv=dr.getInterpolation(ul,Kr,jr,Qr,ll,cl,hl,new he)),s&&(ll.fromBufferAttribute(s,o),cl.fromBufferAttribute(s,l),hl.fromBufferAttribute(s,h),f.uv1=dr.getInterpolation(ul,Kr,jr,Qr,ll,cl,hl,new he),f.uv2=f.uv1),a&&(Vd.fromBufferAttribute(a,o),Wd.fromBufferAttribute(a,l),Xd.fromBufferAttribute(a,h),f.normal=dr.getInterpolation(ul,Kr,jr,Qr,Vd,Wd,Xd,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new N,materialIndex:0};dr.getNormal(Kr,jr,Qr,c.normal),f.face=c}return f}var Vt=class n extends kt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(c,2));function m(x,g,p,_,y,M,P,A,L,G,E){let b=M/L,B=P/G,X=M/2,Q=P/2,O=A/2,W=L+1,Z=G+1,se=0,ae=0,re=new N;for(let fe=0;fe<Z;fe++){let ue=fe*B-Q;for(let Ce=0;Ce<W;Ce++){let te=Ce*b-X;re[x]=te*_,re[g]=ue*y,re[p]=O,h.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=A>0?1:-1,f.push(re.x,re.y,re.z),c.push(Ce/L),c.push(1-fe/G),se+=1}}for(let fe=0;fe<G;fe++)for(let ue=0;ue<L;ue++){let Ce=u+ue+W*fe,te=u+ue+W*(fe+1),de=u+(ue+1)+W*(fe+1),Oe=u+(ue+1)+W*fe;l.push(Ce,te,Oe),l.push(te,de,Oe),ae+=6}o.addGroup(d,ae,E),d+=ae,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ga(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=ga(n[t]);for(let r in i)e[r]=i[r]}return e}function Ag(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xp(n){return n.getRenderTarget()===null?n.outputColorSpace:Dt.workingColorSpace}var Ws={clone:ga,merge:Gn},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vl=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=fs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=class extends Vl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=-90,ta=1,Zh=class extends En{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nn(ea,ta,e,t);r.layers=this.layers,this.add(r);let s=new Nn(ea,ta,e,t);s.layers=this.layers,this.add(s);let a=new Nn(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new Nn(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new Nn(ea,ta,e,t);l.layers=this.layers,this.add(l);let h=new Nn(ea,ta,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===fs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends vi{constructor(e,t,i,r,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:da,super(e,t,i,r,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jh=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ka("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gr?on:xi),this.texture=new Wl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vt(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Zi});s.uniforms.tEquirect.value=t;let a=new k(r,s),o=t.minFilter;return t.minFilter===no&&(t.minFilter=yi),new Zh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Th=new N,Pg=new N,Ig=new Et,us=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Th.subVectors(i,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Th),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ig.getNormalMatrix(e),r=this.coplanarPoint(Th).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new vr,pl=new N,ro=class{constructor(e=new us,t=new us,i=new us,r=new us,s=new us,a=new us){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fs){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],f=r[5],c=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],p=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-s,u-h,g-d,M-p).normalize(),i[1].setComponents(l+s,u+h,g+d,M+p).normalize(),i[2].setComponents(l+a,u+f,g+m,M+_).normalize(),i[3].setComponents(l-a,u-f,g-m,M-_).normalize(),i[4].setComponents(l-o,u-c,g-x,M-y).normalize(),t===fs)i[5].setComponents(l+o,u+c,g+x,M+y).normalize();else if(t===Dl)i[5].setComponents(o,c,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Lg(n,e){let t=e.isWebGL2,i=new WeakMap;function r(h,f){let c=h.array,u=h.usage,d=c.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,c,u),h.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:d}}function s(h,f,c){let u=f.array,d=f._updateRange,m=f.updateRanges;if(n.bindBuffer(c,h),d.count===-1&&m.length===0&&n.bufferSubData(c,0,u),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];t?n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}f.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);f&&(n.deleteBuffer(f.buffer),i.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,r(h,f));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,h,f),c.version=h.version}}return{get:a,remove:o,update:l}}var ps=class n extends kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,f=l+1,c=e/o,u=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let y=0;y<h;y++){let M=y*c-s;m.push(M,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+h*p,M=_+h*(p+1),P=_+1+h*(p+1),A=_+1+h*p;d.push(y,M,A),d.push(M,P,A)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,Yg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`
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
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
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
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Ly=`struct PhysicalMaterial {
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
}`,Dy=`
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,By=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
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
#endif`,$y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,av=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Dg,alphahash_pars_fragment:Ng,alphamap_fragment:Ug,alphamap_pars_fragment:Og,alphatest_fragment:zg,alphatest_pars_fragment:Fg,aomap_fragment:Bg,aomap_pars_fragment:Hg,batching_pars_vertex:kg,batching_vertex:Gg,begin_vertex:Vg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Qg,color_pars_vertex:ey,color_vertex:ty,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:ay,emissivemap_fragment:oy,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:wy,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:yy,fog_fragment:xy,fog_pars_fragment:vy,gradientmap_pars_fragment:_y,lightmap_fragment:My,lightmap_pars_fragment:Ey,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:by,lights_pars_begin:Ty,lights_toon_fragment:Ay,lights_toon_pars_fragment:Ry,lights_phong_fragment:Cy,lights_phong_pars_fragment:Py,lights_physical_fragment:Iy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Dy,lights_fragment_maps:Ny,lights_fragment_end:Uy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:Fy,logdepthbuf_vertex:By,map_fragment:Hy,map_pars_fragment:ky,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Jy,normal_fragment_begin:$y,normal_fragment_maps:Ky,normal_pars_fragment:jy,normal_pars_vertex:Qy,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:yx,skinbase_vertex:xx,skinning_pars_vertex:vx,skinning_vertex:_x,skinnormal_vertex:Mx,specularmap_fragment:Ex,specularmap_pars_fragment:Sx,tonemapping_fragment:bx,tonemapping_pars_fragment:Tx,transmission_fragment:wx,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Px,worldpos_vertex:Ix,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Nx,backgroundCube_frag:Ux,cube_vert:Ox,cube_frag:zx,depth_vert:Fx,depth_frag:Bx,distanceRGBA_vert:Hx,distanceRGBA_frag:kx,equirect_vert:Gx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:$x,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},Ae={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},qi={basic:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Gn([Ae.points,Ae.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Gn([Ae.common,Ae.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Gn([Ae.sprite,Ae.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Gn([Ae.lights,Ae.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};qi.physical={uniforms:Gn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var ml={r:0,b:0,g:0};function fv(n,e,t,i,r,s,a){let o=new Ge(0),l=s===!0?0:1,h,f,c=null,u=0,d=null;function m(g,p){let _=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===hc)?(f===void 0&&(f=new k(new Vt(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ga(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Ot,(c!==y||u!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new k(new ps(2,2),new cn({name:"BackgroundMaterial",uniforms:ga(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,p){g.getRGB(ml,Xp(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function dv(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=g(null),h=l,f=!1;function c(O,W,Z,se,ae){let re=!1;if(a){let fe=x(se,Z,W);h!==fe&&(h=fe,d(h.object)),re=p(O,se,Z,ae),re&&_(O,se,Z,ae)}else{let fe=W.wireframe===!0;(h.geometry!==se.id||h.program!==Z.id||h.wireframe!==fe)&&(h.geometry=se.id,h.program=Z.id,h.wireframe=fe,re=!0)}ae!==null&&t.update(ae,n.ELEMENT_ARRAY_BUFFER),(re||f)&&(f=!1,G(O,W,Z,se),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ae).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(O){return i.isWebGL2?n.bindVertexArray(O):s.bindVertexArrayOES(O)}function m(O){return i.isWebGL2?n.deleteVertexArray(O):s.deleteVertexArrayOES(O)}function x(O,W,Z){let se=Z.wireframe===!0,ae=o[O.id];ae===void 0&&(ae={},o[O.id]=ae);let re=ae[W.id];re===void 0&&(re={},ae[W.id]=re);let fe=re[se];return fe===void 0&&(fe=g(u()),re[se]=fe),fe}function g(O){let W=[],Z=[],se=[];for(let ae=0;ae<r;ae++)W[ae]=0,Z[ae]=0,se[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:se,object:O,attributes:{},index:null}}function p(O,W,Z,se){let ae=h.attributes,re=W.attributes,fe=0,ue=Z.getAttributes();for(let Ce in ue)if(ue[Ce].location>=0){let de=ae[Ce],Oe=re[Ce];if(Oe===void 0&&(Ce==="instanceMatrix"&&O.instanceMatrix&&(Oe=O.instanceMatrix),Ce==="instanceColor"&&O.instanceColor&&(Oe=O.instanceColor)),de===void 0||de.attribute!==Oe||Oe&&de.data!==Oe.data)return!0;fe++}return h.attributesNum!==fe||h.index!==se}function _(O,W,Z,se){let ae={},re=W.attributes,fe=0,ue=Z.getAttributes();for(let Ce in ue)if(ue[Ce].location>=0){let de=re[Ce];de===void 0&&(Ce==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),Ce==="instanceColor"&&O.instanceColor&&(de=O.instanceColor));let Oe={};Oe.attribute=de,de&&de.data&&(Oe.data=de.data),ae[Ce]=Oe,fe++}h.attributes=ae,h.attributesNum=fe,h.index=se}function y(){let O=h.newAttributes;for(let W=0,Z=O.length;W<Z;W++)O[W]=0}function M(O){P(O,0)}function P(O,W){let Z=h.newAttributes,se=h.enabledAttributes,ae=h.attributeDivisors;Z[O]=1,se[O]===0&&(n.enableVertexAttribArray(O),se[O]=1),ae[O]!==W&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,W),ae[O]=W)}function A(){let O=h.newAttributes,W=h.enabledAttributes;for(let Z=0,se=W.length;Z<se;Z++)W[Z]!==O[Z]&&(n.disableVertexAttribArray(Z),W[Z]=0)}function L(O,W,Z,se,ae,re,fe){fe===!0?n.vertexAttribIPointer(O,W,Z,ae,re):n.vertexAttribPointer(O,W,Z,se,ae,re)}function G(O,W,Z,se){if(i.isWebGL2===!1&&(O.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ae=se.attributes,re=Z.getAttributes(),fe=W.defaultAttributeValues;for(let ue in re){let Ce=re[ue];if(Ce.location>=0){let te=ae[ue];if(te===void 0&&(ue==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),ue==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){let de=te.normalized,Oe=te.itemSize,qe=t.get(te);if(qe===void 0)continue;let He=qe.buffer,rt=qe.type,ft=qe.bytesPerElement,Ye=i.isWebGL2===!0&&(rt===n.INT||rt===n.UNSIGNED_INT||te.gpuType===Dp);if(te.isInterleavedBufferAttribute){let ct=te.data,F=ct.stride,Te=te.offset;if(ct.isInstancedInterleavedBuffer){for(let ce=0;ce<Ce.locationSize;ce++)P(Ce.location+ce,ct.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ce=0;ce<Ce.locationSize;ce++)M(Ce.location+ce);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ce=0;ce<Ce.locationSize;ce++)L(Ce.location+ce,Oe/Ce.locationSize,rt,de,F*ft,(Te+Oe/Ce.locationSize*ce)*ft,Ye)}else{if(te.isInstancedBufferAttribute){for(let ct=0;ct<Ce.locationSize;ct++)P(Ce.location+ct,te.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ct=0;ct<Ce.locationSize;ct++)M(Ce.location+ct);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ct=0;ct<Ce.locationSize;ct++)L(Ce.location+ct,Oe/Ce.locationSize,rt,de,Oe*ft,Oe/Ce.locationSize*ct*ft,Ye)}}else if(fe!==void 0){let de=fe[ue];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Ce.location,de);break;case 3:n.vertexAttrib3fv(Ce.location,de);break;case 4:n.vertexAttrib4fv(Ce.location,de);break;default:n.vertexAttrib1fv(Ce.location,de)}}}}A()}function E(){X();for(let O in o){let W=o[O];for(let Z in W){let se=W[Z];for(let ae in se)m(se[ae].object),delete se[ae];delete W[Z]}delete o[O]}}function b(O){if(o[O.id]===void 0)return;let W=o[O.id];for(let Z in W){let se=W[Z];for(let ae in se)m(se[ae].object),delete se[ae];delete W[Z]}delete o[O.id]}function B(O){for(let W in o){let Z=o[W];if(Z[O.id]===void 0)continue;let se=Z[O.id];for(let ae in se)m(se[ae].object),delete se[ae];delete Z[O.id]}}function X(){Q(),f=!0,h!==l&&(h=l,d(h.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:X,resetDefaultState:Q,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:M,disableUnusedAttributes:A}}function pv(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,c){n.drawArrays(s,f,c),t.update(c,s,1)}function l(f,c,u){if(u===0)return;let d,m;if(r)d=n,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,f,c,u),t.update(c,s,u)}function h(f,c,u){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u;m++)this.render(f[m],c[m]);else{d.multiDrawArraysWEBGL(s,f,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];t.update(m,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function mv(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,M=a||e.has("OES_texture_float"),P=y&&M,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:A}}function gv(n){let e=this,t=null,i=0,r=!1,s=!1,a=new us,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||r;return r=u,i=c.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,d){let m=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,p=n.get(c);if(!r||m===null||m.length===0||s&&!g)s?f(null):h();else{let _=s?0:i,y=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,y,d);for(let P=0;P!==y;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,u,d,m){let x=c!==null?c.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(c[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function yv(n){let e=new WeakMap;function t(a,o){return o===Hh?a.mapping=da:o===kh&&(a.mapping=pa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hh||o===kh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Jh(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ya=class extends Vl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oa=4,qd=[.125,.215,.35,.446,.526,.582],fr=20,wh=new ya,Yd=new Ge,Ah=null,Rh=0,Ch=0,hr=(1+Math.sqrt(5))/2,na=1/hr,Zd=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,hr,na),new N(0,hr,-na),new N(na,0,hr),new N(-na,0,hr),new N(hr,na,0),new N(-hr,na,0)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Rh,Ch),e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===da||e.mapping===pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Di,format:Li,colorSpace:ds,depthBuffer:!1},r=Jd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(s)),this._blurMaterial=vv(s,e,t)}return r}_compileMaterial(e){let t=new k(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,i,r){let o=new Nn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(Yd),f.toneMapping=Fs,f.autoClear=!1;let d=new Xe({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new k(new Vt,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Yd),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let y=this._cubeSize;gl(r,_*y,p>2?y:0,y,y),f.setRenderTarget(r),x&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===da||e.mapping===pa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new k(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;gl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,wh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zd[(r-1)%Zd.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new k(this._lodPlanes[r],h),u=h.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fr-1),x=s/m,g=isFinite(s)?1+Math.floor(f*x):fr;g>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fr}`);let p=[],_=0;for(let L=0;L<fr;++L){let G=L/x,E=Math.exp(-G*G/2);p.push(E),L===0?_+=E:L<g&&(_+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let M=this._sizeLods[r],P=3*M*(r>y-oa?r-y+oa:0),A=4*(this._cubeSize-M);gl(t,P,A,3*M,2*M),l.setRenderTarget(t),l.render(c,wh)}};function xv(n){let e=[],t=[],i=[],r=n,s=n-oa+1+qd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-oa?l=qd[a-n+oa-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let A=0;A<d;A++){let L=A%3*2/3-1,G=A>2?0:-1,E=[L,G,0,L+2/3,G,0,L+2/3,G+1,0,L,G,0,L+2/3,G+1,0,L,G+1,0];_.set(E,x*m*A),y.set(u,g*m*A);let b=[A,A,A,A,A,A];M.set(b,p*m*A)}let P=new kt;P.setAttribute("position",new Ht(_,x)),P.setAttribute("uv",new Ht(y,g)),P.setAttribute("faceIndex",new Ht(M,p)),e.push(P),r>oa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jd(n,e,t){let i=new Xn(n,e,t);return i.texture.mapping=hc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function vv(n,e,t){let i=new Float32Array(fr),r=new N(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function $d(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Kd(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function _v(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Hh||l===kh,f=l===da||l===pa;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new xa(n)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||f&&c&&r(c)){t===null&&(t=new xa(n));let u=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function r(o){let l=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ev(n,e,t,i){let r={},s=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(c){let u=c.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],n.ARRAY_BUFFER)}}function h(c){let u=[],d=c.index,m=c.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,M=_.length;y<M;y+=3){let P=_[y+0],A=_[y+1],L=_[y+2];u.push(P,A,A,L,L,P)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let P=y+0,A=y+1,L=y+2;u.push(P,A,A,L,L,P)}}else return;let g=new(Vp(u)?Gl:kl)(u,1);g.version=x;let p=s.get(c);p&&e.remove(p),s.set(c,g)}function f(c){let u=s.get(c);if(u){let d=c.index;d!==null&&u.version<d.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function Sv(n,e,t,i){let r=i.isWebGL2,s;function a(d){s=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function f(d,m){n.drawElements(s,m,o,d*l),t.update(m,s,1)}function c(d,m,x){if(x===0)return;let g,p;if(r)g=n,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](s,m,o,d*l,x),t.update(m,s,x)}function u(d,m,x){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(s,m,0,o,d,0,x);let p=0;for(let _=0;_<x;_++)p+=m[_];t.update(p,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=c,this.renderMultiDraw=u}function bv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Tv(n,e){return n[0]-e[0]}function wv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Av(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new qt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,f,c){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let d=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=d!==void 0?d.length:0,x=s.get(f);if(x===void 0||x.count!==m){let O=function(){X.dispose(),s.delete(f),f.removeEventListener("dispose",O)};x!==void 0&&x.texture.dispose();let _=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,P=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],L=f.morphAttributes.color||[],G=0;_===!0&&(G=1),y===!0&&(G=2),M===!0&&(G=3);let E=f.attributes.position.count*G,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let B=new Float32Array(E*b*4*m),X=new Fl(B,E,b,m);X.type=zs,X.needsUpdate=!0;let Q=G*4;for(let W=0;W<m;W++){let Z=P[W],se=A[W],ae=L[W],re=E*b*4*W;for(let fe=0;fe<Z.count;fe++){let ue=fe*Q;_===!0&&(a.fromBufferAttribute(Z,fe),B[re+ue+0]=a.x,B[re+ue+1]=a.y,B[re+ue+2]=a.z,B[re+ue+3]=0),y===!0&&(a.fromBufferAttribute(se,fe),B[re+ue+4]=a.x,B[re+ue+5]=a.y,B[re+ue+6]=a.z,B[re+ue+7]=0),M===!0&&(a.fromBufferAttribute(ae,fe),B[re+ue+8]=a.x,B[re+ue+9]=a.y,B[re+ue+10]=a.z,B[re+ue+11]=ae.itemSize===4?a.w:1)}}x={count:m,texture:X,size:new he(E,b)},s.set(f,x),f.addEventListener("dispose",O)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];let p=f.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",u),c.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let d=u===void 0?0:u.length,m=i[f.id];if(m===void 0||m.length!==d){m=[];for(let y=0;y<d;y++)m[y]=[y,0];i[f.id]=m}for(let y=0;y<d;y++){let M=m[y];M[0]=y,M[1]=u[y]}m.sort(wv);for(let y=0;y<8;y++)y<d&&m[y][1]?(o[y][0]=m[y][0],o[y][1]=m[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Tv);let x=f.morphAttributes.position,g=f.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=o[y],P=M[0],A=M[1];P!==Number.MAX_SAFE_INTEGER&&A?(x&&f.getAttribute("morphTarget"+y)!==x[P]&&f.setAttribute("morphTarget"+y,x[P]),g&&f.getAttribute("morphNormal"+y)!==g[P]&&f.setAttribute("morphNormal"+y,g[P]),r[y]=A,p+=A):(x&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),g&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),r[y]=0)}let _=f.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Rv(n,e,t,i){let r=new WeakMap;function s(l){let h=i.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return c}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Xl=class extends vi{constructor(e,t,i,r,s,a,o,l,h,f){if(f=f!==void 0?f:mr,f!==mr&&f!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===mr&&(i=Os),i===void 0&&f===ma&&(i=pr),super(null,r,s,a,o,l,f,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vn,this.minFilter=l!==void 0?l:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yp=new vi,Zp=new Xl(1,1);Zp.compareFunction=Gp;var Jp=new Fl,$p=new Yh,Kp=new Wl,jd=[],Qd=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);function wa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=jd[r];if(s===void 0&&(s=new Float32Array(r),jd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dc(n,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),pn(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;tp.set(i),n.uniformMatrix3fv(this.addr,!1,tp),pn(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;ep.set(i),n.uniformMatrix4fv(this.addr,!1,ep),pn(t,i)}}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Wv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Zp:Yp;t.setTexture2D(e||s,r)}function Xv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$p,r)}function qv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Kp,r)}function Yv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jp,r)}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Ov;case 35667:case 35671:return zv;case 35668:case 35672:return Fv;case 35669:case 35673:return Bv;case 5125:return Hv;case 36294:return kv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function $v(n,e){let t=wa(e,this.size,2);n.uniform2fv(this.addr,t)}function Kv(n,e){let t=wa(e,this.size,3);n.uniform3fv(this.addr,t)}function jv(n,e){let t=wa(e,this.size,4);n.uniform4fv(this.addr,t)}function Qv(n,e){let t=wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e_(n,e){let t=wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t_(n,e){let t=wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n_(n,e){n.uniform1iv(this.addr,e)}function i_(n,e){n.uniform2iv(this.addr,e)}function s_(n,e){n.uniform3iv(this.addr,e)}function r_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function o_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function c_(n,e){n.uniform4uiv(this.addr,e)}function h_(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Yp,s[a])}function u_(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||$p,s[a])}function f_(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Kp,s[a])}function d_(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Jp,s[a])}function p_(n){switch(n){case 5126:return Jv;case 35664:return $v;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var $h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function ip(n,e){n.seq.push(e),n.map[e.id]=e}function m_(n,e,t){let i=n.name,r=i.length;for(Ph.lastIndex=0;;){let s=Ph.exec(i),a=Ph.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){ip(t,h===void 0?new $h(o,n,e):new Kh(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new jh(o),ip(t,c)),t=c}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);m_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function sp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var g_=37297,y_=0;function x_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function v_(n){let e=Dt.getPrimaries(Dt.workingColorSpace),t=Dt.getPrimaries(n),i;switch(e===t?i="":e===Ll&&t===Il?i="LinearDisplayP3ToLinearSRGB":e===Il&&t===Ll&&(i="LinearSRGBToLinearDisplayP3"),n){case ds:case uc:return[i,"LinearTransferOETF"];case on:case Nu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function rp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(e),a)}else return r}function __(n,e){let t=v_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function M_(n,e){let t;switch(e){case Cu:t="Linear";break;case Pu:t="Reinhard";break;case Iu:t="OptimizedCineon";break;case vo:t="ACESFilmic";break;case Lu:t="AgX";break;case L0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function E_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(la).join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(la).join(`
`)}function b_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function la(n){return n!==""}function ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(w_,R_)}var A_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function R_(n,e){let t=xt[e];if(t===void 0){let i=A_.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(C_,P_)}function P_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cp(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function I_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(e="SHADOWMAP_TYPE_VSM"),e}function L_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case da:case pa:e="ENVMAP_TYPE_CUBE";break;case hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case pa:e="ENVMAP_MODE_REFRACTION";break}return e}function N_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ip:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case I0:e="ENVMAP_BLENDING_ADD";break}return e}function U_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function O_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I_(t),h=L_(t),f=D_(t),c=N_(t),u=U_(t),d=t.isWebGL2?"":E_(t),m=S_(t),x=b_(s),g=r.createProgram(),p,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(la).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(la).join(`
`),_.length>0&&(_+=`
`)):(p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),_=[d,cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fs?"#define TONE_MAPPING":"",t.toneMapping!==Fs?xt.tonemapping_pars_fragment:"",t.toneMapping!==Fs?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=Qh(a),a=ap(a,t),a=op(a,t),o=Qh(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+p+a,P=y+_+o,A=sp(r,r.VERTEX_SHADER,M),L=sp(r,r.FRAGMENT_SHADER,P);r.attachShader(g,A),r.attachShader(g,L),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function G(X){if(n.debug.checkShaderErrors){let Q=r.getProgramInfoLog(g).trim(),O=r.getShaderInfoLog(A).trim(),W=r.getShaderInfoLog(L).trim(),Z=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,L);else{let ae=rp(r,A,"vertex"),re=rp(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+ae+`
`+re)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(O===""||W==="")&&(se=!1);se&&(X.diagnostics={runnable:Z,programLog:Q,vertexShader:{log:O,prefix:p},fragmentShader:{log:W,prefix:_}})}r.deleteShader(A),r.deleteShader(L),E=new fa(r,g),b=T_(r,g)}let E;this.getUniforms=function(){return E===void 0&&G(this),E};let b;this.getAttributes=function(){return b===void 0&&G(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,g_)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=L,this}var z_=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function F_(n,e,t,i,r,s,a){let o=new Hl,l=new eu,h=[],f=r.isWebGL2,c=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function g(E,b,B,X,Q){let O=X.fog,W=Q.geometry,Z=E.isMeshStandardMaterial?X.environment:null,se=(E.isMeshStandardMaterial?t:e).get(E.envMap||Z),ae=se&&se.mapping===hc?se.image.height:null,re=m[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=fe!==void 0?fe.length:0,Ce=0;W.morphAttributes.position!==void 0&&(Ce=1),W.morphAttributes.normal!==void 0&&(Ce=2),W.morphAttributes.color!==void 0&&(Ce=3);let te,de,Oe,qe;if(re){let Bn=qi[re];te=Bn.vertexShader,de=Bn.fragmentShader}else te=E.vertexShader,de=E.fragmentShader,l.update(E),Oe=l.getVertexShaderID(E),qe=l.getFragmentShaderID(E);let He=n.getRenderTarget(),rt=Q.isInstancedMesh===!0,ft=Q.isBatchedMesh===!0,Ye=!!E.map,ct=!!E.matcap,F=!!se,Te=!!E.aoMap,ce=!!E.lightMap,Se=!!E.bumpMap,oe=!!E.normalMap,Je=!!E.displacementMap,Fe=!!E.emissiveMap,w=!!E.metalnessMap,S=!!E.roughnessMap,J=E.anisotropy>0,Me=E.clearcoat>0,ge=E.iridescence>0,pe=E.sheen>0,We=E.transmission>0,Le=J&&!!E.anisotropyMap,ke=Me&&!!E.clearcoatMap,Qe=Me&&!!E.clearcoatNormalMap,pt=Me&&!!E.clearcoatRoughnessMap,ye=ge&&!!E.iridescenceMap,It=ge&&!!E.iridescenceThicknessMap,Tt=pe&&!!E.sheenColorMap,ht=pe&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Ve=!!E.specularColorMap,yt=!!E.specularIntensityMap,Nt=We&&!!E.transmissionMap,Qt=We&&!!E.thicknessMap,_t=!!E.gradientMap,we=!!E.alphaMap,H=E.alphaTest>0,Ne=!!E.alphaHash,Ue=!!E.extensions,at=!!W.attributes.uv1,et=!!W.attributes.uv2,zt=!!W.attributes.uv3,Ft=Fs;return E.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Ft=n.toneMapping),{isWebGL2:f,shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:te,fragmentShader:de,defines:E.defines,customVertexShaderID:Oe,customFragmentShaderID:qe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ft,instancing:rt,instancingColor:rt&&Q.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ds,map:Ye,matcap:ct,envMap:F,envMapMode:F&&se.mapping,envMapCubeUVHeight:ae,aoMap:Te,lightMap:ce,bumpMap:Se,normalMap:oe,displacementMap:u&&Je,emissiveMap:Fe,normalMapObjectSpace:oe&&E.normalMapType===W0,normalMapTangentSpace:oe&&E.normalMapType===kp,metalnessMap:w,roughnessMap:S,anisotropy:J,anisotropyMap:Le,clearcoat:Me,clearcoatMap:ke,clearcoatNormalMap:Qe,clearcoatRoughnessMap:pt,iridescence:ge,iridescenceMap:ye,iridescenceThicknessMap:It,sheen:pe,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:$e,specularColorMap:Ve,specularIntensityMap:yt,transmission:We,transmissionMap:Nt,thicknessMap:Qt,gradientMap:_t,opaque:E.transparent===!1&&E.blending===ha,alphaMap:we,alphaTest:H,alphaHash:Ne,combine:E.combine,mapUv:Ye&&x(E.map.channel),aoMapUv:Te&&x(E.aoMap.channel),lightMapUv:ce&&x(E.lightMap.channel),bumpMapUv:Se&&x(E.bumpMap.channel),normalMapUv:oe&&x(E.normalMap.channel),displacementMapUv:Je&&x(E.displacementMap.channel),emissiveMapUv:Fe&&x(E.emissiveMap.channel),metalnessMapUv:w&&x(E.metalnessMap.channel),roughnessMapUv:S&&x(E.roughnessMap.channel),anisotropyMapUv:Le&&x(E.anisotropyMap.channel),clearcoatMapUv:ke&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ht&&x(E.sheenRoughnessMap.channel),specularMapUv:$e&&x(E.specularMap.channel),specularColorMapUv:Ve&&x(E.specularColorMap.channel),specularIntensityMapUv:yt&&x(E.specularIntensityMap.channel),transmissionMapUv:Nt&&x(E.transmissionMap.channel),thicknessMapUv:Qt&&x(E.thicknessMap.channel),alphaMapUv:we&&x(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(oe||J),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:at,vertexUv2s:et,vertexUv3s:zt,pointsUvs:Q.isPoints===!0&&!!W.attributes.uv&&(Ye||we),fog:!!O,useFog:E.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:Q.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ye&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===Ot,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ln,flipSided:E.side===Mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Ue&&E.extensions.derivatives===!0,extensionFragDepth:Ue&&E.extensions.fragDepth===!0,extensionDrawBuffers:Ue&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ue&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)b.push(B),b.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(_(b,E),y(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function M(E){let b=m[E.type],B;if(b){let X=qi[b];B=Ws.clone(X.uniforms)}else B=E.uniforms;return B}function P(E,b){let B;for(let X=0,Q=h.length;X<Q;X++){let O=h[X];if(O.cacheKey===b){B=O,++B.usedTimes;break}}return B===void 0&&(B=new O_(n,b,E,s),h.push(B)),B}function A(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function L(E){l.remove(E)}function G(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:G}}function B_(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c,u,d,m,x,g){let p=n[e];return p===void 0?(p={id:c.id,object:c,geometry:u,material:d,groupOrder:m,renderOrder:c.renderOrder,z:x,group:g},n[e]=p):(p.id=c.id,p.object=c,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=x,p.group=g),e++,p}function o(c,u,d,m,x,g){let p=a(c,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(c,u,d,m,x,g){let p=a(c,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function h(c,u){t.length>1&&t.sort(c||H_),i.length>1&&i.sort(u||hp),r.length>1&&r.sort(u||hp)}function f(){for(let c=e,u=n.length;c<u;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:h}}function k_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new up,n.set(i,[a])):r>=s.length?(a=new up,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function G_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var W_=0;function X_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function q_(n,e){let t=new G_,i=V_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new N);let s=new N,a=new jt,o=new jt;function l(f,c){let u=0,d=0,m=0;for(let X=0;X<9;X++)r.probe[X].set(0,0,0);let x=0,g=0,p=0,_=0,y=0,M=0,P=0,A=0,L=0,G=0,E=0;f.sort(X_);let b=c===!0?Math.PI:1;for(let X=0,Q=f.length;X<Q;X++){let O=f[X],W=O.color,Z=O.intensity,se=O.distance,ae=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=W.r*Z*b,d+=W.g*Z*b,m+=W.b*Z*b;else if(O.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(O.sh.coefficients[re],Z);E++}else if(O.isDirectionalLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity*b),O.castShadow){let fe=O.shadow,ue=i.get(O);ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,r.directionalShadow[x]=ue,r.directionalShadowMap[x]=ae,r.directionalShadowMatrix[x]=O.shadow.matrix,M++}r.directional[x]=re,x++}else if(O.isSpotLight){let re=t.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(W).multiplyScalar(Z*b),re.distance=se,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,r.spot[p]=re;let fe=O.shadow;if(O.map&&(r.spotLightMap[L]=O.map,L++,fe.updateMatrices(O),O.castShadow&&G++),r.spotLightMatrix[p]=fe.matrix,O.castShadow){let ue=i.get(O);ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,r.spotShadow[p]=ue,r.spotShadowMap[p]=ae,A++}p++}else if(O.isRectAreaLight){let re=t.get(O);re.color.copy(W).multiplyScalar(Z),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),r.rectArea[_]=re,_++}else if(O.isPointLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity*b),re.distance=O.distance,re.decay=O.decay,O.castShadow){let fe=O.shadow,ue=i.get(O);ue.shadowBias=fe.bias,ue.shadowNormalBias=fe.normalBias,ue.shadowRadius=fe.radius,ue.shadowMapSize=fe.mapSize,ue.shadowCameraNear=fe.camera.near,ue.shadowCameraFar=fe.camera.far,r.pointShadow[g]=ue,r.pointShadowMap[g]=ae,r.pointShadowMatrix[g]=O.shadow.matrix,P++}r.point[g]=re,g++}else if(O.isHemisphereLight){let re=t.get(O);re.skyColor.copy(O.color).multiplyScalar(Z*b),re.groundColor.copy(O.groundColor).multiplyScalar(Z*b),r.hemi[y]=re,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=m;let B=r.hash;(B.directionalLength!==x||B.pointLength!==g||B.spotLength!==p||B.rectAreaLength!==_||B.hemiLength!==y||B.numDirectionalShadows!==M||B.numPointShadows!==P||B.numSpotShadows!==A||B.numSpotMaps!==L||B.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=p,r.rectArea.length=_,r.point.length=g,r.hemi.length=y,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+L-G,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=E,B.directionalLength=x,B.pointLength=g,B.spotLength=p,B.rectAreaLength=_,B.hemiLength=y,B.numDirectionalShadows=M,B.numPointShadows=P,B.numSpotShadows=A,B.numSpotMaps=L,B.numLightProbes=E,r.version=W_++)}function h(f,c){let u=0,d=0,m=0,x=0,g=0,p=c.matrixWorldInverse;for(let _=0,y=f.length;_<y;_++){let M=f[_];if(M.isDirectionalLight){let P=r.directional[u];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),u++}else if(M.isSpotLight){let P=r.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let P=r.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let P=r.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let P=r.hemi[g];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:l,setupView:h,state:r}}function fp(n,e){let t=new q_(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(c){i.push(c)}function o(c){r.push(c)}function l(c){t.setup(i,c)}function h(c){t.setupView(i,c)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Y_(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new fp(n,e),t.set(s,[l])):a>=o.length?(l=new fp(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var nu=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function $_(n,e,t){let i=new ro,r=new he,s=new he,a=new qt,o=new nu({depthPacking:V0}),l=new iu,h={},f=t.maxTextureSize,c={[Hs]:Mn,[Mn]:Hs,[ln]:ln},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new k(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let p=this.type;this.render=function(A,L,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Zi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Q=p!==hs&&this.type===hs,O=p===hs&&this.type!==hs;for(let W=0,Z=A.length;W<Z;W++){let se=A[W],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let re=ae.getFrameExtents();if(r.multiply(re),s.copy(ae.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,ae.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,ae.mapSize.y=s.y)),ae.map===null||Q===!0||O===!0){let ue=this.type!==hs?{minFilter:Vn,magFilter:Vn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new Xn(r.x,r.y,ue),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let fe=ae.getViewportCount();for(let ue=0;ue<fe;ue++){let Ce=ae.getViewport(ue);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),X.viewport(a),ae.updateMatrices(se,ue),i=ae.getFrustum(),M(L,G,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===hs&&_(ae,G),ae.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,b,B)};function _(A,L){let G=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,G,u,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,G,d,x,null)}function y(A,L,G,E){let b=null,B=G.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)b=B;else if(b=G.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let X=b.uuid,Q=L.uuid,O=h[X];O===void 0&&(O={},h[X]=O);let W=O[Q];W===void 0&&(W=b.clone(),O[Q]=W,L.addEventListener("dispose",P)),b=W}if(b.visible=L.visible,b.wireframe=L.wireframe,E===hs?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:c[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,G.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=n.properties.get(b);X.light=G}return b}function M(A,L,G,E,b){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===hs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld);let Q=e.update(A),O=A.material;if(Array.isArray(O)){let W=Q.groups;for(let Z=0,se=W.length;Z<se;Z++){let ae=W[Z],re=O[ae.materialIndex];if(re&&re.visible){let fe=y(A,re,E,b);A.onBeforeShadow(n,A,L,G,Q,fe,ae),n.renderBufferDirect(G,null,Q,fe,A,ae),A.onAfterShadow(n,A,L,G,Q,fe,ae)}}}else if(O.visible){let W=y(A,O,E,b);A.onBeforeShadow(n,A,L,G,Q,W,null),n.renderBufferDirect(G,null,Q,W,A,null),A.onAfterShadow(n,A,L,G,Q,W,null)}}let X=A.children;for(let Q=0,O=X.length;Q<O;Q++)M(X[Q],L,G,E,b)}function P(A){A.target.removeEventListener("dispose",P);for(let G in h){let E=h[G],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function K_(n,e,t){let i=t.isWebGL2;function r(){let H=!1,Ne=new qt,Ue=null,at=new qt(0,0,0,0);return{setMask:function(et){Ue!==et&&!H&&(n.colorMask(et,et,et,et),Ue=et)},setLocked:function(et){H=et},setClear:function(et,zt,Ft,xn,Bn){Bn===!0&&(et*=xn,zt*=xn,Ft*=xn),Ne.set(et,zt,Ft,xn),at.equals(Ne)===!1&&(n.clearColor(et,zt,Ft,xn),at.copy(Ne))},reset:function(){H=!1,Ue=null,at.set(-1,0,0,0)}}}function s(){let H=!1,Ne=null,Ue=null,at=null;return{setTest:function(et){et?ft(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(et){Ne!==et&&!H&&(n.depthMask(et),Ne=et)},setFunc:function(et){if(Ue!==et){switch(et){case S0:n.depthFunc(n.NEVER);break;case b0:n.depthFunc(n.ALWAYS);break;case T0:n.depthFunc(n.LESS);break;case Al:n.depthFunc(n.LEQUAL);break;case w0:n.depthFunc(n.EQUAL);break;case A0:n.depthFunc(n.GEQUAL);break;case R0:n.depthFunc(n.GREATER);break;case C0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=et}},setLocked:function(et){H=et},setClear:function(et){at!==et&&(n.clearDepth(et),at=et)},reset:function(){H=!1,Ne=null,Ue=null,at=null}}}function a(){let H=!1,Ne=null,Ue=null,at=null,et=null,zt=null,Ft=null,xn=null,Bn=null;return{setTest:function(Bt){H||(Bt?ft(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Bt){Ne!==Bt&&!H&&(n.stencilMask(Bt),Ne=Bt)},setFunc:function(Bt,Hn,Xi){(Ue!==Bt||at!==Hn||et!==Xi)&&(n.stencilFunc(Bt,Hn,Xi),Ue=Bt,at=Hn,et=Xi)},setOp:function(Bt,Hn,Xi){(zt!==Bt||Ft!==Hn||xn!==Xi)&&(n.stencilOp(Bt,Hn,Xi),zt=Bt,Ft=Hn,xn=Xi)},setLocked:function(Bt){H=Bt},setClear:function(Bt){Bn!==Bt&&(n.clearStencil(Bt),Bn=Bt)},reset:function(){H=!1,Ne=null,Ue=null,at=null,et=null,zt=null,Ft=null,xn=null,Bn=null}}}let o=new r,l=new s,h=new a,f=new WeakMap,c=new WeakMap,u={},d={},m=new WeakMap,x=[],g=null,p=!1,_=null,y=null,M=null,P=null,A=null,L=null,G=null,E=new Ge(0,0,0),b=0,B=!1,X=null,Q=null,O=null,W=null,Z=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,re=0,fe=n.getParameter(n.VERSION);fe.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(fe)[1]),ae=re>=1):fe.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),ae=re>=2);let ue=null,Ce={},te=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),Oe=new qt().fromArray(te),qe=new qt().fromArray(de);function He(H,Ne,Ue,at){let et=new Uint8Array(4),zt=n.createTexture();n.bindTexture(H,zt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<Ue;Ft++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ne,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(Ne+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return zt}let rt={};rt[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(rt[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ft(n.DEPTH_TEST),l.setFunc(Al),Fe(!1),w(Yf),ft(n.CULL_FACE),oe(Zi);function ft(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Ye(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ct(H,Ne){return d[H]!==Ne?(n.bindFramebuffer(H,Ne),d[H]=Ne,i&&(H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ne),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ne)),!0):!1}function F(H,Ne){let Ue=x,at=!1;if(H)if(Ue=m.get(Ne),Ue===void 0&&(Ue=[],m.set(Ne,Ue)),H.isWebGLMultipleRenderTargets){let et=H.texture;if(Ue.length!==et.length||Ue[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,Ft=et.length;zt<Ft;zt++)Ue[zt]=n.COLOR_ATTACHMENT0+zt;Ue.length=et.length,at=!0}}else Ue[0]!==n.COLOR_ATTACHMENT0&&(Ue[0]=n.COLOR_ATTACHMENT0,at=!0);else Ue[0]!==n.BACK&&(Ue[0]=n.BACK,at=!0);at&&(t.isWebGL2?n.drawBuffers(Ue):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ue))}function Te(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let ce={[ur]:n.FUNC_ADD,[l0]:n.FUNC_SUBTRACT,[c0]:n.FUNC_REVERSE_SUBTRACT};if(i)ce[$f]=n.MIN,ce[Kf]=n.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(ce[$f]=H.MIN_EXT,ce[Kf]=H.MAX_EXT)}let Se={[h0]:n.ZERO,[u0]:n.ONE,[f0]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[x0]:n.SRC_ALPHA_SATURATE,[g0]:n.DST_COLOR,[p0]:n.DST_ALPHA,[d0]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[y0]:n.ONE_MINUS_DST_COLOR,[m0]:n.ONE_MINUS_DST_ALPHA,[v0]:n.CONSTANT_COLOR,[_0]:n.ONE_MINUS_CONSTANT_COLOR,[M0]:n.CONSTANT_ALPHA,[E0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(H,Ne,Ue,at,et,zt,Ft,xn,Bn,Bt){if(H===Zi){p===!0&&(Ye(n.BLEND),p=!1);return}if(p===!1&&(ft(n.BLEND),p=!0),H!==o0){if(H!==_||Bt!==B){if((y!==ur||A!==ur)&&(n.blendEquation(n.FUNC_ADD),y=ur,A=ur),Bt)switch(H){case ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,P=null,L=null,G=null,E.set(0,0,0),b=0,_=H,B=Bt}return}et=et||Ne,zt=zt||Ue,Ft=Ft||at,(Ne!==y||et!==A)&&(n.blendEquationSeparate(ce[Ne],ce[et]),y=Ne,A=et),(Ue!==M||at!==P||zt!==L||Ft!==G)&&(n.blendFuncSeparate(Se[Ue],Se[at],Se[zt],Se[Ft]),M=Ue,P=at,L=zt,G=Ft),(xn.equals(E)===!1||Bn!==b)&&(n.blendColor(xn.r,xn.g,xn.b,Bn),E.copy(xn),b=Bn),_=H,B=!1}function Je(H,Ne){H.side===ln?Ye(n.CULL_FACE):ft(n.CULL_FACE);let Ue=H.side===Mn;Ne&&(Ue=!Ue),Fe(Ue),H.blending===ha&&H.transparent===!1?oe(Zi):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),o.setMask(H.colorWrite);let at=H.stencilWrite;h.setTest(at),at&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),J(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(H){X!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),X=H)}function w(H){H!==s0?(ft(n.CULL_FACE),H!==Q&&(H===Yf?n.cullFace(n.BACK):H===r0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),Q=H}function S(H){H!==O&&(ae&&n.lineWidth(H),O=H)}function J(H,Ne,Ue){H?(ft(n.POLYGON_OFFSET_FILL),(W!==Ne||Z!==Ue)&&(n.polygonOffset(Ne,Ue),W=Ne,Z=Ue)):Ye(n.POLYGON_OFFSET_FILL)}function Me(H){H?ft(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function ge(H){H===void 0&&(H=n.TEXTURE0+se-1),ue!==H&&(n.activeTexture(H),ue=H)}function pe(H,Ne,Ue){Ue===void 0&&(ue===null?Ue=n.TEXTURE0+se-1:Ue=ue);let at=Ce[Ue];at===void 0&&(at={type:void 0,texture:void 0},Ce[Ue]=at),(at.type!==H||at.texture!==Ne)&&(ue!==Ue&&(n.activeTexture(Ue),ue=Ue),n.bindTexture(H,Ne||rt[H]),at.type=H,at.texture=Ne)}function We(){let H=Ce[ue];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){Oe.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Oe.copy(H))}function Nt(H){qe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),qe.copy(H))}function Qt(H,Ne){let Ue=c.get(Ne);Ue===void 0&&(Ue=new WeakMap,c.set(Ne,Ue));let at=Ue.get(H);at===void 0&&(at=n.getUniformBlockIndex(Ne,H.name),Ue.set(H,at))}function _t(H,Ne){let at=c.get(Ne).get(H);f.get(Ne)!==at&&(n.uniformBlockBinding(Ne,at,H.__bindingPointIndex),f.set(Ne,at))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,Ce={},d={},m=new WeakMap,x=[],g=null,p=!1,_=null,y=null,M=null,P=null,A=null,L=null,G=null,E=new Ge(0,0,0),b=0,B=!1,X=null,Q=null,O=null,W=null,Z=null,Oe.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:ft,disable:Ye,bindFramebuffer:ct,drawBuffers:F,useProgram:Te,setBlending:oe,setMaterial:Je,setFlipSided:Fe,setCullFace:w,setLineWidth:S,setPolygonOffset:J,setScissorTest:Me,activeTexture:ge,bindTexture:pe,unbindTexture:We,compressedTexImage2D:Le,compressedTexImage3D:ke,texImage2D:$e,texImage3D:Ve,updateUBOMapping:Qt,uniformBlockBinding:_t,texStorage2D:Tt,texStorage3D:ht,texSubImage2D:Qe,texSubImage3D:pt,compressedTexSubImage2D:ye,compressedTexSubImage3D:It,scissor:yt,viewport:Nt,reset:we}}function j_(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return d?new OffscreenCanvas(w,S):Ul("canvas")}function x(w,S,J,Me){let ge=1;if((w.width>Me||w.height>Me)&&(ge=Me/Math.max(w.width,w.height)),ge<1||S===!0)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap){let pe=S?Nl:Math.floor,We=pe(ge*w.width),Le=pe(ge*w.height);c===void 0&&(c=m(We,Le));let ke=J?m(We,Le):c;return ke.width=We,ke.height=Le,ke.getContext("2d").drawImage(w,0,0,We,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+We+"x"+Le+")."),ke}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function g(w){return Xh(w.width)&&Xh(w.height)}function p(w){return o?!1:w.wrapS!==Ii||w.wrapT!==Ii||w.minFilter!==Vn&&w.minFilter!==yi}function _(w,S){return w.generateMipmaps&&S&&w.minFilter!==Vn&&w.minFilter!==yi}function y(w){n.generateMipmap(w)}function M(w,S,J,Me,ge=!1){if(o===!1)return S;if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe=S;if(S===n.RED&&(J===n.FLOAT&&(pe=n.R32F),J===n.HALF_FLOAT&&(pe=n.R16F),J===n.UNSIGNED_BYTE&&(pe=n.R8)),S===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(pe=n.R8UI),J===n.UNSIGNED_SHORT&&(pe=n.R16UI),J===n.UNSIGNED_INT&&(pe=n.R32UI),J===n.BYTE&&(pe=n.R8I),J===n.SHORT&&(pe=n.R16I),J===n.INT&&(pe=n.R32I)),S===n.RG&&(J===n.FLOAT&&(pe=n.RG32F),J===n.HALF_FLOAT&&(pe=n.RG16F),J===n.UNSIGNED_BYTE&&(pe=n.RG8)),S===n.RGBA){let We=ge?Pl:Dt.getTransfer(Me);J===n.FLOAT&&(pe=n.RGBA32F),J===n.HALF_FLOAT&&(pe=n.RGBA16F),J===n.UNSIGNED_BYTE&&(pe=We===Ot?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function P(w,S,J){return _(w,J)===!0||w.isFramebufferTexture&&w.minFilter!==Vn&&w.minFilter!==yi?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function A(w){return w===Vn||w===jf||w===nh?n.NEAREST:n.LINEAR}function L(w){let S=w.target;S.removeEventListener("dispose",L),E(S),S.isVideoTexture&&f.delete(S)}function G(w){let S=w.target;S.removeEventListener("dispose",G),B(S)}function E(w){let S=i.get(w);if(S.__webglInit===void 0)return;let J=w.source,Me=u.get(J);if(Me){let ge=Me[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(w),Object.keys(Me).length===0&&u.delete(J)}i.remove(w)}function b(w){let S=i.get(w);n.deleteTexture(S.__webglTexture);let J=w.source,Me=u.get(J);delete Me[S.__cacheKey],a.memory.textures--}function B(w){let S=w.texture,J=i.get(w),Me=i.get(S);if(Me.__webglTexture!==void 0&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(J.__webglFramebuffer[ge]))for(let pe=0;pe<J.__webglFramebuffer[ge].length;pe++)n.deleteFramebuffer(J.__webglFramebuffer[ge][pe]);else n.deleteFramebuffer(J.__webglFramebuffer[ge]);J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer[ge])}else{if(Array.isArray(J.__webglFramebuffer))for(let ge=0;ge<J.__webglFramebuffer.length;ge++)n.deleteFramebuffer(J.__webglFramebuffer[ge]);else n.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&n.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let ge=0;ge<J.__webglColorRenderbuffer.length;ge++)J.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(J.__webglColorRenderbuffer[ge]);J.__webglDepthRenderbuffer&&n.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ge=0,pe=S.length;ge<pe;ge++){let We=i.get(S[ge]);We.__webglTexture&&(n.deleteTexture(We.__webglTexture),a.memory.textures--),i.remove(S[ge])}i.remove(S),i.remove(w)}let X=0;function Q(){X=0}function O(){let w=X;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),X+=1,w}function W(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function Z(w,S){let J=i.get(w);if(w.isVideoTexture&&Je(w),w.isRenderTargetTexture===!1&&w.version>0&&J.__version!==w.version){let Me=w.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(J,w,S);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+S)}function se(w,S){let J=i.get(w);if(w.version>0&&J.__version!==w.version){Oe(J,w,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+S)}function ae(w,S){let J=i.get(w);if(w.version>0&&J.__version!==w.version){Oe(J,w,S);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+S)}function re(w,S){let J=i.get(w);if(w.version>0&&J.__version!==w.version){qe(J,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+S)}let fe={[yr]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Gh]:n.MIRRORED_REPEAT},ue={[Vn]:n.NEAREST,[jf]:n.NEAREST_MIPMAP_NEAREST,[nh]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[D0]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},Ce={[X0]:n.NEVER,[K0]:n.ALWAYS,[q0]:n.LESS,[Gp]:n.LEQUAL,[Y0]:n.EQUAL,[$0]:n.GEQUAL,[Z0]:n.GREATER,[J0]:n.NOTEQUAL};function te(w,S,J){if(J?(n.texParameteri(w,n.TEXTURE_WRAP_S,fe[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,fe[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,fe[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ue[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ue[S.minFilter])):(n.texParameteri(w,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(w,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==Ii||S.wrapT!==Ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(w,n.TEXTURE_MAG_FILTER,A(S.magFilter)),n.texParameteri(w,n.TEXTURE_MIN_FILTER,A(S.minFilter)),S.minFilter!==Vn&&S.minFilter!==yi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Me=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Vn||S.minFilter!==nh&&S.minFilter!==no||S.type===zs&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Di&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(w,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function de(w,S){let J=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",L));let Me=S.source,ge=u.get(Me);ge===void 0&&(ge={},u.set(Me,ge));let pe=W(S);if(pe!==w.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ge[pe].usedTimes++;let We=ge[w.__cacheKey];We!==void 0&&(ge[w.__cacheKey].usedTimes--,We.usedTimes===0&&b(S)),w.__cacheKey=pe,w.__webglTexture=ge[pe].texture}return J}function Oe(w,S,J){let Me=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Me=n.TEXTURE_3D);let ge=de(w,S),pe=S.source;t.bindTexture(Me,w.__webglTexture,n.TEXTURE0+J);let We=i.get(pe);if(pe.version!==We.__version||ge===!0){t.activeTexture(n.TEXTURE0+J);let Le=Dt.getPrimaries(Dt.workingColorSpace),ke=S.colorSpace===xi?null:Dt.getPrimaries(S.colorSpace),Qe=S.colorSpace===xi||Le===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let pt=p(S)&&g(S.image)===!1,ye=x(S.image,pt,!1,r.maxTextureSize);ye=Fe(S,ye);let It=g(ye)||o,Tt=s.convert(S.format,S.colorSpace),ht=s.convert(S.type),$e=M(S.internalFormat,Tt,ht,S.colorSpace,S.isVideoTexture);te(Me,S,It);let Ve,yt=S.mipmaps,Nt=o&&S.isVideoTexture!==!0&&$e!==Bp,Qt=We.__version===void 0||ge===!0,_t=P(S,ye,It);if(S.isDepthTexture)$e=n.DEPTH_COMPONENT,o?S.type===zs?$e=n.DEPTH_COMPONENT32F:S.type===Os?$e=n.DEPTH_COMPONENT24:S.type===pr?$e=n.DEPTH24_STENCIL8:$e=n.DEPTH_COMPONENT16:S.type===zs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===mr&&$e===n.DEPTH_COMPONENT&&S.type!==Du&&S.type!==Os&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Os,ht=s.convert(S.type)),S.format===ma&&$e===n.DEPTH_COMPONENT&&($e=n.DEPTH_STENCIL,S.type!==pr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=pr,ht=s.convert(S.type))),Qt&&(Nt?t.texStorage2D(n.TEXTURE_2D,1,$e,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Tt,ht,null));else if(S.isDataTexture)if(yt.length>0&&It){Nt&&Qt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ve=yt[we],Nt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,Tt,ht,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,Tt,ht,Ve.data);S.generateMipmaps=!1}else Nt?(Qt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Tt,ht,ye.data)):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Tt,ht,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Nt&&Qt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,$e,yt[0].width,yt[0].height,ye.depth);for(let we=0,H=yt.length;we<H;we++)Ve=yt[we],S.format!==Li?Tt!==null?Nt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,ye.depth,Tt,Ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,ye.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,ye.depth,Tt,ht,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,ye.depth,0,Tt,ht,Ve.data)}else{Nt&&Qt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ve=yt[we],S.format!==Li?Tt!==null?Nt?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,Tt,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,Tt,ht,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,Tt,ht,Ve.data)}else if(S.isDataArrayTexture)Nt?(Qt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,$e,ye.width,ye.height,ye.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Tt,ht,ye.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,ye.width,ye.height,ye.depth,0,Tt,ht,ye.data);else if(S.isData3DTexture)Nt?(Qt&&t.texStorage3D(n.TEXTURE_3D,_t,$e,ye.width,ye.height,ye.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Tt,ht,ye.data)):t.texImage3D(n.TEXTURE_3D,0,$e,ye.width,ye.height,ye.depth,0,Tt,ht,ye.data);else if(S.isFramebufferTexture){if(Qt)if(Nt)t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height);else{let we=ye.width,H=ye.height;for(let Ne=0;Ne<_t;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,$e,we,H,0,Tt,ht,null),we>>=1,H>>=1}}else if(yt.length>0&&It){Nt&&Qt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ve=yt[we],Nt?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Tt,ht,Ve):t.texImage2D(n.TEXTURE_2D,we,$e,Tt,ht,Ve);S.generateMipmaps=!1}else Nt?(Qt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,ht,ye)):t.texImage2D(n.TEXTURE_2D,0,$e,Tt,ht,ye);_(S,It)&&y(Me),We.__version=pe.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function qe(w,S,J){if(S.image.length!==6)return;let Me=de(w,S),ge=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+J);let pe=i.get(ge);if(ge.version!==pe.__version||Me===!0){t.activeTexture(n.TEXTURE0+J);let We=Dt.getPrimaries(Dt.workingColorSpace),Le=S.colorSpace===xi?null:Dt.getPrimaries(S.colorSpace),ke=S.colorSpace===xi||We===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let we=0;we<6;we++)!Qe&&!pt?ye[we]=x(S.image[we],!1,!0,r.maxCubemapSize):ye[we]=pt?S.image[we].image:S.image[we],ye[we]=Fe(S,ye[we]);let It=ye[0],Tt=g(It)||o,ht=s.convert(S.format,S.colorSpace),$e=s.convert(S.type),Ve=M(S.internalFormat,ht,$e,S.colorSpace),yt=o&&S.isVideoTexture!==!0,Nt=pe.__version===void 0||Me===!0,Qt=P(S,It,Tt);te(n.TEXTURE_CUBE_MAP,S,Tt);let _t;if(Qe){yt&&Nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,Ve,It.width,It.height);for(let we=0;we<6;we++){_t=ye[we].mipmaps;for(let H=0;H<_t.length;H++){let Ne=_t[H];S.format!==Li?ht!==null?yt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Ne.width,Ne.height,ht,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Ne.width,Ne.height,ht,$e,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Ne.width,Ne.height,0,ht,$e,Ne.data)}}}else{_t=S.mipmaps,yt&&Nt&&(_t.length>0&&Qt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,Ve,ye[0].width,ye[0].height));for(let we=0;we<6;we++)if(pt){yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ye[we].width,ye[we].height,ht,$e,ye[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,ye[we].width,ye[we].height,0,ht,$e,ye[we].data);for(let H=0;H<_t.length;H++){let Ue=_t[H].image[we].image;yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,Ue.width,Ue.height,ht,$e,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,Ue.width,Ue.height,0,ht,$e,Ue.data)}}else{yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ht,$e,ye[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,ht,$e,ye[we]);for(let H=0;H<_t.length;H++){let Ne=_t[H];yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,ht,$e,Ne.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,ht,$e,Ne.image[we])}}}_(S,Tt)&&y(n.TEXTURE_CUBE_MAP),pe.__version=ge.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function He(w,S,J,Me,ge,pe){let We=s.convert(J.format,J.colorSpace),Le=s.convert(J.type),ke=M(J.internalFormat,We,Le,J.colorSpace);if(!i.get(S).__hasExternalTextures){let pt=Math.max(1,S.width>>pe),ye=Math.max(1,S.height>>pe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,ke,pt,ye,S.depth,0,We,Le,null):t.texImage2D(ge,pe,ke,pt,ye,0,We,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ge,i.get(J).__webglTexture,0,Se(S)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,ge,i.get(J).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(w,S,J){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer&&!S.stencilBuffer){let Me=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(J||oe(S)){let ge=S.depthTexture;ge&&ge.isDepthTexture&&(ge.type===zs?Me=n.DEPTH_COMPONENT32F:ge.type===Os&&(Me=n.DEPTH_COMPONENT24));let pe=Se(S);oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Me,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Me,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,Me,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,w)}else if(S.depthBuffer&&S.stencilBuffer){let Me=Se(S);J&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,w)}else{let Me=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ge=0;ge<Me.length;ge++){let pe=Me[ge],We=s.convert(pe.format,pe.colorSpace),Le=s.convert(pe.type),ke=M(pe.internalFormat,We,Le,pe.colorSpace),Qe=Se(S);J&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ke,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ke,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ke,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let Me=i.get(S.depthTexture).__webglTexture,ge=Se(S);if(S.depthTexture.format===mr)oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0);else if(S.depthTexture.format===ma)oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ye(w){let S=i.get(w),J=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ft(S.__webglFramebuffer,w)}else if(J){S.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Me]),S.__webglDepthbuffer[Me]=n.createRenderbuffer(),rt(S.__webglDepthbuffer[Me],w,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),rt(S.__webglDepthbuffer,w,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,S,J){let Me=i.get(w);S!==void 0&&He(Me.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ye(w)}function F(w){let S=w.texture,J=i.get(w),Me=i.get(S);w.addEventListener("dispose",G),w.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=S.version,a.memory.textures++);let ge=w.isWebGLCubeRenderTarget===!0,pe=w.isWebGLMultipleRenderTargets===!0,We=g(w)||o;if(ge){J.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(o&&S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[Le]=[];for(let ke=0;ke<S.mipmaps.length;ke++)J.__webglFramebuffer[Le][ke]=n.createFramebuffer()}else J.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let Le=0;Le<S.mipmaps.length;Le++)J.__webglFramebuffer[Le]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(pe)if(r.drawBuffers){let Le=w.texture;for(let ke=0,Qe=Le.length;ke<Qe;ke++){let pt=i.get(Le[ke]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&oe(w)===!1){let Le=pe?S:[S];J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ke=0;ke<Le.length;ke++){let Qe=Le[ke];J.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ke]);let pt=s.convert(Qe.format,Qe.colorSpace),ye=s.convert(Qe.type),It=M(Qe.internalFormat,pt,ye,Qe.colorSpace,w.isXRRenderTarget===!0),Tt=Se(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,It,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,J.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(J.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),te(n.TEXTURE_CUBE_MAP,S,We);for(let Le=0;Le<6;Le++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)He(J.__webglFramebuffer[Le][ke],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ke);else He(J.__webglFramebuffer[Le],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);_(S,We)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){let Le=w.texture;for(let ke=0,Qe=Le.length;ke<Qe;ke++){let pt=Le[ke],ye=i.get(pt);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),te(n.TEXTURE_2D,pt,We),He(J.__webglFramebuffer,w,pt,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),_(pt,We)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?Le=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Le,Me.__webglTexture),te(Le,S,We),o&&S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)He(J.__webglFramebuffer[ke],w,S,n.COLOR_ATTACHMENT0,Le,ke);else He(J.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,Le,0);_(S,We)&&y(Le),t.unbindTexture()}w.depthBuffer&&Ye(w)}function Te(w){let S=g(w)||o,J=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Me=0,ge=J.length;Me<ge;Me++){let pe=J[Me];if(_(pe,S)){let We=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Le=i.get(pe).__webglTexture;t.bindTexture(We,Le),y(We),t.unbindTexture()}}}function ce(w){if(o&&w.samples>0&&oe(w)===!1){let S=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],J=w.width,Me=w.height,ge=n.COLOR_BUFFER_BIT,pe=[],We=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(w),ke=w.isWebGLMultipleRenderTargets===!0;if(ke)for(let Qe=0;Qe<S.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Qe=0;Qe<S.length;Qe++){pe.push(n.COLOR_ATTACHMENT0+Qe),w.depthBuffer&&pe.push(We);let pt=Le.__ignoreDepthValues!==void 0?Le.__ignoreDepthValues:!1;if(pt===!1&&(w.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),ke&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Qe]),pt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[We]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[We])),ke){let ye=i.get(S[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,J,Me,0,0,J,Me,ge,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let Qe=0;Qe<S.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Qe]);let pt=i.get(S[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}}function Se(w){return Math.min(r.maxSamples,w.samples)}function oe(w){let S=i.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(w){let S=a.render.frame;f.get(w)!==S&&(f.set(w,S),w.update())}function Fe(w,S){let J=w.colorSpace,Me=w.format,ge=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Wh||J!==ds&&J!==xi&&(Dt.getTransfer(J)===Ot?o===!1?e.has("EXT_sRGB")===!0&&Me===Li?(w.format=Wh,w.minFilter=yi,w.generateMipmaps=!1):S=Ol.sRGBToLinear(S):(Me!==Li||ge!==Bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),S}this.allocateTextureUnit=O,this.resetTextureUnits=Q,this.setTexture2D=Z,this.setTexture2DArray=se,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=ct,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=He,this.useMultisampledRTT=oe}function Q_(n,e,t){let i=t.isWebGL2;function r(s,a=xi){let o,l=Dt.getTransfer(a);if(s===Bs)return n.UNSIGNED_BYTE;if(s===Np)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Up)return n.UNSIGNED_SHORT_5_5_5_1;if(s===N0)return n.BYTE;if(s===U0)return n.SHORT;if(s===Du)return n.UNSIGNED_SHORT;if(s===Dp)return n.INT;if(s===Os)return n.UNSIGNED_INT;if(s===zs)return n.FLOAT;if(s===Di)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===O0)return n.ALPHA;if(s===Li)return n.RGBA;if(s===z0)return n.LUMINANCE;if(s===F0)return n.LUMINANCE_ALPHA;if(s===mr)return n.DEPTH_COMPONENT;if(s===ma)return n.DEPTH_STENCIL;if(s===Wh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===B0)return n.RED;if(s===Op)return n.RED_INTEGER;if(s===H0)return n.RG;if(s===zp)return n.RG_INTEGER;if(s===Fp)return n.RGBA_INTEGER;if(s===ih||s===sh||s===rh||s===ah)if(l===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===ih)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===rh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ah)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===ih)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===rh)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ah)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Qf||s===ed||s===td||s===nd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Qf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ed)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===td)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===id||s===sd)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===id)return l===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===sd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rd||s===ad||s===od||s===ld||s===cd||s===hd||s===ud||s===fd||s===dd||s===pd||s===md||s===gd||s===yd||s===xd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===rd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ad)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===od)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ld)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===hd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ud)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===fd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===dd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===pd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===md)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===gd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===yd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===xd)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===oh||s===vd||s===_d)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===oh)return l===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===vd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===_d)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===k0||s===Md||s===Ed||s===Sd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===oh)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Md)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ed)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Sd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var su=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},st=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ru=class extends ks{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,m=null,x=t.getContextAttributes(),g=null,p=null,_=[],y=[],M=new he,P=null,A=new Nn;A.layers.enable(1),A.viewport=new qt;let L=new Nn;L.layers.enable(2),L.viewport=new qt;let G=[A,L],E=new su;E.layers.enable(1),E.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let de=_[te];return de===void 0&&(de=new ja,_[te]=de),de.getTargetRaySpace()},this.getControllerGrip=function(te){let de=_[te];return de===void 0&&(de=new ja,_[te]=de),de.getGripSpace()},this.getHand=function(te){let de=_[te];return de===void 0&&(de=new ja,_[te]=de),de.getHandSpace()};function X(te){let de=y.indexOf(te.inputSource);if(de===-1)return;let Oe=_[de];Oe!==void 0&&(Oe.update(te.inputSource,te.frame,h||a),Oe.dispatchEvent({type:te.type,data:te.inputSource}))}function Q(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",O);for(let te=0;te<_.length;te++){let de=y[te];de!==null&&(y[te]=null,_[te].disconnect(de))}b=null,B=null,e.setRenderTarget(g),d=null,u=null,c=null,r=null,p=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let de={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Li,type:Bs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let de=null,Oe=null,qe=null;x.depth&&(qe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?ma:mr,Oe=x.stencil?pr:Os);let He={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(He),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Xn(u.textureWidth,u.textureHeight,{format:Li,type:Bs,depthTexture:new Xl(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let rt=e.properties.get(p);rt.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function O(te){for(let de=0;de<te.removed.length;de++){let Oe=te.removed[de],qe=y.indexOf(Oe);qe>=0&&(y[qe]=null,_[qe].disconnect(Oe))}for(let de=0;de<te.added.length;de++){let Oe=te.added[de],qe=y.indexOf(Oe);if(qe===-1){for(let rt=0;rt<_.length;rt++)if(rt>=y.length){y.push(Oe),qe=rt;break}else if(y[rt]===null){y[rt]=Oe,qe=rt;break}if(qe===-1)break}let He=_[qe];He&&He.connect(Oe)}}let W=new N,Z=new N;function se(te,de,Oe){W.setFromMatrixPosition(de.matrixWorld),Z.setFromMatrixPosition(Oe.matrixWorld);let qe=W.distanceTo(Z),He=de.projectionMatrix.elements,rt=Oe.projectionMatrix.elements,ft=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ct=(He[9]+1)/He[5],F=(He[9]-1)/He[5],Te=(He[8]-1)/He[0],ce=(rt[8]+1)/rt[0],Se=ft*Te,oe=ft*ce,Je=qe/(-Te+ce),Fe=Je*-Te;de.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Fe),te.translateZ(Je),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert();let w=ft+Je,S=Ye+Je,J=Se-Fe,Me=oe+(qe-Fe),ge=ct*Ye/S*w,pe=F*Ye/S*w;te.projectionMatrix.makePerspective(J,Me,ge,pe,w,S),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}function ae(te,de){de===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(de.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;E.near=L.near=A.near=te.near,E.far=L.far=A.far=te.far,(b!==E.near||B!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),b=E.near,B=E.far);let de=te.parent,Oe=E.cameras;ae(E,de);for(let qe=0;qe<Oe.length;qe++)ae(Oe[qe],de);Oe.length===2?se(E,A,L):E.projectionMatrix.copy(A.projectionMatrix),re(te,E,de)};function re(te,de,Oe){Oe===null?te.matrix.copy(de.matrixWorld):(te.matrix.copy(Oe.matrixWorld),te.matrix.invert(),te.matrix.multiply(de.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(de.projectionMatrix),te.projectionMatrixInverse.copy(de.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=io*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)};let fe=null;function ue(te,de){if(f=de.getViewerPose(h||a),m=de,f!==null){let Oe=f.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let qe=!1;Oe.length!==E.cameras.length&&(E.cameras.length=0,qe=!0);for(let He=0;He<Oe.length;He++){let rt=Oe[He],ft=null;if(d!==null)ft=d.getViewport(rt);else{let ct=c.getViewSubImage(u,rt);ft=ct.viewport,He===0&&(e.setRenderTargetTextures(p,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(p))}let Ye=G[He];Ye===void 0&&(Ye=new Nn,Ye.layers.enable(He),Ye.viewport=new qt,G[He]=Ye),Ye.matrix.fromArray(rt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(rt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ft.x,ft.y,ft.width,ft.height),He===0&&(E.matrix.copy(Ye.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),qe===!0&&E.cameras.push(Ye)}}for(let Oe=0;Oe<_.length;Oe++){let qe=y[Oe],He=_[Oe];qe!==null&&He!==void 0&&He.update(qe,de,h||a)}fe&&fe(te,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}let Ce=new qp;Ce.setAnimationLoop(ue),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}};function t1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Xp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),c(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function n1(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let M=y.program;i.uniformBlockBinding(_,M)}function h(_,y){let M=r[_.id];M===void 0&&(m(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",g));let P=y.program;i.updateUBOMapping(_,P);let A=e.render.frame;s[_.id]!==A&&(u(_),s[_.id]=A)}function f(_){let y=c();_.__bindingPointIndex=y;let M=n.createBuffer(),P=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=r[_.id],M=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,L=M.length;A<L;A++){let G=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,b=G.length;E<b;E++){let B=G[E];if(d(B,A,E,P)===!0){let X=B.__offset,Q=Array.isArray(B.value)?B.value:[B.value],O=0;for(let W=0;W<Q.length;W++){let Z=Q[W],se=x(Z);typeof Z=="number"||typeof Z=="boolean"?(B.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,X+O,B.__data)):Z.isMatrix3?(B.__data[0]=Z.elements[0],B.__data[1]=Z.elements[1],B.__data[2]=Z.elements[2],B.__data[3]=0,B.__data[4]=Z.elements[3],B.__data[5]=Z.elements[4],B.__data[6]=Z.elements[5],B.__data[7]=0,B.__data[8]=Z.elements[6],B.__data[9]=Z.elements[7],B.__data[10]=Z.elements[8],B.__data[11]=0):(Z.toArray(B.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,M,P){let A=_.value,L=y+"_"+M;if(P[L]===void 0)return typeof A=="number"||typeof A=="boolean"?P[L]=A:P[L]=A.clone(),!0;{let G=P[L];if(typeof A=="number"||typeof A=="boolean"){if(G!==A)return P[L]=A,!0}else if(G.equals(A)===!1)return G.copy(A),!0}return!1}function m(_){let y=_.uniforms,M=0,P=16;for(let L=0,G=y.length;L<G;L++){let E=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,B=E.length;b<B;b++){let X=E[b],Q=Array.isArray(X.value)?X.value:[X.value];for(let O=0,W=Q.length;O<W;O++){let Z=Q[O],se=x(Z),ae=M%P;ae!==0&&P-ae<se.boundary&&(M+=P-ae),X.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=se.storage}}}let A=M%P;return A>0&&(M+=P-A),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:h,dispose:p}}var ao=class{constructor(e={}){let{canvas:t=fg(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Fs,this.toneMappingExposure=1;let y=this,M=!1,P=0,A=0,L=null,G=-1,E=null,b=new qt,B=new qt,X=null,Q=new Ge(0),O=0,W=t.width,Z=t.height,se=1,ae=null,re=null,fe=new qt(0,0,W,Z),ue=new qt(0,0,W,Z),Ce=!1,te=new ro,de=!1,Oe=!1,qe=null,He=new jt,rt=new he,ft=new N,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return L===null?se:1}let F=i;function Te(C,Y){for(let K=0;K<C.length;K++){let ee=C[K],$=t.getContext(ee,Y);if($!==null)return $}return null}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ru}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),F===null){let Y=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Y.shift(),F=Te(Y,C),F===null)throw Te(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,Se,oe,Je,Fe,w,S,J,Me,ge,pe,We,Le,ke,Qe,pt,ye,It,Tt,ht,$e,Ve,yt,Nt;function Qt(){ce=new Mv(F),Se=new mv(F,ce,e),ce.init(Se),Ve=new Q_(F,ce,Se),oe=new K_(F,ce,Se),Je=new bv(F),Fe=new B_,w=new j_(F,ce,oe,Fe,Se,Ve,Je),S=new yv(y),J=new _v(y),Me=new Lg(F,Se),yt=new dv(F,ce,Me,Se),ge=new Ev(F,Me,Je,yt),pe=new Rv(F,ge,Me,Je),Tt=new Av(F,Se,w),pt=new gv(Fe),We=new F_(y,S,J,ce,Se,yt,pt),Le=new t1(y,Fe),ke=new k_,Qe=new Y_(ce,Se),It=new fv(y,S,J,oe,pe,u,l),ye=new $_(y,pe,Se),Nt=new n1(F,Je,Se,oe),ht=new pv(F,ce,Je,Se),$e=new Sv(F,ce,Je,Se),Je.programs=We.programs,y.capabilities=Se,y.extensions=ce,y.properties=Fe,y.renderLists=ke,y.shadowMap=ye,y.state=oe,y.info=Je}Qt();let _t=new ru(y,F);this.xr=_t,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(C){C!==void 0&&(se=C,this.setSize(W,Z,!1))},this.getSize=function(C){return C.set(W,Z)},this.setSize=function(C,Y,K=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,Z=Y,t.width=Math.floor(C*se),t.height=Math.floor(Y*se),K===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(W*se,Z*se).floor()},this.setDrawingBufferSize=function(C,Y,K){W=C,Z=Y,se=K,t.width=Math.floor(C*K),t.height=Math.floor(Y*K),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,Y,K,ee){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,Y,K,ee),oe.viewport(b.copy(fe).multiplyScalar(se).floor())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,Y,K,ee){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,Y,K,ee),oe.scissor(B.copy(ue).multiplyScalar(se).floor())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){oe.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){ae=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(C=!0,Y=!0,K=!0){let ee=0;if(C){let $=!1;if(L!==null){let Be=L.texture.format;$=Be===Fp||Be===zp||Be===Op}if($){let Be=L.texture.type,Ze=Be===Bs||Be===Os||Be===Du||Be===pr||Be===Np||Be===Up,it=It.getClearColor(),ot=It.getClearAlpha(),vt=it.r,dt=it.g,mt=it.b;Ze?(d[0]=vt,d[1]=dt,d[2]=mt,d[3]=ot,F.clearBufferuiv(F.COLOR,0,d)):(m[0]=vt,m[1]=dt,m[2]=mt,m[3]=ot,F.clearBufferiv(F.COLOR,0,m))}else ee|=F.COLOR_BUFFER_BIT}Y&&(ee|=F.DEPTH_BUFFER_BIT),K&&(ee|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ke.dispose(),Qe.dispose(),Fe.dispose(),S.dispose(),J.dispose(),pe.dispose(),yt.dispose(),Nt.dispose(),We.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Bn),_t.removeEventListener("sessionend",Bt),qe&&(qe.dispose(),qe=null),Hn.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Je.autoReset,Y=ye.enabled,K=ye.autoUpdate,ee=ye.needsUpdate,$=ye.type;Qt(),Je.autoReset=C,ye.enabled=Y,ye.autoUpdate=K,ye.needsUpdate=ee,ye.type=$}function Ne(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ue(C){let Y=C.target;Y.removeEventListener("dispose",Ue),at(Y)}function at(C){et(C),Fe.remove(C)}function et(C){let Y=Fe.get(C).programs;Y!==void 0&&(Y.forEach(function(K){We.releaseProgram(K)}),C.isShaderMaterial&&We.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,K,ee,$,Be){Y===null&&(Y=Ye);let Ze=$.isMesh&&$.matrixWorld.determinant()<0,it=e0(C,Y,K,ee,$);oe.setMaterial(ee,Ze);let ot=K.index,vt=1;if(ee.wireframe===!0){if(ot=ge.getWireframeAttribute(K),ot===void 0)return;vt=2}let dt=K.drawRange,mt=K.attributes.position,nn=dt.start*vt,ni=(dt.start+dt.count)*vt;Be!==null&&(nn=Math.max(nn,Be.start*vt),ni=Math.min(ni,(Be.start+Be.count)*vt)),ot!==null?(nn=Math.max(nn,0),ni=Math.min(ni,ot.count)):mt!=null&&(nn=Math.max(nn,0),ni=Math.min(ni,mt.count));let vn=ni-nn;if(vn<0||vn===1/0)return;yt.setup($,ee,it,K,ot);let ss,$t=ht;if(ot!==null&&(ss=Me.get(ot),$t=$e,$t.setIndex(ss)),$.isMesh)ee.wireframe===!0?(oe.setLineWidth(ee.wireframeLinewidth*ct()),$t.setMode(F.LINES)):$t.setMode(F.TRIANGLES);else if($.isLine){let Mt=ee.linewidth;Mt===void 0&&(Mt=1),oe.setLineWidth(Mt*ct()),$.isLineSegments?$t.setMode(F.LINES):$.isLineLoop?$t.setMode(F.LINE_LOOP):$t.setMode(F.LINE_STRIP)}else $.isPoints?$t.setMode(F.POINTS):$.isSprite&&$t.setMode(F.TRIANGLES);if($.isBatchedMesh)$t.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)$t.renderInstances(nn,vn,$.count);else if(K.isInstancedBufferGeometry){let Mt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,jc=Math.min(K.instanceCount,Mt);$t.renderInstances(nn,vn,jc)}else $t.render(nn,vn)};function zt(C,Y,K){C.transparent===!0&&C.side===ln&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,Zo(C,Y,K),C.side=Hs,C.needsUpdate=!0,Zo(C,Y,K),C.side=ln):Zo(C,Y,K)}this.compile=function(C,Y,K=null){K===null&&(K=C),g=Qe.get(K),g.init(),_.push(g),K.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),C!==K&&C.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights(y._useLegacyLights);let ee=new Set;return C.traverse(function($){let Be=$.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let it=Be[Ze];zt(it,K,$),ee.add(it)}else zt(Be,K,$),ee.add(Be)}),_.pop(),g=null,ee},this.compileAsync=function(C,Y,K=null){let ee=this.compile(C,Y,K);return new Promise($=>{function Be(){if(ee.forEach(function(Ze){Fe.get(Ze).currentProgram.isReady()&&ee.delete(Ze)}),ee.size===0){$(C);return}setTimeout(Be,10)}ce.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ft=null;function xn(C){Ft&&Ft(C)}function Bn(){Hn.stop()}function Bt(){Hn.start()}let Hn=new qp;Hn.setAnimationLoop(xn),typeof self!="undefined"&&Hn.setContext(self),this.setAnimationLoop=function(C){Ft=C,_t.setAnimationLoop(C),C===null?Hn.stop():Hn.start()},_t.addEventListener("sessionstart",Bn),_t.addEventListener("sessionend",Bt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Y),Y=_t.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Y,L),g=Qe.get(C,_.length),g.init(),_.push(g),He.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),te.setFromProjectionMatrix(He),Oe=this.localClippingEnabled,de=pt.init(this.clippingPlanes,Oe),x=ke.get(C,p.length),x.init(),p.push(x),Xi(C,Y,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ae,re),this.info.render.frame++,de===!0&&pt.beginShadows();let K=g.state.shadowsArray;if(ye.render(K,C,Y),de===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),It.render(x,C),g.setupLights(y._useLegacyLights),Y.isArrayCamera){let ee=Y.cameras;for(let $=0,Be=ee.length;$<Be;$++){let Ze=ee[$];kf(x,C,Ze,Ze.viewport)}}else kf(x,C,Y);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(y,C,Y),yt.resetDefaultState(),G=-1,E=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Xi(C,Y,K,ee){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){ee&&ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(He);let Ze=pe.update(C),it=C.material;it.visible&&x.push(C,Ze,it,K,ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Ze=pe.update(C),it=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ft.copy(C.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),ft.copy(Ze.boundingSphere.center)),ft.applyMatrix4(C.matrixWorld).applyMatrix4(He)),Array.isArray(it)){let ot=Ze.groups;for(let vt=0,dt=ot.length;vt<dt;vt++){let mt=ot[vt],nn=it[mt.materialIndex];nn&&nn.visible&&x.push(C,Ze,nn,K,ft.z,mt)}}else it.visible&&x.push(C,Ze,it,K,ft.z,null)}}let Be=C.children;for(let Ze=0,it=Be.length;Ze<it;Ze++)Xi(Be[Ze],Y,K,ee)}function kf(C,Y,K,ee){let $=C.opaque,Be=C.transmissive,Ze=C.transparent;g.setupLightsView(K),de===!0&&pt.setGlobalState(y.clippingPlanes,K),Be.length>0&&Qm($,Be,Y,K),ee&&oe.viewport(b.copy(ee)),$.length>0&&Yo($,Y,K),Be.length>0&&Yo(Be,Y,K),Ze.length>0&&Yo(Ze,Y,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Qm(C,Y,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let Be=Se.isWebGL2;qe===null&&(qe=new Xn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?Di:Bs,minFilter:no,samples:Be?4:0})),y.getDrawingBufferSize(rt),Be?qe.setSize(rt.x,rt.y):qe.setSize(Nl(rt.x),Nl(rt.y));let Ze=y.getRenderTarget();y.setRenderTarget(qe),y.getClearColor(Q),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear();let it=y.toneMapping;y.toneMapping=Fs,Yo(C,K,ee),w.updateMultisampleRenderTarget(qe),w.updateRenderTargetMipmap(qe);let ot=!1;for(let vt=0,dt=Y.length;vt<dt;vt++){let mt=Y[vt],nn=mt.object,ni=mt.geometry,vn=mt.material,ss=mt.group;if(vn.side===ln&&nn.layers.test(ee.layers)){let $t=vn.side;vn.side=Mn,vn.needsUpdate=!0,Gf(nn,K,ee,ni,vn,ss),vn.side=$t,vn.needsUpdate=!0,ot=!0}}ot===!0&&(w.updateMultisampleRenderTarget(qe),w.updateRenderTargetMipmap(qe)),y.setRenderTarget(Ze),y.setClearColor(Q,O),y.toneMapping=it}function Yo(C,Y,K){let ee=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Be=C.length;$<Be;$++){let Ze=C[$],it=Ze.object,ot=Ze.geometry,vt=ee===null?Ze.material:ee,dt=Ze.group;it.layers.test(K.layers)&&Gf(it,Y,K,ot,vt,dt)}}function Gf(C,Y,K,ee,$,Be){C.onBeforeRender(y,Y,K,ee,$,Be),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(y,Y,K,ee,C,Be),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,y.renderBufferDirect(K,Y,ee,$,C,Be),$.side=Hs,$.needsUpdate=!0,y.renderBufferDirect(K,Y,ee,$,C,Be),$.side=ln):y.renderBufferDirect(K,Y,ee,$,C,Be),C.onAfterRender(y,Y,K,ee,$,Be)}function Zo(C,Y,K){Y.isScene!==!0&&(Y=Ye);let ee=Fe.get(C),$=g.state.lights,Be=g.state.shadowsArray,Ze=$.state.version,it=We.getParameters(C,$.state,Be,Y,K),ot=We.getProgramCacheKey(it),vt=ee.programs;ee.environment=C.isMeshStandardMaterial?Y.environment:null,ee.fog=Y.fog,ee.envMap=(C.isMeshStandardMaterial?J:S).get(C.envMap||ee.environment),vt===void 0&&(C.addEventListener("dispose",Ue),vt=new Map,ee.programs=vt);let dt=vt.get(ot);if(dt!==void 0){if(ee.currentProgram===dt&&ee.lightsStateVersion===Ze)return Wf(C,it),dt}else it.uniforms=We.getUniforms(C),C.onBuild(K,it,y),C.onBeforeCompile(it,y),dt=We.acquireProgram(it,ot),vt.set(ot,dt),ee.uniforms=it.uniforms;let mt=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(mt.clippingPlanes=pt.uniform),Wf(C,it),ee.needsLights=n0(C),ee.lightsStateVersion=Ze,ee.needsLights&&(mt.ambientLightColor.value=$.state.ambient,mt.lightProbe.value=$.state.probe,mt.directionalLights.value=$.state.directional,mt.directionalLightShadows.value=$.state.directionalShadow,mt.spotLights.value=$.state.spot,mt.spotLightShadows.value=$.state.spotShadow,mt.rectAreaLights.value=$.state.rectArea,mt.ltc_1.value=$.state.rectAreaLTC1,mt.ltc_2.value=$.state.rectAreaLTC2,mt.pointLights.value=$.state.point,mt.pointLightShadows.value=$.state.pointShadow,mt.hemisphereLights.value=$.state.hemi,mt.directionalShadowMap.value=$.state.directionalShadowMap,mt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,mt.spotShadowMap.value=$.state.spotShadowMap,mt.spotLightMatrix.value=$.state.spotLightMatrix,mt.spotLightMap.value=$.state.spotLightMap,mt.pointShadowMap.value=$.state.pointShadowMap,mt.pointShadowMatrix.value=$.state.pointShadowMatrix),ee.currentProgram=dt,ee.uniformsList=null,dt}function Vf(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=fa.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Wf(C,Y){let K=Fe.get(C);K.outputColorSpace=Y.outputColorSpace,K.batching=Y.batching,K.instancing=Y.instancing,K.instancingColor=Y.instancingColor,K.skinning=Y.skinning,K.morphTargets=Y.morphTargets,K.morphNormals=Y.morphNormals,K.morphColors=Y.morphColors,K.morphTargetsCount=Y.morphTargetsCount,K.numClippingPlanes=Y.numClippingPlanes,K.numIntersection=Y.numClipIntersection,K.vertexAlphas=Y.vertexAlphas,K.vertexTangents=Y.vertexTangents,K.toneMapping=Y.toneMapping}function e0(C,Y,K,ee,$){Y.isScene!==!0&&(Y=Ye),w.resetTextureUnits();let Be=Y.fog,Ze=ee.isMeshStandardMaterial?Y.environment:null,it=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ds,ot=(ee.isMeshStandardMaterial?J:S).get(ee.envMap||Ze),vt=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,dt=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),mt=!!K.morphAttributes.position,nn=!!K.morphAttributes.normal,ni=!!K.morphAttributes.color,vn=Fs;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vn=y.toneMapping);let ss=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$t=ss!==void 0?ss.length:0,Mt=Fe.get(ee),jc=g.state.lights;if(de===!0&&(Oe===!0||C!==E)){let mi=C===E&&ee.id===G;pt.setState(ee,C,mi)}let en=!1;ee.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==jc.state.version||Mt.outputColorSpace!==it||$.isBatchedMesh&&Mt.batching===!1||!$.isBatchedMesh&&Mt.batching===!0||$.isInstancedMesh&&Mt.instancing===!1||!$.isInstancedMesh&&Mt.instancing===!0||$.isSkinnedMesh&&Mt.skinning===!1||!$.isSkinnedMesh&&Mt.skinning===!0||$.isInstancedMesh&&Mt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Mt.instancingColor===!1&&$.instanceColor!==null||Mt.envMap!==ot||ee.fog===!0&&Mt.fog!==Be||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==pt.numPlanes||Mt.numIntersection!==pt.numIntersection)||Mt.vertexAlphas!==vt||Mt.vertexTangents!==dt||Mt.morphTargets!==mt||Mt.morphNormals!==nn||Mt.morphColors!==ni||Mt.toneMapping!==vn||Se.isWebGL2===!0&&Mt.morphTargetsCount!==$t)&&(en=!0):(en=!0,Mt.__version=ee.version);let sr=Mt.currentProgram;en===!0&&(sr=Zo(ee,Y,$));let Xf=!1,Ha=!1,Qc=!1,In=sr.getUniforms(),rr=Mt.uniforms;if(oe.useProgram(sr.program)&&(Xf=!0,Ha=!0,Qc=!0),ee.id!==G&&(G=ee.id,Ha=!0),Xf||E!==C){In.setValue(F,"projectionMatrix",C.projectionMatrix),In.setValue(F,"viewMatrix",C.matrixWorldInverse);let mi=In.map.cameraPosition;mi!==void 0&&mi.setValue(F,ft.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&In.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&In.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Ha=!0,Qc=!0)}if($.isSkinnedMesh){In.setOptional(F,$,"bindMatrix"),In.setOptional(F,$,"bindMatrixInverse");let mi=$.skeleton;mi&&(Se.floatVertexTextures?(mi.boneTexture===null&&mi.computeBoneTexture(),In.setValue(F,"boneTexture",mi.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(In.setOptional(F,$,"batchingTexture"),In.setValue(F,"batchingTexture",$._matricesTexture,w));let eh=K.morphAttributes;if((eh.position!==void 0||eh.normal!==void 0||eh.color!==void 0&&Se.isWebGL2===!0)&&Tt.update($,K,sr),(Ha||Mt.receiveShadow!==$.receiveShadow)&&(Mt.receiveShadow=$.receiveShadow,In.setValue(F,"receiveShadow",$.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(rr.envMap.value=ot,rr.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),Ha&&(In.setValue(F,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&t0(rr,Qc),Be&&ee.fog===!0&&Le.refreshFogUniforms(rr,Be),Le.refreshMaterialUniforms(rr,ee,se,Z,qe),fa.upload(F,Vf(Mt),rr,w)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(fa.upload(F,Vf(Mt),rr,w),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&In.setValue(F,"center",$.center),In.setValue(F,"modelViewMatrix",$.modelViewMatrix),In.setValue(F,"normalMatrix",$.normalMatrix),In.setValue(F,"modelMatrix",$.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let mi=ee.uniformsGroups;for(let th=0,i0=mi.length;th<i0;th++)if(Se.isWebGL2){let qf=mi[th];Nt.update(qf,sr),Nt.bind(qf,sr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return sr}function t0(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function n0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Y,K){Fe.get(C.texture).__webglTexture=Y,Fe.get(C.depthTexture).__webglTexture=K;let ee=Fe.get(C);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Y){let K=Fe.get(C);K.__webglFramebuffer=Y,K.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,K=0){L=C,P=Y,A=K;let ee=!0,$=null,Be=!1,Ze=!1;if(C){let ot=Fe.get(C);ot.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(F.FRAMEBUFFER,null),ee=!1):ot.__webglFramebuffer===void 0?w.setupRenderTarget(C):ot.__hasExternalTextures&&w.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);let vt=C.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(Ze=!0);let dt=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(dt[Y])?$=dt[Y][K]:$=dt[Y],Be=!0):Se.isWebGL2&&C.samples>0&&w.useMultisampledRTT(C)===!1?$=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(dt)?$=dt[K]:$=dt,b.copy(C.viewport),B.copy(C.scissor),X=C.scissorTest}else b.copy(fe).multiplyScalar(se).floor(),B.copy(ue).multiplyScalar(se).floor(),X=Ce;if(oe.bindFramebuffer(F.FRAMEBUFFER,$)&&Se.drawBuffers&&ee&&oe.drawBuffers(C,$),oe.viewport(b),oe.scissor(B),oe.setScissorTest(X),Be){let ot=Fe.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ot.__webglTexture,K)}else if(Ze){let ot=Fe.get(C.texture),vt=Y||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.__webglTexture,K||0,vt)}G=-1},this.readRenderTargetPixels=function(C,Y,K,ee,$,Be,Ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(it=it[Ze]),it){oe.bindFramebuffer(F.FRAMEBUFFER,it);try{let ot=C.texture,vt=ot.format,dt=ot.type;if(vt!==Li&&Ve.convert(vt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let mt=dt===Di&&(ce.has("EXT_color_buffer_half_float")||Se.isWebGL2&&ce.has("EXT_color_buffer_float"));if(dt!==Bs&&Ve.convert(dt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(dt===zs&&(Se.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float")))&&!mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ee&&K>=0&&K<=C.height-$&&F.readPixels(Y,K,ee,$,Ve.convert(vt),Ve.convert(dt),Be)}finally{let ot=L!==null?Fe.get(L).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,ot)}}},this.copyFramebufferToTexture=function(C,Y,K=0){let ee=Math.pow(2,-K),$=Math.floor(Y.image.width*ee),Be=Math.floor(Y.image.height*ee);w.setTexture2D(Y,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,C.x,C.y,$,Be),oe.unbindTexture()},this.copyTextureToTexture=function(C,Y,K,ee=0){let $=Y.image.width,Be=Y.image.height,Ze=Ve.convert(K.format),it=Ve.convert(K.type);w.setTexture2D(K,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment),Y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ee,C.x,C.y,$,Be,Ze,it,Y.image.data):Y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ee,C.x,C.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ze,Y.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,ee,C.x,C.y,Ze,it,Y.image),ee===0&&K.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,K,ee,$=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Be=C.max.x-C.min.x+1,Ze=C.max.y-C.min.y+1,it=C.max.z-C.min.z+1,ot=Ve.convert(ee.format),vt=Ve.convert(ee.type),dt;if(ee.isData3DTexture)w.setTexture3D(ee,0),dt=F.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)w.setTexture2DArray(ee,0),dt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ee.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ee.unpackAlignment);let mt=F.getParameter(F.UNPACK_ROW_LENGTH),nn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ni=F.getParameter(F.UNPACK_SKIP_PIXELS),vn=F.getParameter(F.UNPACK_SKIP_ROWS),ss=F.getParameter(F.UNPACK_SKIP_IMAGES),$t=K.isCompressedTexture?K.mipmaps[$]:K.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,$t.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,$t.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,C.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,C.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C.min.z),K.isDataTexture||K.isData3DTexture?F.texSubImage3D(dt,$,Y.x,Y.y,Y.z,Be,Ze,it,ot,vt,$t.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(dt,$,Y.x,Y.y,Y.z,Be,Ze,it,ot,$t.data)):F.texSubImage3D(dt,$,Y.x,Y.y,Y.z,Be,Ze,it,ot,vt,$t),F.pixelStorei(F.UNPACK_ROW_LENGTH,mt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ni),F.pixelStorei(F.UNPACK_SKIP_ROWS,vn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ss),$===0&&ee.generateMipmaps&&F.generateMipmap(dt),oe.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),oe.unbindTexture()},this.resetState=function(){P=0,A=0,L=null,oe.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nu?"display-p3":"srgb",t.unpackColorSpace=Dt.workingColorSpace===uc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?gr:Hp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gr?on:ds}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},au=class extends ao{};au.prototype.isWebGL1Renderer=!0;var ql=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},va=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Yl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new N,oo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lo=class extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,Xa=new N,sa=new N,ra=new N,aa=new he,qa=new he,jp=new jt,yl=new N,Ya=new N,xl=new N,dp=new he,Ih=new he,pp=new he,Zl=class extends En{constructor(e=new lo){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yl(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new oo(i,3,0,!1)),ia.setAttribute("uv",new oo(i,2,3,!1))}this.geometry=ia,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;vl(yl.set(-.5,-.5,0),ra,a,sa,r,s),vl(Ya.set(.5,-.5,0),ra,a,sa,r,s),vl(xl.set(.5,.5,0),ra,a,sa,r,s),dp.set(0,0),Ih.set(1,0),pp.set(1,1);let o=e.ray.intersectTriangle(yl,Ya,xl,!1,Xa);if(o===null&&(vl(Ya.set(-.5,.5,0),ra,a,sa,r,s),Ih.set(0,1),o=e.ray.intersectTriangle(yl,xl,Ya,!1,Xa),o===null))return;let l=e.ray.origin.distanceTo(Xa);l<e.near||l>e.far||t.push({distance:l,point:Xa.clone(),uv:dr.getInterpolation(Xa,yl,Ya,xl,dp,Ih,pp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vl(n,e,t,i,r,s){aa.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(qa.x=s*aa.x-r*aa.y,qa.y=r*aa.x+s*aa.y):qa.copy(aa),n.copy(e),n.x+=qa.x,n.y+=qa.y,n.applyMatrix4(jp)}var co=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mp=new N,gp=new N,yp=new jt,Lh=new so,_l=new vr,ou=class extends En{constructor(e=new kt,t=new co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)mp.fromBufferAttribute(t,r-1),gp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=mp.distanceTo(gp);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=s,e.ray.intersectsSphere(_l)===!1)return;yp.copy(r).invert(),Lh.copy(e.ray).applyMatrix4(yp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new N,f=new N,c=new N,u=new N,d=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){let p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=d){let P=m.getX(y),A=m.getX(y+1);if(h.fromBufferAttribute(g,P),f.fromBufferAttribute(g,A),Lh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let G=e.ray.origin.distanceTo(u);G<e.near||G>e.far||t.push({distance:G,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=d){if(h.fromBufferAttribute(g,y),f.fromBufferAttribute(g,y+1),Lh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},xp=new N,vp=new N,Jl=class extends ou{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xp.fromBufferAttribute(t,r),vp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xp.distanceTo(vp);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _a=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new jt,lu=new so,Ml=new vr,El=new N,ho=class extends En{constructor(e=new kt,t=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ml.radius+=s,e.ray.intersectsSphere(Ml)===!1)return;_p.copy(r).invert(),lu.copy(e.ray).applyMatrix4(_p);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,x=d;m<x;m++){let g=h.getX(m);El.fromBufferAttribute(c,g),Mp(El,g,l,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,x=d;m<x;m++)El.fromBufferAttribute(c,m),Mp(El,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Mp(n,e,t,i,r,s,a){let o=lu.distanceSqToPoint(n);if(o<t){let l=new N;lu.closestPointToPoint(n,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var $l=class extends vi{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],u=i[r+1]-f,d=(a-f)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],s=[],a=[],o=new N,l=new jt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(fn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uo=class extends _i{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new he,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends uo{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,c){let u=(a-s)/h-(o-s)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Sl=new N,Dh=new zu,Nh=new zu,Uh=new zu,hu=class extends _i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=r[(o-1)%s]:(Sl.subVectors(r[0],r[1]).add(r[0]),h=Sl);let c=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Sl.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(c),d),x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Dh.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,m,x,g),Nh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,m,x,g),Uh.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),Nh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),Uh.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return i.set(Dh.calc(l),Nh.calc(l),Uh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ep(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function i1(n,e){let t=1-n;return t*t*e}function s1(n,e){return 2*(1-n)*n*e}function r1(n,e){return n*n*e}function Qa(n,e,t,i){return i1(n,e)+s1(n,t)+r1(n,i)}function a1(n,e){let t=1-n;return t*t*t*e}function o1(n,e){let t=1-n;return 3*t*t*n*e}function l1(n,e){return 3*(1-n)*n*n*e}function c1(n,e){return n*n*n*e}function eo(n,e,t,i,r){return a1(n,e)+o1(n,t)+l1(n,i)+c1(n,r)}var Kl=class extends _i{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(eo(e,r.x,s.x,a.x,o.x),eo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uu=class extends _i{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(eo(e,r.x,s.x,a.x,o.x),eo(e,r.y,s.y,a.y,o.y),eo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends _i{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends _i{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends _i{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Qa(e,r.x,s.x,a.x),Qa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends _i{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Qa(e,r.x,s.x,a.x),Qa(e,r.y,s.y,a.y),Qa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set(Ep(o,l.x,h.x,f.x,c.x),Ep(o,l.y,h.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:hu,CubicBezierCurve:Kl,CubicBezierCurve3:uu,EllipseCurve:uo,LineCurve:jl,LineCurve3:fu,QuadraticBezierCurve:Ql,QuadraticBezierCurve3:Ma,SplineCurve:ec}),du=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new tc[r.type]().fromJSON(r))}return this}},fo=class extends du{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jl(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ql(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Kl(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ec(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let h=new uo(e,t,i,r,s,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nc=class n extends kt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=fn(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],h=[],f=1/t,c=new N,u=new he,d=new N,m=new N,x=new N,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){let y=i+_*f*r,M=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){c.x=e[A].x*M,c.y=e[A].y,c.z=e[A].x*P,a.push(c.x,c.y,c.z),u.x=_/t,u.y=A/(e.length-1),o.push(u.x,u.y);let L=l[3*A+0]*M,G=l[3*A+1],E=l[3*A+0]*P;h.push(L,G,E)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,P=M,A=M+e.length,L=M+e.length+1,G=M+1;s.push(P,A,G),s.push(L,G,A)}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ki=class n extends nc{constructor(e=1,t=1,i=4,r=8){let s=new fo;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ea=class n extends kt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new N,f=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){let d=i+c/t*r;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class n extends kt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],c=[],u=[],d=[],m=0,x=[],g=i/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function _(){let M=new N,P=new N,A=0,L=(t-e)/i;for(let G=0;G<=s;G++){let E=[],b=G/s,B=b*(t-e)+e;for(let X=0;X<=r;X++){let Q=X/r,O=Q*l+o,W=Math.sin(O),Z=Math.cos(O);P.x=B*W,P.y=-b*i+g,P.z=B*Z,c.push(P.x,P.y,P.z),M.set(W,L,Z).normalize(),u.push(M.x,M.y,M.z),d.push(Q,1-b),E.push(m++)}x.push(E)}for(let G=0;G<r;G++)for(let E=0;E<s;E++){let b=x[E][G],B=x[E+1][G],X=x[E+1][G+1],Q=x[E][G+1];f.push(b,B,Q),f.push(B,X,Q),A+=6}h.addGroup(p,A,0),p+=A}function y(M){let P=m,A=new he,L=new N,G=0,E=M===!0?e:t,b=M===!0?1:-1;for(let X=1;X<=r;X++)c.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let B=m;for(let X=0;X<=r;X++){let O=X/r*l+o,W=Math.cos(O),Z=Math.sin(O);L.x=E*Z,L.y=g*b,L.z=E*W,c.push(L.x,L.y,L.z),u.push(0,b,0),A.x=W*.5+.5,A.y=Z*.5*b+.5,d.push(A.x,A.y),m++}for(let X=0;X<r;X++){let Q=P+X,O=B+X;M===!0?f.push(O,O+1,Q):f.push(O+1,O,Q),G+=3}h.addGroup(p,G,M===!0?1:2),p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qn=class n extends hn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class n extends kt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),h(i),f(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new N,M=new N,P=new N;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],M),d(t[A+2],P),l(y,M,P,_)}function l(_,y,M,P){let A=P+1,L=[];for(let G=0;G<=A;G++){L[G]=[];let E=_.clone().lerp(M,G/A),b=y.clone().lerp(M,G/A),B=A-G;for(let X=0;X<=B;X++)X===0&&G===A?L[G][X]=E:L[G][X]=E.clone().lerp(b,X/B)}for(let G=0;G<A;G++)for(let E=0;E<2*(A-G)-1;E++){let b=Math.floor(E/2);E%2===0?(u(L[G][b+1]),u(L[G+1][b]),u(L[G][b])):(u(L[G][b+1]),u(L[G+1][b+1]),u(L[G+1][b]))}}function h(_){let y=new N;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(_),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function f(){let _=new N;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let M=g(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(M,1-P)}m(),c()}function c(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],P=a[_+4],A=Math.max(y,M,P),L=Math.min(y,M,P);A>.9&&L<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){let _=new N,y=new N,M=new N,P=new N,A=new he,L=new he,G=new he;for(let E=0,b=0;E<s.length;E+=9,b+=6){_.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),A.set(a[b+0],a[b+1]),L.set(a[b+2],a[b+3]),G.set(a[b+4],a[b+5]),P.copy(_).add(y).add(M).divideScalar(3);let B=g(P);x(A,b+0,_,B),x(L,b+2,y,B),x(G,b+4,M,B)}}function x(_,y,M,P){P<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ic=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ms=class extends fo{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new fo().fromJSON(r))}return this}},h1={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Qp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,c,u,d;if(i&&(s=m1(n,e,s,t)),n.length>80*t){o=h=n[0],l=f=n[1];for(let m=t;m<r;m+=t)c=n[m],u=n[m+1],c<o&&(o=c),u<l&&(l=u),c>h&&(h=c),u>f&&(f=u);d=Math.max(h-o,f-l),d=d!==0?32767/d:0}return po(s,a,t,o,l,d,0),a}};function Qp(n,e,t,i,r){let s,a;if(r===w1(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Sp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Sp(s,n[s],n[s+1],a);return a&&pc(a,a.next)&&(go(a),a=a.next),a}function _r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pc(t,t.next)||Kt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function po(n,e,t,i,r,s,a){if(!n)return;!a&&s&&_1(n,i,r,s);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,s?f1(n,i,r,s):u1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),go(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=d1(_r(n),e,t),po(n,e,t,i,r,s,2)):a===2&&p1(n,e,t,i,r,s):po(_r(n),e,t,i,r,s,1);break}}}function u1(n){let e=n.prev,t=n,i=n.next;if(Kt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=r<s?r<a?r:a:s<a?s:a,c=o<l?o<h?o:h:l<h?l:h,u=r>s?r>a?r:a:s>a?s:a,d=o>l?o>h?o:h:l>h?l:h,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=c&&m.y<=d&&ca(r,o,s,l,a,h,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function f1(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Kt(r,s,a)>=0)return!1;let o=r.x,l=s.x,h=a.x,f=r.y,c=s.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=f<c?f<u?f:u:c<u?c:u,x=o>l?o>h?o:h:l>h?l:h,g=f>c?f>u?f:u:c>u?c:u,p=pu(d,m,e,t,i),_=pu(x,g,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ca(o,f,l,c,h,u,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ca(o,f,l,c,h,u,M.x,M.y)&&Kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ca(o,f,l,c,h,u,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ca(o,f,l,c,h,u,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function d1(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!pc(r,s)&&em(r,i,i.next,s)&&mo(r,s)&&mo(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),go(i),go(i.next),i=n=s),i=i.next}while(i!==n);return _r(i)}function p1(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S1(a,o)){let l=tm(a,o);a=_r(a,a.next),l=_r(l,l.next),po(a,e,t,i,r,s,0),po(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function m1(n,e,t,i){let r=[],s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,h=Qp(n,o,l,i,!1),h===h.next&&(h.steiner=!0),r.push(E1(h));for(r.sort(g1),s=0;s<r.length;s++)t=y1(r[s],t);return t}function g1(n,e){return n.x-e.x}function y1(n,e){let t=x1(n,e);if(!t)return e;let i=tm(t,n);return _r(i,i.next),_r(t,t.next)}function x1(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0,c;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ca(a<h?s:i,a,l,h,a<h?i:s,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(s-t.x),mo(t,n)&&(c<f||c===f&&(t.x>r.x||t.x===r.x&&v1(r,t)))&&(r=t,f=c)),t=t.next;while(t!==o);return r}function v1(n,e){return Kt(n.prev,n,e.prev)<0&&Kt(e.next,n,n.next)<0}function _1(n,e,t,i){let r=n;do r.z===0&&(r.z=pu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,M1(r)}function M1(n){let e,t,i,r,s,a,o,l,h=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,h*=2}while(a>1);return n}function pu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function E1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ca(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function S1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!b1(n,e)&&(mo(n,e)&&mo(e,n)&&T1(n,e)&&(Kt(n.prev,n,e.prev)||Kt(n,e.prev,e))||pc(n,e)&&Kt(n.prev,n,n.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pc(n,e){return n.x===e.x&&n.y===e.y}function em(n,e,t,i){let r=Tl(Kt(n,e,t)),s=Tl(Kt(n,e,i)),a=Tl(Kt(t,i,n)),o=Tl(Kt(t,i,e));return!!(r!==s&&a!==o||r===0&&bl(n,t,e)||s===0&&bl(n,i,e)||a===0&&bl(t,n,i)||o===0&&bl(t,e,i))}function bl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Tl(n){return n>0?1:n<0?-1:0}function b1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&em(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function mo(n,e){return Kt(n.prev,n,n.next)<0?Kt(n,e,n.next)>=0&&Kt(n,n.prev,e)>=0:Kt(n,e,n.prev)<0||Kt(n,n.next,e)<0}function T1(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tm(n,e){let t=new mu(n.i,n.x,n.y),i=new mu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Sp(n,e,t,i){let r=new mu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function go(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w1(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var to=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];bp(e),Tp(i,e);let a=e.length;t.forEach(bp);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Tp(i,t[l]);let o=h1.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function bp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Vs=class n extends kt{constructor(e=new ms([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:A1,y,M=!1,P,A,L,G;p&&(y=p.getSpacedPoints(f),M=!0,u=!1,P=p.computeFrenetFrames(f,!1),A=new N,L=new N,G=new N),u||(g=0,d=0,m=0,x=0);let E=o.extractPoints(h),b=E.shape,B=E.holes;if(!to.isClockWise(b)){b=b.reverse();for(let F=0,Te=B.length;F<Te;F++){let ce=B[F];to.isClockWise(ce)&&(B[F]=ce.reverse())}}let Q=to.triangulateShape(b,B),O=b;for(let F=0,Te=B.length;F<Te;F++){let ce=B[F];b=b.concat(ce)}function W(F,Te,ce){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(Te,ce)}let Z=b.length,se=Q.length;function ae(F,Te,ce){let Se,oe,Je,Fe=F.x-Te.x,w=F.y-Te.y,S=ce.x-F.x,J=ce.y-F.y,Me=Fe*Fe+w*w,ge=Fe*J-w*S;if(Math.abs(ge)>Number.EPSILON){let pe=Math.sqrt(Me),We=Math.sqrt(S*S+J*J),Le=Te.x-w/pe,ke=Te.y+Fe/pe,Qe=ce.x-J/We,pt=ce.y+S/We,ye=((Qe-Le)*J-(pt-ke)*S)/(Fe*J-w*S);Se=Le+Fe*ye-F.x,oe=ke+w*ye-F.y;let It=Se*Se+oe*oe;if(It<=2)return new he(Se,oe);Je=Math.sqrt(It/2)}else{let pe=!1;Fe>Number.EPSILON?S>Number.EPSILON&&(pe=!0):Fe<-Number.EPSILON?S<-Number.EPSILON&&(pe=!0):Math.sign(w)===Math.sign(J)&&(pe=!0),pe?(Se=-w,oe=Fe,Je=Math.sqrt(Me)):(Se=Fe,oe=w,Je=Math.sqrt(Me/2))}return new he(Se/Je,oe/Je)}let re=[];for(let F=0,Te=O.length,ce=Te-1,Se=F+1;F<Te;F++,ce++,Se++)ce===Te&&(ce=0),Se===Te&&(Se=0),re[F]=ae(O[F],O[ce],O[Se]);let fe=[],ue,Ce=re.concat();for(let F=0,Te=B.length;F<Te;F++){let ce=B[F];ue=[];for(let Se=0,oe=ce.length,Je=oe-1,Fe=Se+1;Se<oe;Se++,Je++,Fe++)Je===oe&&(Je=0),Fe===oe&&(Fe=0),ue[Se]=ae(ce[Se],ce[Je],ce[Fe]);fe.push(ue),Ce=Ce.concat(ue)}for(let F=0;F<g;F++){let Te=F/g,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+x;for(let oe=0,Je=O.length;oe<Je;oe++){let Fe=W(O[oe],re[oe],Se);He(Fe.x,Fe.y,-ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let Fe=B[oe];ue=fe[oe];for(let w=0,S=Fe.length;w<S;w++){let J=W(Fe[w],ue[w],Se);He(J.x,J.y,-ce)}}}let te=m+x;for(let F=0;F<Z;F++){let Te=u?W(b[F],Ce[F],te):b[F];M?(L.copy(P.normals[0]).multiplyScalar(Te.x),A.copy(P.binormals[0]).multiplyScalar(Te.y),G.copy(y[0]).add(L).add(A),He(G.x,G.y,G.z)):He(Te.x,Te.y,0)}for(let F=1;F<=f;F++)for(let Te=0;Te<Z;Te++){let ce=u?W(b[Te],Ce[Te],te):b[Te];M?(L.copy(P.normals[F]).multiplyScalar(ce.x),A.copy(P.binormals[F]).multiplyScalar(ce.y),G.copy(y[F]).add(L).add(A),He(G.x,G.y,G.z)):He(ce.x,ce.y,c/f*F)}for(let F=g-1;F>=0;F--){let Te=F/g,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+x;for(let oe=0,Je=O.length;oe<Je;oe++){let Fe=W(O[oe],re[oe],Se);He(Fe.x,Fe.y,c+ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let Fe=B[oe];ue=fe[oe];for(let w=0,S=Fe.length;w<S;w++){let J=W(Fe[w],ue[w],Se);M?He(J.x,J.y+y[f-1].y,y[f-1].x+ce):He(J.x,J.y,c+ce)}}}de(),Oe();function de(){let F=r.length/3;if(u){let Te=0,ce=Z*Te;for(let Se=0;Se<se;Se++){let oe=Q[Se];rt(oe[2]+ce,oe[1]+ce,oe[0]+ce)}Te=f+g*2,ce=Z*Te;for(let Se=0;Se<se;Se++){let oe=Q[Se];rt(oe[0]+ce,oe[1]+ce,oe[2]+ce)}}else{for(let Te=0;Te<se;Te++){let ce=Q[Te];rt(ce[2],ce[1],ce[0])}for(let Te=0;Te<se;Te++){let ce=Q[Te];rt(ce[0]+Z*f,ce[1]+Z*f,ce[2]+Z*f)}}i.addGroup(F,r.length/3-F,0)}function Oe(){let F=r.length/3,Te=0;qe(O,Te),Te+=O.length;for(let ce=0,Se=B.length;ce<Se;ce++){let oe=B[ce];qe(oe,Te),Te+=oe.length}i.addGroup(F,r.length/3-F,1)}function qe(F,Te){let ce=F.length;for(;--ce>=0;){let Se=ce,oe=ce-1;oe<0&&(oe=F.length-1);for(let Je=0,Fe=f+g*2;Je<Fe;Je++){let w=Z*Je,S=Z*(Je+1),J=Te+Se+w,Me=Te+oe+w,ge=Te+oe+S,pe=Te+Se+S;ft(J,Me,ge,pe)}}}function He(F,Te,ce){l.push(F),l.push(Te),l.push(ce)}function rt(F,Te,ce){Ye(F),Ye(Te),Ye(ce);let Se=r.length/3,oe=_.generateTopUV(i,r,Se-3,Se-2,Se-1);ct(oe[0]),ct(oe[1]),ct(oe[2])}function ft(F,Te,ce,Se){Ye(F),Ye(Te),Ye(Se),Ye(Te),Ye(ce),Ye(Se);let oe=r.length/3,Je=_.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);ct(Je[0]),ct(Je[1]),ct(Je[3]),ct(Je[1]),ct(Je[2]),ct(Je[3])}function Ye(F){r.push(l[F*3+0]),r.push(l[F*3+1]),r.push(l[F*3+2])}function ct(F){s.push(F.x),s.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return R1(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tc[r.type]().fromJSON(r)),new n(i,e.options)}},A1={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[r*3],f=e[r*3+1];return[new he(s,a),new he(o,l),new he(h,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],c=e[i*3+2],u=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new he(a,1-l),new he(h,1-c),new he(u,1-m),new he(x,1-p)]:[new he(o,1-l),new he(f,1-c),new he(d,1-m),new he(g,1-p)]}};function R1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jn=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ni=class n extends Sa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gs=class n extends kt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],h=[],f=[],c=e,u=(t-e)/r,d=new N,m=new he;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*a;d.x=c*Math.cos(p),d.y=c*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}c+=u}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,M=_+i+1,P=_+i+2,A=_+1;o.push(y,M,A),o.push(M,P,A)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tt=class n extends kt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new N,u=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let A=P/t;c.x=-e*Math.cos(r+A*s)*Math.sin(a+y*o),c.y=e*Math.cos(a+y*o),c.z=e*Math.sin(r+A*s)*Math.sin(a+y*o),m.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),g.push(A+M,1-y),_.push(h++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=f[p][_+1],M=f[p][_],P=f[p+1][_],A=f[p+1][_+1];(p!==0||a>0)&&d.push(y,M,A),(p!==i-1||l<Math.PI)&&d.push(M,P,A)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},sc=class n extends Sa{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends kt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],h=[],f=new N,c=new N,u=new N;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let x=m/r*s,g=d/i*Math.PI*2;c.x=(e+t*Math.cos(g))*Math.cos(x),c.y=(e+t*Math.cos(g))*Math.sin(x),c.z=t*Math.sin(g),o.push(c.x,c.y,c.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(m/r),h.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(x,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rc=class n extends kt{constructor(e=new Ma(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,h=new he,f=new N,c=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),_(),p()}function g(y){f=e.getPointAt(y/t,f);let M=a.normals[y],P=a.binormals[y];for(let A=0;A<=r;A++){let L=A/r*Math.PI*2,G=Math.sin(L),E=-Math.cos(L);l.x=E*M.x+G*P.x,l.y=E*M.y+G*P.y,l.z=E*M.z+G*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=r;M++){let P=(r+1)*(y-1)+(M-1),A=(r+1)*y+(M-1),L=(r+1)*y+M,G=(r+1)*(y-1)+M;m.push(P,A,G),m.push(A,L,G)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=r;M++)h.x=y/t,h.y=M/r,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ac=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nt=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ui=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function wl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function C1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ba=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gu=class extends ba{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Td:s=e,o=2*t-i;break;case wd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Td:a=e,l=2*i-t;break;case wd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let P=0;P!==o;++P)s[P]=p*a[f+P]+_*a[h+P]+y*a[l+P]+M*a[c+P];return s}},yu=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(r-t),c=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*c+a[l+u]*f;return s}},xu=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wl(t,this.TimeBufferType),this.values=wl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wl(e.times,Array),values:wl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rl:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case lh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&C1(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let x=t[c+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Cl;var Mr=class extends Oi{};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Rl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var vu=class extends Oi{};vu.prototype.ValueTypeName="color";var _u=class extends Oi{};_u.prototype.ValueTypeName="number";var Mu=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)Gs.slerpFlat(s,0,a,h-o,a,h,l);return s}},yo=class extends Oi{InterpolantFactoryMethodLinear(e){return new Mu(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.DefaultInterpolation=Cl;yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends Oi{};Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Rl;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends Oi{};Eu.prototype.ValueTypeName="vector";var Su=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let d=h[c],m=h[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},P1=new Su,bu=class{constructor(e){this.manager=e!==void 0?e:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends En{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},oc=class extends xo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oh=new jt,wp=new N,Ap=new N,lc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ap),t.updateMatrixWorld(),Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rp=new jt,Za=new N,zh=new N,Tu=class extends lc{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),i.position.copy(Za),zh.copy(i.position),zh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zh),i.updateMatrixWorld(),r.makeTranslation(-Za.x,-Za.y,-Za.z),Rp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rp)}},Sr=class extends xo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wu=class extends lc{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Cp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Cp(){return(typeof performance=="undefined"?Date:performance).now()}var Fu="\\[\\]\\.:\\/",I1=new RegExp("["+Fu+"]","g"),Bu="[^"+Fu+"]",L1="[^"+Fu.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",Bu),N1=/(WCOD+)?/.source.replace("WCOD",L1),U1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),O1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),z1=new RegExp("^"+D1+N1+U1+O1+"$"),F1=["material","materials","bones","map"],Au=class{constructor(e,t,i){let r=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(e){let t=z1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);F1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Au;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eS=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ru}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ru);var mc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},H1=new ya(-1,1,1,-1,0,1),Hu=class extends kt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},k1=new Hu,Xs=class{constructor(e){this._mesh=new k(k1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,H1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gc=class extends ri{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ws.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mo=class extends ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},yc=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Di}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(mc),this.copyPass.material.blending=Zi,this.clock=new cc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(a instanceof Mo?i=!0:a instanceof yc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends ri{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var nm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Aa=class n extends ri{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(s,a,{type:Di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Xn(s,a,{type:Di});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Xn(s,a,{type:Di});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=nm;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new he(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=mc;this.copyUniforms=Ws.clone(f.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ge,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new Xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new cn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Aa.BlurDirectionX=new he(1,0);Aa.BlurDirectionY=new he(0,1);var im={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _c=class extends ri{constructor(){super();let e=im;this.uniforms=Ws.clone(e.uniforms),this.material=new ac({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mc=class extends va{constructor(e=null){super();let t=new Vt;t.deleteAttribute("uv");let i=new nt({side:Mn}),r=new nt,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new Sr(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new k(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new k(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new k(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let f=new k(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new k(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new k(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new k(t,r);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new k(t,Ra(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let x=new k(t,Ra(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let g=new k(t,Ra(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new k(t,Ra(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let _=new k(t,Ra(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new k(t,Ra(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ra(n){let e=new Xe;return e.color.setScalar(n),e}function ku(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},h={},f=[],c=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let _=0,y=o.length;_<y;_++){let M=o[_],P=n.attributes[M];l[M]=new Ht(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let A=n.morphAttributes[M];A&&(h[M]=new Ht(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let _=0;_<s;_++){let y=i?i.getX(_):_,M="";for(let P=0,A=o.length;P<A;P++){let L=o[P],G=n.getAttribute(L),E=G.itemSize;for(let b=0;b<E;b++)M+=`${~~(G[c[b]](y)*x+g)},`}if(M in t)f.push(t[M]);else{for(let P=0,A=o.length;P<A;P++){let L=o[P],G=n.getAttribute(L),E=n.morphAttributes[L],b=G.itemSize,B=l[L],X=h[L];for(let Q=0;Q<b;Q++){let O=c[Q],W=u[Q];if(B[W](a,G[O](y)),E)for(let Z=0,se=E.length;Z<se;Z++)X[Z][W](a,E[Z][O](y))}}t[M]=a,f.push(a),a++}}let p=n.clone();for(let _ in n.attributes){let y=l[_];if(p.setAttribute(_,new Ht(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),_ in h)for(let M=0;M<h[_].length;M++){let P=h[_][M];p.morphAttributes[_][M]=new Ht(P.array.slice(0,a*P.itemSize),P.itemSize,P.normalized)}}return p.setIndex(f),p}var Wi={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},ts=Wi.get("lang",0);ts>=0&&ts<=2||(ts=0);document.documentElement.lang=["es","en","zh"][ts];var sm={"Gratis \xB7 cada nave guarda la suya: {0}":["Free \xB7 each ship keeps its own: {0}","\u514D\u8D39 \xB7 \u6BCF\u8258\u98DE\u8239\u5404\u81EA\u4FDD\u5B58\uFF1A{0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0}":["YOUR ARTIFACT NOW \xB7 RANK {0}","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS":["YOUR ARTIFACT NOW \xB7 RANK {0} \xB7 {1}-DAY STREAK","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0} \xB7 \u8FDE\u7EED {1} \u5929"],RANGO:["RANK","\u519B\u8854"],NOMBRE:["NAME","\u540D\u79F0"],ARTEFACTO:["ARTIFACT","\u795E\u5668"],"% = probabilidad de artefacto \xE9pico o mejor":["% = chance of an epic or better artifact","% = \u83B7\u5F97\u53F2\u8BD7\u6216\u66F4\u9AD8\u54C1\u8D28\u795E\u5668\u7684\u6982\u7387"],Asteroides:["Asteroids","\u5C0F\u884C\u661F"],Escuadrones:["Squadrons","\u4E2D\u961F"],Cometas:["Comets","\u5F57\u661F"],"Minas cazadoras":["Hunter mines","\u8FFD\u8E2A\u5730\u96F7"],"Cementerio de naves":["Ship graveyard","\u98DE\u8239\u5893\u5730"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Centinela estelar":["Star sentinel","\u661F\u9645\u54E8\u5175"],"Drones kamikaze":["Kamikaze drones","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"Cometa gigante":["Giant comet","\u5DE8\u578B\u5F57\u661F"],Medusas:["Jellyfish","\u6C34\u6BCD"],Torretas:["Turrets","\u70AE\u5854"],"Agujero negro errante":["Wandering black hole","\u6E38\u8361\u9ED1\u6D1E"],"Nave nodriza":["Mothership","\u6BCD\u8230"],"Lluvia de estrellas":["Star shower","\u661F\u661F\u96E8"],"Contenedor de carga":["Cargo container","\u8D27\u67DC"],"\xA1TIT\xC1N {0}!":["TITAN {0}!","\u6CF0\u5766 {0}\uFF01"],"TIT\xC1N {0}":["TITAN {0}","\u6CF0\u5766 {0}"],"\xA1TIT\xC1N DERROTADO!":["TITAN DEFEATED!","\u6CF0\u5766\u5DF2\u51FB\u8D25\uFF01"],"El Tit\xE1n se retira":["The Titan withdraws","\u6CF0\u5766\u64A4\u9000\u4E86"],"\xA1COMETA GIGANTE!":["GIANT COMET!","\u5DE8\u578B\u5F57\u661F\uFF01"],"\xA1NAVE NODRIZA!":["MOTHERSHIP!","\u6BCD\u8230\uFF01"],"\xA1NAVE NODRIZA DESTRUIDA!":["MOTHERSHIP DESTROYED!","\u6BCD\u8230\u5DF2\u6467\u6BC1\uFF01"],"\xA1CONTENEDOR DE CARGA!":["CARGO CONTAINER!","\u8D27\u67DC\uFF01"],"\xA1PREMIOS!":["REWARDS!","\u5956\u52B1\uFF01"],"un contenedor":["a container","\u8D27\u67DC"],"unos restos de nave":["ship wreckage","\u98DE\u8239\u6B8B\u9AB8"],"un cometa gigante":["a giant comet","\u5DE8\u578B\u5F57\u661F"],"una medusa":["a jellyfish","\u6C34\u6BCD"],"\xA1CENTINELA ESTELAR!":["STAR SENTINEL!","\u661F\u9645\u54E8\u5175\uFF01"],"\xA1CENTINELA DESTRUIDO!":["SENTINEL DESTROYED!","\u54E8\u5175\u5DF2\u6467\u6BC1\uFF01"],"un proyectil de artiller\xEDa":["an artillery shell","\u70AE\u5F39"],"Centinelas estelares":["Star Sentinels","\u661F\u9645\u54E8\u5175"],"Esquiva la artiller\xEDa de los centinelas: {0} s":["Dodge the sentinels' artillery: {0} s","\u8EB2\u907F\u54E8\u5175\u7684\u70AE\u51FB {0} \u79D2"],centinelas:["sentinels","\u54E8\u5175"],"\xA1TORMENTA!":["STORM!","\u98CE\u66B4\uFF01"],iones:["ions","\u79BB\u5B50"],"Ca\xF1ones de iones":["Ion Cannons","\u79BB\u5B50\u70AE"],"Esquiva las esferas de iones: {0} s":["Dodge the ion spheres: {0} s","\u8EB2\u907F\u79BB\u5B50\u7403 {0} \u79D2"],"una esfera de iones":["an ion sphere","\u79BB\u5B50\u7403"],"Supera el nivel {0} para desbloquearlo":["Beat level {0} to unlock it","\u901A\u8FC7\u7B2C {0} \u5173\u540E\u89E3\u9501"],"\xA1ARMA OCULTA!":["HIDDEN WEAPON!","\u9690\u85CF\u6B66\u5668\uFF01"],"\xA1Dispara al ojo!":["Shoot the eye!","\u5C04\u51FB\u90A3\u53EA\u773C\u775B\uFF01"],"\xA1RAYOS!":["LIGHTNING!","\u95EA\u7535\uFF01"],"\xA1BLINDADO!":["ARMORED!","\u5DF2\u95ED\u5408\uFF01"],"\xA1PUNTO D\xC9BIL!":["WEAK SPOT!","\u5F31\u70B9\uFF01"],"\xA1MEGAMETEORITO!":["MEGA METEOR!","\u5DE8\u578B\u9668\u77F3\uFF01"],"\xA1ESCUADR\xD3N ALIEN\xCDGENA!":["ALIEN SQUADRON!","\u5916\u661F\u4E2D\u961F\uFF01"],"Sube la dificultad":["Difficulty rises","\u96BE\u5EA6\u63D0\u5347"],"LIBRE \xB7 NIVEL {0} \xB7 {1}":["ENDLESS \xB7 LEVEL {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u7EA7 \xB7 {1}"],"Nivel {0} \xB7 {1} s":["Level {0} \xB7 {1} s","\u7B2C {0} \u7EA7 \xB7 {1} \u79D2"],VIENTO:["WIND","\u98CE"],"BOMBARDEROS {0}/{1} \xB7 {2} s":["BOMBERS {0}/{1} \xB7 {2} s","\u8F70\u70B8\u673A {0}/{1} \xB7 {2} \u79D2"],"TORRETAS {0}/{1} \xB7 {2} s":["TURRETS {0}/{1} \xB7 {2} s","\u70AE\u5854 {0}/{1} \xB7 {2} \u79D2"],"BOMBARDEROS {0}/{1}":["BOMBERS {0}/{1}","\u8F70\u70B8\u673A {0}/{1}"],"TORRETAS {0}/{1}":["TURRETS {0}/{1}","\u70AE\u5854 {0}/{1}"],"DRONES {0}/{1}":["DRONES {0}/{1}","\u65E0\u4EBA\u673A {0}/{1}"],"ESTRELLAS {0}/{1}":["STARS {0}/{1}","\u661F\u661F {0}/{1}"],"Te faltaron {0} estrellas":["You were {0} stars short","\u8FD8\u5DEE {0} \u9897\u661F\u661F"],"MODO ADMINISTRADOR \xB7 todos los niveles abiertos":["ADMIN MODE \xB7 all levels unlocked","\u7BA1\u7406\u5458\u6A21\u5F0F \xB7 \u6240\u6709\u5173\u5361\u5DF2\u5F00\u653E"],"AVENTURA 3D":["3D ADVENTURE","3D \u5192\u9669"],"Lluvia de meteoritos":["Meteor Shower","\u6D41\u661F\u96E8"],"Red de l\xE1seres":["Laser Grid","\u6FC0\u5149\u7F51"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Cosecha estelar":["Star Harvest","\u661F\u8FB0\u6536\u96C6"],"Enjambre kamikaze":["Kamikaze Swarm","\u81EA\u6740\u5F0F\u8702\u7FA4"],"Tormenta magn\xE9tica":["Magnetic Storm","\u78C1\u66B4"],"Pozo gravitatorio":["Gravity Well","\u5F15\u529B\u4E95"],"Estaci\xF3n artillera":["Gun Station","\u70AE\u53F0\u7AD9"],"Sobrevive a la lluvia: {0} s":["Survive the shower: {0} s","\u5728\u6D41\u661F\u96E8\u4E2D\u575A\u6301 {0} \u79D2"],"Esquiva los l\xE1seres: {0} s":["Dodge the lasers: {0} s","\u8EB2\u907F\u6FC0\u5149 {0} \u79D2"],"Derriba {0} bombarderos en {1} s":["Shoot down {0} bombers in {1} s","{1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u8F70\u70B8\u673A"],"Recoge {0} estrellas":["Collect {0} stars","\u6536\u96C6 {0} \u9897\u661F\u661F"],"Derriba {0} drones":["Shoot down {0} drones","\u51FB\u843D {0} \u67B6\u65E0\u4EBA\u673A"],"Aguanta el viento: {0} s":["Hold out against the wind: {0} s","\u9876\u4F4F\u72C2\u98CE {0} \u79D2"],"Recoge {0} celdas junto al agujero negro":["Collect {0} cells next to the black hole","\u5728\u9ED1\u6D1E\u65C1\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u5757"],"Destruye {0} torretas en {1} s":["Destroy {0} turrets in {1} s","{1} \u79D2\u5185\u6467\u6BC1 {0} \u5EA7\u70AE\u5854"],"Derrota al Tit\xE1n ar\xE1cnido":["Defeat the arachnid Titan","\u51FB\u8D25\u86DB\u5F62\u6CF0\u5766"],"Derrota a la serpiente colosal":["Defeat the colossal serpent","\u51FB\u8D25\u5DE8\u86C7"],"Derrota a la medusa estelar":["Defeat the star jellyfish","\u51FB\u8D25\u661F\u9645\u6C34\u6BCD"],"Derrota al ojo colosal":["Defeat the colossal eye","\u51FB\u8D25\u5DE8\u773C"],l\u00E1seres:["lasers","\u6FC0\u5149"],bombas:["bombs","\u70B8\u5F39"],viento:["wind","\u98CE"],niebla:["fog","\u8FF7\u96FE"],"una bomba gal\xE1ctica":["a galactic bomb","\u94F6\u6CB3\u70B8\u5F39"],"un dron kamikaze":["a kamikaze drone","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"el agujero negro":["the black hole","\u9ED1\u6D1E"],"una cr\xEDa de medusa":["a baby jellyfish","\u5C0F\u6C34\u6BCD"],"una p\xFAa del Tit\xE1n":["the Titan's spike","\u6CF0\u5766\u7684\u5C16\u523A"],"el \xE1cido del Tit\xE1n":["the Titan's acid","\u6CF0\u5766\u7684\u9178\u6DB2"],"el fuego del Tit\xE1n":["the Titan's fire","\u6CF0\u5766\u7684\u706B\u7130"],"una descarga el\xE9ctrica":["an electric discharge","\u7535\u51FB"],"el ojo del vac\xEDo":["the void eye","\u865A\u7A7A\u4E4B\u773C"],"un disparo enemigo":["an enemy shot","\u654C\u4EBA\u7684\u5B50\u5F39"],AVENTURA:["ADVENTURE","\u5192\u9669"],LIBRE:["ENDLESS","\u65E0\u5C3D"],"MODO LIBRE 3D":["3D ENDLESS MODE","3D \u65E0\u5C3D\u6A21\u5F0F"],"MODO LIBRE":["ENDLESS MODE","\u65E0\u5C3D\u6A21\u5F0F"],"Partida sin fin y gratis":["Endless and free","\u65E0\u5C3D\u4E14\u514D\u8D39"],"Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026":["Every 25 s the challenge changes: asteroids, rings, mines, fighters, comets, nebula\u2026","\u6BCF 25 \u79D2\u66F4\u6362\u6311\u6218\uFF1A\u5C0F\u884C\u661F\u3001\u5706\u73AF\u3001\u5730\u96F7\u3001\u6218\u673A\u3001\u5F57\u661F\u3001\u661F\u4E91\u2026\u2026"],"La dificultad sube en cada fase":["Difficulty rises each phase","\u6BCF\u4E2A\u9636\u6BB5\u96BE\u5EA6\u63D0\u5347"],"Cr\xE9ditos y experiencia seg\xFAn tus puntos":["Credits and experience based on your score","\u6309\u5F97\u5206\u83B7\u5F97\u4FE1\u7528\u70B9\u548C\u7ECF\u9A8C"],"R\xE9cord: {0}":["Best: {0}","\u7EAA\u5F55\uFF1A{0}"],JUGAR:["PLAY","\u5F00\u59CB"],"NIVELES {0}-{1} \xB7 {2}":["LEVELS {0}-{1} \xB7 {2}","\u7B2C {0}-{1} \u5173 \xB7 {2}"],"\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}":["\u{1F512} SECTOR {0} \xB7 LEVELS {1}-{2}","\u{1F512} \u7B2C {0} \u533A \xB7 \u7B2C {1}-{2} \u5173"],"DESBLOQUEAR \xB7 {0} \u25C7":["UNLOCK \xB7 {0} \u25C7","\u89E3\u9501 \xB7 {0} \u25C7"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"PASE GAL\xC1CTICO \xB7 {0}":["GALACTIC PASS \xB7 {0}","\u94F6\u6CB3\u901A\u884C\u8BC1 \xB7 {0}"],"Disponible pr\xF3ximamente en Google Play":["Coming soon on Google Play","\u5373\u5C06\u767B\u9646 Google Play"],"Abre los 90 niveles de una vez":["Unlocks all 90 levels at once","\u4E00\u6B21\u89E3\u9501\u5168\u90E8 90 \u5173"],"Desbloquea el sector {0}":["Unlock sector {0}","\u89E3\u9501\u7B2C {0} \u533A"],"{0} cristales o Pase Gal\xE1ctico ({1})":["{0} crystals or Galactic Pass ({1})","{0} \u9897\u6C34\u6676\u6216\u94F6\u6CB3\u901A\u884C\u8BC1\uFF08{1}\uFF09"],"VER SECTOR":["SEE SECTOR","\u67E5\u770B\u661F\u533A"],"PARTIDA TERMINADA":["GAME OVER","\u6E38\u620F\u7ED3\u675F"],"Fase {0} \xB7 {1} s":["Phase {0} \xB7 {1} s","\u7B2C {0} \u9636\u6BB5 \xB7 {1} \u79D2"],"\xA1NUEVO R\xC9CORD!":["NEW RECORD!","\u65B0\u7EAA\u5F55\uFF01"],"OTRA VEZ":["AGAIN","\u518D\u6765"],"FASE {0}":["PHASE {0}","\u7B2C {0} \u9636\u6BB5"],"LIBRE \xB7 FASE {0} \xB7 {1}":["ENDLESS \xB7 PHASE {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u9636\u6BB5 \xB7 {1}"],"Aguanta todo lo que puedas":["Last as long as you can","\u5C3D\u91CF\u575A\u6301"],"PASE GAL\xC1CTICO: activo":["GALACTIC PASS: active","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A\u5DF2\u6FC0\u6D3B"],"Pase Gal\xE1ctico: niveles 3D 11-100":["Galactic Pass: 3D levels 11-100","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A3D \u7B2C 11-100 \u5173"],"\xD7{0} \xB7 se abren todos a la vez":["\xD7{0} \xB7 all open at once","\xD7{0} \xB7 \u4E00\u6B21\u5168\u90E8\u6253\u5F00"],"Listo para abrir":["Ready to open","\u53EF\u4EE5\u6253\u5F00"],"Toca el artefacto para abrirlos":["Tap the artifact to open them","\u70B9\u51FB\u795E\u5668\u5168\u90E8\u6253\u5F00"],"{0} artefactos abiertos \xB7 mejor rareza":["{0} artifacts opened \xB7 best rarity","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"+{0} carga de energ\xEDa":["+{0} energy charge","+{0} \u80FD\u91CF"],"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y cr\xE9ditos":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y Titanes distintos":["New scenery, enemies and Titans","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u6CF0\u5766"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},j=n=>ts&&sm[n]?sm[n][ts-1]:n,ve=(n,...e)=>j(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),$u="ui-monospace,Menlo,Consolas,monospace",Lt=null;function Mm(){if(!Lt)try{Lt=new(window.AudioContext||window.webkitAudioContext)}catch{}Lt&&Lt.state==="suspended"&&Lt.resume()}function bt(n,e,t,i,r){if(!Lt)return;let s=Lt.currentTime,a=Lt.createOscillator(),o=Lt.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(Lt.destination),a.start(s),a.stop(s+e)}function Em(n){if(!Lt)return;let e=Lt.currentTime,t=[[180,70,.55,700,26],[900,240,.42,2600,34],[140,55,.6,900,40],[420,160,.5,1500,18],[90,45,.75,420,22]][n|0]||[180,70,.55,700,26],i=t[2],r=Lt.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t[0],e),r.frequency.exponentialRampToValueAtTime(t[1],e+i);let s=Lt.createOscillator(),a=Lt.createGain();s.frequency.value=t[4],a.gain.value=t[0]*.18,s.connect(a),a.connect(r.frequency);let o=Lt.sampleRate*i|0,l=Lt.createBuffer(1,o,Lt.sampleRate),h=l.getChannelData(0);for(let m=0;m<o;m++)h[m]=Math.random()*2-1;let f=Lt.createBufferSource();f.buffer=l;let c=Lt.createGain();c.gain.value=.55;let u=Lt.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(t[3],e),u.frequency.exponentialRampToValueAtTime(t[3]*.4,e+i),u.Q.value=5;let d=Lt.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(.15,e+.05),d.gain.exponentialRampToValueAtTime(1e-4,e+i),r.connect(u),f.connect(c),c.connect(u),u.connect(d),d.connect(Lt.destination),r.start(e),s.start(e),f.start(e),r.stop(e+i),s.stop(e+i),f.stop(e+i)}function Un(n){if(!Lt)return;let e=Lt.currentTime,t=Lt.sampleRate*.35|0,i=Lt.createBuffer(1,t,Lt.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=Lt.createBufferSource(),a=Lt.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(Lt.destination),s.start(e)}var bc=1,Pe=()=>(bc=bc*16807%2147483647,(bc-1)/2147483646),T=(n,e)=>n+(e-n)*Pe(),De=(n,e,t)=>n<e?e:n>t?t:n,z={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},q=11,un=12,wr=22,Re=150,Nr=-3,Po=40,wo=-2.6,be=-19,Ie=2.1,Zs=0,rm=0,Ku=0,Ir=Wi.get("h3d_comfort",!1),bo=1,Oc=document.getElementById("g"),ys,St,Jn,Ar,zc,ki,Sm,Gu,lt=new N;function qs(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Ao(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,h=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),u=(d,m,x)=>d+(m-d)*x;return u(u(u(qs(i,r,s),qs(i+1,r,s),h),u(qs(i,r+1,s),qs(i+1,r+1,s),h),f),u(u(qs(i,r,s+1),qs(i+1,r,s+1),h),u(qs(i,r+1,s+1),qs(i+1,r+1,s+1),h),f),c)}function Ur(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*Ao(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function As(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new $l(r);return i!==!1&&(s.colorSpace=on),s.anisotropy=4,s}function G1(){return As(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function V1(){return As(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function bm(n){let e=n||Io[0],t=e.seed||0;return As(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let h=l/s*Math.PI,f=Math.cos(h),c=Math.sin(h);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,m=c*Math.cos(d)*2.2,x=c*Math.sin(d)*2.2,g=f*2.2,p=Ur(m+3+t,g,x,4),_=Ur(m*1.7-5,g*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(f*2.4+(p-.5)*1.6,2)),M=Math.max(0,p-.42)*2.4*(.35+y),P=Math.max(0,_-.5)*2*y,A=(l*r+u)*4;for(let L=0;L<3;L++)o[A+L]=Math.min(255,e.bg[L]+e.ca[L]*M+e.cb[L]*P+e.bg[L]*y*1.5);o[A+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let h=Math.random()*r,f=Math.random()*s,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(h,f,c,0,7),i.fill()}})}function Vu(n,e){return As(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Tm(n){let e=n||Io[0],t=e.p0,i=e.p1;return As(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let h=0;h<a;h++)for(let f=0;f<s;f++){let c=f/s*8,u=h/a*4,d=Ur(c,u*3.2+Ur(c*.5,u,1,3)*2.5,1.7,5),m=(h*s+f)*4;for(let x=0;x<3;x++)l[m+x]=t[x]+(i[x]-t[x])*Math.min(1,d*1.25);l[m+3]=255}r.putImageData(o,0,0)})}function W1(){return As(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=Ur(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),h=(s*e+a)*4;r[h]=30+200*l,r[h+1]=120+135*l,r[h+2]=40+80*l,r[h+3]=255}n.putImageData(i,0,0)})}var Io=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],Fc={},Lo=-1,ju,Tc,Qu,wm,bn={};function X1(){let n=As(512,8,(m,x,g)=>{for(let p=0;p<x;p++){let _=Ao(p/9,1,1)*.7+Ao(p/40,2,2)*.5,y=p<30||p>x-20?0:_*.85;m.fillStyle=`rgba(255,${200+_*40|0},${150+_*60|0},${y})`,m.fillRect(p,0,1,g)}}),e=new gs(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let m=0;m<t.count;m++){let x=Math.hypot(i.getX(m),i.getY(m));t.setXY(m,(x-330)/290,.5)}let r=new k(e,new Xe({map:n,transparent:!0,side:ln,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),bn.rings=r;let s=new st,a=new nt({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new k(new Wt(120,14,16,64),a));for(let m=0;m<4;m++){let x=new k(new hn(5,5,240,10),a);x.rotation.z=m*Math.PI/4,s.add(x)}s.add(new k(new tt(34,32,16),a));for(let m=0;m<24;m++){let x=m/24*Math.PI*2,g=new k(new tt(3.5,8,6),new Xe({color:je(m%3?10479871:16765562,3),toneMapped:!1,fog:!1}));g.position.set(Math.cos(x)*134,Math.sin(x)*134,0),s.add(g)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),bn.station=s;let o=new st;o.add(new k(new tt(110,48,24),new Xe({color:0,fog:!1})));let l=As(512,8,(m,x,g)=>{for(let p=0;p<x;p++){let _=p/x,y=.6+.4*Ao(p/7,3,3),M=Math.pow(1-_,1.6)*y*(_<.03?_/.03:1);m.fillStyle=`rgba(255,${170+85*(1-_)|0},${90+140*(1-_)|0},${M})`,m.fillRect(p,0,1,g)}}),h=new gs(125,420,160,1),f=h.attributes.uv,c=h.attributes.position;for(let m=0;m<f.count;m++){let x=Math.hypot(c.getX(m),c.getY(m));f.setXY(m,(x-125)/295,.5)}let u=new k(h,new Xe({map:l,color:je(16777215,1.6),transparent:!0,side:ln,blending:Wn,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let d=Pt(16756848,700,.35);d.material.fog=!1,o.add(d),o.position.set(-260,210,-1150),bn.blackhole=o;for(let m in bn)bn[m].visible=!1,St.add(bn[m])}function am(n){if(!vf||n===Lo)return;Lo=n;let e=Io[n],t=Fc[n]||(Fc[n]={sky:bm(e),planet:e.planetR?Tm(e):null});js.material.map=t.sky,js.material.needsUpdate=!0,St.fog.color.set(e.fog),ju.color.set(e.hemi),Tc.color.set(e.sun),Qs.visible=e.sunSize>0,Qs.material.color=je(e.sun,2),Qs.scale.set(e.sunSize,e.sunSize,1),bi.visible=e.planetR>0,e.planetR&&(Qu.material.map=t.planet,Qu.material.needsUpdate=!0,bi.scale.setScalar(e.planetR),bi.position.set(...e.planetPos),wm.material.color=je(e.atm,2));for(let i in bn)bn[i].visible=e.extra===i;e.extra==="rings"&&(bn.rings.position.copy(bi.position),bn.rings.scale.setScalar(e.planetR))}var V={},je=(n,e)=>new Ge(n).multiplyScalar(e);function q1(){let n=Vu("#c9d2de","rgba(40,50,70,.55)"),e=Vu("#3a4152","rgba(0,0,0,.6)"),t=Vu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=yr,V.hull=new nt({color:16777215,map:n,metalness:.78,roughness:.3}),V.hullDark=new nt({color:16777215,map:e,metalness:.85,roughness:.38}),V.wing=new nt({color:15265526,map:n,metalness:.75,roughness:.32,side:ln}),V.glass=new Ui({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),V.enemy=new nt({color:16777215,map:t,metalness:.8,roughness:.35}),V.elite=new nt({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),V.raptor=new nt({color:13818084,map:n,metalness:.75,roughness:.3}),V.raptorDark=new nt({color:5923444,map:e,metalness:.85,roughness:.35}),V.raptorRed=new nt({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),V.redGlass=new Ui({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),V.eliteGlass=new Ui({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),V.purpleGlow=new Xe({color:je(11824127,3),toneMapped:!1}),V.engineGlow=new Xe({color:je(16747066,2),toneMapped:!1}),V.enemyWing=new nt({color:9081510,map:e,metalness:.85,roughness:.4,side:ln}),V.cyan=new Xe({color:je(2289919,3),toneMapped:!1}),V.mag=new Xe({color:je(16722902,3),toneMapped:!1}),V.nozzle=new Xe({color:je(16734936,1.1),toneMapped:!1}),V.red=new Xe({color:je(16724804,4),toneMapped:!1}),V.orange=new Xe({color:je(16747050,3.5),toneMapped:!1}),V.green=new Xe({color:je(3800968,3),toneMapped:!1}),V.yellow=new Xe({color:je(16769354,3),toneMapped:!1}),V.white=new Xe({color:je(16777215,3),toneMapped:!1}),V.gold=new nt({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),V.rock=new nt({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),V.lava=new nt({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),V.gate=new nt({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),V.wall=new nt({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:ln}),V.wall.map.wrapS=V.wall.map.wrapT=yr,V.wall.map.repeat.set(1,18),V.wall.map.needsUpdate=!0,V.blob=new Ui({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:W1(),emissiveIntensity:.55,sheen:.5,sheenColor:new Ge(10158020)}),V.tentacle=new Ui({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),V.tentacleHot=new Ui({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),V.eye=new nt({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),V.pupil=new nt({color:328965,roughness:.1,metalness:.3}),V.core=new nt({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),V.ringFx=new Xe({color:je(16777215,1.5),transparent:!0,opacity:.5,blending:Wn,depthWrite:!1,toneMapped:!1,side:ln})}function Pt(n,e,t){let i=new Zl(new lo({map:Sm,color:je(n,2),transparent:!0,opacity:t==null?1:t,blending:Wn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var oi={};function Y1(){if(oi.hull)return oi;let n=new ms;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),oi.hull=new Vs(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new ms;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),oi.spine=new Vs(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new ms;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),oi.fin=new Vs(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),oi.canopy=new tt(.3,20,12),oi.engine=new hn(.22,.27,1.1,16),oi.nozzle=new hn(.19,.19,.05,16),oi.gun=new hn(.05,.06,1,8),oi.edge=new Vt(1,.035,.06),oi.halo=new Wt(2.1,.06,8,64),oi}var ef=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function Z1(n){let e="fm"+n;if(V[e])return V[e];let t=ef[n];return V[e]={hull:t.hull?new nt({color:t.hull,roughness:.45,metalness:.7}):V.raptor,acc:new Xe({color:je(t.hull?t.acc:16724804,.95),toneMapped:!1})}}function J1(n,e){e=n?0:(e|0)%ef.length;let t=ef[e],i=Z1(e);V.eliteAcc=V.eliteAcc||new Xe({color:je(11824127,1),toneMapped:!1});let r=Y1(),s=new st,a=n?V.eliteAcc:i.acc,o=n?V.elite:i.hull,l=new k(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let h=new k(r.spine,n?V.raptorDark:V.raptorRed);h.rotation.x=Math.PI/2,h.position.y=.38,s.add(h);let f=new k(r.canopy,n?V.eliteGlass:V.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let u of[1,-1]){let d=[.5*u,.7],m=[2.75*u,-.65],x=m[0]-d[0],g=m[1]-d[1],p=Math.hypot(x,g),_=new k(r.edge,a);_.scale.x=p,_.position.set((d[0]+m[0])/2,.14,(d[1]+m[1])/2),_.rotation.y=-Math.atan2(g,x),s.add(_);let y=new k(r.fin,V.raptorDark);y.rotation.set(0,Math.PI/2,u*.38),y.position.set(.62*u,.3,-.6),s.add(y);let M=new k(r.engine,V.raptorDark);M.rotation.x=Math.PI/2,M.position.set(.55*u,.05,-1.45),s.add(M);let P=new k(r.nozzle,V.engineGlow);P.rotation.x=Math.PI/2,P.position.set(.55*u,.05,-2.01),s.add(P);let A=Pt(n?11824127:16742954,.9,.35);A.position.set(.55*u,.05,-2.3),s.add(A);let L=new k(r.gun,V.raptorDark);L.rotation.x=Math.PI/2,L.position.set(2.78*u,.1,-.55),s.add(L);let G=new k(oi.canopy,a);G.scale.setScalar(.22),G.position.set(2.78*u,.1,-.03),s.add(G)}if(n){V.haloDim=V.haloDim||new Xe({color:je(11824127,.8),toneMapped:!1,transparent:!0,opacity:.55});let u=new k(r.halo,V.haloDim);u.rotation.x=Math.PI/2,s.add(u),s.userData.halo=u}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=s.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),s.add(u)}if(t.ring){let u=new k(ze("fring",()=>new Wt(2.4,.1,8,40)),i.hull||V.raptorDark);u.position.z=-.3,s.add(u)}if(t.fwd&&s.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=s.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let d=u.clone();d.position.x=-2.2,s.add(u,d)}if(t.saucer){let u=new k(ze("fsauc",()=>new tt(2.2,20,10)),o);u.scale.set(1,.28,1),s.add(u);let d=new k(ze("fdome",()=>new tt(.8,14,8)),a);d.position.y=.55,d.scale.set(1,.5,1),s.add(d)}if(t.arrow){let u=new k(ze("farrow",()=>new qn(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,s.add(u)}if(t.droop&&s.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let d=new k(ze("fpod",()=>new Vt(.8,.8,2.6)),o);d.position.set(u*1.6,-.2,-.5),s.add(d);let m=new k(ze("fpodl",()=>new Vt(.1,.1,2)),a);m.position.set(u*1.6,.25,-.5),s.add(m)}}let c=new st;return c.add(s),c.userData.inner=s,c}var tf=[];function $1(){for(let n=0;n<6;n++){let e=new jn(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=ku(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){lt.fromBufferAttribute(t,s).normalize();let a=Ur(lt.x*1.6+r,lt.y*1.6,lt.z*1.6,4),o=Ao(lt.x*5+r,lt.y*5,lt.z*5),l=Math.max(0,.62-Ur(lt.x*2.4-r,lt.y*2.4,lt.z*2.4,2))*.5,h=.78+.55*a-l*.5+o*.05;t.setXYZ(s,lt.x*h*(n%2?1.15:1),lt.y*h*.9,lt.z*h);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Ht(i,3)),e.computeVertexNormals(),tf.push(e)}}function K1(n){let e=new st;e.add(new k(new Wt(n,.2,16,72),V.gold));let t=new k(new Wt(n-.28,.045,8,72),V.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new k(new Vt(.5,.5,.5),V.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new k(new tt(.12,8,6),V.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=Pt(16767050,n*3.2,.25);return e.add(i),e}function j1(n){let e=RM[n||"shield"],t="pk_"+(n||"shield");V[t]=V[t]||new nt({color:e,emissive:e,emissiveIntensity:.32,metalness:.3,roughness:.35}),V[t+"r"]=V[t+"r"]||new Xe({color:je(e,.85),toneMapped:!1});let i=new st,r;if(n==="cred"){r=new k(ze("pkcoin",()=>new hn(.8,.8,.2,24)),V[t]),r.rotation.x=Math.PI/2;let a=new k(ze("pkcoin2",()=>new hn(.5,.5,.24,24)),V[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new k(ze("pkbomb",()=>new tt(.7,16,12)),V[t]);let a=new k(ze("pkfuse",()=>new hn(.08,.08,.5,6)),V[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new k(ze("pkclock",()=>new Wt(.6,.12,8,24)),V[t]);let a=new k(ze("pkhand",()=>new Vt(.08,.5,.08)),V[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new st;for(let a of[-.45,0,.45]){let o=new k(ze("pkbolt",()=>new Ki(.12,.8,4,8)),V[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else n==="star"?r=new k(ze("pkstar",()=>{let a=new ms;for(let l=0;l<10;l++){let h=l/10*Math.PI*2+Math.PI/2,f=l%2?.4:.95;l?a.lineTo(Math.cos(h)*f,Math.sin(h)*f):a.moveTo(Math.cos(h)*f,Math.sin(h)*f)}let o=new Vs(a,{depth:.25,bevelEnabled:!1});return o.center(),o}),V[t]):r=new k(new Ni(.75,0),V[t]);i.add(r);let s=new k(ze("pkring",()=>new Wt(1.25,.05,8,48)),V[t+"r"]);return i.add(s),i.add(Pt(e,2,.16)),i.userData.spin=[r,s],i}function Q1(n){let e=new st,t=n.gap,i=-q-4,r=q+4,s=-un-4,a=un+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let m of l){let x=m[2]-m[0],g=m[3]-m[1];if(x<.1||g<.1)continue;let p=new k(new Vt(x,g,o),V.gate);p.position.set((m[0]+m[2])/2,-(m[1]+m[3])/2,0),e.add(p)}let h=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[m,x,g,p]of[[h,.12,c,u+f/2],[h,.12,c,u-f/2],[.12,f,c-h/2,u],[.12,f,c+h/2,u]]){let _=new k(new Vt(Math.min(m,60),Math.min(x,60),o+.1),V.orange);_.position.set(g,p,0),e.add(_)}let d=new k(new ps(Math.min(h,40),Math.min(f,40)),new Xe({color:je(3800968,.6),transparent:!0,opacity:.06,blending:Wn,depthWrite:!1,toneMapped:!1}));return d.position.set(c,u,0),e.add(d),e}var Qn=null,Fi=null,wc=null;function eM(){let n=new st;Fi=new jn(8.5,4),Fi.deleteAttribute("uv"),Fi.deleteAttribute("normal"),Fi=ku(Fi);let e=Fi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)lt.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(lt.z,lt.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(lt.y)/Math.PI;Fi.setAttribute("uv",new Ht(t,2)),wc=Float32Array.from(e.array),Fi.computeVertexNormals();let i=new k(Fi,V.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new k(new tt(1.5,24,16),V.eye);l.position.set(o*3,2,7.2),n.add(l);let h=new k(new tt(.7,16,12),V.pupil);h.position.set(o*3,2,8.4),h.scale.set(1,1.5,.5),n.add(h)}n.userData.pupils=n.children.filter(o=>o.material===V.pupil);let r=new k(new Wt(2.2,.35,10,40,Math.PI),V.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new st;St.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let h=0;h<18;h++){let f=new k(new tt(1.1-h*.048,16,12),V.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}var li={};function nf(n,e,t,i,r){let s=new N().subVectors(e,n),a=s.length(),o=new k(new hn(i,t,a,7),r);return o.position.copy(n).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new N(0,1,0),s.normalize()),o}function sf(n,e,t,i,r){let s=new Ma(n,e,t),a=new st;a.add(new k(new rc(s,16,i,7,!1),r));let o=new k(new qn(i,i*4,7),r),l=s.getTangent(1);return o.position.copy(t).addScaledVector(l,i*2),o.quaternion.setFromUnitVectors(new N(0,1,0),l),a.add(o),a}function Zc(n){return{chit:new Ui({color:n,roughness:.42,metalness:.3,clearcoat:.55,clearcoatRoughness:.35,flatShading:!0,envMapIntensity:.15,emissive:0,side:ln}),dark:new nt({color:1183e3,roughness:.55,metalness:.35,flatShading:!0}),flesh:new nt({color:4853018,emissive:2752520,emissiveIntensity:.4,roughness:.7,side:ln}),bone:new nt({color:8220762,roughness:.6,metalness:.1,envMapIntensity:.2}),eye:new Xe({color:je(16720952,1.25),toneMapped:!1})}}function tM(n){let e=new st,t=Zc(n),i=new Xe({color:je(11553791,1.3),toneMapped:!1});e.scale.setScalar(1.15);let r=new k(new jn(6.4,1),t.chit);r.scale.set(1.15,.85,1.45),r.position.set(0,1.4,-9),e.add(r);for(let y=0;y<6;y++){let M=new k(new qn(.75,3.6-y*.3,5),t.dark);M.position.set(0,6.4-y*.5,-4-y*2.3),M.rotation.x=-.55,e.add(M);for(let P of[-1,1]){let A=M.clone();A.scale.setScalar(.6),A.position.x=P*2.6,A.position.y-=1.2,A.rotation.z=-P*.5,e.add(A)}}let s=[];for(let y of[-1,1])for(let M=0;M<4;M++){let P=new st;P.position.set(y*4.2,-.5,1.5-M*3.2),P.userData.s=y;let A=new N(y*(6.5+M*.4),6-M*.6,1.5-M*1.2),L=new N(y*(11+M*.6),-6.5,3.5-M*2.6);P.add(nf(new N,A,.75,.5,t.chit),nf(A,L,.5,.12,t.dark));let G=new k(new tt(.7,8,6),t.dark);G.position.copy(A),P.add(G),e.add(P),s.push(P)}let a=y=>{let M=new st;M.position.set(0,0,-3);let P=new k(new tt(5.4,18,10,0,Math.PI*2,y?0:Math.PI/2,Math.PI/2),t.chit);return P.position.z=3,P.scale.set(1.2,.82,1.3),M.add(P),e.add(M),[M,P]},[o,l]=a(!0),[h,f]=a(!1),c=new k(new tt(4.5,16,10),t.flesh);c.scale.set(1.1,.7,1.1),e.add(c);let u=[[0,.5],[-.42,.38],[.42,.38],[-.75,.2],[.75,.2],[-.22,.72],[.22,.72]];for(let[y,M]of u){let P=new N(y,M,.85).normalize().multiplyScalar(5.35),A=new k(new tt(M>.6?.45:.62,10,8),t.eye);A.position.copy(P),l.add(A)}for(let y of[-1,1]){l.add(sf(new N(y*2.4,3.6,1),new N(y*5.2,7.5,-1),new N(y*4.2,9.5,-5.5),.5,t.bone));let M=sf(new N(y*2,-2,3.8),new N(y*3.4,-3.4,7),new N(y*.7,-4.6,8.6),.42,t.bone);M.userData.s=y,h.add(M)}let d=h.children.filter(y=>y.userData.s),m=new st,x=new k(new tt(2,18,12),t.dark);m.add(x);let g=new k(new Wt(1.25,.3,8,28),i);g.position.z=1.75,m.add(g);let p=new k(new tt(.75,12,8),i);p.position.z=1.6,m.add(p);for(let y=0;y<3;y++){let M=y/3*Math.PI*2,P=new k(new hn(.28,.4,3.2,8),t.dark);P.rotation.x=Math.PI/2,P.position.set(Math.cos(M)*1.5,Math.sin(M)*1.5,2.2),m.add(P)}let _=Pt(11553791,7,0);return m.add(_),e.add(m),e.userData={upd(y,M){let P=y.openA||0,A=y.phase===3;o.rotation.x=-P*.8-Math.sin(M*2)*.03,h.rotation.x=P*.5+Math.sin(M*2)*.03,m.position.set(0,0,-.5+P*4),m.scale.setScalar(.35+P*.75),_.material.opacity=P*(.55+Math.sin(M*18)*.2),g.rotation.z=M*4,p.scale.setScalar(1+(y.open===1?Math.sin(M*30)*.3:0)),s.forEach((L,G)=>{L.rotation.z=L.userData.s*Math.sin(M*(A?4.5:2.6)+G*1.7)*.16,L.rotation.x=Math.sin(M*2+G)*.12}),d.forEach(L=>{L.rotation.y=L.userData.s*(Math.sin(M*7)*.2+.1)}),t.chit.emissive.setHex(A?3801104:0),t.chit.emissiveIntensity=A?.6+Math.sin(M*8)*.3:0,t.eye.color=je(A?16738858:16720952,1.1+Math.sin(M*6)*.15)}},e}function nM(n){let e=new st,t=Zc(n),i=new Xe({color:je(16747050,1.3),toneMapped:!1});e.scale.setScalar(1.6);let r=new k(new tt(3.3,16,12),t.chit);r.scale.set(1.05,.78,1.7),e.add(r);let s=new st;s.position.set(0,-1.2,-2);let a=new k(new tt(2.8,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2),t.chit);a.scale.set(1,.7,1.8),a.position.z=2.5,s.add(a),e.add(s);let o=new k(new tt(1.5,12,8),i);o.position.set(0,-.8,3.4),e.add(o);for(let c of[-1,1]){let u=new k(new tt(.7,10,8),new Xe({color:je(16769354,1.2),toneMapped:!1}));u.position.set(c*1.9,1.3,3.2),u.scale.set(1,.55,1),e.add(u);for(let d=0;d<3;d++)e.add(sf(new N(c*1.5,2,-1-d*1.4),new N(c*(3+d),4+d*.5,-2.5-d*1.6),new N(c*(2.4+d*.8),5.5+d*.3,-5.5-d*1.8),.32,t.bone));for(let d=0;d<2;d++){let m=new k(new qn(.22,1.3,6),t.bone);m.position.set(c*(.9+d*.7),-.9,5.2-d*.7),m.rotation.x=Math.PI,e.add(m)}}let l=new st;St.add(l);let h=[];for(let c=0;c<18;c++){let u=3.6-c*.14,d=new k(new tt(u,12,9),c%2?t.chit:t.dark);d.scale.set(1,.85,1.1);let m=new k(new qn(u*.3,u*1.2,5),t.bone);m.position.y=u*.95,d.add(m),l.add(d),h.push(d)}let f=new k(new qn(.9,4,7),t.bone);return l.add(f),e.userData={body:l,upd(c,u){s.rotation.x=.15+(c.breath>0?.55:Math.sin(u*3)*.08),o.scale.setScalar(c.breath>0?1.3+Math.sin(u*30)*.2:.6),l.visible=e.visible;let d=c.trail||[];h.forEach((m,x)=>{let g=d[Math.min(d.length-1,(x+1)*4)]||[c.x,c.y,c.z],p=x+1;m.position.set(g[0]+Math.sin(u*1.6-x*.55)*p*.45,-g[1]-p*.3+Math.sin(u*2-x*.4)*.8,-(g[2]+5+p*2.7)),m.rotation.y=Math.sin(u*2-x*.4)*.3});{let m=d[Math.min(d.length-1,76)]||[c.x,c.y,c.z];f.position.set(m[0]+Math.sin(u*1.6-18*.55)*19*.45,-m[1]-19*.3,-(m[2]+5+19*2.7)),f.rotation.x=-Math.PI/2}t.chit.emissive.setHex(c.phase===3?4198400:0),t.chit.emissiveIntensity=c.phase===3?.5+Math.sin(u*8)*.25:0}},e}function iM(n){let e=new st,t=Zc(n),i=new nt({color:n,emissive:n,emissiveIntensity:.12,transparent:!0,opacity:.78,roughness:.25,metalness:.1,side:ln}),r=new k(new tt(7,26,14,0,Math.PI*2,0,Math.PI*.56),i);r.position.y=1,e.add(r);let s=new Xe({color:je(8386303,1.2),toneMapped:!1}),a=new k(new jn(3,1),new nt({color:16736208,emissive:12591242,emissiveIntensity:.45,roughness:.5,flatShading:!0}));a.position.y=2.6,e.add(a);let o=[];for(let f=0;f<16;f++){let c=f/16*Math.PI*2,u=new k(new tt(.38,8,6),s);u.position.set(Math.cos(c)*6.3,-1.2,Math.sin(c)*6.3),e.add(u),o.push(u)}let l=[],h=new nt({color:n,emissive:6953610,emissiveIntensity:.35,roughness:.4,transparent:!0,opacity:.9});for(let f=0;f<12;f++){let c=f/12*Math.PI*2,u=[];for(let d=0;d<14;d++){let m=new k(ze("medT"+(d>>2),()=>new tt(.42-(d>>2)*.07,7,5)),h);e.add(m),u.push(m)}l.push({a:c,r:5.8,ch:u,thick:0})}for(let f=0;f<4;f++){let c=f/4*Math.PI*2+.4,u=[];for(let d=0;d<10;d++){let m=new k(ze("medA"+(d>>2),()=>new tt(1-(d>>2)*.2,9,7)),t.flesh);e.add(m),u.push(m)}l.push({a:c,r:1.6,ch:u,thick:1})}return e.userData={upd(f,c){let u=Math.sin(c*(f.phase===3?5:2.8));r.scale.set(1-u*.06,1+u*.1,1-u*.06),a.rotation.y=c*.6,i.emissiveIntensity=(f.zap>0?.5:.12)+(f.phase===3?.15:0),o.forEach((d,m)=>d.scale.setScalar(.8+.4*Math.sin(c*6+m)));for(let d of l)d.ch.forEach((m,x)=>{let g=Math.sin(c*2.2-x*.45+d.a*3)*x*(d.thick?.12:.2);m.position.set(Math.cos(d.a)*d.r*(1-u*.05)+Math.cos(d.a+1.57)*g,-1.6-x*(d.thick?1.3:1.05),Math.sin(d.a)*d.r+Math.sin(d.a+1.57)*g+(f.charging?x*.6:0))})}},e}function sM(n){let e=new st,t=Zc(n),i=new k(new jn(6.2,2),t.flesh);i.position.z=-3.5,i.scale.set(1.1,1,.9),e.add(i);let r=new nt({color:15327954,roughness:.25,metalness:.05,emissive:2759184,emissiveIntensity:.2}),s=new k(new tt(5,28,18),r);e.add(s);let a=new Xe({color:je(n,1.15),toneMapped:!1}),o=new k(new Ea(2.4,32),a);o.position.z=5.02;let l=new k(new Ea(1.15,24),new Xe({color:0}));l.position.z=.02,o.add(l),e.add(o);let h=m=>{let x=new st,g=new k(new tt(5.35,22,12,0,Math.PI*2,m?0:Math.PI/2,Math.PI/2),t.chit);return g.rotation.x=m?-Math.PI/2:Math.PI/2,x.add(g),e.add(x),x},f=h(!0),c=h(!1),u=new st;e.add(u);let d=[];for(let m=0;m<8;m++){let x=m/8*Math.PI*2,g=new N(Math.cos(x)*10,Math.sin(x)*10,-1);u.add(nf(new N(Math.cos(x)*4.5,Math.sin(x)*4.5,-3),g,.6,.3,t.flesh));let p=new k(new tt(1.15,14,10),r);p.position.copy(g);let _=new k(new tt(.5,10,8),t.eye);_.position.z=1,_.scale.z=.4,p.add(_),u.add(p),d.push(p)}return e.userData={upd(m,x){let g=m.shut>0?1:0;m.lidA=(m.lidA||0)+(g-(m.lidA||0))*.15;let p=m.lidA;f.rotation.x=-1.35+p*1.35,c.rotation.x=1.35-p*1.35,u.rotation.z=x*.3,d.forEach((_,y)=>{_.rotation.y=Math.sin(x*2+y)*.3,_.scale.setScalar(1+Math.sin(x*4+y)*.08)}),o.position.x=De((I.x-m.x)*.06,-1.6,1.6),o.position.y=De((m.y-I.y)*.06,-1.4,1.4),o.scale.setScalar(m.sweep>0?.7:1),a.color=je(m.phase===3?16724804:n,1.1+(m.sweep>0?.5:0)),i.rotation.y=Math.sin(x*.7)*.1}},e}var rM=[null,tM,nM,iM,sM];function aM(n,e){let t=n+":"+e;li[t]||(li[t]=rM[n](e),St.add(li[t]));for(let i in li)i!==t&&(li[i].visible=!1,li[i].userData.body&&(li[i].userData.body.visible=!1));return li[t]}function om(){for(let n in li)li[n].visible=!1,li[n].userData.body&&(li[n].userData.body.visible=!1)}function oM(){V.gbomb=V.gbomb||new nt({color:2762288,roughness:.4,metalness:.7,flatShading:!0});let n=new st,e=new k(ze("gbomb",()=>new jn(1,1)),V.gbomb);n.add(e);for(let i=0;i<8;i++){let r=new k(ze("gbombk",()=>new qn(.22,.8,6)),V.gbomb);lt.set(Math.cos(i*2.4),Math.sin(i*1.7),Math.sin(i*2.4)).normalize(),r.position.copy(lt).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new N(0,1,0),lt),n.add(r)}let t=Pt(16724804,3.2,.9);return n.add(t),n.userData.blink=t,n}function lM(){let n=new st,e=V.raptorDark,t=new k(ze("carh",()=>new Vt(4,2.2,22)),e);n.add(t);let i=new k(ze("card",()=>new Vt(7,.5,14)),e);i.position.y=1.2,n.add(i);let r=new k(ze("carb",()=>new Vt(2,2.4,3)),e);r.position.set(0,2.6,-4),n.add(r);let s=new k(ze("carn",()=>new qn(2,5,6)),e);s.rotation.x=Math.PI/2,s.position.z=13.5,n.add(s);for(let o of[-1.2,1.2]){let l=Pt(16742954,2.4,.45);l.position.set(o,0,-11.5),n.add(l)}let a=new k(ze("carbay",()=>new Vt(3,.3,6)),V.orange);return a.position.set(0,-1.15,2),n.add(a),n}function cM(){V.cargo=V.cargo||new nt({color:9071146,roughness:.6,metalness:.5});let n=new st,e=new k(ze("cargo",()=>new Vt(4,3,4)),V.cargo);n.add(e);for(let i of[-1.1,1.1]){let r=new k(ze("cargob",()=>new Vt(4.15,.3,4.15)),V.raptorDark);r.position.y=i,n.add(r)}let t=Pt(16765498,2,.3);return t.position.y=1.9,n.add(t),n}function hM(n){V.wreck=V.wreck||new nt({color:10989762,emissive:3817552,emissiveIntensity:.45,roughness:.5,metalness:.55,flatShading:!0});let e=new st,t=V.wreck,i=new k(ze("wrk1",()=>new Vt(1.6,.4,2.6)),t);e.add(i);let r=new k(ze("wrk2",()=>new Vt(2.2,.15,1)),t);r.position.set(.9,.2,.4),r.rotation.set(.3,.5,.4),e.add(r);let s=new k(ze("wrk3",()=>new hn(.3,.4,1.6,7)),t);s.position.set(-.6,-.3,-.8),s.rotation.set(1.2,0,.5),e.add(s);let a=Pt(Pe()<.5?16734778:5953791,1.2,.5);return a.position.set(.7,.3,1.2),e.add(a),e.scale.setScalar(n*.75),e}function uM(){V.jelly=V.jelly||new nt({color:13134847,emissive:5905034,emissiveIntensity:.35,transparent:!0,opacity:.8,roughness:.3});let n=new st,e=new k(ze("jbell",()=>new tt(1,14,8,0,Math.PI*2,0,Math.PI*.55)),V.jelly);n.add(e);for(let t=0;t<5;t++){let i=t/5*Math.PI*2,r=new k(ze("jten",()=>new hn(.06,.02,1.6,5)),V.jelly);r.position.set(Math.cos(i)*.55,-.8,Math.sin(i)*.55),n.add(r)}return n}function fM(){let n=new st,e=V.raptorDark,t=new k(ze("sentr",()=>new Wt(4.2,.5,10,48)),e);n.add(t);let i=new k(ze("sentr2",()=>new Wt(5.6,.16,6,64)),e);n.add(i);for(let l=0;l<6;l++){let h=l/6*Math.PI*2,f=new k(ze("sents",()=>new Vt(.35,1.6,.35)),e);f.position.set(Math.cos(h)*2.6,Math.sin(h)*2.6,0),f.rotation.z=h+Math.PI/2,n.add(f)}let r=new k(ze("senth",()=>new tt(1.6,16,12)),e);n.add(r);let s=new k(ze("sentb",()=>new hn(.55,.8,4.5,12)),e);s.rotation.x=Math.PI/2,s.position.z=2.6,n.add(s);let a=new k(ze("sentc",()=>new tt(.7,12,10)),V.orange);a.position.z=4.9,n.add(a);let o=Pt(16742938,5,.2);return o.position.z=5,n.add(o),n.scale.setScalar(1.6),n.userData={ring:t,ring2:i,core:a,glow:o},n}function dM(){let n=new st,e=new k(ze("turret",()=>new ic(1.9,0)),V.raptorDark);n.add(e);let t=new k(ze("turretr",()=>new Wt(2.4,.25,8,32)),V.raptorDark);n.add(t),n.userData.ring=t;for(let r=0;r<3;r++){let s=r/3*Math.PI*2,a=new k(ze("turretb",()=>new hn(.22,.3,2.2,8)),V.raptorDark);a.rotation.x=Math.PI/2,a.position.set(Math.cos(s)*.8,Math.sin(s)*.8,1.9),n.add(a)}let i=new k(ze("turrete",()=>new tt(.55,12,8)),V.red);return i.position.z=1.6,n.add(i),n}function pM(){let n=new st,e=new Xe({color:je(16724804,1.6),transparent:!0,opacity:.3,toneMapped:!1,depthWrite:!1,blending:Wn}),t=new k(ze("lbeamc",()=>new hn(.5,.5,1,10,1,!0)),e);n.add(t);let i=Pt(16724804,2.5,.8);n.add(i);let r=new k(ze("lbeamm",()=>new gs(.85,1.05,40)),new Xe({color:je(16724804,1.5),transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1,side:ln})),s=new k(ze("lbeamx",()=>new ps(.12,1.6)),r.material);r.add(s);let a=s.clone();return a.rotation.z=Math.PI/2,r.add(a),n.add(r),n.userData={beam:t,emit:i,mark:r},n}var Ys=null;function mM(){let n=new st,e=new k(new tt(1.5,20,14),new Xe({color:0}));n.add(e);let t=new k(new Wt(2.6,.45,10,48),new Xe({color:je(16747050,1.3),toneMapped:!1,transparent:!0,opacity:.85}));n.add(t);let i=new k(new Wt(3.8,.18,8,48),new Xe({color:je(11824127,1.2),toneMapped:!1,transparent:!0,opacity:.6}));return n.add(i),n.add(Pt(9063423,9,.35)),n.userData={disk:t,disk2:i},St.add(n),n}function Do(){if(!St)return;mn&&St.remove(mn);let n=xe.p.shipSel,e=xe.p.ships[n],t=Xo(n);mn=Ym(n,t.tier,e.parts,Oa[xe.p.paint][1],Fo[xe.p.trail][1]),St.add(mn)}var Rr,To,Ks,Js,js,bi,Qs,mn,Wu,_s,$s,Am=[],Ia,Bc,vf=!1,rf=2500;function gM(){ys=new ao({canvas:Oc,antialias:!0,powerPreference:"high-performance"}),ys.toneMapping=vo,ys.toneMappingExposure=1.05,ys.outputColorSpace=on,St=new va,St.fog=new ql(658210,70,Re+40),Jn=new Nn(80,1,.1,3e3);let n=new xa(ys);St.environment=n.fromScene(new Mc,.04).texture,Sm=G1(),Gu=V1(),q1(),$1(),js=new k(new tt(1500,48,24),new Xe({map:(Fc[0]={sky:bm(Io[0]),planet:Tm(Io[0])}).sky,side:Mn,fog:!1,toneMapped:!1})),St.add(js);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){lt.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([lt.x,lt.y,lt.z],c*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],c*3)}let i=new kt;i.setAttribute("position",new Ht(e,3)),i.setAttribute("color",new Ht(t,3)),St.add(new ho(i,new _a({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:Gu,transparent:!0,depthWrite:!1,fog:!1,blending:Wn}))),bi=new st;let r=Qu=new k(new tt(260,64,32),new nt({map:Fc[0].planet,roughness:.9,metalness:0,fog:!1}));bi.add(r);let s=wm=Pt(4892927,640,.55);s.material.fog=!1,bi.add(s),bi.position.set(-420,-320,-1050),St.add(bi),Qs=Pt(16769712,420,.9),Qs.material.fog=!1,Qs.position.set(700,520,-1300),St.add(Qs),ju=new oc(9087231,1706786,.55),St.add(ju);let a=new Ta(16773340,1.9);a.position.set(30,40,20),St.add(a);let o=new Ta(6258175,1.6);o.position.set(-30,10,-60),St.add(o),Tc=new Ta(16763024,1.1),Tc.position.set(700,520,-1300),St.add(Tc),Ia=new Sr(16752704,0,60,1.6),St.add(Ia),Bc=new Sr(16728016,3,10,2),St.add(Bc),ki=new st,St.add(ki),Do(),Rr=new k(new Ea(1.2,32),new Xe({color:0,transparent:!0,opacity:.45,depthWrite:!1})),Rr.rotation.x=-Math.PI/2,St.add(Rr),Js=new st;{let c=new k(new Ni(.55,1),V.hullDark);c.scale.set(1,.6,1.4),Js.add(c);let u=new k(new tt(.18,10,8),V.cyan);u.position.z=-.6,Js.add(u),Js.add(Pt(2289919,1.6,.7))}St.add(Js),_s=new kt,_s.setAttribute("position",new Ht(new Float32Array(rf*3),3).setUsage(fc)),_s.setAttribute("color",new Ht(new Float32Array(rf*3),3).setUsage(fc)),Wu=new ho(_s,new _a({size:.9,map:Gu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Wn,toneMapped:!1})),Wu.frustumCulled=!1,St.add(Wu);let l=new Float32Array(260*6),h=new kt;h.setAttribute("position",new Ht(l,3).setUsage(fc)),$s=new Jl(h,new co({color:je(10475775,1.2),transparent:!0,opacity:.35,blending:Wn,depthWrite:!1,toneMapped:!1})),$s.frustumCulled=!1,$s.userData.p=[];for(let c=0;c<260;c++)$s.userData.p.push([T(-40,40),T(-40,40),T(0,Re)]);St.add($s);let f=As(256,256,(c,u)=>{c.fillStyle="#000",c.fillRect(0,0,u,u),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,u-2,u-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(u/2,0),c.lineTo(u/2,u),c.moveTo(0,u/2),c.lineTo(u,u/2),c.stroke()});f.wrapS=f.wrapT=yr,f.repeat.set(15,40),To=new k(new ps(90,240),new nt({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),To.rotation.x=-Math.PI/2,To.position.set(0,wo-.02,-90),St.add(To),Ks=new k(new ps(90,240),new Xe({map:f,color:je(4245759,.55),transparent:!0,opacity:.55,blending:Wn,depthWrite:!1,toneMapped:!1})),Ks.rotation.x=-Math.PI/2,Ks.position.set(0,wo,-90),St.add(Ks);for(let c of[-1,1]){let u=new k(new ps(Re+60,30),V.wall);u.rotation.y=Math.PI/2,u.position.set(c*(q+5),10,-Re/2+20),u.visible=!1,St.add(u),Am.push(u)}Ar=new xc(ys),Ar.addPass(new vc(St,Jn)),zc=new Aa(new he(256,256),.8,.45,.9),Ar.addPass(zc),Ar.addPass(new _c),X1(),vf=!0,Lo=0,_f()}function _f(){if(!ys)return;let n=parseFloat(Oc.style.width),e=parseFloat(Oc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*bo;ys.setPixelRatio(t),ys.setSize(n,e,!1),Ar.setPixelRatio(t),Ar.setSize(n,e),zc.resolution.set(n*t/2,e*t/2);let i=n/e,r=De(9.5/21/i,Math.tan(_o.degToRad(28)),Math.tan(_o.degToRad(40)));Jn.aspect=i,Jn.fov=_o.radToDeg(2*Math.atan(r)),Jn.updateProjectionMatrix()}function Eo(n,e,t){if(!Jn||(lt.set(n,-e,-t).project(Jn),lt.z>1||lt.z<-1))return null;let i=Math.max(1,t+wr),r=me/(2*Math.tan(_o.degToRad(Jn.fov/2))*i);return[(lt.x*.5+.5)*D,(-lt.y*.5+.5)*me,r]}var Ac=0,lm={};function ze(n,e){return lm[n]||(lm[n]=e())}function yM(){let n=new st;V.mineBody=V.mineBody||new nt({color:3158845,metalness:.85,roughness:.3}),V.mineLight=V.mineLight||new Xe({color:je(16722490,2.4),toneMapped:!1}),n.add(new k(ze("mineS",()=>new jn(.85,1)),V.mineBody));let e=ze("mineP",()=>new qn(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new k(e,V.mineBody);lt.set(...r).normalize(),s.position.copy(lt).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new N(0,1,0),lt),n.add(s)}let t=new k(ze("mineL",()=>new tt(.28,10,8)),V.mineLight);t.position.set(0,.7,.45),n.add(t);let i=Pt(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function xM(){let n=new st;V.cellMat=V.cellMat||new nt({color:3800968,emissive:1743440,emissiveIntensity:.5,roughness:.35,metalness:.2});let e=new k(ze("cellO",()=>new Ni(.8,0)),V.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(Pt(3800968,2.2,.16)),n.userData.spin=e,n}function vM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"&&n.wreck)e=hM(n.r);else if(n.type==="mine"&&n.jelly)e=uM();else if(n.type==="rock"||n.type==="core"){let t=tf[Math.abs(Math.round(n.r*977+(n.x||0)*13))%tf.length];if(e=new k(t,n.type==="core"?V.core:n.comet?V.ice=V.ice||new nt({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?V.lava:V.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=Pt(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=J1(n.elite,n.v|0),e.scale.setScalar(n.elite?1.5:n.bomber?2:n.drone?.8:1.15)):n.type==="ring"?e=K1(n.r):n.type==="pow"?(n.pk||(n.pk=Im()),e=j1(n.pk)):n.type==="mine"?e=yM():n.type==="cell"?e=xM():n.type==="gate"?e=Q1(n):n.type==="gbomb"?e=oM():n.type==="turret"?e=dM():n.type==="sentinel"?e=fM():n.type==="carrier"?e=lM():n.type==="cargo"?e=cM():n.type==="lbeam"&&(e=pM());if(e.userData.o=n,ki.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"&&n.type!=="lbeam"&&n.type!=="sentinel"&&n.type!=="carrier"){let t=new k(ze("ring",()=>new gs(.92,1,64)),V.ringFx.clone());t.material.color=je(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"||n.type==="gbomb"?16722490:n.type==="fighter"?16731498:16751150,1.4),ki.add(t),n.ringM=t}return e}function cm(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new k(ze("elaser",()=>new Ki(.12,2.6,4,6)),V.orange),t.add(Pt(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new k(ze("ebeam",()=>new Ki(.1,3.6,4,6)),V.purpleGlow),t.add(Pt(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new st;let i=new k(ze("emis",()=>new hn(.16,.2,1.4,10)),V.raptorDark);t.add(i);let r=new k(ze("emistip",()=>new qn(.17,.5,10)),V.red);r.position.y=.95,t.add(r);let s=Pt(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new k(ze("eplasma",()=>new Wt(.55,.16,8,24)),V.green),t.add(Pt(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){V.spore=V.spore||new nt({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new st;let i=new k(ze("spore",()=>new jn(.55,1)),V.spore);t.add(i);for(let r=0;r<6;r++){let s=new k(ze("sporek",()=>new qn(.14,.5,5)),V.spore);lt.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(lt).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new N(0,1,0),lt),t.add(s)}t.userData.tumble=1}else if(e&&n.kind==="shard")V.shard=V.shard||new nt({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new k(ze("shard",()=>new Ni(.45,0)),V.shard),t.scale.set(1,3,1),t.userData.orient=1;else if(e&&n.kind==="shell")V.shell=V.shell||new Xe({color:je(16765066,1.6),toneMapped:!1}),t=new k(ze("shell",()=>new Ki(.32,1.8,4,10)),V.shell),t.add(Pt(16742938,3.2,.75)),t.userData.orient=1;else if(e&&n.kind==="ion"){V.ion=V.ion||new Xe({color:je(10124287,1.3),toneMapped:!1}),t=new k(ze("ion",()=>new jn(1.1,2)),V.ion);let i=new k(ze("ionr",()=>new Wt(1.5,.1,8,36)),V.cyan);t.add(i),t.add(Pt(8350719,5,.7)),t.userData.tumble=1}else if(e&&n.kind==="acid")V.acid=V.acid||new Xe({color:je(11992891,1.3),toneMapped:!1}),t=new k(ze("acid",()=>new tt(.5,10,8)),V.acid),t.scale.set(1,1,1.8),t.add(Pt(10288938,2.2,.55)),t.userData.orient=1;else if(e&&n.kind==="fire")V.fireb=V.fireb||new Xe({color:je(16742938,1.5),toneMapped:!1}),t=new k(ze("fireb",()=>new jn(.6,1)),V.fireb),t.add(Pt(16734746,3,.7)),t.userData.tumble=1;else if(e&&n.kind==="zap")V.zap=V.zap||new Xe({color:je(8386303,1.6),toneMapped:!1}),t=new k(ze("zap",()=>new Ni(.5,0)),V.zap),t.add(Pt(6285567,2.6,.7)),t.userData.tumble=1;else if(e&&n.kind==="void"){V.voidb=V.voidb||new Xe({color:1310751}),t=new k(ze("voidb",()=>new tt(1.1,16,12)),V.voidb);let i=new k(ze("voidr",()=>new Wt(1.45,.14,8,32)),V.purpleGlow);t.add(i),t.add(Pt(11553791,4.5,.8)),t.userData.tumble=1}if(t){let i=new k(ze("ring",()=>new gs(.92,1,64)),V.ringFx.clone());return i.material.color=je(16747050,1.4),ki.add(i),n.ringM=i,ki.add(t),n.mesh=t,t}if(e){V.orb=V.orb||new Xe({color:je(16724821,1.15),toneMapped:!1}),t=new k(ze("eshot",()=>new tt(.55,14,10)),V.orb),t.add(Pt(16724821,1.9,.35));let i=new k(ze("ring",()=>new gs(.92,1,64)),V.ringFx.clone());i.material.color=je(16724821,1.4),ki.add(i),n.ringM=i}else n.target?(t=new k(ze("missile",()=>new Ki(.14,.9,4,8)),V.cyan),t.add(Pt(2289919,2.2,.9))):t=new k(ze("bolt",()=>new Ki(.07,1.6,4,6)),n.mult?V.yellow:V.cyan);return t.rotation.x=Math.PI/2,ki.add(t),n.mesh=t,t}function So(n){n&&(n.userData.f=Ac)}function _M(n){if(!vf)return;Ac++;let e=_e===ir||_e===Ba||_e===qo,t=_e!==zn&&!e;if(_e===zn||e)Zs+=(0-Zs)*.05,Ku=0,Jn.position.set(Zs,10.5,20),Jn.lookAt(0,-2,-38);else{let c=-(I.y*.5+-1),u=-I.zs;Jn.position.set(Zs,c+10,u+16),Jn.lookAt(Zs*.9,c+8,u-30),Ir||Jn.rotateZ(Ku)}tr>0&&!Ir&&(Jn.position.x+=T(-.35,.35),Jn.position.y+=T(-.35,.35)),am(_e===zn||e?0:(ti&&R&&R.lv?Math.floor((R.lv-1)/5):tn)%5),bn.blackhole&&bn.blackhole.visible&&(bn.blackhole.userData.disk.rotation.z+=n*.15),bn.station&&bn.station.visible&&(bn.station.rotation.z+=n*.03),js.rotation.y+=n*.004,js.rotation.x=.25,bi.rotation.y+=n*.01,bi.children[0].rotation.y+=n*.02;let i=_e===zn&&Cs==="3d"||_e===Vo||_e===Rt||_e===Pn||_e===Fa&&Ei;if(mn.visible=i&&!(Ts>0&&Math.floor(Ts*12)%2),_e===zn)mn.position.set(0,12.6,5),mn.rotation.set(.35,ie*.6,Math.sin(ie*.8)*.15),mn.scale.setScalar(.9);else{let c=I.roll>0?(1-I.roll/.6)*Math.PI*2:0;mn.scale.setScalar(.82),mn.position.set(I.x,-I.y,-I.zs),mn.rotation.set(-.05-(I.tz-I.zs)*.03,-I.bank*.25,-I.bank*2.2+c)}for(let c of mn.userData.flames){let u=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(ie*50+c.id)*.1+(_e===Rt?.12:0));c.scale.set(u,u,1)}{let c=mn.userData.shield.material.uniforms;c.time.value=ie,c.opacity.value=I.roll>0?.8:Oo>0?.45+Math.sin(ie*6)*.1:Ts>0?.35*(1+Math.sin(ie*30)):0}XE(n),Js.visible=_e!==zn&&i&&ut(14)>0,Js.position.set(I.x+3.4,-I.y+1.4+Math.sin(ie*3)*.3,-I.zs+.5),Js.rotation.z=ie*2,Rr.visible=mn.visible&&_e!==zn,Rr.position.set(I.x,wo+.03,-I.zs);{let c=(Ie-I.y)/(Ie-be);Rr.scale.set(1.3-c*.5,1-c*.35,1),Rr.material.opacity=.5-c*.3}Bc.position.set(mn.position.x,mn.position.y,mn.position.z+2.4),Bc.intensity=i?1.2:0,Ks.material.map.offset.y=(Ks.material.map.offset.y+n*(t?Gt:6)/6)%1,Ks.material.color=je(R&&t?new Ge(R.col).getHex():4245759,.55),Ks.position.x=To.position.x=Zs*.5;{let c=t&&R&&(R.kind==="nebula"||R.mix==="fog");if(St.fog.near=c?4:70,St.fog.far=c?46:Re+40,c){St.fog.color.set(460303),js.material.color.setScalar(.18),bi.visible=!1,Qs.visible=!1;for(let u in bn)bn[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,js.material.color.setScalar(1);let u=Lo;Lo=-1,am(u)}}for(let c of Am)c.visible=t&&R&&R.kind==="trench",c.material.map.offset.y=ie*Gt/18%1;for(let c of le){let u=vM(c);if(So(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.type==="gate"?c.z>I.zs-1.5:c.z>I.zs-.8,c.type==="rock"||c.type==="core")u.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=ie*3),lt.set(I.x+(c.arrived?0:(c.x-I.x)*.5),-I.y,-I.zs),u.lookAt(lt),u.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")u.rotation.z=c.az||0;else if(c.type==="pow")u.userData.spin[0].rotation.y=ie*2,u.userData.spin[1].rotation.x=ie*1.5;else if(c.type==="carrier")u.rotation.set(0,c.vx>0?Math.PI/2:-Math.PI/2,Math.sin(ie*.5)*.04);else if(c.type==="cargo")u.rotation.set(c.ax||0,(c.ay||0)+ie*.3,0);else if(c.type==="mine"&&c.jelly){u.rotation.set(0,ie*.6+c.ph,0);let d=1+Math.sin(ie*4+c.ph)*.1;u.scale.set(1.1*(2-d),1.1*d,1.1*(2-d))}else if(c.type==="mine")u.rotation.set(ie*.7+c.ph,ie*.5,0),u.userData.blink.material.opacity=Math.sin(ie*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")u.userData.spin.rotation.y=ie*2.5;else if(c.type==="gate"&&c.slide){let d=(c.gap[0]+c.gap[2])/2;u.position.x=d-(c.gx0==null?c.gx0=d:c.gx0)}if(c.type==="gbomb")u.rotation.set(ie*1.3,ie,0),u.userData.blink.material.opacity=c.fuse!=null?Math.sin(ie*(8+(2.4-c.fuse)*14))>0?1:.1:.45;else if(c.type==="turret")lt.set(I.x,-I.y,-I.zs),u.lookAt(lt),u.userData.ring.rotation.z=ie*2;else if(c.type==="sentinel"){lt.set(I.x,-I.y,-I.zs),u.lookAt(lt);let d=u.userData,m=c.charge||0;d.ring.rotation.z=ie*(.6+m*4),d.ring2.rotation.z=-ie*.4,d.core.scale.setScalar(.6+m*.7),d.glow.material.opacity=.15+m*.85,d.glow.scale.setScalar(3+m*6)}else if(c.type==="lbeam"){let d=c.t>c.warn,m=u.userData,x=c.zt==null?I.zs:c.zt,g=(c.ez-(x-3))/Math.max(1,c.ez-x),p=new N(c.ex,-c.ey,-c.ez),_=new N(c.ex+(c.tx-c.ex)*g,-(c.ey+(c.ty-c.ey)*g),-(x-3)),y=_.clone().sub(p),M=y.length();u.position.set(0,0,0),u.rotation.set(0,0,0),u.visible=!0,m.beam.position.copy(p).addScaledVector(y,.5),m.beam.quaternion.setFromUnitVectors(new N(0,1,0),y.normalize());let P=d?.42:.07;m.beam.scale.set(P,M,P),m.beam.material.opacity=d?.95:Math.sin(ie*22)>0?.55:.15,m.emit.position.copy(p),m.emit.material.opacity=d?1:.5+.5*Math.sin(ie*20),m.emit.scale.setScalar(d?4:2.5),m.mark.position.set(c.tx,-c.ty,-x);let A=d?1:.85+.2*Math.sin(ie*14);m.mark.scale.set(A,A,A),m.mark.material.opacity=d?.9:.6}if(c.ringM){So(c.ringM);let d=De(1-c.z/70,0,1),m=c.type==="pow"||c.type==="cell",x=Math.hypot(c.x-I.x,c.y-I.y)<(c.r||1)+2.2,g=c.z-I.zs;c.ringM.visible=c.type!=="ring"&&g>-1&&g<30&&(m||x),c.ringM.position.set(c.x,wo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let p=(c.r||1)*1.1;c.ringM.scale.set(p,p,1),c.ringM.material.opacity=m?.28:.5+.4*Math.sin(ie*14)}if(c.type==="ring"&&c.mesh){let d=Math.abs(c.x-I.x),m=d<c.r-.2&&c.z<40;c.mesh.children[1].material=m?V.green:V.yellow}}for(let c of Sn){let u=cm(c,!1);So(u),u.position.set(c.x,-c.y,-c.z),c.target&&(lt.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),u.quaternion.setFromUnitVectors(new N(0,1,0),lt))}for(let c of Ti){let u=cm(c,!0);if(So(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.z>I.zs-.8,u.userData.orient&&(lt.set(c.vx,-c.vy,-c.vz).normalize(),u.quaternion.setFromUnitVectors(new N(0,1,0),lt)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=ie*9),u.userData.tumble&&u.rotation.set(ie*3,ie*2,0),c.ringM){So(c.ringM);let d=De(1-c.z/60,0,1);c.ringM.visible=c.z>I.zs-1&&c.z<I.zs+30&&Math.hypot(c.x-I.x,c.y-I.y)<2.5,c.ringM.position.set(c.x,wo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*d+.2}}if(Ee){Qn||(Qn=eM(),St.add(Qn)),Qn.visible=!0,Qn.scale.setScalar(1.05),Qn.position.set(Ee.x,-Ee.y,-Ee.z),Qn.rotation.set(Math.sin(Ee.t*.7)*.12,Math.sin(Ee.t*.5)*.25,Math.sin(Ee.t*.4)*.08);let c=Fi.attributes.position,u=Ee.t,d=Ee.phase===3?.16:.1,m=Ee.variant===1;for(let x=0;x<c.count;x++){let g=wc[x*3],p=wc[x*3+1],_=wc[x*3+2],y=m?1+.32*Math.pow(Math.abs(Math.sin(g*1.1)*Math.sin(p*1.3)*Math.sin(_*.9+u*.6)),.6):1+d*Math.sin(g*.55+u*2.2)*Math.sin(p*.6+u*1.7)+.05*Math.sin(_*1.3+u*4);c.setXYZ(x,g*y,p*y*.9,_*y)}c.needsUpdate=!0,Ac%3===0&&Fi.computeVertexNormals(),V.blob.color.set(Ee.variant===1?Ee.phase===2?4080214:Ee.phase===3?10103910:4927390:Ee.phase===2?7307142:Ee.phase===3?14239546:3134315),V.blob.roughness=Ee.variant===1?.38:.5,V.blob.metalness=Ee.variant===1?.35:.05,V.blob.emissiveIntensity=(Ee.phase===3?.22+Math.sin(u*8)*.08:Ee.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(Ee.variant?.5:1),V.blob.envMapIntensity=Ee.variant?.12:.25,V.blob.clearcoat=Ee.variant?.3:.6,Qn.userData.tentG.visible=!Ee.variant,Ee.tent&&Qn.userData.tent.forEach((x,g)=>{let p=Ee.tent[g];x.forEach((_,y)=>{let M=p.pts[y];M&&_.position.set(M[0],-M[1],-M[2]),_.material=p.state===1||p.state===2?V.tentacleHot:V.tentacle})});for(let x of Qn.userData.pupils){let g=x.position.x>0?1:-1;x.position.set(g*3+De((I.x-Ee.x)*.05,-.6,.6),2+De((Ee.y-I.y)*.05,-.6,.6),8.4)}if(Ee.variant){Qn.visible=!1;let x=aM(Ee.variant,R.tint||3808586);x.visible=!0,x.position.set(Ee.x,-Ee.y,-Ee.z),x.rotation.set(Math.sin(Ee.t*.7)*.08,Math.sin(Ee.t*.5)*.18,Math.sin(Ee.t*.4)*.06),x.userData.upd(Ee,Ee.t)}else om()}else Qn&&(Qn.visible=!1,Qn.userData.tentG.visible=!1),om();t&&R&&(R.kind==="gravity"||R.holeOn)&&R.hole?(Ys=Ys||mM(),Ys.visible=!0,Ys.position.set(R.hole.x,-R.hole.y,-I.zs-6),Ys.userData.disk.rotation.set(1.1,0,ie*2),Ys.userData.disk2.rotation.set(1.2,.3,-ie*1.3)):Ys&&(Ys.visible=!1);let r=_s.attributes.position.array,s=_s.attributes.color.array,a=0,o=new Ge;for(let c of ui){if(a>=rf)break;let u=1-c.t/c.life;r[a*3]=c.x,r[a*3+1]=-c.y,r[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*u),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}_s.setDrawRange(0,a),_s.attributes.position.needsUpdate=!0,_s.attributes.color.needsUpdate=!0;let l=$s.geometry.attributes.position.array,h=t&&_e!==Pn?Gt*1.4:8,f=t?2+Gt*.12:.6;$s.userData.p.forEach((c,u)=>{_e!==Pn&&(c[2]-=h*n),c[2]<-wr+1&&(c[2]+=Re+wr,c[0]=T(-40,40),c[1]=T(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],u*6)}),$s.geometry.attributes.position.needsUpdate=!0,Ia.intensity=Math.max(0,Ia.intensity-n*160);for(let c=ki.children.length-1;c>=0;c--){let u=ki.children[c];u.userData.f!==Ac&&ki.remove(u)}Ar.render(n)}function MM(n,e,t,i){Ia.position.set(n,-e,-t),Ia.intensity=i?260:120}function ne(n,e,t,i,r,s,a,o,l){if(U.globalAlpha=o==null?1:o,U.font=`${a||"bold"} ${i}px ${$u}`,U.textAlign=s||"center",U.textBaseline="middle",l){let h=U.measureText(n).width;h>l&&(i=Math.max(i*.62,i*l/h),U.font=`${a||"bold"} ${i}px ${$u}`)}U.lineJoin="round",U.strokeStyle="rgba(0,0,0,.75)",U.lineWidth=Math.max(1.5,i*.2),U.strokeText(n,e,t,l||void 0),U.fillStyle=r,U.fillText(n,e,t,l||void 0),U.globalAlpha=1}function Or(n,e,t,i,r){U.save(),U.shadowColor=r,U.shadowBlur=i*.6,ne(n,e,t,i,r),U.restore(),ne(n,e,t,i,"#fff","center","bold",.85)}function No(n,e,t){U.font=`${t}px ${$u}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;U.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var Cn=[];function ci(n,e,t,i,r,s){let a=s||v*62,o=v*11.5;U.save(),U.strokeStyle=i,U.lineWidth=2.5*Jt,U.shadowColor=i,U.shadowBlur=v*3,U.fillStyle="rgba(10,14,30,.75)",U.beginPath(),U.roundRect(e-a/2,t-o/2,a,o,o/2),U.fill(),U.stroke(),U.restore(),ne(j(n),e,t+1,v*4.6,"#fff"),Cn.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var er=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],Xu=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],EM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Rm=n=>{var e;return j(Xu[n%Xu.length])+((e=EM[Math.floor(n/Xu.length)])!=null?e:" +")};function Mf(n){if(n>=10)return WM(n);let e=Math.floor(n/5),t=n%5;if(e%2===1){let r=e-1>>1,s=90+6*r,a=28+2*r,o=7+r,l=150+6*r,h=e===1?"VORMULH":er[(e+3)%er.length];return t===0?{name:"Campo de minas",goal:()=>ve("Cruza el campo minado: {0} s",s),kind:"mines",time:s,col:z.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>ve("Recoge {0} celdas de energ\xEDa",a),kind:"cells",need:a,total:a+14,col:z.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>ve("Derriba {0} interceptores en {1} s",o,l),kind:"hunt",need:o,time:l,col:z.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>ve("Sobrevive a ciegas: {0} s",s),kind:"nebula",time:s,col:z.cyan,sec:e}:{name:ve("{0} colosal",h),boss:h,goal:()=>j("Derrota al Tit\xE1n ar\xE1cnido"),kind:"boss",variant:1,tint:3808586,col:z.pur,sec:e}}if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>ve("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:z.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>ve("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:z.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>ve("Derriba {0} cazas",r),kind:"squad",need:r,col:z.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>j("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:z.grn,sec:e}}let i=er[e%er.length];return{name:ve("{0} colosal",i),boss:i,goal:()=>j("Derrota al Tit\xE1n"),kind:"boss",col:z.grn,sec:e}}var $n=Wi.get("h3d",{stars:[],best:[]});Array.isArray($n.stars)||($n.stars=[]);Array.isArray($n.best)||($n.best=[]);var Uo=!1,SM=10,La=100,Hc=150,Ef="2,50 \u20AC",zr=n=>Math.floor(n/10),Jc=n=>Uo?n<La:af(n)&&(n===0||($n.stars[n-1]|0)>0),af=n=>n<SM||n<La&&(Uo||xe.p.pass3||(xe.p.sec3||[]).includes(zr(n)));function bM(n){return Wo({crys:Hc})?(xe.p.sec3=(xe.p.sec3||[]).concat([n]),Tn(),!0):!1}var Cm=()=>{let n=0;for(;n<La&&$n.stars[n]>0;)n++;return n},Bi=Math.floor(Cm()/5),Ss=0,zn=0,Vo=1,Rt=2,Fa=3,Pn=4,_e=zn,tn=0,R=null,ie=0,At=0,di=3,Ts=0,Ei=!1,of="",Pm=0,I={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},le=[],Sn=[],Ti=[],ui=[],TM=[],Lr=[],Rn=[],pi=!1,Ro=0,qu=0,Zt=0,Gt=34,rn=()=>null;var wM=()=>null,Hi={},Rc={atk:1,spd:1},hm=0,es=1,Fn=1,kc=0,Fr=3,Oo=0,zo=!1,Gc=0,Cc=0,Pc=0,Ic=0,Gi=0,Ai=0,Co=0,Da=0,Dr=0,Ke=0,wi=0,wt=0,Ee=null,AM=0,tr=0,Na=0,Vc=!1,ti=!1,Lc=Wi.get("h3dfree",0);function Tr(n){if(ti=n<0,!(!ti&&!Jc(n))){ti&&(n=0),tn=n,R=ti?QM():Mf(n),bc=1234+n*977,Ss=0,mn&&Do(),_e=Vo,ie=0,At=0,window.__h3dRefresh(),kc=Kc.reduce((e,t)=>e+(t|0),0),es=Math.pow((1+.5*ut(6))/(1-.1*ut(0))*(1+.6*Math.min(1,ut(7))+.3*(ut(7)>=2))*(1+.3*ut(8))*(1+.25*ut(9)+.25*ut(14)),.6),Fn=1+Math.min(.9,kc*.035);{let e=R.sec,t=Xo(xe.p.shipSel);es*=1+.15*e,Fn=Math.min(2.4,Fn*(1+.12*e)),Rc={atk:t.v[0]/1e3,spd:t.v[2]/300},Fr=3+ut(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),hm=Math.max(0,(t.v[1]-800)/120)}di=Fr,Oo=[0,4,7,10][ut(1)]+hm,zo=ut(12)>0,Gc=0,Cc=0,Pc=2,Ic=0,Gi=0,Ts=0,Ei=!1,I={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Sf=0,Ca=0,Cr="",Tf.q=[],Ai=ut(15)>0?1:0,Co=0,Da=0,Dr=0,le=[],Sn=[],Ti=[],ui=[],Lr=[],Rn=[],pi=!1,Ke=0,wi=0,wt=0,Ee=null,Zt=.6,Gt=Math.min(58,34*(1+.05*R.sec)),tr=0,R.kind==="boss"&&(Ee={variant:R.variant||0,x:0,y:-2,z:105,hp:Math.round((R.variant?640:560)*es),max:Math.round((R.variant?640:560)*es),phase:1,t:0,cores:[],fireT:2})}}var RM={star:16769354,shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function Im(){let n=Pe()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function CM(n){let e=n.pk;if(At+=150,bt(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*(R.sec|0);fi("cr",t),Gi=Gi|0,Ct(ve("+{0} cr\xE9ditos",t),n.x,n.y,0,z.yel)}else e==="bomb"?(Ai=Math.min(3,Ai+1),Ct(j("+1 BOMBA"),n.x,n.y,0,z.red)):e==="slow"?(Da=5,Ct(j("C\xC1MARA LENTA"),n.x,n.y,0,z.pur)):e==="star"?(At+=150,R.kind==="stars"&&Ke++,Ct("\u2605",n.x,n.y,0,z.yel)):e==="triple"&&(Dr=8,Ct(j("TRIPLE DISPARO"),n.x,n.y,0,z.cyan))}function Lm(){if(!(Ai<=0||_e!==Rt)){Ai--,Na=.5,tr=.4,Un(.35),bt(90,.6,"sawtooth",.08,40);for(let n of le)!n.dead&&n.z<Re&&n.z>I.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine"||n.type==="gbomb")&&(n.hp=0,bf(n,1,1));for(let n of Ti)n.done=n.dead=!0;Ti=[],Ee&&Hm(Math.round(Ee.max*.08)),Ct(j("\xA1BOMBA!"),I.x,I.y-3,0,z.org)}}function Ct(n,e,t,i,r){Lr.push({s:n,x:e,y:t,z:i,col:r,t:0})}function sn(n,e,t,i,r){MM(n,e,t,(r||22)>40);let s=Math.ceil((r||22)*.55);for(let a=0;a<s;a++)ui.push({x:n,y:e,z:t,vx:T(-15,15),vy:T(-15,15),vz:T(-20,14),t:0,life:T(.22,.45),col:i})}var Yu="",Sf=0,Ca=0,Cr="";window.__h3dRecMsg=n=>{Cr=String(n||"")};function um(n){if(Cr="",n.score>0)try{Kn&&Kn.submitRec?Kn.submitRec(JSON.stringify(n)):Rf&&parent.postMessage(Object.assign({h3d:"rec"},n),"*")}catch{}}function Pr(n){if(!(Ts>0||I.roll>0||Oo>0)){if(n&&(Yu=n),zo){zo=!1,Gc=[0,40,30,20][ut(12)],Ts=.6,Ct(j("\xA1ABSORBIDO!"),I.x,I.y-2,0,z.cyan),bt(900,.2,"sine",.05,300);return}di--,Sf++,Ts=1.3,tr=.35,Na=.25,Un(.22),bt(140,.3,"sawtooth",.07,50),Ct(j("\xA1IMPACTO!"),I.x,I.y-2,0,z.red),di<=0&&(sn(I.x,I.y,0,z.cyan,70),sn(I.x,I.y,0,z.org,50),On(!1,j("\xA1Sin escudos!")+(Yu?" \xB7 "+ve("te alcanz\xF3: {0}",j(Yu)):"")))}}function On(n,e){if(_e!==Rt)return;if(At=Math.round(At),Ei=n,of=e||"",_e=Fa,Pm=0,ti){Ei=!1,Gi=Math.round(Math.min(400,At/400)),Hi={},fi("cr",Gi*10),vs="",Br(Math.min(200,Math.round(At/600))+Ss),Tn(),Vc=At>Lc,Vc&&(Lc=At,Wi.set("h3dfree",Lc)),um({kind:"free",score:Math.round(At),level:R.lv||1,kills:Ca});return}let t=Math.min(3,Math.max(1,di)),i=!($n.stars[tn]>0);if(Gi=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*R.sec)*1.2),Hi={},fi("cr",Gi*10),n&&R.kind==="boss"?(fi("nuc",2+R.sec),fi("frag",1+Math.floor(R.sec/2)),Hi={nuc:2+R.sec,frag:1+Math.floor(R.sec/2)},i&&(fi("plan",1),Hi.lic=1),Ss+=80):n&&Math.random()<.35&&(fi("nuc",1),Hi={nuc:1}),vs="",Br((n?60+6*tn+(i?30:0):8)+Ss),Tn(),n){let r=t;At+=di*500,$n.stars[tn]=Math.max($n.stars[tn]||0,r),$n.best[tn]=Math.max($n.best[tn]||0,At),Wi.set("h3d",$n),um({kind:"adv",n:tn+1,score:Math.round(At),stars:r,time10:Math.max(1,Math.round(ie*10)),hits:Sf}),bt(523,.12,"square",.06),setTimeout(()=>bt(659,.12,"square",.06),120),setTimeout(()=>bt(784,.25,"square",.06),240)}}function PM(){if(!R)return 0;let n=R.kind;return n==="rocks"||n==="mines"||n==="nebula"||n==="meteor"||n==="lasers"||n==="storm"?ie/R.time:n==="stars"||n==="gravity"?wt/(R.total||1):n==="bombers"||n==="turrets"||n==="swarm"?Ke/R.need:n==="rings"||n==="cells"||n==="trench"?wt/(R.total||R.len||1):n==="squad"||n==="hunt"?Ke/R.need:n==="boss"&&Ee?1-Ee.hp/Ee.max:0}function IM(){if(!R||R.kind==="boss"||R.free)return!1;let n=Math.min(2,Math.floor(PM()*3));if(n>(R.wave||0)){R.wave=n,R.calm=ie+3,R.bannerT=ie+2.6,bt(660,.2,"square",.05,990);for(let e=0;e<2;e++)le.push({type:"pow",yset:1,x:T(-q*.6,q*.6),y:T(be+2,Ie-1),z:Re+e*25,r:1.2,ax:0,ay:0})}return ie<(R.calm||0)}function LM(n){var t;if(qM(n),ti&&_e===Rt){nE(n);return}if(ti&&_e===Rt){let i=Math.floor(ie/25);i!==R.phase&&(R=freePhase(i),Gt=Math.min(64,34*(1+.05*R.sec)),Fn=Math.min(2.6,Fn*1.05),es*=1.05,R.bannerT=ie+2.6,R.wave=-1,wt=0,Ke=0,wi=0,bt(660,.2,"square",.05,990))}if(Zt-=n,Zt>0)return;if(IM()){Zt=.3;return}let e=R.kind;if(Nm.includes(e)){JM(e);return}if(e==="rocks"){let i=Pe()<.35,r=i?T(2.2,3):T(1,1.7),s=Pe()<.55,a=T(-q,q),o=T(be,Ie),l=Re/Gt,h=s?T(-14,14):0,f=s?-T(10,22):0;if(le.push({type:"rock",yset:1,x:a+h,y:o+f,z:Re,r,hp:i?3:1,big:i,hot:s&&Pe()<.5,m:rn(r),ax:T(0,6),ay:T(0,6),sx:T(-3,3),sy:T(-3,3),vx:-h/l,vy:-f/l,curve:T(-1.5,1.5)}),Pe()<.2*Fn){let c=-T(8,16);le.push({type:"rock",yset:1,hot:!0,x:I.x+T(-1,1),y:I.y+c,z:Re,r:1.3,hp:1,m:rn(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-c/l})}Pe()<.08*(1+.5*ut(3))&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.13,.3)*(1-Math.min(.45,ie/R.time*.5))*(R.sec===0?2.6:1.8)/Fn,ie>6&&ie-(R.lastF||0)>11&&!le.some(c=>c.type==="fighter")&&(R.lastF=ie,xs(kc>=18?4:3,0,30,50))}else if(e==="rings")if(wt<R.total){let i=le.filter(c=>c.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=wt*.7+(R.ringPh=(t=R.ringPh)!=null?t:T(0,6)),o=Pe()<.25,l=De((be+Ie)/2+Math.sin(a*.9)*(Ie-be)*.38+(o?T(-5,5):T(-2,2)),be+1.5,Ie-1),h=De(Math.cos(a*.6)*q*.7+(o?T(-5,5):T(-1.5,1.5)),-q*.85,q*.85),f=wt>4&&Pe()<.4;le.push({type:"ring",yset:1,x:h,y:l,z:Re,r:2.7,m:wM(2.7),az:0,vx:f?T(-2.2,2.2):0,vy:f?T(-1.8,1.8):0,orb:wt>8&&Pe()<.3?T(1.5,2.5):0,cx0:h,cy0:l}),(wt===2||wt===9)&&!le.some(c=>c.elite)&&fm(),wt%6===4&&le.filter(c=>c.type==="fighter").length<3&&xs(3,wt%2,30,52),wt++,Zt=1.45;for(let c=0;c<2;c++)le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re+T(10,40),r:1.2,hp:1,m:rn(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else le.some(i=>i.type==="ring")?Zt=.5:On(wi>=R.need,wi>=R.need?"":ve("ANILLOS {0}/{1}",wi,R.need)+" \xB7 "+ve("Te faltaron {0} anillos: pasa por el centro",R.need-wi));else if(e==="squad"){if(le.filter(i=>i.type==="fighter").length<6&&wt<R.need+20){let r=T(-4,4),s=T(-8,2),a=wt%3;xs(5,a),wt+=5,Zt=4.5}else Zt=.5;Pe()<.3&&le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re,r:1,hp:1,m:rn(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(wt<R.len){let i=wt%6,r=T(-q*.6,q*.6),s=T(-un*.6,un*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],h=T(be+l,Ie+.4-l*.6);a=[r-o,h-l,r+o,h+l],le.push({type:"gate",x:0,y:0,z:Re,gap:a,slide:wt>14&&i===5?T(-3,3):0,ph:T(0,6)}),wt++,Zt=Math.max(.75,1.25-wt*.015),wt%5===3&&!le.some(f=>f.type==="fighter")&&xs(wt>15?3:2,0,30,52),wt%4===2&&le.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:Re+6,r:1.2,ax:0,ay:0})}else le.some(i=>i.type==="gate")?Zt=.5:On(!0);else if(e==="mines"){let i=Pe()<.3,r=i?3+Math.floor(Pe()*3):1,s=T(-q,q),a=T(be+1,Ie-.5),o=Pe()<.5;for(let l=0;l<r;l++)le.push({type:"mine",yset:1,x:De(s+(o?(l-(r-1)/2)*3:0),-q,q),y:De(a+(o?0:(l-(r-1)/2)*2.6),be,Ie),z:Re+l*(o?0:2),r:1.1,hp:1,ph:T(0,6),hunter:Pe()<.35});Pe()<.06*(1+.5*ut(3))&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.28,.5)*(1-Math.min(.35,ie/90))/Fn}else if(e==="cells"){wt<R.total&&ie-(R.lastCell||0)>1.6&&(R.lastCell=ie,wt++,le.push({type:"cell",yset:1,x:T(-q*.85,q*.85),y:T(be+1,Ie-.3),z:Re,r:1,ax:0,ay:0}));let i=Pe()<.5?1:-1,r=Re/Gt,s=i*T(16,24),a=-T(6,16),o=T(-q,q),l=T(be,Ie);ie>5&&ie-(R.lastF||0)>13&&!le.some(h=>h.type==="fighter")&&(R.lastF=ie,xs(3,1,30,50)),le.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:Re,r:T(.9,1.5),hp:1,m:rn(1.2),ax:T(0,6),ay:T(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),Zt=T(.22,.4)/Fn,wt>=R.total&&!le.some(h=>h.type==="cell")&&On(Ke>=R.need,Ke>=R.need?"":ve("CELDAS {0}/{1}",Ke,R.need)+" \xB7 "+ve("Te faltaron {0} celdas de energ\xEDa",R.need-Ke))}else if(e==="hunt"){le.filter(i=>i.elite).length<(ie>30?2:1)&&Ke+le.filter(i=>i.elite).length<R.need+2&&fm();for(let i of le)i.elite&&!i.dead&&i.z<Re-10&&i.z>30&&Pe()<.025&&le.push({type:"mine",yset:1,x:i.x,y:De(i.y,be,Ie),z:i.z,r:1.1,hp:1,ph:T(0,6),hunter:!1});Pe()<.25&&le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re,r:1,hp:1,m:rn(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.04*(1+.5*ut(3))&&le.push({type:"pow",yset:1,x:T(-q*.7,q*.7),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.3,.6)}else if(e==="nebula"){let i=Pe();if(i<.62){let r=T(1,2);le.push({type:"rock",yset:1,x:T(-q,q),y:T(be,Ie),z:Re,r,hp:r>1.6?2:1,m:rn(r),ax:T(0,6),ay:T(0,6),sx:T(-2,2),sy:T(-2,2),vx:T(-1.5,1.5),vy:0})}else if(i<.8)le.push({type:"mine",yset:1,x:T(-q,q),y:T(be+1,Ie-.5),z:Re,r:1.1,hp:1,ph:T(0,6),hunter:!1});else if(i<.86&&ie-(R.lastGate||-9)>3){R.lastGate=ie;let r=4.2,s=4,a=T(-q*.5,q*.5),o=T(be+s,Ie+.4-s*.6);le.push({type:"gate",x:0,y:0,z:Re,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}Pe()<.05*(1+.5*ut(3))&&le.push({type:"pow",yset:1,x:T(-q*.7,q*.7),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.25,.45)/Fn}else e==="boss"&&(Ee&&!le.some(i=>i.type==="fighter")&&ie>3&&ie-(Ee.lastAdd||0)>7&&(Ee.lastAdd=ie,xs(Ee.phase===3?4:3,1,26,44)),Pe()<.35&&le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re,r:1.1,hp:1,m:rn(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),Pe()<.05*(1+.5*ut(3))&&le.push({type:"pow",x:T(-q*.7,q*.7),y:T(-un*.7,un*.7),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.5,.9))}function xs(n,e,t,i){let r=[...Array(n).keys()].sort(()=>Pe()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(Pe()*5))%5,h=(r[s]+.5)/n;le.push({type:"fighter",pat:l,x:o*(q+6+T(0,6)),y:-T(2,7),z:Re+s*18+T(0,12)+(e===1?Math.abs(a)*6:0),bx:De(-q+1+h*(2*q-2)+T(-1,1),-q+1,q-1),by:T(be+1,Ie-1),r:2.4,hp:3,m:null,v:Math.floor(Pe()*10),hold:T(t||30,i||55)*1.5,t:0,fireT:T(.8,2.4),dive:0,ph:s*1.3+T(0,2),diveAt:T(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function DM(n,e){let t={t0:ie,ph:T(0,6),hold:T(34,46)},i=n>5?0:e==null?Math.floor(Pe()*3):e;for(let r=0;r<n;r++){let s=Math.ceil(r/2),a=r%2?1:-1,o=r-(n-1)/2,l=i===0?[a*s*4.4,s*.8,s*6]:i===1?[o*5,0,Math.abs(o)*1.5]:[o*4.6,Math.abs(o)*2,Math.abs(o)*3];le.push({type:"fighter",sq:t,off:l,pat:0,arrived:1,at:0,x:l[0],y:-6+l[1],z:Re+10+l[2],bx:0,by:0,r:2.4,hp:3,m:null,v:t.ph*10%10|0,hold:t.hold,t:0,fireT:T(1.5,3.5),dive:0,ph:r,diveAt:12+r*1.2,wa:0,wf:1,wz:0,ax:0,ay:0,az:0,spin:0,pitch:0})}}function fm(){le.push({type:"fighter",elite:!0,pat:5,x:T(-3,3),y:-12,z:Re+20,bx:0,by:-3,r:2.6,hp:R&&R.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:T(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var NM=["laser","laser","laser","missile","plasma"];function An(n,e,t,i,r,s,a){let o=Math.max(1,(t-I.zs)/s);a=a||"orb",Ti.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"||a==="acid"?.6:a==="void"?1.1:a==="ion"?1.2:a==="shell"?.8:.7,hp:a==="missile"||a==="shell"?1:a==="ion"?3:0,t:0})}function UM(n){let e=n;_e===Rt&&Da>0&&(Da-=n,n*=.5),_e===Rt&&Dr>0&&(Dr-=e),_e===Rt&&ut(15)>0&&Ai<1&&(Co+=e,Co>=[0,90,70,50][ut(15)]&&(Co=0,Ai=1,Ct(j("\xA1BOMBA LISTA!"),I.x,I.y-2,0,z.org))),ie+=n,AM+=n,_e===Vo&&ie>2.4&&(_e=Rt,ie=0);for(let s of TM)s[2]-=n*(_e===Rt?Gt*1.6:12),s[2]<-wr+1&&(s[2]+=Re+wr,s[0]=T(-60,60),s[1]=T(-80,80));let t=I.tx-I.x,i=I.ty-I.y,r=1-Math.exp(-e*14*(1+.12*ut(4))*Rc.spd);I.x+=t*r,I.y+=i*r,I.zs+=(I.tz-I.zs)*r,I.bank+=(-t*.12-I.bank)*r,I.x=De(I.x,-q,q),I.y=De(I.y,be,Ie),I.zs=De(I.zs,Nr,Po);for(let s of le)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=Im()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=be+1+(s.y+un)/(2*un)*(Ie-be-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*es)))),s.type==="fighter"?s.y=De(s.y,be-2,Ie):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=De(s.y,be,Ie));Zs+=(I.x*.9-Zs)*(1-Math.exp(-n*5)),rm+=(I.y*.3-4.5-rm)*(1-Math.exp(-n*5)),Ku=Ir?0:I.bank*.25,I.roll>0&&(I.roll-=n),I.rollCd>0&&(I.rollCd-=n),Ts>0&&(Ts-=n),tr>0&&(tr-=n),Na>0&&(Na-=n);for(let s of ui)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Gt*.5)*n;ui=ui.filter(s=>s.t<s.life);for(let s of Lr)s.t+=n;if(Lr=Lr.filter(s=>s.t<1.1),_e===Rt){if(LM(n),YM(n),ZM(n),Dm(Tf,n),Oo>0&&(Oo-=n),!zo&&ut(12)>0&&(Gc-=n,Gc<=0&&(zo=!0)),ut(11)>0&&di<Fr&&(Cc+=n,Cc>=[0,60,45,30][ut(11)]&&(Cc=0,di++,Ct(j("+1 ESCUDO"),I.x,I.y-2,0,z.grn))),qu-=e,qu<=0&&!pi){qu=.16*(1-.1*ut(0));let s=ut(8),a=I.x,o=I.y;Sn.push({x:a-.9,y:o,z:I.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:I.zs+1.5,vz:120,pierce:s}),ut(7)>=1&&Sn.push({x:a-2.3,y:o,z:I.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:I.zs+1,vz:120,vx:3,pierce:s}),ut(7)>=2&&Sn.push({x:a,y:o-.4,z:I.zs+2,vz:125,pierce:s}),Dr>0&&Sn.push({x:a,y:o,z:I.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:I.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:I.zs+2,vz:130,pierce:s+1,mult:1}),bt(880,.04,"square",.012,600)}if(ut(9)>0&&(Pc-=e,Pc<=0)){Pc=[0,6,4.5,3][ut(9)];let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-I.x,o.y-I.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&Ee&&Ee.phase!==2&&(s=Ee),s&&(Sn.push({x:I.x,y:I.y,z:I.zs+1,vx:T(-12,12),vy:-14,vz:25,target:s,mult:1}),bt(420,.2,"sawtooth",.03,900))}if(ut(14)>0&&(Ic-=e,Ic<=0&&(Ic=.5/ut(14),Sn.push({x:I.x+3.4,y:I.y-1.4,z:I.zs+1,vz:115}))),ut(2)>0)for(let s of le)s.type==="pow"&&s.z<45&&(s.x+=(I.x-s.x)*n*.9*ut(2),s.y+=(I.y-s.y)*n*.9*ut(2));if(pi&&(Ro-=n,Ro<=0&&Rn.length<8)){Ro=.14;let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret"||o.type==="bossbody")&&o.z>I.zs+4&&o.z<110&&!Rn.includes(o)){let l=Math.hypot(o.x-I.x,o.y-I.y)+o.z*.05;l<a&&(a=l,s=o)}Ee&&Ee.phase!==2&&!Rn.some(o=>o===Ee)&&Ee.z<110&&Math.hypot(Ee.x-I.x,Ee.y-I.y)+Ee.z*.05<a&&(s=Ee),s&&(Rn.push(s),bt(1200+Rn.length*90,.05,"sine",.04))}for(let s of Sn){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,h=a.z-s.z,f=Math.hypot(o,l,h)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,e*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(h/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*e,s.y+=(s.vy||0)*e,s.z+=s.vz*e}for(let s of le)if(s.type==="fighter"){s.t+=n,s.bomber&&s.z<Re-10&&s.z>I.zs+15&&(s.bt-=n,s.bt<=0&&(s.bt=T(2,3.2),Um(s.x,s.y+1.5,s.z-3)));let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=Gt*1.25*n;let u=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*u,s.y+=(s.by-s.y)*u,s.z<=I.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=T(4,9),s.wf=T(.9,1.7),s.wz=T(3,7))}else if(s.dive)s.z-=Gt*1.6*n,s.x+=(I.x-s.x)*n*(s.drone?.5:1.2),s.y+=(I.y-s.y)*Math.min(1,n*(s.drone?.9:2)),s.spin+=n*6;else{s.at+=n,s.bx+=(I.x-s.bx)*n*.08,s.bx=De(s.bx,-q+1,q-1);let u=s.at,d=I.zs+s.hold,m,x,g,p;switch(s.pat){case 1:p=u*2+s.ph,m=s.bx+Math.cos(p)*5.5,x=-5+Math.sin(p)*5,g=d+Math.sin(u*.6+s.ph)*4,s.spin=p;break;case 2:p=u*1.3+s.ph,m=s.bx+Math.sin(u*.7)*5,x=-5-Math.sin(p)*5.5,g=d+Math.cos(p)*10,s.pitch=p;break;case 3:p=u*1.1+s.ph,m=De(I.x+Math.cos(p)*q*.85,-q-1,q+1),x=-5+Math.sin(u*1.4+s.ph)*5.5,g=d+Math.sin(p)*9;break;case 4:p=u*.9+s.ph,m=Math.sin(p)*(q+.5),x=-5+Math.cos(u*1.8)*5.5,g=d+Math.cos(p)*8;break;default:m=De(s.bx+Math.sin(u*s.wf+s.ph)*s.wa,-q-1,q+1),x=-5+Math.sin(u*1.3+s.ph)*5,g=d+Math.sin(u*.8+s.ph*1.7)*s.wz*1.5;case 5:p=u*.45+s.ph,m=De(I.x*.4+Math.sin(u*1.7+s.ph)*(q-1),-q,q),x=-5+Math.cos(u*1.3)*5.5,g=I.zs+30+(Math.sin(p)*.5+.5)*70,s.spin=Math.sin(u*2.5)*2.2;break}if(s.sq){let y=s.sq,M=ie-y.t0;m=De(Math.sin(M*.5+y.ph)*q*.35+s.off[0],-q-3,q+3),x=De(-6+Math.sin(M*.8+y.ph)*3.5+s.off[1],be-1,Ie),g=Math.max(I.zs+y.hold,Re+10-M*Gt*1.1)+s.off[2],s.spin=Math.sin(M*.5+y.ph)*.5}if(!s.sq&&(!s.evT||s.evT<=0)){for(let y of Sn)if(!y.target&&y.z<s.z&&s.z-y.z<22&&Math.abs(y.x-s.x)<2.6&&Math.abs(y.y-s.y)<3){s.evx=(s.x>=y.x?1:-1)*T(5,8),s.evy=(s.y>=y.y?1:-1)*T(2,4),s.evT=T(.5,.9);break}}s.evT>0&&(s.evT-=n,m+=s.evx,x+=s.evy,s.spin+=n*5*Math.sign(s.evx));let _=Math.min(1,n*3.5);s.x+=(m-s.x)*_,s.y+=(De(x,be-1,Ie)-s.y)*_,s.z+=(g-s.z)*_,s.at>s.diveAt&&(s.dive=1,An(s.x,s.y,s.z,I.x,I.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>I.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=T(2,3.4)*(s.elite?.75:1),s.burst=Ti.length>12?0:s.elite?3:2,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let u=s.elite?"beam":NM[tn%5]||"laser";u==="missile"?s.burst===1&&An(s.x,s.y,s.z-1.5,I.x,I.y,20,"missile"):u==="beam"?(An(s.x-1.2,s.y,s.z-1.5,I.x-.6,I.y,44,"beam"),An(s.x+1.2,s.y,s.z-1.5,I.x+.6,I.y,44,"beam")):An(s.x,s.y,s.z-1.5,I.x+T(-.6,.6),I.y+T(-.5,.5),u==="laser"?46:30,u)}ui.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:z.red}),bt(330,.06,"triangle",.02,200)}let h=(s.x-a)/n,f=(s.y-o)/n,c=(s.z-l)/n;s.bank=(s.bank||0)+(De(-h*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(De(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(De(h*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Gt*n,s.slide){let a=Math.sin(ie*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else if(s.type==="core")s.a+=n*1.4,s.x=Ee.x+Math.cos(s.a)*7.5,s.y=Ee.y+Math.sin(s.a*1.3)*3,s.z=Ee.z-7+Math.sin(s.a)*5;else if(s.type==="lbeam")s.t+=n,!s.snd&&s.t>s.warn&&(s.snd=1,bt(1400,.25,"sawtooth",.04,300)),s.t>s.warn&&s.t<s.warn+s.on&&Math.hypot(I.x-s.tx,I.y-s.ty)<1.15&&Pr("un l\xE1ser"),s.t>s.warn+s.on&&(s.dead=!0);else if(s.type==="carrier"){if(s.t+=n,s.x+=s.vx*n,s.dT-=n,s.dT<=0&&Math.abs(s.x)<q+6){s.dT=3.2;let a=le.length;wf(2);for(let o=a;o<le.length;o++)le[o].x=s.x+T(-3,3),le[o].y=s.y+T(-1,2),le[o].z=s.z-4}Math.abs(s.x)>q+42&&(s.dead=!0)}else if(s.type==="sentinel")s.t+=n,s.ax+=n*.4,s.t<5.2?s.z=Math.max(I.zs+105,s.z-Gt*.5*n):s.z+=Gt*.45*n,s.charge=s.t>2&&s.t<4.6?Math.min(1,(s.t-2)/1.2):Math.max(0,(s.charge||0)-n*2),s.t>3.2+s.shots*.45&&s.shots<3&&(s.shots++,An(s.x,s.y,s.z-5,I.x+T(-.8,.8),I.y+T(-.6,.6),30,"shell"),bt(90,.3,"square",.05,50),tr=Math.max(tr,.08)),s.z>Re+40&&(s.dead=!0);else if(s.type==="turret"){if(s.t+=n,s.t<22?s.z=Math.max(I.zs+s.hold,s.z-Gt*.8*n):s.z+=Gt*.6*n,s.x=De(s.x+Math.sin(ie*.9+s.ph)*n*3,-q,q),s.ax+=n*.5,s.z<Re-5&&s.t<22&&(s.fireT-=n,s.fireT<=0)){s.fireT=T(1.3,2);for(let a=-1;a<=1;a++)An(s.x,s.y,s.z-2,I.x+a*2.2,I.y,26);bt(260,.08,"square",.03,140)}s.z>Re+25&&(s.dead=!0)}else s.z-=Gt*(s.slow||1)*n,s.type==="gbomb"&&(s.fuse==null&&s.z<42&&(s.fuse=2.4),s.fuse!=null&&(s.fuse-=n,s.fuse<=0&&OM(s))),s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&Pe()<.7&&ui.push({x:s.x+T(-.4,.4)*s.r,y:s.y+T(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:T(.25,.5),col:s.comet?Pe()<.5?z.cyan:"#cfefff":Pe()<.5?z.org:z.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=De(s.cx0+Math.cos(s.oa)*s.orb*1.6,-q,q),s.y=De(s.cy0+Math.sin(s.oa)*s.orb,be+1,Ie-.5)),(s.x>q||s.x<-q)&&(s.vx=-s.vx),s.vy&&(s.y<be+1||s.y>Ie-.5)&&(s.vy=-s.vy));for(let s of le)if(s.type==="mine"&&!s.dead&&s.z>I.zs+2&&s.z<34&&(s.hunter||R.kind==="hunt")){let a=I.x-s.x,o=I.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}for(let s of le)if(s.jelly&&!s.dead&&s.z>I.zs+2&&s.z<80){let a=I.x-s.x,o=I.y-s.y,l=Math.hypot(a,o)||1;s.x+=a/l*n*2.4,s.y+=o/l*n*1.8}Ee&&iE(n);for(let s of Sn)if(!s.dead){for(let a of le)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"||a.type==="gbomb"||a.type==="turret"||a.type==="sentinel"||a.type==="carrier"||a.type==="cargo"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,bf(a,(s.target?3:1)*(1+.5*ut(6))*Rc.atk,s.mult||1),s.dead)break}!s.dead&&Ee&&Ee.phase!==2&&Math.abs(Ee.z-s.z)<7&&Math.hypot(Ee.x-s.x,Ee.y-s.y)<9.5&&(s.dead=!0,Hm((s.target?6:1)*Rc.atk)),s.z>Re+10&&(s.dead=!0)}Sn=Sn.filter(s=>!s.dead);for(let s of le)if(!(s.dead||s.type==="core"||s.type==="lbeam"||s.type==="turret"||s.type==="sentinel"||s.type==="carrier")){if(s.z<=I.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-I.x,s.y-I.y);if(s.type==="ring")a<s.r-.5&&(wi++,At+=300+Math.round((s.r-a)*120),Ct(j("\xA1ANILLO!"),s.x,s.y,0,z.yel),bt(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*ut(2)&&(Ke++,At+=200,Ct(j("+1 ENERG\xCDA"),s.x,s.y,0,z.grn),bt(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*ut(2)&&CM(s);else if(s.type==="pow")a<s.r+1.3+1.5*ut(2)&&(di<Fr&&di++,At+=250,Ct("+1",s.x,s.y,0,z.grn),bt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;I.x>o[0]+.9&&I.x<o[2]-.9&&I.y>o[1]+.6&&I.y<o[3]-.6?(At+=120,bt(520,.05,"triangle",.03)):Pr("una compuerta"),wi++}else a<s.r+.65?I.roll>0?(s.dead=!0,sn(s.x,s.y,0,z.cyan,12)):Pr(s.type==="mine"?s.jelly?"una medusa":"una mina":s.type==="gbomb"?"una bomba gal\xE1ctica":s.type==="cargo"?"un contenedor":s.wreck?"unos restos de nave":s.r>4?"un cometa gigante":s.type==="fighter"?s.drone?"un dron kamikaze":"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(At+=40)}s.z<-wr+2&&(s.dead=!0)}for(let s of Ti){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>I.zs+4){let a=Math.max(1,(s.z-I.zs)/20);s.vx+=((I.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((I.y-s.y)/a-s.vy)*Math.min(1,n*2.2),Pe()<.8&&ui.push({x:s.x,y:s.y,z:s.z+.8,vx:T(-1,1),vy:T(-1,1),vz:6,t:0,life:T(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.kind==="shell"&&Pe()<.6&&ui.push({x:s.x,y:s.y,z:s.z+.9,vx:T(-1,1),vy:T(-1,1),vz:5,t:0,life:T(.2,.45),col:Pe()<.5?z.org:z.yel}),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=I.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-I.x,s.y-I.y)<s.r+.45&&(I.roll>0?(Ct(j("\xA1DESVIADO!"),I.x,I.y-2,0,z.cyan),Sn.push({x:s.x,y:s.y,z:I.zs+.5,vz:90,mult:2}),bt(1500,.06,"square",.03)):Pr({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"una p\xFAa del Tit\xE1n",acid:"el \xE1cido del Tit\xE1n",ion:"una esfera de iones",shell:"un proyectil de artiller\xEDa",fire:"el fuego del Tit\xE1n",zap:"una descarga el\xE9ctrica",void:"el ojo del vac\xEDo"}[s.kind]||"un disparo enemigo")))}for(let s of Ti)if((s.kind==="missile"||s.kind==="ion"||s.kind==="shell")&&!s.dead){for(let a of Sn)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<(s.kind==="ion"?1.8:1.1)){a.dead=!0,--s.hp<=0&&(s.dead=!0,sn(s.x,s.y,s.z,s.kind==="ion"?z.pur:z.org,s.kind==="ion"?26:14),At+=s.kind==="ion"?120:60);break}}Ti=Ti.filter(s=>!s.dead&&s.z>-wr+1),le=le.filter(s=>!s.dead),["rocks","mines","nebula","meteor","lasers","storm"].includes(R.kind)&&ie>=R.time&&On(!0),(R.kind==="bombers"||R.kind==="turrets"||R.kind==="swarm")&&Ke>=R.need&&On(!0),(R.kind==="bombers"||R.kind==="turrets")&&ie>=R.time&&Ke<R.need&&On(!1,ve(R.kind==="bombers"?"BOMBARDEROS {0}/{1}":"TORRETAS {0}/{1}",Ke,R.need)+" \xB7 "+j("Se acab\xF3 el tiempo")),R.kind==="swarm"&&wt>=R.need+25&&!le.some(s=>s.drone)&&Ke<R.need&&On(!1,ve("DRONES {0}/{1}",Ke,R.need)+" \xB7 "+ve("Escaparon demasiados: te faltaron {0}",R.need-Ke)),R.kind==="hunt"&&Ke>=R.need&&On(!0),R.kind==="hunt"&&ie>=R.time&&Ke<R.need&&On(!1,ve("INTERCEPTORES {0}/{1}",Ke,R.need)+" \xB7 "+j("Se acab\xF3 el tiempo")),R.kind==="squad"&&Ke>=R.need&&On(!0),R.kind==="squad"&&wt>=R.need+20&&!le.some(s=>s.type==="fighter")&&Ke<R.need&&On(!1,ve("CAZAS {0}/{1}",Ke,R.need)+" \xB7 "+ve("Escaparon demasiados: te faltaron {0}",R.need-Ke))}}function OM(n){n.dead=!0,sn(n.x,n.y,n.z,z.red,40),sn(n.x,n.y,n.z,z.yel,20),Un(.15),bt(90,.4,"sawtooth",.06,40);for(let e=0;e<10;e++){let t=Math.PI*2*e/10;An(n.x,n.y,n.z,n.x+Math.cos(t)*9,n.y+Math.sin(t)*7,22,"orb")}Math.abs(n.z-I.zs)<8&&Math.hypot(n.x-I.x,n.y-I.y)<4&&Pr("una bomba gal\xE1ctica")}function bf(n,e,t){if(n.hp-=e,n.hp>0){bt(300,.04,"square",.02);return}if(n.dead=!0,Rn=Rn.filter(i=>i!==n),n.type==="rock"){if(n.wreck&&Pe()<.35&&le.push({type:"pow",pk:"cred",yset:1,x:n.x,y:n.y,z:n.z,r:1.2,ax:0,ay:0}),At+=(n.big?60:25)*t,sn(n.x,n.y,n.z,z.org,n.big?26:12),Un(.07),n.big)for(let i=0;i<(n.mega?4:3);i++)le.push({type:"rock",yset:1,x:n.x+T(-1,1),y:n.y+T(-1,1),z:n.z,r:n.mega?1.6:1,hp:n.mega?2:1,big:!1,m:rn(1),ax:0,ay:0,sx:2,sy:2,vx:T(-4,4),vy:T(-4,4)})}else if(n.type==="fighter")Ca++,(!(R&&(R.kind==="bombers"||R.kind==="swarm"))||(R.kind==="bombers"?n.bomber:n.drone))&&Ke++,Ss+=3,n.bomber&&(At+=400*t),At+=(n.dive?300:150)*t,sn(n.x,n.y,n.z,z.mag,30),Un(.1);else if(n.type==="carrier")Ca++,Ss+=12,At+=1500*t,fi("cr",300),sn(n.x,n.y,n.z,z.org,90),sn(n.x,n.y,n.z,z.yel,50),Un(.3),Ct(j("\xA1NAVE NODRIZA DESTRUIDA!")+" +300",n.x,n.y-6,0,z.yel);else if(n.type==="cargo"){At+=300*t,sn(n.x,n.y,n.z,z.yel,40),Un(.12);for(let i=0,r=Pe()<.5?1:2;i<r;i++)le.push({type:"pow",yset:1,pk:["shield","bomb","slow","triple"][Math.floor(Pe()*4)],x:De(n.x+T(-3,3),-q,q),y:De(n.y+T(-2,2),be,Ie),z:n.z+i*3,r:1.2,ax:0,ay:0});Ct(j("\xA1PREMIOS!"),n.x,n.y-3,0,z.yel)}else if(n.type==="sentinel")Ca++,Ss+=8,At+=800*t,sn(n.x,n.y,n.z,z.org,70),sn(n.x,n.y,n.z,z.yel,40),Un(.25),Ct(j("\xA1CENTINELA DESTRUIDO!"),n.x,n.y-5,0,z.yel);else if(n.type==="gbomb")At+=100*t,sn(n.x,n.y,n.z,z.org,16),Un(.06);else if(n.type==="turret")Ca++,R.kind==="turrets"&&Ke++,Ss+=5,At+=400*t,sn(n.x,n.y,n.z,z.org,45),sn(n.x,n.y,n.z,z.yel,25),Un(.16);else if(n.type==="core")At+=500,sn(n.x,n.y,n.z,z.yel,40),Un(.15);else if(n.type==="mine"){At+=80*t,sn(n.x,n.y,n.z,z.red,28),Un(.12);for(let i of le)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,bf(i,1,t))}}function Rs(n,e,t,i,r,s,a,o,l){(n.q=n.q||[]).push({d:e,a:[t,i,r,s,a,o,l]})}function Dm(n,e){if(!(!n.q||!n.q.length)){for(let t of n.q)if(t.d-=e,t.d<=0){let i=t.a;An(i[0],i[1],i[2],i[3]==null?I.x:i[3],i[4]==null?I.y:i[4],i[5],i[6])}n.q=n.q.filter(t=>t.d>0)}}function Wc(n,e,t,i,r,s,a){if(n=De(n,-q,q),e=De(e,be,Ie),r==null){let o=T(0,Math.PI*2),l=T(5,11);r=n+Math.cos(o)*l,s=e+Math.sin(o)*l*.6-2,a=I.zs+T(85,110)}Rs(Ee||Tf,Math.max(0,(t||1)-1),r,s,a,n,e,30,"shell")}var Tf={q:[]};function $c(n,e,t,i,r,s){let a=Math.floor(Pe()*e);for(let o=0;o<e;o++){if((o-a+e)%e<t)continue;let l=Math.PI*2*o/e;An(n.x,n.y,n.z-5,I.x+Math.cos(l)*(s||5),I.y+Math.sin(l)*(s||4),i,r)}}function zM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=1.9*e;for(let i=-2;i<=2;i++)An(n.x,n.y+2,n.z-6,I.x+i*2.6,I.y+T(-1,1),24,"acid")}else if(t===1)n.fireT=2.3*e,$c(n,14,2,T(18,26),"acid",6);else if(t===2){n.fireT=1.7*e;for(let i of[-1,1])for(let r=0;r<3;r++)Rs(n,r*.18,n.x+i*11,n.y+6,n.z-2-r*3,null,null,34,"beam")}else{n.fireT=2*e;for(let i=0;i<7;i++){let r=-q+i*(2*q/6);An(r,be-4,n.z-10,r+T(-1,1),De(I.y+T(-1,1),be,Ie),T(24,32),"acid")}}}function FM(n,e){if(!n.open)n.hwT=(n.hwT==null?7:n.hwT)-e,n.hwT<=0&&!n.charging&&n.phase!==2&&(n.open=1,n.ot=0,Ct(j("\xA1ARMA OCULTA!"),n.x,n.y-8,20,z.pur),Em(1),n.roarT=ie);else if(n.ot+=e,n.open===1&&n.ot>1.3){n.open=2,n.ot=0;let t=Pe()<.5?1:-1,i=26,r=I.y;for(let s=0;s<i;s++){let a=s/(i-1),o=t*(-q-2+(2*q+4)*a);Rs(n,.25+s*.075,n.x,n.y,n.z-7,o,De(r+Math.sin(a*6)*2.5,be,Ie),42,"beam")}Rs(n,2.4,n.x,n.y,n.z-7,null,null,20,"void"),Ct(j("\xA1Dispara al ojo!"),n.x,n.y-8,20,z.yel)}else n.open===2&&n.ot>2.8?(n.open=3,n.ot=0):n.open===3&&n.ot>.8&&(n.open=0,n.hwT=n.phase===3?6:9.5);n.openA=(n.openA||0)+((n.open===1||n.open===2?1:0)-(n.openA||0))*Math.min(1,e*4)}function BM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2.4*e,n.breath=1.2;for(let i=0;i<11;i++)Rs(n,i*.09,n.x,n.y+1,n.z-6,null,null,30,"fire")}else if(t===1){n.fireT=1.8*e;let i=n.trail||[];for(let r=2;r<14;r+=2){let s=i[Math.min(i.length-1,r*5)]||[n.x,n.y,n.z];Rs(n,r*.05,s[0],s[1]-2,s[2]+4+r*2.6,I.x+T(-1.5,1.5),I.y+T(-1,1),26,"shard")}}else if(t===2)n.fireT=2.1*e,$c(n,12,2,T(20,28),"fire",6);else{n.fireT=1.6*e,n.chargeT=0;for(let i=-1;i<=1;i++)An(n.x,n.y,n.z-6,I.x+i*3,I.y,28,"fire")}}function HM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(n.zap=.6,t===0)n.fireT=2.2*e,$c(n,16,3,T(18,24),"zap",6.5);else if(t===1){n.fireT=2.4*e;for(let i=0;i<3;i++)Wc(I.x+(i-1)*T(2.5,3.5),I.y+T(-1.5,1.5),.95+i*.25,.45,I.x+T(-6,6),be-14,I.zs+T(18,30));Ct(j("\xA1TORMENTA!"),I.x,I.y-3,0,z.cyan)}else if(t===2){n.fireT=2.6*e;for(let i=0;i<3;i++)le.push({type:"mine",yset:1,jelly:1,x:De(n.x+T(-6,6),-q,q),y:De(n.y+T(-2,4),be,Ie),z:n.z-6-i*4,r:1.1,hp:1,ph:T(0,6),hunter:!0})}else{n.fireT=1.7*e;for(let i=0;i<8;i++)Rs(n,i*.08,n.x+T(-5,5),n.y+6,n.z-4,I.x+T(-2,2),I.y+T(-1.5,1.5),30,"zap")}}function kM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2*e;for(let i=0;i<8;i++){let r=i/8*Math.PI*2+n.t*.3;Rs(n,i*.13,n.x+Math.cos(r)*10,n.y-Math.sin(r)*10,n.z,null,null,40,"laser")}}else if(t===1){n.fireT=2.6*e,n.sweep=2;let i=20,r=Pe()<.5;for(let s=0;s<i;s++){let a=s/(i-1);Rs(n,.3+s*.08,n.x,n.y,n.z-5,De(I.x+(r?1:-1)*(a-.5)*12,-q,q),be+(Ie-be)*(r?a:1-a),40,"beam")}}else t===2?(n.fireT=2.2*e,Wc(I.x,I.y,1,.55,n.x,n.y,n.z-5),Wc(I.x+T(-4,4),I.y+T(-3,3),1.35,.5,n.x,n.y,n.z-5)):(n.fireT=2.4*e,n.shut=2.2,$c(n,12,2,22,"orb",5))}var Nm=["meteor","lasers","bombers","stars","swarm","storm","gravity","turrets"],dm=["rocks","squad","mines","cells","hunt","nebula","trench","rings"],GM=["lasers","bombs","wind","fog"],VM={lasers:"centinelas",bombs:"bombas",wind:"viento",fog:"niebla"},Xc=[5909130,2779722,9058858,2771594,8022570,9054826,3832458,6957610,4864634],lf=n=>j(n.name)+(n.mix?" + "+j(VM[n.mix]):"");function WM(n){let e=Math.floor(n/10),t=n%10,i=e-1,r=Math.floor(n/5);if(t===4||t===9){let h=i*2+(t===9?1:0),f=er[(h+2)%er.length],c=[2,3,4,1,0][h%5];return{name:ve("{0} colosal",f),boss:f,goal:()=>j(["Derrota al Tit\xE1n","Derrota al Tit\xE1n ar\xE1cnido","Derrota a la serpiente colosal","Derrota a la medusa estelar","Derrota al ojo colosal"][c]),kind:"boss",variant:c,tint:Xc[h%Xc.length],col:z.mag,sec:r}}let s=t<4?t:t-1,a=(s+i)%8;if(a<6){let h=Nm[(i*3+a)%8],f=80+5*i;if(h==="meteor")return{name:"Lluvia de meteoritos",goal:()=>ve("Sobrevive a la lluvia: {0} s",f),kind:h,time:f,col:z.org,sec:r};if(h==="lasers")return{name:"Centinelas estelares",goal:()=>ve("Esquiva la artiller\xEDa de los centinelas: {0} s",f),kind:h,time:f,col:z.red,sec:r};if(h==="bombers"){let u=6+i;return{name:"Bombarderos",goal:()=>ve("Derriba {0} bombarderos en {1} s",u,140+6*i),kind:h,need:u,time:140+6*i,col:z.yel,sec:r}}if(h==="stars"){let u=28+2*i;return{name:"Cosecha estelar",goal:()=>ve("Recoge {0} estrellas",u),kind:h,need:u,total:u+14,col:z.yel,sec:r}}if(h==="swarm"){let u=45+4*i;return{name:"Enjambre kamikaze",goal:()=>ve("Derriba {0} drones",u),kind:h,need:u,col:z.mag,sec:r}}if(h==="storm")return{name:"Tormenta magn\xE9tica",goal:()=>ve("Aguanta el viento: {0} s",f),kind:h,time:f,col:z.cyan,sec:r};if(h==="gravity"){let u=20+i;return{name:"Pozo gravitatorio",goal:()=>ve("Recoge {0} celdas junto al agujero negro",u),kind:h,need:u,total:u+10,col:z.pur,sec:r}}let c=8+i;return{name:"Estaci\xF3n artillera",goal:()=>ve("Destruye {0} torretas en {1} s",c,150+6*i),kind:"turrets",need:c,time:150+6*i,col:z.org,sec:r}}let o=Mf(dm[(i*2+a)%8]==="rocks"?0:{rings:1,squad:2,trench:3,mines:5,cells:6,hunt:7,nebula:8}[dm[(i*2+a)%8]]),l=1+.12*i;return Object.assign({},o,{sec:r,mix:GM[(i+a)%4],time:o.time?Math.round(o.time*l):o.time,need:o.need?Math.round(o.need*l):o.need,total:o.total?Math.round(o.total*l):o.total,len:o.len?Math.round(o.len*l):o.len})}function pm(n){let e=n?T(2.4,3.4):T(1,1.7),t=Re/Gt,i=T(-q,q),r=T(be,Ie),s=T(-5,5),a=-T(18,30);le.push({type:"rock",yset:1,x:i+s,y:r+a,z:Re,r:e,hp:n?4:1,big:n,hot:!0,m:rn(e),ax:T(0,6),ay:T(0,6),sx:T(-3,3),sy:T(-3,3),vx:-s/t,vy:-a/t})}function Um(n,e,t){le.push({type:"gbomb",yset:1,x:De(n,-q,q),y:De(e,be,Ie),z:t,r:1.2,hp:2,slow:.55,fuse:null,ax:0,ay:0})}function Om(){le.push({type:"fighter",bomber:1,pat:4,x:T(-1,1)*(q+8),y:-T(4,8),z:Re+20,bx:T(-4,4),by:T(be+2,be+7),r:2.8,hp:10,m:null,v:7,hold:T(50,70),t:0,fireT:3,dive:0,ph:T(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0,bt:T(1.5,2.5)})}function wf(n){for(let e=0;e<n;e++)le.push({type:"fighter",drone:1,dive:1,pat:0,x:T(-q-4,q+4),y:T(be-2,Ie),z:Re+e*6+T(0,10),bx:0,by:0,r:1.5,hp:1,m:null,v:Math.floor(Pe()*10),hold:40,t:0,fireT:99,ph:T(0,6),diveAt:0,ax:0,ay:0,az:0,spin:0,pitch:0})}function zm(){le.push({type:"turret",yset:1,x:T(-q*.8,q*.8),y:T(be+3,Ie-2),z:Re,r:2.3,hp:12,hold:T(38,60),t:0,fireT:T(1,2),ph:T(0,6),ax:0,ay:0})}function Fm(){let e=T(-q*.7,q*.7),t=T(be+2,Ie-1),i=T(-1.4,1.4),r=T(-1,1);for(let s=0;s<5;s++)le.push({type:"pow",pk:"star",yset:1,x:De(e+i*s,-q,q),y:De(t+r*s+Math.sin(s)*.8,be+.5,Ie),z:Re+s*5,r:1.1,ax:0,ay:0});wt+=5}function Af(){let n=Pe()<.5?-1:1;le.push({type:"sentinel",yset:1,x:n*T(4,q-2),y:T(be-4,be+3),z:Re+25,r:4.2,hp:30,t:0,shots:0,ax:0,ay:0}),Ct(j("\xA1CENTINELA ESTELAR!"),0,be+2,60,z.org),bt(110,.5,"sawtooth",.05,70)}function XM(n){le.some(e=>e.type==="sentinel")||Af()}function qM(n){!R.mix||ie<3||(R.mixT=(R.mixT==null?3:R.mixT)-n,!(R.mixT>0)&&(R.mix==="lasers"?(R.mixT=T(14,20),XM(R.sec)):R.mix==="bombs"?(R.mixT=T(4,6),Um(T(-q,q),T(be+1,Ie),Re)):R.mixT=99))}function YM(n){if(!(R.kind==="storm"||R.mix==="wind")){R.windV=0;return}R.windT=(R.windT||0)-n,R.windT<=0&&(R.windT=T(4,6.5),R.windTo=(Pe()<.5?-1:1)*T(4,7+.4*(R.sec|0))),R.windV=(R.windV||0)+((R.windTo||0)-(R.windV||0))*Math.min(1,n*1.5),I.tx=De(I.tx+R.windV*n,-q,q),Pe()<.18&&ui.push({x:R.windV>0?-q-6:q+6,y:T(be-2,Ie+1),z:T(I.zs+2,I.zs+40),vx:R.windV*6,vy:0,vz:Gt*.5,t:0,life:1.2,col:"#9fd8ff"})}function ZM(n){if(R.kind!=="gravity"&&!R.holeOn)return;let e=R.hole=R.hole||{x:0,y:(be+Ie)/2};e.x=Math.sin(ie*.25)*q*.55,e.y=(be+Ie)/2+Math.sin(ie*.37)*(Ie-be)*.3;let t=e.x-I.x,i=e.y-I.y,r=Math.hypot(t,i)||1,s=(5+.5*(R.sec-4))/Math.max(.6,r/6);I.tx=De(I.tx+t/r*s*n,-q,q),I.ty=De(I.ty+i/r*s*n,be,Ie),r<1.9&&(Pr("el agujero negro"),I.tx=De(I.x-t/r*6,-q,q),I.ty=De(I.y-i/r*4,be,Ie));for(let a of le)if(a.type==="rock"&&a.z<70){let o=e.x-a.x,l=e.y-a.y,h=Math.hypot(o,l)||1;a.vx=(a.vx||0)+(o/h*6-l/h*4)*n,a.vy=(a.vy||0)+(l/h*6+o/h*4)*n}}function JM(n){let e=Math.max(0,(R.sec|0)-2)/2;if(n==="meteor"){if(pm(Pe()<.45),Pe()<.35&&pm(!1),ie-(R.megaT||0)>6){R.megaT=ie;let t=3.8,i=Re/Gt,r=De(I.x+T(-3,3),-q,q),s=-30;le.push({type:"rock",yset:1,mega:1,x:r,y:De(I.y,be,Ie)+s,z:Re,r:t,hp:8,big:!0,hot:!0,m:rn(t),ax:0,ay:0,sx:1,sy:1,vx:0,vy:-s/i}),Ct(j("\xA1MEGAMETEORITO!"),r,be,40,z.org)}Pe()<.06*(1+.5*ut(3))&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.16,.3)/Fn}else if(n==="lasers")ie-(R.lasT||0)>Math.max(5,9-.3*e)&&le.filter(t=>t.type==="sentinel").length<2&&(R.lasT=ie,Af()),Pe()<.45&&le.push({type:"rock",yset:1,x:T(-q,q),y:T(be,Ie),z:Re,r:T(.9,1.4),hp:1,m:rn(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.06&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.3,.5);else if(n==="bombers")le.filter(t=>t.bomber).length<(ie>40?3:2)&&ie-(R.bT||-9)>4&&(R.bT=ie,Om()),ie>8&&ie-(R.lastF||0)>14&&le.filter(t=>t.type==="fighter"&&!t.bomber).length<3&&(R.lastF=ie,xs(3,0,30,50)),Pe()<.3&&le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re,r:1,hp:1,m:rn(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.4,.7);else if(n==="stars"){wt<R.total&&ie-(R.sT||-9)>3.2&&(R.sT=ie,Fm());let t=Pe();if(t<.45){let i=T(1,2.2);le.push({type:"rock",yset:1,x:T(-q,q),y:T(be,Ie),z:Re,r:i,hp:i>1.7?3:1,big:i>1.7,m:rn(i),ax:T(0,6),ay:T(0,6),sx:1,sy:1,vx:T(-2,2),vy:T(-1,1)})}else t<.6&&le.push({type:"mine",yset:1,x:T(-q,q),y:T(be+1,Ie-.5),z:Re,r:1.1,hp:1,ph:T(0,6),hunter:Pe()<.5});Zt=T(.3,.5)/Fn,wt>=R.total&&!le.some(i=>i.pk==="star")&&On(Ke>=R.need,Ke>=R.need?"":ve("ESTRELLAS {0}/{1}",Ke,R.need)+" \xB7 "+ve("Te faltaron {0} estrellas",R.need-Ke))}else if(n==="swarm"){if(wt<R.need+25&&le.filter(t=>t.drone).length<14){let t=4+Math.floor(Pe()*4);wf(t),wt+=t}Pe()<.05&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(1.1,1.8)/Fn}else if(n==="storm"){let t=T(.9,1.6);if(le.push({type:"rock",yset:1,hot:Pe()<.3,x:T(-q-6,q+6),y:T(be,Ie),z:Re,r:t,hp:1,m:rn(t),ax:T(0,6),ay:T(0,6),sx:2,sy:2,vx:(R.windV||0)*.8,vy:0}),ie-(R.zT||0)>5.5){R.zT=ie;let i=Pe()<.5?I.x:T(-q,q),r=Pe()<.5?I.y:T(be,Ie);Wc(i,r,1,.4,i+T(-4,4),be-16,I.zs+T(25,45))}Pe()<.05&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.2,.35)/Fn}else if(n==="gravity"){let t=R.hole||{x:0,y:-8};if(wt<R.total&&ie-(R.lastCell||0)>1.9){R.lastCell=ie,wt++;let r=T(0,6.28),s=T(3.2,6);le.push({type:"cell",yset:1,x:De(t.x+Math.cos(r)*s,-q,q),y:De(t.y+Math.sin(r)*s*.7,be+.5,Ie),z:Re,r:1,ax:0,ay:0})}let i=T(.9,1.5);le.push({type:"rock",yset:1,x:T(-q,q),y:T(be,Ie),z:Re,r:i,hp:1,m:rn(i),ax:0,ay:0,sx:2,sy:2,vx:0,vy:0}),Zt=T(.3,.5)/Fn,wt>=R.total&&!le.some(r=>r.type==="cell")&&On(Ke>=R.need,Ke>=R.need?"":ve("CELDAS {0}/{1}",Ke,R.need)+" \xB7 "+ve("Te faltaron {0} celdas de energ\xEDa",R.need-Ke))}else n==="turrets"&&(le.filter(t=>t.type==="turret").length<(ie>50?3:2)&&ie-(R.tT||-9)>5&&(R.tT=ie,zm()),ie>10&&ie-(R.lastF||0)>16&&!le.some(t=>t.type==="fighter")&&(R.lastF=ie,xs(3,1,30,50)),Pe()<.3&&le.push({type:"rock",x:T(-q,q),y:T(-un,un),z:Re,r:1,hp:1,m:rn(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0}),Zt=T(.4,.7))}var $M=["rocks","squad","comets","mines","graveyard","bombers","sentinel","drones","giantcomet","jellies","turrets","hole","carrier"],KM={rocks:1,squad:1,comets:2,mines:2,graveyard:2,bombers:3,sentinel:3,drones:4,giantcomet:4,jellies:5,turrets:6,hole:6,carrier:7},jM={rocks:"Asteroides",squad:"Escuadrones",comets:"Cometas",mines:"Minas cazadoras",graveyard:"Cementerio de naves",bombers:"Bombarderos",sentinel:"Centinela estelar",drones:"Drones kamikaze",giantcomet:"Cometa gigante",jellies:"Medusas",turrets:"Torretas",hole:"Agujero negro errante",carrier:"Nave nodriza",stars:"Lluvia de estrellas",cargo:"Contenedor de carga"};function QM(){return{free:!0,kind:"free",lv:1,lt:0,sec:0,name:"Modo libre",goal:()=>j("Aguanta todo lo que puedas"),time:1e9,col:z.grn,scene:["rocks","squad"],tm:{}}}function eE(n,e){if(n%4===3)return["cargo","rocks","squad"];let t=$M.filter(s=>KM[s]<=n),i=Math.min(t.length,Pe()<.5?3:4),r=null;for(let s=0;s<40;s++){let a=t.slice().sort(()=>Pe()-.5).slice(0,i),o=a.filter(l=>e.includes(l)).length;if(!(a.includes("hole")&&a.includes("giantcomet"))&&(r=a,o<=Math.max(0,i-2)))break}return r}function tE(n){let e=(n/5-1)%5,t=[0,1,2,3,4][e],i=er[(n/5-1)%er.length];R.tint=Xc[n/5%Xc.length],R.bossName=i,R.bossT=ie,R.titanLv=n;let r=Math.round(520*es);Ee={variant:t,x:0,y:-2,z:105,hp:r,max:r,phase:1,t:0,cores:[],fireT:2.5},R.bannerT=ie+3,R.sceneTxt=ve("\xA1TIT\xC1N {0}!",i),bt(80,.8,"sawtooth",.07,40)}var Bm=.016;function nE(n){Bm=n,Ee||(R.lt+=n);let e=1+Math.floor(R.lt/20);if(e!==R.lv){if(R.lv=e,R.sec=Math.floor(e/2),Gt=Math.min(60,34*(1+.03*e)),es*=1.04,R.bannerT=ie+2.6,R.tm={},R.holeOn=!1,R.hole=null,bt(660,.2,"square",.05,990),e%5===0&&R.titanLv!==e){tE(e);return}R.scene=eE(e,R.scene||[]),R.sceneTxt=R.scene.map(t=>j(jM[t])).join(" \xB7 ")}if(Ee){ie-R.bossT>90?(Ct(j("El Tit\xE1n se retira"),Ee.x,Ee.y-6,30,z.gry),Ee=null):wn("rocks",T(2.2,3.2),()=>cf());return}for(let t of R.scene)mm[t]&&mm[t]();wn("pow",T(5,8),()=>le.push({type:"pow",yset:1,x:T(-q*.8,q*.8),y:T(be+1,Ie-.5),z:Re,r:1.2,ax:0,ay:0})),R.holeOn=R.scene.includes("hole")}function wn(n,e,t){R.tm[n]=(R.tm[n]==null?.5:R.tm[n])-Bm,R.tm[n]<=0&&(R.tm[n]=e,t())}var ji=n=>le.reduce((e,t)=>e+(!t.dead&&n(t)?1:0),0);function cf(){let n=Pe()<.2,e=n?T(2,2.7):T(.9,1.5),t=Pe()<.5,i=Re/Gt,r=t?T(-12,12):0,s=t?-T(10,20):0;le.push({type:"rock",yset:1,x:T(-q,q)+r,y:T(be,Ie)+s,z:Re,r:e,hp:n?3:1,big:n,hot:t&&Pe()<.5,m:rn(e),ax:T(0,6),ay:T(0,6),sx:T(-3,3),sy:T(-3,3),vx:-r/i,vy:-s/i})}var mm={rocks:()=>wn("rocks",T(.7,1.1),cf),squad:()=>wn("squad",9,()=>{ji(n=>n.sq)||DM(3+Math.min(2,R.lv>>3))}),comets:()=>wn("comets",T(1.1,1.6),()=>{let n=Pe()<.5?1:-1,e=Re/Gt,t=n*T(16,24),i=-T(6,16);le.push({type:"rock",comet:!0,yset:1,hot:!0,x:T(-q,q)+t,y:T(be,Ie)+i,z:Re,r:T(.9,1.4),hp:1,m:rn(1.2),ax:0,ay:0,sx:4,sy:3,vx:-t/e*1.1,vy:-i/e})}),mines:()=>wn("mines",1.7,()=>{ji(n=>n.type==="mine")<5&&le.push({type:"mine",yset:1,x:T(-q,q),y:T(be+1,Ie-.5),z:Re,r:1.1,hp:1,ph:T(0,6),hunter:!0})}),graveyard:()=>wn("graveyard",T(.8,1.2),()=>{if(ji(n=>n.wreck)<8){let n=T(1.3,2.2);le.push({type:"rock",wreck:1,yset:1,x:T(-q,q),y:T(be,Ie),z:Re,r:n,hp:2,m:null,ax:T(0,6),ay:T(0,6),sx:T(-.8,.8),sy:T(-.8,.8),vx:T(-1,1),vy:T(-.5,.5)})}}),bombers:()=>wn("bombers",10,()=>{ji(n=>n.bomber)||Om()}),sentinel:()=>wn("sentinel",13,()=>{ji(n=>n.type==="sentinel")||Af()}),drones:()=>wn("drones",7,()=>{ji(n=>n.drone)<3&&wf(4)}),giantcomet:()=>wn("giantcomet",7,()=>{let n=Pe()<.5?1:-1,e=Re/Gt*1.3,t=n*T(20,26),i=-T(10,16),r=De(I.x+T(-3,3),-q,q);le.push({type:"rock",comet:!0,big:!0,yset:1,hot:!0,x:r+t,y:De(I.y,be,Ie)+i,z:Re,r:4.5,hp:12,slow:.75,m:rn(4.5),ax:0,ay:0,sx:1.5,sy:1,vx:-t/e,vy:-i/e}),Ct(j("\xA1COMETA GIGANTE!"),r,be+3,60,z.cyan)}),jellies:()=>wn("jellies",2,()=>{ji(n=>n.jelly)<5&&le.push({type:"mine",jelly:1,yset:1,x:T(-q,q),y:T(be+1,Ie-.5),z:Re,r:1.2,hp:2,ph:T(0,6),hunter:!0,slow:.55})}),turrets:()=>wn("turrets",9,()=>{ji(n=>n.type==="turret")<2&&zm()}),hole:()=>{},carrier:()=>wn("carrier",25,()=>{if(!ji(n=>n.type==="carrier")){let n=Pe()<.5?-1:1;le.push({type:"carrier",yset:1,x:n*(q+30),y:be+1,z:95,vx:-n*3.2,r:7,hp:Math.round(60*es),t:0,dT:2,ax:0,ay:0}),Ct(j("\xA1NAVE NODRIZA!"),0,be+2,60,z.org)}}),stars:()=>{wn("stars",2.4,()=>Fm()),wn("rocks",T(2,3),cf)},cargo:()=>wn("cargo",14,()=>{if(!ji(n=>n.type==="cargo")){let n=T(-q*.6,q*.6),e=T(be+3,Ie-2);le.push({type:"cargo",yset:1,x:n,y:e,z:Re,r:2.6,hp:15,slow:.45,ax:0,ay:0,sx:.3,sy:.2}),Ct(j("\xA1CONTENEDOR DE CARGA!"),n,e-4,60,z.yel),xs(2,0,30,45)}})};function iE(n){let e=Ee;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let i=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,bt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,i=e.ct<1.3?I.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(i-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}e.variant===2?(e.x=Math.sin(e.t*.75)*12,e.y=-7+Math.sin(e.t*1.1)*5.5):(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2),e.variant||sE(n),Dm(e,n);for(let i of["breath","zap","shut","sweep"])e[i]>0&&(e[i]-=n);e.variant===2&&((e.trail=e.trail||[]).unshift([e.x,e.y,e.z]),e.trail.length>100&&(e.trail.length=100)),e.variant===1&&FM(e,n);let t=1/(1+.035*(R.sec|0))*(e.phase===3?.75:1);if(e.fireT-=n,e.fireT<=0&&!(e.variant===1&&e.open)){if(ie-(e.roarT==null?-9:e.roarT)>2.4&&(e.roarT=ie,Em(e.variant)),e.phase===2){e.fireT=1.2;for(let i of le)i.type==="core"&&An(i.x,i.y,i.z,I.x,I.y,T(28,40),["spore","acid","fire","zap","beam"][e.variant])}else if(e.variant===1)zM(e,t);else if(e.variant===2)BM(e,t);else if(e.variant===3)HM(e,t);else if(e.variant===4)kM(e,t);else if(e.phase===1){e.fireT=1.8;let i=6,r=T(17,27);for(let s=0;s<i;s++){let a=Math.PI*2*s/i+e.t;An(e.x,e.y,e.z-4,I.x+Math.cos(a)*4,I.y+Math.sin(a)*2,r+s,"spore")}An(e.x,e.y,e.z-4,I.x,I.y,r+8,"spore")}else{e.fireT=.9;for(let i=0;i<7;i++){let r=Math.PI*2*i/7+e.t*2;An(e.x,e.y,e.z-4,I.x+Math.cos(r)*6,I.y+Math.sin(r)*2,T(20,32),"spore")}}bt(180,.2,"sawtooth",.04,90)}e.phase===2&&!le.some(i=>i.type==="core")&&(e.phase=3,Ct(j("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,z.yel),bt(400,.4,"square",.05,900))}function sE(n){let e=Ee;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+Pe()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,h=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-I.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=I.x,t.ty=I.y,t.tz=I.zs,bt(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),d=u*u*(3-2*u);h+=(t.tx-h)*d,f+=(t.ty-f)*d,c+=(t.tz-c)*d,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);h+=(t.tx-h)*u,f+=(t.ty-f)*u,c+=(t.tz-c)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+Pe()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let d=u/17,m=a+r*6,x=o+s*6+2,g=(l+c)/2+3,p=1-d;t.pts.push([p*p*a+2*p*d*m+d*d*h,p*p*o+2*p*d*x+d*d*f,p*p*l+2*p*d*g+d*d*c])}if(_e===Rt)for(let u=11;u<18;u++){let d=t.pts[u];if(Math.abs(d[2]-I.zs)<1.8&&Math.hypot(d[0]-I.x,d[1]-I.y)<1.1+(1.1-u*.048)){Pr("un tent\xE1culo");break}}}}function Hm(n){let e=Ee;if(e.phase!==2){if(e.variant===4&&e.shut>0){Pe()<.06&&Ct(j("\xA1BLINDADO!"),e.x,e.y-7,20,z.gry);return}if(e.variant===1&&e.open===2&&(n*=2.5,Pe()<.05&&Ct(j("\xA1PUNTO D\xC9BIL!"),e.x,e.y-7,20,z.yel)),e.hp-=n,At+=10*n,Pe()<.3&&sn(e.x+T(-4,4),e.y+T(-4,4),e.z-5,z.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,Ct(j("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,z.yel),bt(260,.4,"square",.05,700),Rn=Rn.filter(t=>t!==e);for(let t=0;t<3;t++)le.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:rn(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(sn(e.x,e.y,e.z,z.grn,90),sn(e.x,e.y,e.z,z.yel,60),Un(.3),At+=3e3,Ee=null,ti?(fi("cr",1500),Ss+=100,Ct(j("\xA1TIT\xC1N DERROTADO!")+" +1.500",0,-8,20,z.yel),R.bannerT=ie+2.5,R.sceneTxt=j("\xA1TIT\xC1N DERROTADO!")):On(!0))}}function rE(){if(Ai>0||ut(15)>0){let t=v*8,i=me-v*21,r=Ai>0;U.save(),U.globalAlpha=r?.95:.35,U.fillStyle="rgba(255,77,94,.25)",U.strokeStyle=z.red,U.lineWidth=2*Jt,U.beginPath(),U.arc(t,i,v*4.6,0,7),U.fill(),U.stroke(),U.restore(),ne("\u{1F4A3}",t,i,v*4.4,"#fff","center","bold",r?1:.4),(Ai>1||!r)&&ne(r?"x"+Ai:Math.ceil([0,90,70,50][ut(15)]-Co)+"s",t+v*4.5,i-v*3.8,v*2.6,r?z.yel:z.gry)}{let t=v*15;Da>0&&(ne(ve("C\xC1MARA LENTA {0} s",Math.ceil(Da)),v*3,t,v*2.8,z.pur,"left"),t+=v*4),Dr>0&&ne(ve("TRIPLE DISPARO {0} s",Math.ceil(Dr)),v*3,t,v*2.8,z.cyan,"left")}if(R&&R.bannerT&&ie<R.bannerT&&_e===Rt&&R.free)Or(ve("NIVEL {0}",R.lv),D/2,me*.3,v*8,z.yel),ne(R.sceneTxt||"",D/2,me*.3+v*8,v*3.2,Ee?z.mag:z.cyan,"center","bold",1,D*.92);else if(R&&R.bannerT&&ie<R.bannerT&&_e===Rt){let t=Math.min(1,(R.bannerT-ie)*2);Or(ve("OLEADA {0}/3",(R.wave||0)+1),D/2,me*.3,v*8,z.yel),ne(j("\xA1Respira! Premios a la vista"),D/2,me*.3+v*8,v*3.4,z.grn,"center","bold",t)}for(let t=0;t<Fr;t++){U.strokeStyle=t<di?z.cyan:"#334",U.fillStyle=t<di?"rgba(34,240,255,.25)":"transparent",U.lineWidth=2*Jt;let i=Math.min(v*5.6,v*26/Fr),r=v*5+t*i,s=v*7;U.beginPath(),U.moveTo(r,s-v*2.4),U.lineTo(r+v*2.2,s-v*1.4),U.lineTo(r+v*1.8,s+v*1.4),U.lineTo(r,s+v*2.6),U.lineTo(r-v*1.8,s+v*1.4),U.lineTo(r-v*2.2,s-v*1.4),U.closePath(),U.fill(),U.stroke()}ne(yn(Math.round(At)),D-v*15,v*7,v*5,"#fff","right"),U.strokeStyle="#fff",U.lineWidth=2*Jt,U.beginPath(),U.arc(D-v*7,v*7,v*4,0,7),U.stroke(),U.fillStyle="#fff",U.fillRect(D-v*8.4,v*5.2,v*.9,v*3.6),U.fillRect(D-v*6.5,v*5.2,v*.9,v*3.6);let n="",e=0;if(R.free&&Ee)n=ve("TIT\xC1N {0}",R.bossName),e=Ee.hp/Ee.max;else if(R.free)n=ve("LIBRE \xB7 NIVEL {0} \xB7 {1}",R.lv,Math.floor(ie)+" s"),e=R.lt%20/20;else if(R.kind==="meteor"||R.kind==="lasers"||R.kind==="storm")n=ve("BALIZA {0} s",Math.max(0,Math.ceil(R.time-ie))),e=ie/R.time;else if(R.kind==="stars")n=ve("ESTRELLAS {0}/{1}",Ke,R.need),e=Ke/R.need;else if(R.kind==="bombers")n=ve("BOMBARDEROS {0}/{1} \xB7 {2} s",Ke,R.need,Math.max(0,Math.ceil(R.time-ie))),e=Ke/R.need;else if(R.kind==="turrets")n=ve("TORRETAS {0}/{1} \xB7 {2} s",Ke,R.need,Math.max(0,Math.ceil(R.time-ie))),e=Ke/R.need;else if(R.kind==="swarm")n=ve("DRONES {0}/{1}",Ke,R.need),e=Ke/R.need;else if(R.kind==="gravity")n=ve("CELDAS {0}/{1}",Ke,R.need),e=Ke/R.need;else if(R.kind==="rocks")n=ve("BALIZA {0} s",Math.max(0,Math.ceil(R.time-ie))),e=ie/R.time;else if(R.kind==="rings")n=ve("ANILLOS {0}/{1}",wi,R.need),e=wi/R.need;else if(R.kind==="squad")n=ve("CAZAS {0}/{1}",Ke,R.need),e=Ke/R.need;else if(R.kind==="trench"){let t=Math.round(wi/R.len*100);n=ve("TRINCHERA {0} %",t),e=wi/R.len}else R.kind==="boss"?(n=R.boss,e=Ee?Ee.hp/Ee.max:0):R.kind==="mines"||R.kind==="nebula"?(n=ve("BALIZA {0} s",Math.max(0,Math.ceil(R.time-ie))),e=ie/R.time):R.kind==="cells"?(n=ve("CELDAS {0}/{1}",Ke,R.need),e=Ke/R.need):R.kind==="hunt"&&(n=ve("INTERCEPTORES {0}/{1} \xB7 {2} s",Ke,R.need,Math.max(0,Math.ceil(R.time-ie))),e=Ke/R.need);ne(n,D/2,v*5,v*3.6,R.col),Math.abs(R.windV||0)>1&&ne(R.windV>0?j("VIENTO")+" \u25B6\u25B6":"\u25C0\u25C0 "+j("VIENTO"),D/2,v*12.5,v*3,"#9fd8ff","center","bold",.6+.4*Math.sin(ie*6)),U.fillStyle="rgba(255,255,255,.12)",U.fillRect(D*.3,v*8,D*.4,v*1.2),U.fillStyle=R.col,U.fillRect(D*.3,v*8,D*.4*De(e,0,1),v*1.2);{let t=Bf(),i=(I.tz-Nr)/(Po-Nr),r=t.y1-i*(t.y1-t.y0);U.globalAlpha=.35,U.fillStyle="#0a1430",U.beginPath(),U.roundRect(t.x-v*2,t.y0-v*2,v*4,t.y1-t.y0+v*4,v*2),U.fill(),U.globalAlpha=.7,U.strokeStyle=z.cyan,U.lineWidth=1.5*Jt,U.stroke(),U.globalAlpha=1,U.fillStyle=z.cyan,U.beginPath(),U.arc(t.x,r,v*2.6,0,7),U.fill(),ne("\u25B2",t.x,t.y0-v*5,v*3,z.cyan),ne("\u25BC",t.x,t.y1+v*5,v*3,z.cyan);let s=(Ie-I.y)/(Ie-be);U.globalAlpha=.6,U.fillStyle=z.grn,U.fillRect(v*3,me*.62-s*me*.2,v*1.2,s*me*.2),U.strokeStyle=z.grn,U.strokeRect(v*3,me*.42,v*1.2,me*.2),U.globalAlpha=1}U.globalAlpha=I.rollCd>0?.3:.9,U.strokeStyle=z.cyan,U.lineWidth=2*Jt,U.beginPath(),U.arc(v*8,me-v*9,v*4.2,0,7),U.stroke(),ne("\u27F2",v*8,me-v*9,v*5,z.cyan),U.globalAlpha=1}function aE(){U.save(),U.shadowColor=z.cyan,U.shadowBlur=v*4,ne(j("HORIZONTE"),D/2,me*.075,v*11,"#E9FDFF"),U.restore(),ne("E S Q U I V A",D/2,me*.075+v*9,v*3.6,z.yel),ne(j("AVENTURA 3D"),D/2,me*.075+v*15,v*3.4,z.mag),ne(`\u25C6 ${yn(ns("cr"))}`,v*5,v*6,v*3.4,"#FFD23A","left"),Uo&&ne(j("MODO ADMINISTRADOR \xB7 todos los niveles abiertos"),D/2,me*.075+v*22,v*2.8,z.org,"center","bold",1,D*.9);let n=me*.36,e=v*13.4,t=v*11.6;{let s=Cm(),a=La/5-1;Bi=De(Bi,0,a);let o=Bi,l=zr(o*5),h=!af(o*5);ne(ve("NIVELES {0}-{1} \xB7 {2}",o*5+1,o*5+5,Rm(zr(o*5))),D/2,me*.335,v*3.1,h?z.yel:z.gry,"center","bold",1,D*.7),Bi>0&&(ne("\u25C0",v*6,me*.335,v*5,"#fff"),Cn.push({id:"secprev",x:0,y:me*.335-v*5,w:v*14,h:v*10})),Bi<a&&(ne("\u25B6",D-v*6,me*.335,v*5,"#fff"),Cn.push({id:"secnext",x:D-v*14,y:me*.335-v*5,w:v*14,h:v*10}));for(let f=0;f<5;f++){let c=Bi*5+f,u=n+f*e,d=Mf(c),m=D*.08,x=D*.84,g=!Jc(c),p=!(!g||!af(c));U.save(),U.globalAlpha=g?.35:1,U.strokeStyle=d.col,U.lineWidth=2*Jt,U.shadowColor=d.col,U.shadowBlur=v*1.5,U.fillStyle="rgba(6,10,26,.72)",U.beginPath(),U.roundRect(m,u,x,t,v*3),U.fill(),U.stroke(),U.restore(),ne(String(c+1),m+v*6.5,u+t/2,v*(c+1>99?4:5.5),d.col,"center","bold",g?.4:1),ne(g?"\u{1F512} "+lf(d):lf(d),m+v*13,u+t*.36,v*3.6,"#fff","left","bold",g?.5:1,x*.55),ne(p?ve("Supera el nivel {0} para desbloquearlo",c):d.goal(),m+v*13,u+t*.7,v*2.6,p?z.yel:z.gry,"left","normal",g?.75:1,x*.62);let _=$n.stars[c]||0;for(let y=0;y<3;y++)ne("\u2605",m+x-v*14+y*v*4.4,u+t*.36,v*3.8,y<_?z.yel:"#333");$n.best[c]&&ne(ve("R\xC9CORD {0}",yn($n.best[c])),m+x-v*3,u+t*.72,v*2.5,z.gry,"right","normal"),g||Cn.push({id:"lv"+c,x:m,y:u,w:x,h:t})}if(h){let f=D*.1,c=D*.8,u=n+e*1.1,d=e*2.9;U.save(),U.strokeStyle=z.yel,U.lineWidth=2.5*Jt,U.shadowColor=z.yel,U.shadowBlur=v*3,U.fillStyle="rgba(8,10,24,.94)",U.beginPath(),U.roundRect(f,u,c,d,v*3),U.fill(),U.stroke(),U.restore(),ne(ve("\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}",Df(l),l*10+1,l*10+10),D/2,u+v*6,v*3.4,z.yel,"center","bold",1,c*.92);let m=ns("crys")>=Hc;Vi(ve("DESBLOQUEAR \xB7 {0} \u25C7",Hc),D/2,u+v*15,c*.86,v*8.5,m?z.cyan:"#556","buysec"),ne(ve("Tienes {0} cristales",yn(ns("crys"))),D/2,u+v*22,v*2.6,m?z.grn:z.gry,"center","normal"),Vi(ve("PASE GAL\xC1CTICO \xB7 {0}",Ef),D/2,u+v*30,c*.86,v*8.5,z.mag,"pass3"),ne(Ho>0?j("Disponible pr\xF3ximamente en Google Play"):j("Abre los 90 niveles de una vez"),D/2,u+v*37,v*2.6,Ho>0?z.yel:z.gry,"center","normal",1,c*.9)}}let i=n+5*e+v*2;ne(ve("Comodidad (c\xE1mara fija): {0}",j(Ir?"S\xCD":"NO")),D/2,i,v*3,z.gry,"center","normal"),Cn.push({id:"comfort",x:D*.1,y:i-v*3,w:D*.8,h:v*6}),i+=v*4.4,ne(ve("Pilotas: {0} \xB7 nivel {1}",j(gn[xe.p.shipSel].name),xe.p.ships[xe.p.shipSel].lv),D/2,i,v*2.6,z.gry,"center","normal",.9);let r=Math.min(me-v*9,i+v*11);ci("TALLER",D*.28,r,z.org,"taller",D*.4),ci("VOLVER",D*.72,r,z.pur,"back",D*.4)}function oE(){U.globalAlpha=.55,U.fillStyle="#000",U.fillRect(0,me*.27,D,me*.36),U.globalAlpha=1,ti?Or(j("MODO LIBRE"),D/2,me*.33,v*8,z.grn):(Or(ve("NIVEL {0}",tn+1),D/2,me*.33,v*8,R.col),ne(ve("SECTOR {0} \xB7 {1}",Df(zr(tn)),Rm(zr(tn))),D/2,me*.295,v*2.8,z.gry)),ne(lf(R),D/2,me*.4,v*4.6,"#fff","center","bold",1,D*.92),ne(R.goal(),D/2,me*.45,v*3.6,z.yel);let n=me*.5;for(let e of No(j("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),D*.86,v*2.8))ne(e,D/2,n,v*2.8,z.gry,"center","normal"),n+=v*3.8;for(let e of No(j("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),D*.86,v*2.6))ne(e,D/2,n,v*2.6,z.gry,"center","normal",.7),n+=v*3.6}function lE(){if(U.globalAlpha=.6,U.fillStyle="#000",U.fillRect(0,0,D,me),U.globalAlpha=1,ti){Or(j("PARTIDA TERMINADA"),D/2,me*.22,v*7,z.cyan),ne(ve("Nivel {0} \xB7 {1} s",R.lv,Math.floor(ie)),D/2,me*.285,v*3.6,z.yel),ne(`${yn(Math.round(At))} ${j("puntos")}`,D/2,me*.35,v*5,"#fff"),ne(Vc?j("\xA1NUEVO R\xC9CORD!"):ve("R\xE9cord: {0}",yn(Lc)),D/2,me*.395,v*3.4,Vc?z.yel:z.gry),Gi&&ne(ve("+{0} cr\xE9ditos",yn(Gi*10)),D/2,me*.435,v*3.2,"#FFD23A"),vs&&ne(vs,D/2,me*.47,v*3.4,z.cyan),Cr&&ne(Cr,D/2,me*.47+(vs?v*4.4:0),v*3.2,z.grn,"center","bold",1,D*.9);let e=me*.54;ci("OTRA VEZ",D/2,e,z.cyan,"freeagain"),e+=v*15,ci("TALLER",D/2,e,z.org,"taller"),e+=v*15,ci("MEN\xDA",D/2,e,z.pur,"menu");return}if(Or(j(Ei?"NIVEL SUPERADO":"NIVEL FALLIDO"),D/2,me*.22,v*7,Ei?z.grn:z.red),!Ei&&of){let e=of.split(" \xB7 ");ne(e[0],D/2,me*.285,v*3.8,z.yel,"center","bold",1,D*.9),e[1]&&ne(e[1],D/2,me*.325,v*3,"#fff","center","normal",1,D*.9)}if(Ei)for(let e=0;e<3;e++)ne("\u2605",D/2+(e-1)*v*13,me*.3,v*11,e<Math.max(1,di)?z.yel:"#333");ne(`${yn(Math.round(At))} ${j("puntos")}`,D/2,me*.39,v*5,"#fff"),Gi&&ne(ve("+{0} cr\xE9ditos",yn(Gi*10))+(Hi.nuc?ve(" \xB7 +{0} n\xFAcleos",Hi.nuc):"")+(Hi.frag?ve(" \xB7 +{0} fragmentos",Hi.frag):"")+(Hi.lic?ve(" \xB7 +{0} licencia de vuelo",Hi.lic):""),D/2,me*.43,v*3.2,"#FFD23A","center","bold",1,D*.94),vs&&ne(vs,D/2,me*.465,v*3.4,z.cyan),Cr&&ne(Cr,D/2,me*.465+(vs?v*4.2:0),v*3.1,z.grn,"center","bold",1,D*.9);let n=me*.52;Ei&&tn+1<La&&Jc(tn+1)?(ci("SIGUIENTE",D/2,n,z.grn,"next"),n+=v*15):Ei&&tn+1<La&&(ne(ve("Desbloquea el sector {0}",Df(zr(tn+1))),D/2,n-v*4,v*3.2,z.yel),ne(ve("{0} cristales o Pase Gal\xE1ctico ({1})",Hc,Ef),D/2,n+v*.5,v*2.6,z.gry,"center","normal"),n+=v*6,ci("VER SECTOR",D/2,n+v*3,z.yel,"gosector"),n+=v*18),Ei||(ci("REINTENTAR",D/2,n,z.cyan,"retry"),n+=v*15),ci("TALLER",D/2,n,z.org,"taller"),n+=v*15,ci("MEN\xDA",D/2,n,z.pur,"menu")}function cE(){U.globalAlpha=.6,U.fillStyle="#000",U.fillRect(0,0,D,me),U.globalAlpha=1,Or(j("PAUSA"),D/2,me*.3,v*9,z.cyan),ci("CONTINUAR",D/2,me*.45,z.grn,"resume"),ci("TALLER",D/2,me*.45+v*15,z.org,"taller"),ci("MEN\xDA",D/2,me*.45+v*30,z.pur,"menu")}var Kn=window.EsquivaAndroid||null,Rf=window.parent!==window;if(Kn)try{ts=Kn.getLang()|0,document.documentElement.lang=["es","en","zh"][ts]}catch{}var Ua=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Cf=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],hf=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],nr=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],gn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],km=["Ataque","Escudo","Velocidad","Casco"],uf=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],hE=[10,20,35,50],uE=[0,6,14,30],fE=[0,3e3,9e3,22e3],Pf=["MORRO","ALAS","MOTORES","CA\xD1ONES"],bs=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],Oa=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],Fo=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],ff=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],dE=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y cr\xE9ditos","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],Gm=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],pE=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],mE=[1,2,3.2],Vm=(n,e)=>Math.round(pE[n]*mE[Math.min(2,e)]/5)*5,Wm=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],gE=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],xe={p:null};function yE(){return gn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function xE(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==gn.length)&&(n.ships=yE());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=De(n.paint,0,Oa.length-1),n.trail=De(n.trail,0,Fo.length-1),n.shipSel=De(n.shipSel,0,gn.length-1),n.ships[n.shipSel].own||(n.shipSel=0);for(let e of n.ships)e.paint=De(e.paint==null?n.paint:+e.paint||0,0,Oa.length-1),e.trail=De(e.trail==null?n.trail:+e.trail||0,0,Fo.length-1);return n.paint=n.ships[n.shipSel].paint,n.trail=n.ships[n.shipSel].trail,n}function If(){try{Uo=Kn&&Kn.isAdmin?!!Kn.isAdmin():!!Wi.get("admin_ok",!1)}catch{Uo=!1}let n=null;if(Kn)try{n=JSON.parse(Kn.getProg())}catch{}return n||(n=Wi.get("prog",{})),xe.p=xE(n),xe.p}function Tn(){let n=xe.p,e=Xo(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:Oa[n.paint][1]||0},n.hull=gn[n.shipSel].hull,Kn)try{Kn.setProg(JSON.stringify(n))}catch{}else{let t=Wi.get("prog",{});Wi.set("prog",Object.assign(t,n))}}var ns=n=>n==="cr"?xe.p.scrap*10:xe.p[n]|0;function fi(n,e){n==="cr"?xe.p.scrap=Math.max(0,xe.p.scrap+Math.round(e/10)):xe.p[n]=Math.max(0,(xe.p[n]|0)+e)}var df=n=>Object.keys(n).every(e=>ns(e)>=n[e]);function Wo(n){if(!df(n))return!1;for(let e in n)fi(e,-n[e]);return!0}var yn=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,ts===0?".":",");function vE(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${yn(n[e])} ${j(Ua.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var Zu=n=>Math.round(50+8*Math.pow(n,1.3));function ws(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=Zu(e);)t-=Zu(e),e++;return{lv:e,into:t,need:e<100?Zu(e):0,name:Cf[Math.min(10,Math.floor(e/10))]}}var vs="";function Br(n){let e=ws(xe.p.xp).lv;xe.p.xp+=Math.max(0,Math.round(n));let t=ws(xe.p.xp).lv;return t>e&&(xe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(xe.p.crys+=2,xe.p.plan+=1),vs=ve("\xA1RANGO {0}! \xB7 {1}",t,j(ws(xe.p.xp).name))),t>e}function Xo(n,e){let t=gn[n],i=xe.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,h)=>l+t.gr[h]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,h)=>{let f=(bs[h][l]||{}).m;f&&f.forEach((c,u)=>o[u]+=c)}),{tier:s,lv:r,v:a.map((l,h)=>Math.round(l*o[h]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function Lf(n){let e=xe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=hE[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:fE[t],frag:uE[t]}}}return{evolve:!1,cost:{cr:Math.round((220+60*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/3)}}}function _E(n){let e=Lf(n);if(!e||!Wo(e.cost))return!1;let t=xe.p.ships[n];return e.evolve?(t.evo++,Br(80)):(t.lv++,Br(15)),Tn(),!0}function ME(n){let e=gn[n],t=ws(xe.p.xp).lv;return xe.p.ships[n].own||t<e.rank||!Wo({plan:e.plans})?!1:(xe.p.ships[n].own=1,Tn(),!0)}function pf(n,e){let t=bs[n][e];return e===0||ws(xe.p.xp).lv>=(t.rank||0)||(xe.p.partsOwned[n]||[]).includes(e)}var Xm=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},EE=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},qm=()=>xe.p.lastChestDay!==Xm(),Bo=()=>(qm()?1:0)+(xe.p.artPend|0);function qc(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var gm={cr:[150,300,600,1200,2500,5e3],nuc:[1,1,2,4,7,12],frag:[0,1,2,3,6,10],crys:[0,0,0,1,3,6],plan:[0,0,0,1,1,2],caps:[0,0,1,1,2,3]};function SE(){if(!Bo())return null;let n=xe.p.chestStreak;qm()?(xe.p.chestStreak=xe.p.lastChestDay===EE()?xe.p.chestStreak+1:1,n=xe.p.chestStreak,xe.p.lastChestDay=Xm()):xe.p.artPend--;let e=qc(ws(xe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in gm){let o=gm[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;fi(a,l),s[a]=l}}return typeof xe.p.cores=="number"&&(xe.p.cores=Math.min(9,xe.p.cores+1)),xe.p.artSeen=!0,Br(20),Tn(),{rar:r,got:s}}function bE(){let n=null,e=0;for(;Bo()&&e<50;){let t=SE();if(!t)break;e++,n||(n={rar:t.rar,got:{}}),n.rar=Math.max(n.rar,t.rar);for(let i in t.got)n.got[i]=(n.got[i]||0)+t.got[i]}return n&&(n.n=e),n}function TE(){if(!Wo({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(bs.forEach((i,r)=>i.forEach((s,a)=>{pf(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(xe.p.partsOwned[i]=xe.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);fi(t,i),e={k:t,n:i}}return Br(5),Tn(),e}var wE=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],ym=[null,11824127,16756768,4181920,16726862],xm=[null,2757712,9067038,2906746,3811886];function AE(n,e,t){t=t|0;let i=Object.assign({},wE[n]);ym[t]&&(i.glow=ym[t],i.body=new Ge(i.body).lerp(new Ge(xm[t]),.55).getHex(),i.body2=new Ge(i.body2).lerp(new Ge(xm[t]),.35).getHex());let r=e!=null?new Ge(e).lerp(new Ge(i.body),.35):new Ge(i.body);return{body:new nt({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?V.hull.map:null}),body2:new nt({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new Xe({color:je(i.glow,2.6),toneMapped:!1}),dark:new nt({color:789776,roughness:.25,metalness:.3}),panel:new nt({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:V.glass,glowHex:i.glow}}function RE(n,e,t){return new Vs(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function CE(n){let e=new ms;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function ai(n,e,t,i){let r=new k(RE(CE(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Yt=(n,e,t,i)=>new k(new Vt(n,e,t),i),Mi=(n,e,t,i,r)=>new k(new hn(n,e,t,i),r);function Ym(n,e,t,i,r){let s=gn[n],a=AE(e,i,n),o=new st,l=new st;o.add(l);let[h,f,c,u]=t||[0,0,0,0],d=[],m=[1,1.35,.85,1.5][h],x=[1,.8,1.35,.7][h],g=[1,.85,1,1.2][f],p=[1,1.5,1,1.25][f];if(e===0){let E=new k(new Ni(1,0),a.body);E.scale.set(2.3*g,.42,2.5*m),l.add(E);let b=new k(new Ni(1,0),a.body2);b.scale.set(.75*x,.6,1.9*m),b.position.y=.18,l.add(b);for(let X of[1,-1]){let Q=Mi(.52,.52,.14,8,a.body2);Q.position.set(X*1.05*g,.28,.15),l.add(Q);let O=Mi(.42,.42,.16,8,a.glow);O.position.set(X*1.05*g,.29,.15),l.add(O);for(let Z=-2;Z<=2;Z++){let se=Yt(.7,.02,.05,a.dark);se.position.set(X*1.05*g,.38,.15+Z*.14),l.add(se)}let W=Yt(.06,.04,.7,a.glow);W.position.set(X*.5,.22,-1.2*m),W.rotation.y=X*.35,l.add(W)}let B=Yt(.5,.05,.12,a.glow);B.position.set(0,.42,-.8*m),l.add(B)}else if(e===1){let E=ai([0,2.6*m,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);E.position.y=-.1,l.add(E);let b=ai([0,1.9*m,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);b.position.y=.3,l.add(b);for(let B of[1,-1]){let X=Yt(.42,.38,3.6,a.body2);X.position.set(B*.95,0,-.1),l.add(X);let Q=ai([.2,.2,2.4*g,-.4*p,2.5*g,-1.6*p,.3,-1.2],.18,a.body,.04);Q.scale.x=B,Q.position.set(0,-.05,.3),l.add(Q);let O=ai([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);O.rotation.set(0,0,B*1.2),O.position.set(B*2.3*g,.2,-.9*p),l.add(O);for(let Z=0;Z<3;Z++){let se=Yt(.06,.05,.5,a.glow);se.position.set(B*(1.2+Z*.38)*g,.16,-.4-Z*.25),l.add(se)}let W=Yt(.05,.05,1.6,a.glow);W.position.set(B*.7,.24,.2),l.add(W)}}else if(e===2){let E=new k(new Ki(.62*x,1.9*m,6,14),a.body);E.rotation.x=Math.PI/2,E.position.z=-1.5*m,l.add(E);let b=new k(new tt(.4,16,10),a.glass);b.scale.set(1,.7,1.6),b.position.set(0,.48,-2.2*m),l.add(b);let B=Yt(1.1,.7,3.2,a.body);B.position.set(0,.05,.6),l.add(B);let X=Yt(.9,.3,1.6,a.panel);X.position.set(0,.45,.3),l.add(X);for(let O of[1,-1]){let W=ai([.4,.8,2.9*g,1.6*p,3.1*g,1*p,.6,-1.2],.16,a.body,.05);W.scale.x=O,l.add(W);let Z=ai([.8,.55,2.4*g,1.25*p,2.45*g,.95*p,.9,-.5],.06,a.panel,0);Z.scale.x=O,Z.position.y=.12,l.add(Z);let se=[.5*O,-.8],ae=[2.95*O*g,-1.6*p],re=ae[0]-se[0],fe=ae[1]-se[1],ue=Yt(Math.hypot(re,fe),.05,.08,a.glow);ue.position.set((se[0]+ae[0])/2,.14,(se[1]+ae[1])/2),ue.rotation.y=-Math.atan2(fe,re),l.add(ue);let Ce=Mi(.34,.4,1.8,14,a.body2);Ce.rotation.x=Math.PI/2,Ce.position.set(O*1.25,-.3,.9),l.add(Ce);let te=ai([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);te.rotation.set(0,Math.PI/2,O*.25),te.position.set(O*.3,.4,1.6),l.add(te);let de=Yt(.06,.1,.35,a.glow);de.position.set(O*.45,1.05,2.3),l.add(de)}let Q=Mi(.02,.02,1.6,5,a.body2);Q.rotation.x=Math.PI/2.4,Q.position.set(.6,.5,1.8),l.add(Q)}else{let E=ai([0,2.8*m,.7*x,2.4*m,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*m],.5,a.body,.03);E.position.y=-.25,l.add(E);let b=Yt(1.9,.54,.32,a.body2);b.position.set(0,.02,-.9),b.rotation.y=.35,l.add(b);for(let B=0;B<4;B++){let X=Yt(.32,.03,.5,a.dark);X.position.set(B%2?.2:-.2,.27,.35+Math.floor(B/2)*.58),l.add(X)}for(let B of[1,-1]){let X=Mi(.42,.42,1.6,6,a.body);X.rotation.x=Math.PI/2,X.rotation.y=Math.PI/6,X.position.set(B*1.25,.25,.6),l.add(X);let Q=Mi(.44,.44,.22,6,a.body2);Q.rotation.x=Math.PI/2,Q.position.set(B*1.25,.25,.25),l.add(Q);let O=ai([.4,-.2,2.3*g,-1*p,2.3*g,-2.1*p,.6,-1.7],.12,a.body,0);O.scale.x=B,O.position.y=-.15,l.add(O);let W=Yt(1.8*g,.05,.1,a.body2);W.position.set(B*1.4*g,-.17,-1.45*p+1.1),W.rotation.y=B*-.45,l.add(W);let Z=Yt(.14,.14,1.4,a.body);Z.position.set(B*2.15*g,-.08,-.2),l.add(Z)}}let _=u===2?a.glow:a.body2,y=[.06,.1,.045,.08][u],M=[1,1,1.5,.9][u];for(let E of[1,-1]){let b=E*[1.6,1.2,1.55,2.15][e]*g,B=e===0?-.9:e===3?-.95:-1,X=Mi(y,y*1.2,M,8,_);if(X.rotation.x=Math.PI/2,X.position.set(b,0,B),l.add(X),u===3){let Q=new k(new tt(.16,10,8),a.glow);Q.position.set(b,0,B-M/2-.1),l.add(Q)}}let P=[2,3,4,2][c],A=r!=null?r:a.glowHex,L=c===3;for(let E=0;E<P;E++){let b=P===2?E?.55:-.55:P===3?(E-1)*.6:(E-1.5)*.45,B=[2.4,2.45,2.1,2.3][e],X=Mi(L?.3:.2,L?.3:.22,.3,12,a.body2);X.rotation.x=Math.PI/2,X.position.set(b,0,B),l.add(X);let Q=Mi(L?.24:.15,L?.24:.15,.05,12,new Xe({color:je(L?6737151:A,2),toneMapped:!1}));Q.rotation.x=Math.PI/2,Q.position.set(b,0,B+.16),l.add(Q);let O=Pt(L?6737151:A,L?1.2:.9,.4);O.position.set(b,0,B+.45),l.add(O),d.push(O)}if(n===1)for(let E of[1,-1]){let b=Yt(.2,.2,3,a.body2);b.position.set(E*1.75,.05,.7),l.add(b);let B=ai([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);B.rotation.set(0,Math.PI/2,E*-.2),B.position.set(E*1.75,.2,2.2),l.add(B);let X=Yt(.05,.5,.05,a.glow);X.position.set(E*1.85,.7,1.9),l.add(X);let Q=ai([0,.5,.55,.1,.55,-.15,0,.15],.06,a.body2,0);Q.scale.x=E,Q.position.set(E*.45,-.1,-1.35),l.add(Q);let O=Mi(.06,.07,2.4,8,a.body2);O.rotation.x=Math.PI/2,O.position.set(E*.9,-.15,-1.9),l.add(O);let W=Yt(.08,.08,.12,a.glow);W.position.set(E*.9,-.15,-3.15),l.add(W)}else if(n===2){let E=new k(new qn(.2,2.4,10),a.body2);E.rotation.x=-Math.PI/2,E.position.set(0,.1,-3.3),l.add(E);let b=Yt(.06,.06,.5,a.glow);b.position.set(0,.15,-2.6),l.add(b);for(let Q of[1,-1]){let O=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let Z=0;Z<3;Z++){let se=O[Z],ae=O[Z+1],re=(ae[0]-se[0])*Q,fe=ae[1]-se[1],ue=Yt(Math.hypot(re,fe),.06,.09,a.glow);ue.position.set((se[0]+ae[0])/2*Q,.32,(se[1]+ae[1])/2),ue.rotation.y=-Math.atan2(fe,re),l.add(ue)}let W=ai([0,0,.9,-.8,.2,-.8],.08,a.body,0);W.scale.x=Q,W.position.set(Q*.35,.05,2),l.add(W)}let B=new k(new Wt(.62,.1,8,28),a.body2);B.position.set(0,.1,2.35),l.add(B);let X=new k(new Wt(.62,.035,6,28),a.glow);X.position.set(0,.1,2.42),l.add(X)}else if(n===3){let E=new Xe({color:je(a.glowHex,.9),toneMapped:!1}),b=new k(new Wt(2.55,.09,8,48),a.body2);b.rotation.x=Math.PI/2,b.position.y=.05,l.add(b);let B=new k(new Wt(2.55,.025,6,48),E);B.rotation.x=Math.PI/2,B.position.y=.14,l.add(B);for(let X=0;X<4;X++){let Q=X*Math.PI/2+Math.PI/4,O=new k(new tt(.13,10,8),E);O.position.set(Math.cos(Q)*2.55,.1,Math.sin(Q)*2.55),l.add(O)}for(let X of[1,-1]){let Q=Yt(.3,.55,2.2,a.body);Q.position.set(X*1.85,.05,.1),l.add(Q);let O=Yt(.04,.04,1.6,E);O.position.set(X*2.02,.2,.1),l.add(O)}}else if(n===4){let E=Yt(.8,.55,1.3,a.body2);E.position.set(0,.6,.8),l.add(E);let b=Yt(.62,.12,.05,a.glow);b.position.set(0,.72,.14),l.add(b);let B=ai([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);B.rotation.set(0,Math.PI/2,0),B.position.set(-.04,.85,1.6),l.add(B);for(let X of[1,-1]){let Q=Mi(.28,.32,.25,12,a.body2);Q.position.set(X*1.35,.42,-.3),l.add(Q);for(let W of[-.09,.09]){let Z=Mi(.045,.05,1.1,6,a.body);Z.rotation.x=Math.PI/2,Z.position.set(X*1.35+W,.5,-.85),l.add(Z)}let O=Yt(.16,.16,3.4,a.body2);O.position.set(X*.75,-.25,.2),l.add(O)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let G=new k(new tt(2.6,32,16),new cn({uniforms:{c:{value:new Ge(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Wn,depthWrite:!1}));return G.scale.set(.85,.5,.95),o.add(G),o.userData={flames:d,shield:G,body:l},o}var ir=5,Ba=6,qo=7,Cs=new URLSearchParams(location.search).get("mode")||"3d",Ec=0,Ho=0,Df=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n+1),Si=0,Ms=0,Pa=0,mf=0,Nf="",Dc=0,zi=null,vm="",ei=null,Zn=null,Hr=0,ko=null,PE=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function br(n){Nf=n,Dc=2.4}var Es=!1,za=!1;function IE(){for(let n of[le,Sn,Ti])for(let e of n)e.mesh=null,e.ringM=null;mn&&Do()}function Uf(){_e=Pn,IE(),Kc=xe.p.up}function Of(n){If(),Pa=0,ko=null,Zn=null,(!(Es||za)||n==="3d")&&(Es=!1,Go()),n==="hangar"?(_e=ir,Ms=xe.p.shipSel):n==="artifact"?(_e=Ba,Hr=0):n==="rank"?_e=qo:n==="3dfree"?Es&&R&&ti?(Es=!1,Uf()):(Es=!1,Go(),_e=zn,Tr(-1)):_e=zn}window.__openMode=n=>{Cs=n||"3d",Of(Cs)};function zf(){if(za){za=!1,Uf();return}Cs!=="3d"?Nc(Es):_e=zn}function LE(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=D/e.length;e.forEach((i,r)=>{let s=Ua.find(o=>o[0]===i),a=t*r+t/2;ne(s[3],a-v*4.2,n,v*3.4,s[2]),ne(yn(ns(i)),a+v*.8,n,v*2.9,"#fff","center")})}function Ff(){U.strokeStyle="#fff",U.lineWidth=2.5*Jt,U.beginPath(),U.moveTo(v*9,v*5),U.lineTo(v*5,v*9),U.lineTo(v*9,v*13),U.stroke(),Cn.push({id:"hback",x:0,y:0,w:v*16,h:v*18})}function Ps(n,e,t,i,r,s){U.save(),U.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,U.strokeStyle=r||"rgba(120,160,255,.35)",U.lineWidth=1.5*Jt,U.beginPath(),U.roundRect(n,e,t,i,v*2.5),U.fill(),U.stroke(),U.restore()}function Vi(n,e,t,i,r,s,a,o){U.save(),U.globalAlpha=o?.4:1,U.strokeStyle=s,U.lineWidth=2*Jt,U.fillStyle="rgba(10,14,30,.85)",U.beginPath(),U.roundRect(e-i/2,t-r/2,i,r,r/2),U.fill(),U.stroke(),U.restore(),ne(j(n),e,t+1,Math.min(v*3.6,r*.42),o?"#889":"#fff"),o||Cn.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var DE=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function NE(n){Ff(),ne(j("TALLER"),D/2,v*9,v*6,z.org),LE(v*17),PE.forEach((t,i)=>{let r=D*(.18+i%3*.32),s=me*.43+Math.floor(i/3)*v*9;Vi(t,r,s,D*.29,v*7.2,i===Si?z.org:"rgba(150,170,220,.5)","tab"+i),i===Si&&(U.fillStyle=z.org,U.fillRect(r-D*.1,s+v*3.4,D*.2,v*.5))});let e=me*.43+v*19;if(Si===0?UE(e):Si===1?OE(e):Si===2?zE(e):Si===3?FE(e):Si===4?BE(e):HE(e),Ho>0&&(Ho-=n),Dc>0){Dc-=n;let t=Math.min(1,Dc*2);Ps(D*.08,me*.36-v*5,D*.84,v*9,z.yel,.9*t),ne(Nf,D/2,me*.36,v*3.2,z.yel,"center","bold",t)}}function UE(n){let e=Ms,t=gn[e],i=xe.p.ships[e],r=Xo(e),s=ws(xe.p.xp).lv;ne("\u25C0",v*8,me*.25,v*7,"#fff"),Cn.push({id:"sprev",x:0,y:me*.16,w:v*16,h:me*.18}),ne("\u25B6",D-v*8,me*.25,v*7,"#fff"),Cn.push({id:"snext",x:D-v*16,y:me*.16,w:v*16,h:me*.18}),ne(j(t.name),D/2,v*24,v*5,"#fff"),ne(ve("Nivel {0} / 50",i.lv)+"  "+DE(r.stars),D/2,v*29.5,v*3.4,z.yel),Ps(D*.06,me*.37-v*3,D*.88,v*6,null,.6),ne(j("Forma")+": "+j(uf[r.tier])+" \xB7 "+j(t.desc),D/2,me*.37,v*2.7,"#fff","center","normal",1,D*.84);let a=[2600,2100,520,3800],o=n;if(Ps(D*.04,o-v*4,D*.92,v*5.4*4+v*2.4,null,.72),km.forEach((h,f)=>{ne(j(h),D*.08,o,v*3,"#fff","left","bold",1,D*.25),U.fillStyle="rgba(255,255,255,.1)",U.fillRect(D*.34,o-v*1,D*.42,v*2),U.fillStyle=[z.red,z.cyan,z.grn,z.org][f],U.fillRect(D*.34,o-v*1,D*.42*De(r.v[f]/a[f],0,1),v*2),ne(yn(r.v[f]),D*.92,o,v*3.2,"#fff","right"),o+=v*5.4}),o+=v*2,!i.own){let h=s>=t.rank;ne(ve("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,j(Cf[Math.min(10,Math.floor(t.rank/10))]),t.plans),D/2,o,v*2.8,h?z.grn:z.red,"center","bold",1,D*.9),Vi("DESBLOQUEAR",D/2,o+v*9,D*.6,v*9,z.grn,"sunlock",!h||ns("plan")<t.plans);return}let l=Lf(e);l?(ne(j("Coste de mejora")+": "+vE(l.cost),D/2,o,v*2.8,df(l.cost)?"#fff":z.red,"center","bold",1,D*.9),Vi(l.evolve?"EVOLUCIONAR":"MEJORAR",D*.3,o+v*9,D*.4,v*9,l.evolve?z.pur:z.org,"sup",!df(l.cost))):ne(j("\xA1Nivel m\xE1ximo!"),D*.3,o+v*9,v*3.4,z.yel),l&&l.evolve&&ne(ve("Evoluciona a {0}",j(uf[i.evo+1])),D/2,o+v*4.2,v*2.6,z.pur,"center","normal"),Vi(xe.p.shipSel===e?"EN USO":"USAR",D*.73,o+v*9,D*.36,v*9,z.cyan,"suse",xe.p.shipSel===e)}function OE(n){let e=xe.p.shipSel,t=xe.p.ships[e];ne(j(gn[e].name),D/2,v*24,v*5,"#fff"),ne(j("Piezas de la nave que est\xE1s usando"),D/2,v*29.5,v*2.8,z.gry,"center","normal",1,D*.94);let i=n;Pf.forEach((r,s)=>{let a=t.parts[s],o=bs[s][a];Ps(D*.05,i-v*4.5,D*.9,v*11),ne(j(r),D/2,i-v*2.2,v*2.5,z.cyan,"center","bold",1,D*.55),ne(j(o.n),D/2,i+v*1.2,v*3.6,"#fff","center","bold",1,D*.55);let l=o.m?o.m.map((h,f)=>h?`+${Math.round(h*100)}% ${j(km[f])}`:"").filter(Boolean).join(" \xB7 "):j("Sin bonificaci\xF3n");ne(l,D/2,i+v*4.3,v*2.4,z.grn,"center","normal",1,D*.58),ne("\u25C0",D*.12,i+v*1,v*5,"#fff"),Cn.push({id:"pp"+s,x:D*.05,y:i-v*4.5,w:D*.2,h:v*10.5}),ne("\u25B6",D*.88,i+v*1,v*5,"#fff"),Cn.push({id:"pn"+s,x:D*.75,y:i-v*4.5,w:D*.2,h:v*10.5}),i+=v*12.5}),ne(j("Las piezas se desbloquean con tu rango o en c\xE1psulas."),D/2,i,v*2.6,z.gry,"center","normal",1,D*.9)}function zE(n){ne(j("TECNOLOG\xCDAS"),D/2,v*24,v*4.6,"#fff"),ne(j("Mejoras generales para todas las naves"),D/2,v*29.5,v*2.8,z.gry,"center","normal",1,D*.94),U.save(),U.beginPath(),U.rect(0,n-v*5,D,me-n+v*5),U.clip();let e=v*12.5,t=Math.max(0,ff.length*e-(me-n));Pa=De(Pa,0,t),ff.forEach((i,r)=>{let s=n+r*e-Pa;if(s<n-e||s>me+e)return;let a=xe.p.up[r]|0,o=Gm[r];Ps(D*.04,s-v*4.8,D*.92,v*11),ne(j(i),D*.08,s-v*1.4,v*3.1,"#fff","left","bold",1,D*.48),ne(j(dE[r]),D*.08,s+v*3,v*2.3,z.gry,"left","normal",1,D*.62);for(let l=0;l<o;l++)U.fillStyle=l<a?z.org:"rgba(255,255,255,.15)",U.fillRect(D*.58+l*v*3,s-v*2.8,v*2.3,v*1.4);if(a<o){let l=Vm(r,a)*10;Vi(yn(l)+" \u25C6",D*.82,s+v*.5,D*.22,v*7,z.yel,"up"+r,ns("cr")<l)}else ne(j("M\xC1X"),D*.82,s+v*.5,v*3,z.grn)}),U.restore()}function FE(n){ne(j("PINTURA Y ESTELA"),D/2,v*24,v*4.6,"#fff"),ne(ve("Gratis \xB7 cada nave guarda la suya: {0}",gn[xe.p.shipSel].name),D/2,v*29.5,v*2.8,z.gry,"center","normal",1,D*.94);let e=n;ne(j("PINTURA"),D*.08,e,v*3,z.gry,"left","normal"),e+=v*7,Oa.forEach((t,i)=>{let r=D*(.12+i%5*.19),s=e+Math.floor(i/5)*v*13;U.beginPath(),U.arc(r,s,v*4.2,0,7),U.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),U.fill(),U.strokeStyle="rgba(255,255,255,.45)",U.lineWidth=1.5*Jt,U.stroke(),xe.p.paint===i&&(U.strokeStyle=z.yel,U.lineWidth=3*Jt,U.stroke()),ne(j(t[0]),r,s+v*6.3,v*2.3,"#fff","center","normal",1,D*.18),Cn.push({id:"paint"+i,x:r-v*5,y:s-v*5,w:v*10,h:v*12})}),e+=v*30,ne(j("ESTELA DE LOS MOTORES"),D*.08,e,v*3,z.gry,"left","normal"),e+=v*7,Fo.forEach((t,i)=>{let r=D*(.12+i*.19);U.beginPath(),U.arc(r,e,v*4.2,0,7),U.fillStyle="#"+t[1].toString(16).padStart(6,"0"),U.fill(),xe.p.trail===i&&(U.strokeStyle="#fff",U.lineWidth=3*Jt,U.stroke()),ne(j(t[0]),r,e+v*6.3,v*2.3,"#fff","center","normal",1,D*.18),Cn.push({id:"trail"+i,x:r-v*5,y:e-v*5,w:v*10,h:v*12})})}function BE(n){ne(j("C\xC1PSULAS ESPACIALES"),D/2,v*24,v*4.6,"#fff"),ne(ve("Tienes {0}",ns("caps")),D/2,v*29.5,v*3.2,z.org);let e=n,t=No(j("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),D*.84,v*2.8);Ps(D*.05,e-v*3.5,D*.9,t.length*v*4.2+v*2.6,null,.72),t.forEach(i=>{ne(i,D/2,e,v*2.8,"#fff","center","normal"),e+=v*4.2}),Vi("ABRIR C\xC1PSULA",D/2,e+v*8,D*.62,v*10,z.org,"capopen",ns("caps")<1),ko&&(e+=v*22,Ps(D*.1,e-v*6,D*.8,v*12,z.yel),ne(ko,D/2,e,v*3.6,z.yel))}function HE(n){ne(j("TIENDA DE CRISTALES"),D/2,v*24,v*4.6,"#fff"),ne(j("Todo se puede ganar jugando: los cristales solo aceleran"),D/2,v*29.5,v*2.6,z.gry,"center","normal",1,D*.94);let e=n;Wm.forEach((t,i)=>{let r=Ua.find(s=>s[0]===t.give[0]);Ps(D*.05,e-v*4.2,D*.9,v*8.4),ne(`${r[3]} ${yn(t.give[1])} ${j(r[1])}`,D*.09,e,v*2.9,r[2],"left","bold",1,D*.6),Vi(`${t.c} \u25C7`,D*.82,e,D*.2,v*6.4,"#7FFFF0","shop"+i,ns("crys")<t.c),e+=v*9.6}),e+=v*3,ne(j("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),D/2,e,v*2.6,z.yel,"center","bold",1,D*.9),e+=v*6,gE.forEach(t=>{ne(`\u25C7 ${t[1]} \xB7 ${j(t[0])}`,D*.09,e,v*2.7,"#7FFFF0","left","normal",1,D*.62),ne(j(t[2]),D*.91,e,v*2.7,z.gry,"right","normal"),e+=v*5}),ne(xe.p.pass3?j("PASE GAL\xC1CTICO: activo"):`\u2605 ${j("Pase Gal\xE1ctico: niveles 3D 11-100")}`,D*.09,e,v*2.7,z.mag,"left","bold",1,D*.62),xe.p.pass3||ne(Ef,D*.91,e,v*2.7,z.gry,"right","normal")}function Zm(n){let e=Ms;if(n==="hback")Tn(),zf();else if(n.startsWith("tab"))Si=+n.slice(3),Pa=0,ko=null;else if(n==="sprev")Ms=(Ms+gn.length-1)%gn.length;else if(n==="snext")Ms=(Ms+1)%gn.length;else if(n==="sup"){let t=Lf(e).evolve;_E(e)&&(br(t?ve("\xA1{0} evoluciona a {1}!",gn[e].name,j(uf[xe.p.ships[e].evo])):ve("{0} sube al nivel {1}",gn[e].name,xe.p.ships[e].lv)),Un(.1))}else if(n==="sunlock")ME(e)&&br(ve("\xA1{0} desbloqueada!",gn[e].name));else if(n==="suse")xe.p.shipSel=e,xe.p.paint=xe.p.ships[e].paint|0,xe.p.trail=xe.p.ships[e].trail|0,Tn(),br(ve("Pilotas la {0}",gn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=xe.p.ships[xe.p.shipSel],r=bs[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!pf(t,s));o++);s===i.parts[t]?br(j("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,Tn());let a=bs[t].map((o,l)=>l).filter(o=>!pf(t,o));if(a.length&&s===i.parts[t]){let o=bs[t][a[0]];br(ve("Siguiente: {0} (rango {1})",j(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=Vm(t,xe.p.up[t]|0);xe.p.scrap>=i&&xe.p.up[t]<Gm[t]&&(xe.p.scrap-=i,xe.p.up[t]++,Br(10),Tn(),br(ve("{0} nivel {1}",j(ff[t]),xe.p.up[t])))}else if(n.startsWith("paint"))xe.p.paint=xe.p.ships[xe.p.shipSel].paint=+n.slice(5),Tn();else if(n.startsWith("trail"))xe.p.trail=xe.p.ships[xe.p.shipSel].trail=+n.slice(5),Tn();else if(n==="capopen"){let t=TE();t&&(ko=t.part?ve("\xA1Pieza nueva: {0} ({1})!",j(bs[t.part[0]][t.part[1]].n),j(Pf[t.part[0]])):`+${yn(t.n)} ${j(Ua.find(i=>i[0]===t.k)[1])}`,Un(.08))}else if(n.startsWith("shop")){let t=Wm[+n.slice(4)];Wo({crys:t.c})&&(fi(t.give[0],t.give[1]),Tn(),br(`+${yn(t.give[1])} ${j(Ua.find(i=>i[0]===t.give[0])[1])}`))}}function kE(n){Hr+=n,Ff(),ne(j("ARTEFACTO ALIEN\xCDGENA"),D/2,v*10,v*5,"#C8F7FF");let e=Bo();if(Zn){let t=nr[Zn.rar];U.save(),U.shadowColor=t,U.shadowBlur=v*4,ne(j(hf[Zn.rar]),D/2,v*18,v*7,t),U.restore(),Zn.n>1&&ne(ve("{0} artefactos abiertos \xB7 mejor rareza",Zn.n),D/2,v*25,v*2.8,z.gry,"center","normal");let i=me*.6;for(let r in Zn.got){let s=Ua.find(a=>a[0]===r);ne(`${s[3]} +${yn(Zn.got[r])} ${j(s[1])}`,D/2,i,v*3.3,s[2]),i+=v*5.2}typeof xe.p.cores=="number"&&(ne(ve("+{0} carga de energ\xEDa",Zn.n||1),D/2,i,v*3,z.cyan),i+=v*5.2)}else{if(ne(e?e>1?ve("\xD7{0} \xB7 se abren todos a la vez",e):j("Listo para abrir"):j("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),D/2,v*17,v*3,e?z.grn:z.gry,"center","normal"),e>1&&(U.save(),U.fillStyle=z.red,U.beginPath(),U.arc(D*.66,me*.24,v*5,0,7),U.fill(),U.restore(),ne("\xD7"+e,D*.66,me*.24,v*4,"#fff")),e){let s=.6+.4*Math.sin(Hr*5);ne(j(e>1?"Toca el artefacto para abrirlos":"Toca el artefacto para abrirlo"),D/2,me*.55,v*3.4,"#fff","center","bold",s),Cn.push({id:"artopen",x:D*.15,y:me*.2,w:D*.7,h:me*.4})}let t=qc(ws(xe.p.xp).lv,xe.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=me*.7;ne(j("PROBABILIDADES SEG\xDAN TU RANGO"),D/2,r,v*2.6,z.gry),r+=v*5,hf.forEach((s,a)=>{let o=D*(.1+a%3*.3)+D*.05,l=r+Math.floor(a/3)*v*6;ne(`${j(s)} ${(t[a]/i*100).toFixed(1)}%`,o+D*.04,l,v*2.5,nr[a])})}Vi("VOLVER",D/2,me-v*11,D*.6,v*10,z.pur,"hback")}function GE(n){if(n==="hback")zf();else if(n==="artopen"){let e=bE();if(e){Zn=e,Hr=0;for(let t=0;t<70;t++)ui.push({x:0,y:-10.8,z:-2,vx:T(-12,12),vy:T(-12,12),vz:T(-12,12),t:0,life:T(.6,1.4),col:nr[e.rar]});Un(.2),bt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(Zn=null,Hr=0)}function VE(){Ff();let n=ws(xe.p.xp);ne(j("RANGO GAL\xC1CTICO"),D/2,v*10,v*6,z.yel),ne(j(n.name),D/2,v*21,v*8,"#fff"),ne(ve("Nivel {0}",n.lv),D/2,v*29,v*4.8,z.cyan),U.fillStyle="rgba(255,255,255,.12)",U.fillRect(D*.1,v*33.5,D*.8,v*2.6),U.fillStyle=z.cyan,U.fillRect(D*.1,v*33.5,D*.8*(n.need?n.into/n.need:1),v*2.6),ne(n.need?ve("{0} / {1} EXP",yn(n.into),yn(n.need)):j("\xA1Rango m\xE1ximo!"),D/2,v*40,v*3.4,"#fff","center","normal");let e=v*50,t=me-v*35,i=De((t-e-v*58)/11,v*3.8,v*6),r=Math.min(v*4,i*.7);Ps(D*.05,e-i*.7-v*4.5,D*.9,i*11+i*.4+v*4.5,null,.55),ne(j("RANGO"),D*.1,e-v*4,v*2.3,z.gry,"left"),ne(j("NOMBRE"),D*.27,e-v*4,v*2.3,z.gry,"left"),ne(j("ARTEFACTO"),D*.78,e-v*4,v*2.3,z.gry,"center");let s=e;Cf.forEach((o,l)=>{let h=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=h&&n.lv<=f;ne(l===10?"100":`${h}-${f}`,D*.1,s,r,c?z.yel:z.gry,"left",c?"bold":"normal"),ne(j(o),D*.27,s,r*1,c?z.yel:"#dde","left",c?"bold":"normal",1,D*.38);let u=qc(c?n.lv:h,0),d=u.reduce((y,M)=>y+M,0),m=D*.67,x=D*.17,g=i*.42,p=s-g/2,_=m;U.save(),U.globalAlpha=c?1:.75,u.forEach((y,M)=>{let P=x*y/d;U.fillStyle=nr[M],U.fillRect(_,p,P+.5,g),_+=P}),U.restore(),c&&(U.strokeStyle=z.yel,U.lineWidth=v*.35,U.strokeRect(m-v*.4,p-v*.4,x+v*.8,g+v*.8)),ne(Math.round((u[3]+u[4]+u[5])/d*100)+"%",D*.91,s,r*.85,c?z.yel:nr[3],"right",c?"bold":"normal"),s+=i}),ne(j("% = probabilidad de artefacto \xE9pico o mejor"),D/2,s+i*.05,v*2.3,z.gry,"center","normal");{let o=Math.min(6,xe.p.chestStreak|0),l=qc(n.lv,o),h=l.reduce((u,d)=>u+d,0),f=v*2.8,c=s+i*.05+v*6.5;ne(o>1?ve("TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS",n.lv,o):ve("TU ARTEFACTO AHORA \xB7 RANGO {0}",n.lv),D/2,c,v*2.9,z.cyan,"center","bold",1,D*.9),c+=v*5.2,hf.forEach((u,d)=>{let m=D*(d%2?.54:.1),x=c+Math.floor(d/2)*v*5;U.fillStyle=nr[d],U.fillRect(m,x-f*.4,f*.8,f*.8),ne(`${j(u)} ${(l[d]/h*100).toFixed(1).replace(".",ts?".":",")}%`,m+f*1.15,x,f*1.1,nr[d],"left","normal",1,D*.36)}),s=c+v*15}s+=v*3,ne(j("PR\xD3XIMOS DESBLOQUEOS"),D/2,s,v*3.6,z.grn),s+=v*6;let a=[];gn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,ve("Nave {0}",j(o.name))])}),bs.forEach((o,l)=>o.forEach(h=>{h.rank>n.lv&&a.push([h.rank,ve("{0}: {1}",j(Pf[l]),j(h.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,3).forEach(o=>{ne(`${j("Rango")} ${o[0]} \xB7 ${o[1]}`,D/2,s,v*3.2,"#fff","center","normal",1,D*.9),s+=v*4.8}),No(j("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),D*.88,v*3).forEach((o,l)=>ne(o,D/2,me-v*31+l*v*4.2,v*3,z.gry,"center","normal")),Vi("VOLVER",D/2,me-v*11,D*.6,v*10,z.pur,"hback")}function WE(){let n=new st,e=new k(new jn(1.4,0),new Ui({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new k(new Ni(.8,0),new Xe({color:je(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new k(new Wt(2.1+a*.45,.05,8,80),new Xe({color:je(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=Pt(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new k(new sc(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function XE(n){if(_e===ir&&Si<=1){let t=Si===1?xe.p.shipSel:Ms,i=xe.p.ships[t],r=Xo(t),s=[t,r.tier,i.parts.join(""),i.paint|0,i.trail|0].join("|");s!==vm&&(zi&&St.remove(zi),zi=Ym(t,r.tier,i.parts,Oa[i.paint|0][1],Fo[i.trail|0][1]),vm=s,St.add(zi)),zi.visible=!0,mf+=n*.5,zi.position.set(0,11.6,6),zi.rotation.set(.45,mf,0),zi.scale.setScalar(1.05),i.own||zi.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else zi&&(zi.visible=!1);if(_e===Ba){ei||(ei=WE(),St.add(ei)),ei.visible=!Zn||Hr<.25;let t=Zn?nr[Zn.rar]:"#66aaff",i=new Ge(t);ei.position.set(0,10.8,2),ei.rotation.y+=n*(Bo()?.9:.3);let r=Bo()?1+Math.sin(ie*4)*.06:1;ei.scale.setScalar(r*(Zn?1+Hr*4:1)),ei.userData.core.material.emissive.copy(i),ei.userData.inner.material.color.copy(i).multiplyScalar(2.5),ei.userData.halo.material.color.copy(i).multiplyScalar(2),ei.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),ei.userData.shards.forEach((s,a)=>{let o=ie*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(ie*2,ie*3,0)})}else ei&&(ei.visible=!1)}var qE={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch(Cs==="3dfree"?"musica-3d-libre.mp3":"musica-3d-aventura.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function Nc(n){if(Tn(),Kn)try{Kn.close()}catch{}else if(Rf)try{parent.postMessage({h3d:"close",keep:!!n},"*")}catch{}else location.href="index.html"}function YE(){Tn(),_e===Pn&&(za=!0),Of("hangar")}If();var Kc=xe.p.up,ut=n=>Kc[n]|0;window.__h3dState=()=>_e;window.__h3dRefresh=()=>{If(),Kc=xe.p.up,typeof Do=="function"&&Do()};window.__h3dKeep=()=>Es;window.__h3dBack=()=>_e===Rt?(_e=Pn,!0):_e===Pn||_e===Fa||_e===Vo?Cs==="3dfree"?(_e===Pn&&(Es=!0),Tn(),!1):(_e=zn,Go(),!0):_e===ir||_e===Ba||_e===qo?(Tn(),za?(za=!1,Uf(),!0):Cs!=="3d"?!1:(_e=zn,!0)):!1;var is=document.getElementById("c"),U=is.getContext("2d"),D=0,me=0,v=1,Jt=1;function gf(){Jt=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[is,Oc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",D=is.width=Math.round(i*Jt),me=is.height=Math.round(t*Jt),v=D/100,_f()}window.addEventListener("resize",gf);function ZE(){for(let e of Rn){let t=Eo(e.x,e.y,e.z);if(!t)continue;let i=Math.max(v*3.5,(e.r||8)*t[2]*1.15);U.strokeStyle=z.cyan,U.lineWidth=2.5*Jt,U.save(),U.translate(t[0],t[1]),U.rotate(ie*3),U.beginPath();for(let r=0;r<4;r++)U.rotate(Math.PI/2),U.moveTo(i,i*.45),U.lineTo(i,i),U.lineTo(i*.45,i);U.stroke(),U.restore()}if(pi){let e=Eo(I.x,I.y,I.zs+30);e&&(U.strokeStyle=z.cyan,U.globalAlpha=.7,U.lineWidth=1.5*Jt,U.beginPath(),U.arc(e[0],e[1],v*(11+Math.sin(ie*10)*2),0,7),U.stroke(),U.globalAlpha=1,ne(`${Rn.length}/8`,e[0],e[1]-v*15,v*3.6,z.cyan))}for(let e of Lr){let t=Eo(e.x,e.y-e.t*3,e.z);t&&(U.save(),U.shadowColor=e.col,U.shadowBlur=v*2,ne(e.s,t[0],t[1],v*4.4,e.col,"center","bold",1-e.t/1.1),U.restore())}if(Ee&&Ee.phase===2){for(let e of le)if(e.type==="core"){let t=Eo(e.x,e.y,e.z),i=Eo(Ee.x,Ee.y,Ee.z);t&&i&&(U.strokeStyle=z.yel,U.globalAlpha=.45,U.lineWidth=2*Jt,U.beginPath(),U.moveTo(t[0],t[1]),U.lineTo(i[0],i[1]),U.stroke(),U.globalAlpha=1)}}let n=U.createRadialGradient(D/2,me/2,me*.3,D/2,me/2,me*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),U.fillStyle=n,U.fillRect(0,0,D,me),Na>0&&(U.globalAlpha=Na*1.4,U.fillStyle=z.red,U.fillRect(0,0,D,me),U.globalAlpha=1)}function Go(){le=[],Sn=[],Ti=[],ui=[],Lr=[],Rn=[],pi=!1,Ee=null}var yf=performance.now(),Ju=0,Sc=0;function JE(n){if(_M(n),U.clearRect(0,0,D,me),Cn.length=0,_e===zn){aE();return}if(_e===ir){NE(n);return}if(_e===Ba){kE(n);return}if(_e===qo){VE();return}ZE(),(_e===Rt||_e===Pn)&&rE(),_e===Vo&&oE(),_e===Fa&&lE(),_e===Pn&&cE()}function Jm(n){let e=(n-yf)/1e3,t=Math.min(.05,e);yf=n,_e===Rt&&(Ju+=e,Sc++,Sc>=90&&(Sc/Ju<38&&bo>.6&&(bo=Math.max(.6,bo-.2),_f(),bo<=.6&&(zc.enabled=!1)),Ju=0,Sc=0));try{_e!==Pn&&!window.__frz&&(_e===Fa&&(Pm+=t),UM(t)),JE(_e===Pn?0:t)}catch(i){console.error(i)}requestAnimationFrame(Jm)}function $E(){gf(),U.fillStyle="#05081A",U.fillRect(0,0,D,me),ne(j("Cargando\u2026"),D/2,me/2,v*4.5,z.cyan),setTimeout(()=>{try{gM()}catch(n){console.error(n),U.fillStyle="#05081A",U.fillRect(0,0,D,me),No(j("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),D*.8,v*4).forEach((t,i)=>ne(t,D/2,me/2+i*v*6,v*4,z.red));return}gf(),Of(Cs),yf=performance.now(),requestAnimationFrame(Jm)},30)}$E();var Yn=null,_m=0,Yc=null,hi=null,Bf=()=>({x:D-v*7,y0:me*.42,y1:me*.86});function KE(n,e){let t=Bf();return _e===Rt&&n>D-v*15&&e>t.y0-v*6&&e<t.y1+v*6}function $m(n){let e=Bf(),t=De((e.y1-n)/(e.y1-e.y0),0,1);I.tz=Nr+t*(Po-Nr)}var jE=()=>q*2.6/D;function Uc(n){let e=is.getBoundingClientRect();return[(n.clientX-e.left)*Jt,(n.clientY-e.top)*Jt]}function QE(n,e){for(let t=Cn.length-1;t>=0;t--){let i=Cn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function Km(n){if(bt(660,.06,"square",.04),_e===ir){Zm(n);return}if(_e===Ba){GE(n);return}if(_e===qo){n==="hback"&&zf();return}if(n==="secprev"){Bi--;return}if(n==="secnext"){Bi++;return}if(n&&n.startsWith("lv"))Tr(+n.slice(2));else if(n==="back")Nc();else if(n==="taller")YE();else if(n==="comfort")Ir=!Ir,Wi.set("h3d_comfort",Ir);else if(n==="next")Jc(tn+1)&&Tr(tn+1);else if(n==="freeagain")Tr(-1);else if(n==="gosector")_e=zn,Go(),Ec=0,Bi=Math.floor((tn+1)/5);else if(n==="tabadv")Ec=0;else if(n==="tabfree")Ec=1;else if(n==="playfree")Tr(-1);else if(n==="buysec")bM(zr(Bi*5))?(Nf="",bt(880,.2,"square",.06,1320)):bt(140,.2,"sawtooth",.05);else if(n==="pass3")Ho=3;else if(n==="retry")Tr(tn);else if(n==="menu"){if(Cs==="3dfree"){_e===Pn?(Es=!0,Nc(!0)):Nc();return}_e=zn,Go(),ti||(Bi=Math.floor(tn/5)),Ec=ti?1:0}else n==="resume"&&(_e=Rt)}function Hf(){if(Rn.length){let n=Rn.length;n>=2&&Ct(ve("\xA1FIJADOS x{0}!",n),I.x,I.y-3,0,z.cyan);for(let e of Rn)Sn.push({x:I.x,y:I.y,z:I.zs+1,vx:T(-20,20),vy:T(-25,-5),vz:30,target:e,mult:n});bt(500,.25,"sawtooth",.05,1600)}Rn=[],pi=!1}function xf(){I.rollCd>0||_e!==Rt||(I.roll=.6,I.rollCd=2.5*(1-.2*ut(5)),Ct(j("\xA1TONEL!"),I.x,I.y-2.5,0,z.wht),bt(400,.3,"sine",.05,1200))}is.addEventListener("pointerdown",n=>{Mm(),!Kn&&!Rf&&qE.start();let[e,t]=Uc(n);if(is.setPointerCapture(n.pointerId),_e===Rt&&Math.hypot(e-(D-v*7),t-v*7)<v*6){_e=Pn;return}if(_e===Rt&&Math.hypot(e-v*8,t-(me-v*9))<v*6){xf();return}if(_e===Rt&&Ai>0&&Math.hypot(e-v*8,t-(me-v*21))<v*6){Lm();return}if(_e!==Rt){hi={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(KE(e,t)){Yc=n.pointerId,$m(t);return}let i=performance.now();i-_m<280&&xf(),_m=i,Yn={id:n.pointerId,x:e,y:t,sx:I.tx,sy:I.ty,still:0,lx:e,ly:t,t:i}});is.addEventListener("pointermove",n=>{if(hi&&n.pointerId===hi.id){let[r,s]=Uc(n),a=s-hi.ly,o=r-hi.lx;hi.moved+=Math.abs(o)+Math.abs(a),_e===ir&&Si===2&&(Pa-=a),_e===ir&&Si<=1&&hi.y<me*.38&&(mf+=o*.01),hi.lx=r,hi.ly=s;return}if(Yc===n.pointerId&&_e===Rt){$m(Uc(n)[1]);return}if(!Yn||n.pointerId!==Yn.id||_e!==Rt)return;let[e,t]=Uc(n),i=jE();I.tx=De(I.tx+(e-Yn.lx)*i,-q,q),I.ty=De(I.ty+(t-Yn.ly)*i*.9,be,Ie),Math.hypot(e-Yn.lx,t-Yn.ly)>3*Jt&&(Yn.t=performance.now(),pi&&Hf()),Yn.lx=e,Yn.ly=t});var jm=n=>{if(hi&&n.pointerId===hi.id){let e=hi;if(hi=null,e.moved<12*Jt){let t=QE(e.x,e.y);t&&Km(t)}return}Yc===n.pointerId&&(Yc=null),Yn&&n.pointerId===Yn.id&&(Yn=null,pi&&Hf())};is.addEventListener("pointerup",jm);is.addEventListener("pointercancel",jm);setInterval(()=>{Yn&&_e===Rt&&!pi&&performance.now()-Yn.t>350&&(pi=!0,Ro=0,bt(900,.08,"sine",.04))},50);var Qi={};addEventListener("keydown",n=>{Mm(),Qi[n.key.toLowerCase()]=!0,n.key==="Escape"&&(_e===Rt?_e=Pn:_e===Pn&&(_e=Rt)),n.key==="Shift"&&xf(),(n.key==="b"||n.key==="B")&&Lm(),n.key===" "&&_e===Rt&&!pi&&(pi=!0,Ro=0,n.preventDefault()),n.key==="Enter"&&_e===Fa&&Km(Ei?"next":"retry")});addEventListener("keyup",n=>{Qi[n.key.toLowerCase()]=!1,n.key===" "&&pi&&Hf()});setInterval(()=>{if(_e!==Rt)return;let n=.32;(Qi.arrowleft||Qi.a)&&(I.tx=De(I.tx-n,-q,q)),(Qi.arrowright||Qi.d)&&(I.tx=De(I.tx+n,-q,q)),Qi.arrowup&&(I.ty=De(I.ty-n*.8,be,Ie)),Qi.arrowdown&&(I.ty=De(I.ty+n*.8,be,Ie)),Qi.w&&(I.tz=De(I.tz+n,Nr,Po)),Qi.s&&(I.tz=De(I.tz-n,Nr,Po))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&_e===Rt&&(_e=Pn)});window.__h3d={dbg:()=>({SUMUP:kc,DENS:Fn,ARMOR:es,counter:Ke,t:ie}),prog:()=>xe.p,hact:(n,e)=>{e!=null&&(Ms=e),Zm(n)},startLevel:Tr,get state(){return _e},set t(n){ie=n},finish:(n,e)=>On(n,e),objs:()=>le,setShip:(n,e)=>{I.tx=n,I.ty=e},god:()=>{di=99,Fr=99},boss:()=>Ee,L:()=>R,freeze:n=>{window.__frz=n},tc:()=>li,setScore:n=>{At=n}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
