(()=>{var Vu="160";var x0=0,id=1,v0=2;var Hp=1,_0=2,ds=3,Gs=0,An=1,mn=2;var Qi=0,da=1,Jn=2,sd=3,rd=4,M0=5,mr=100,E0=101,S0=102,ad=103,od=104,b0=200,T0=201,w0=202,A0=203,Qh=204,eu=205,R0=206,C0=207,P0=208,I0=209,L0=210,D0=211,N0=212,O0=213,U0=214,F0=0,z0=1,B0=2,Ul=3,H0=4,k0=5,G0=6,V0=7,kp=0,W0=1,X0=2,Hs=0,Wu=1,Xu=2,qu=3,Ao=4,q0=5,Yu=6;var Gp=300,ga=301,ya=302,tu=303,nu=304,vc=306,Mr=1e3,zi=1001,iu=1002,Zn=1003,ld=1004;var yh=1005;var Ei=1006,Y0=1007;var ho=1008;var ks=1009,Z0=1010,J0=1011,Zu=1012,Vp=1013,zs=1014,Bs=1015,Hi=1016,Wp=1017,Xp=1018,xr=1020,$0=1021,Bi=1023,K0=1024,j0=1025,vr=1026,xa=1027,Q0=1028,qp=1029,eg=1030,Yp=1031,Zp=1033,xh=33776,vh=33777,_h=33778,Mh=33779,cd=35840,hd=35841,ud=35842,fd=35843,Jp=36196,dd=37492,pd=37496,md=37808,gd=37809,yd=37810,xd=37811,vd=37812,_d=37813,Md=37814,Ed=37815,Sd=37816,bd=37817,Td=37818,wd=37819,Ad=37820,Rd=37821,Eh=36492,Cd=36494,Pd=36495,tg=36283,Id=36284,Ld=36285,Dd=36286;var Fl=2300,zl=2301,Sh=2302,Nd=2400,Od=2401,Ud=2402;var $p=3e3,_r=3001,ng=3200,ig=3201,Kp=0,sg=1,Si="",pn="srgb",gs="srgb-linear",Ju="display-p3",_c="display-p3-linear",Bl="linear",Bt="srgb",Hl="rec709",kl="p3";var Wr=7680;var Fd=519,rg=512,ag=513,og=514,jp=515,lg=516,cg=517,hg=518,ug=519,su=35044,Mc=35048;var zd="300 es",ru=1035,ms=2e3,Gl=2001,Vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,io=Math.PI/180,uo=180/Math.PI;function es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function vn(n,e,t){return Math.max(e,Math.min(t,n))}function $u(n,e){return(n%e+e)%e}function fg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function dg(n,e,t){return n!==e?(t-n)/(e-n):0}function so(n,e,t){return(1-t)*n+t*e}function pg(n,e,t,i){return so(n,e,1-Math.exp(-t*i))}function mg(n,e=1){return e-Math.abs($u(n,e*2)-e)}function gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function _g(n){return n*(.5-Math.random())}function Mg(n){n!==void 0&&(Bd=n);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(n){return n*io}function Sg(n){return n*uo}function au(n){return(n&n-1)===0&&n!==0}function bg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tg(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),u=s((e+i)/2),f=a((e+i)/2),c=s((e-i)/2),h=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*c,l*h,o*u);break;case"YZY":n.set(l*h,o*f,l*c,o*u);break;case"ZXZ":n.set(l*c,l*h,o*f,o*u);break;case"XZX":n.set(o*f,l*m,l*d,o*u);break;case"YXY":n.set(l*d,o*f,l*m,o*u);break;case"ZYZ":n.set(l*m,l*d,o*f,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ji(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ro={DEG2RAD:io,RAD2DEG:uo,generateUUID:es,clamp:vn,euclideanModulo:$u,mapLinear:fg,inverseLerp:dg,lerp:so,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:yg,randInt:xg,randFloat:vg,randFloatSpread:_g,seededRandom:Mg,degToRad:Eg,radToDeg:Sg,isPowerOfTwo:au,ceilPowerOfTwo:bg,floorPowerOfTwo:Vl,setQuaternionFromProperEuler:Tg,normalize:zt,denormalize:ji},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,r,s,a,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],c=i[7],h=i[2],d=i[5],m=i[8],v=r[0],y=r[3],p=r[6],_=r[1],x=r[4],M=r[7],L=r[2],R=r[5],D=r[8];return s[0]=a*v+o*_+l*L,s[3]=a*y+o*x+l*R,s[6]=a*p+o*M+l*D,s[1]=u*v+f*_+c*L,s[4]=u*y+f*x+c*R,s[7]=u*p+f*M+c*D,s[2]=h*v+d*_+m*L,s[5]=h*y+d*x+m*R,s[8]=h*p+d*M+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],c=f*a-o*u,h=o*l-f*s,d=u*s-a*l,m=t*c+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(r*u-f*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-u*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bh.makeScale(e,t)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new bt;function Qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wg(){let n=Wl("canvas");return n.style.display="block",n}var Hd={};function ro(n){n in Hd||(Hd[n]=!0,console.warn(n))}var kd=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gd=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sl={[gs]:{transfer:Bl,primaries:Hl,toReference:n=>n,fromReference:n=>n},[pn]:{transfer:Bt,primaries:Hl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[_c]:{transfer:Bl,primaries:kl,toReference:n=>n.applyMatrix3(Gd),fromReference:n=>n.applyMatrix3(kd)},[Ju]:{transfer:Bt,primaries:kl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gd),fromReference:n=>n.applyMatrix3(kd).convertLinearToSRGB()}},Ag=new Set([gs,_c]),Ot={enabled:!0,_workingColorSpace:gs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ag.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=sl[e].toReference,r=sl[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return sl[n].primaries},getTransfer:function(n){return n===Si?Bl:sl[n].transfer}};function pa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Th(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,Xl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xr===void 0&&(Xr=Wl("canvas")),Xr.width=e.width,Xr.height=e.height;let i=Xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Wl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pa(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pa(t[i]/255)*255):t[i]=pa(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,ql=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wh(r[a].image)):s.push(wh(r[a]))}else s=wh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cg=0,bi=class n extends Vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,r=zi,s=Ei,a=ho,o=Bi,l=ks,u=n.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=es(),this.name="",this.source=new ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===_r?pn:Si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pn?_r:$p}set encoding(e){ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===_r?pn:Si}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Gp;bi.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,u=l[0],f=l[4],c=l[8],h=l[1],d=l[5],m=l[9],v=l[2],y=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(c-v)<.01&&Math.abs(m-y)<.01){if(Math.abs(f+h)<.1&&Math.abs(c+v)<.1&&Math.abs(m+y)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(u+1)/2,M=(d+1)/2,L=(p+1)/2,R=(f+h)/4,D=(c+v)/4,V=(m+y)/4;return x>M&&x>L?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=R/i,s=D/i):M>L?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=V/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=D/s,r=V/s),this.set(i,r,s,t),this}let _=Math.sqrt((y-m)*(y-m)+(c-v)*(c-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(y-m)/_,this.y=(c-v)/_,this.z=(h-f)/_,this.w=Math.acos((u+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ou=class extends Vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(ro("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===_r?pn:Si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new bi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ql(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ou{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yl=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lu=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],c=i[r+3],h=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(c!==v||l!==h||u!==d||f!==m){let y=1-o,p=l*h+u*d+f*m+c*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),R=Math.atan2(L,p*_);y=Math.sin(y*R)/L,o=Math.sin(o*R)/L}let M=o*_;if(l=l*y+h*M,u=u*y+d*M,f=f*y+m*M,c=c*y+v*M,y===1-o){let L=1/Math.sqrt(l*l+u*u+f*f+c*c);l*=L,u*=L,f*=L,c*=L}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],c=s[a],h=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+f*c+l*d-u*h,e[t+1]=l*m+f*h+u*c-o*d,e[t+2]=u*m+f*d+o*h-l*c,e[t+3]=f*m-o*c-l*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),c=o(s/2),h=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*f*c+u*d*m,this._y=u*d*c-h*f*m,this._z=u*f*m+h*d*c,this._w=u*f*c-h*d*m;break;case"YXZ":this._x=h*f*c+u*d*m,this._y=u*d*c-h*f*m,this._z=u*f*m-h*d*c,this._w=u*f*c+h*d*m;break;case"ZXY":this._x=h*f*c-u*d*m,this._y=u*d*c+h*f*m,this._z=u*f*m+h*d*c,this._w=u*f*c-h*d*m;break;case"ZYX":this._x=h*f*c-u*d*m,this._y=u*d*c+h*f*m,this._z=u*f*m-h*d*c,this._w=u*f*c+h*d*m;break;case"YZX":this._x=h*f*c+u*d*m,this._y=u*d*c+h*f*m,this._z=u*f*m-h*d*c,this._w=u*f*c-h*d*m;break;case"XZY":this._x=h*f*c-u*d*m,this._y=u*d*c-h*f*m,this._z=u*f*m+h*d*c,this._w=u*f*c+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],f=t[6],c=t[10],h=i+o+c;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-u)*d,this._z=(a-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+u)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(s-u)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-r)/d,this._x=(s+u)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),c=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=a*c+this._w*h,this._x=i*c+this._x*h,this._y=r*c+this._y*h,this._z=s*c+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*u+a*c-o*f,this.y=i+l*f+o*u-s*c,this.z=r+l*c+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new O,Vd=new Ws,Er=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(s,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),al.subVectors(this.max,Ja),qr.subVectors(e.a,Ja),Yr.subVectors(e.b,Ja),Zr.subVectors(e.c,Ja),Ds.subVectors(Yr,qr),Ns.subVectors(Zr,Yr),hr.subVectors(qr,Zr);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-hr.z,hr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,hr.z,0,-hr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-hr.y,hr.x,0];return!Rh(t,qr,Yr,Zr,al)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,qr,Yr,Zr,al))?!1:(ol.crossVectors(Ds,Ns),t=[ol.x,ol.y,ol.z],Rh(t,qr,Yr,Zr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ls=[new O,new O,new O,new O,new O,new O,new O,new O],Oi=new O,rl=new Er,qr=new O,Yr=new O,Zr=new O,Ds=new O,Ns=new O,hr=new O,Ja=new O,al=new O,ol=new O,ur=new O;function Rh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ur.fromArray(n,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=e.dot(ur),u=t.dot(ur),f=i.dot(ur);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var Pg=new Er,$a=new O,Ch=new O,Sr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Ch)),this.expandByPoint($a.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},cs=new O,Ph=new O,ll=new O,Os=new O,Ih=new O,cl=new O,Lh=new O,fo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ph.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(Ph);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ll),o=Os.dot(this.direction),l=-Os.dot(ll),u=Os.lengthSq(),f=Math.abs(1-a*a),c,h,d,m;if(f>0)if(c=a*l-o,h=a*o-l,m=s*f,c>=0)if(h>=-m)if(h<=m){let v=1/f;c*=v,h*=v,d=c*(c+a*h+2*o)+h*(a*c+h+2*l)+u}else h=s,c=Math.max(0,-(a*h+o)),d=-c*c+h*(h+2*l)+u;else h=-s,c=Math.max(0,-(a*h+o)),d=-c*c+h*(h+2*l)+u;else h<=-m?(c=Math.max(0,-(-a*s+o)),h=c>0?-s:Math.min(Math.max(-s,-l),s),d=-c*c+h*(h+2*l)+u):h<=m?(c=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+u):(c=Math.max(0,-(a*s+o)),h=c>0?s:Math.min(Math.max(-s,-l),s),d=-c*c+h*(h+2*l)+u);else h=a>0?-s:s,c=Math.max(0,-(a*h+o)),d=-c*c+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ph).addScaledVector(ll,h),d}intersectSphere(e,t){cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),r=cs.dot(cs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,u=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-h.z)*c,l=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,l=(e.min.z-h.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,r,s){Ih.subVectors(t,e),cl.subVectors(i,e),Lh.crossVectors(Ih,cl);let a=this.direction.dot(Lh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Os.subVectors(this.origin,e);let l=o*this.direction.dot(cl.crossVectors(Os,cl));if(l<0)return null;let u=o*this.direction.dot(Ih.cross(Os));if(u<0||l+u>a)return null;let f=-o*Os.dot(Lh);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class n{constructor(e,t,i,r,s,a,o,l,u,f,c,h,d,m,v,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,f,c,h,d,m,v,y)}set(e,t,i,r,s,a,o,l,u,f,c,h,d,m,v,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=f,p[10]=c,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Jr.setFromMatrixColumn(e,0).length(),s=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let h=a*f,d=a*c,m=o*f,v=o*c;t[0]=l*f,t[4]=-l*c,t[8]=u,t[1]=d+m*u,t[5]=h-v*u,t[9]=-o*l,t[2]=v-h*u,t[6]=m+d*u,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,d=l*c,m=u*f,v=u*c;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*u,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,d=l*c,m=u*f,v=u*c;t[0]=h-v*o,t[4]=-a*c,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,d=a*c,m=o*f,v=o*c;t[0]=l*f,t[4]=m*u-d,t[8]=h*u+v,t[1]=l*c,t[5]=v*u+h,t[9]=d*u-m,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*u,m=o*l,v=o*u;t[0]=l*f,t[4]=v-h*c,t[8]=m*c+d,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=d*c+m,t[10]=h-v*c}else if(e.order==="XZY"){let h=a*l,d=a*u,m=o*l,v=o*u;t[0]=l*f,t[4]=-c,t[8]=u*f,t[1]=h*c+v,t[5]=a*f,t[9]=d*c-m,t[2]=m*c-d,t[6]=o*f,t[10]=v*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Lg)}lookAt(e,t,i){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Us.crossVectors(i,li),Us.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Us.crossVectors(i,li)),Us.normalize(),hl.crossVectors(li,Us),r[0]=Us.x,r[4]=hl.x,r[8]=li.x,r[1]=Us.y,r[5]=hl.y,r[9]=li.y,r[2]=Us.z,r[6]=hl.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],c=i[5],h=i[9],d=i[13],m=i[2],v=i[6],y=i[10],p=i[14],_=i[3],x=i[7],M=i[11],L=i[15],R=r[0],D=r[4],V=r[8],S=r[12],T=r[1],B=r[5],Y=r[9],ee=r[13],F=r[2],X=r[6],$=r[10],se=r[14],ae=r[3],re=r[7],de=r[11],fe=r[15];return s[0]=a*R+o*T+l*F+u*ae,s[4]=a*D+o*B+l*X+u*re,s[8]=a*V+o*Y+l*$+u*de,s[12]=a*S+o*ee+l*se+u*fe,s[1]=f*R+c*T+h*F+d*ae,s[5]=f*D+c*B+h*X+d*re,s[9]=f*V+c*Y+h*$+d*de,s[13]=f*S+c*ee+h*se+d*fe,s[2]=m*R+v*T+y*F+p*ae,s[6]=m*D+v*B+y*X+p*re,s[10]=m*V+v*Y+y*$+p*de,s[14]=m*S+v*ee+y*se+p*fe,s[3]=_*R+x*T+M*F+L*ae,s[7]=_*D+x*B+M*X+L*re,s[11]=_*V+x*Y+M*$+L*de,s[15]=_*S+x*ee+M*se+L*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],c=e[6],h=e[10],d=e[14],m=e[3],v=e[7],y=e[11],p=e[15];return m*(+s*l*c-r*u*c-s*o*h+i*u*h+r*o*d-i*l*d)+v*(+t*l*d-t*u*h+s*a*h-r*a*d+r*u*f-s*l*f)+y*(+t*u*c-t*o*d-s*a*c+i*a*d+s*o*f-i*u*f)+p*(-r*o*f-t*l*c+t*o*h+r*a*c-i*a*h+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],c=e[9],h=e[10],d=e[11],m=e[12],v=e[13],y=e[14],p=e[15],_=c*y*u-v*h*u+v*l*d-o*y*d-c*l*p+o*h*p,x=m*h*u-f*y*u-m*l*d+a*y*d+f*l*p-a*h*p,M=f*v*u-m*c*u+m*o*d-a*v*d-f*o*p+a*c*p,L=m*c*l-f*v*l-m*o*h+a*v*h+f*o*y-a*c*y,R=t*_+i*x+r*M+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return e[0]=_*D,e[1]=(v*h*s-c*y*s-v*r*d+i*y*d+c*r*p-i*h*p)*D,e[2]=(o*y*s-v*l*s+v*r*u-i*y*u-o*r*p+i*l*p)*D,e[3]=(c*l*s-o*h*s-c*r*u+i*h*u+o*r*d-i*l*d)*D,e[4]=x*D,e[5]=(f*y*s-m*h*s+m*r*d-t*y*d-f*r*p+t*h*p)*D,e[6]=(m*l*s-a*y*s-m*r*u+t*y*u+a*r*p-t*l*p)*D,e[7]=(a*h*s-f*l*s+f*r*u-t*h*u-a*r*d+t*l*d)*D,e[8]=M*D,e[9]=(m*c*s-f*v*s-m*i*d+t*v*d+f*i*p-t*c*p)*D,e[10]=(a*v*s-m*o*s+m*i*u-t*v*u-a*i*p+t*o*p)*D,e[11]=(f*o*s-a*c*s-f*i*u+t*c*u+a*i*d-t*o*d)*D,e[12]=L*D,e[13]=(f*v*r-m*c*r+m*i*h-t*v*h-f*i*y+t*c*y)*D,e[14]=(m*o*r-a*v*r-m*i*l+t*v*l+a*i*y-t*o*y)*D,e[15]=(a*c*r-f*o*r+f*i*l-t*c*l-a*i*h+t*o*h)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,f=a+a,c=o+o,h=s*u,d=s*f,m=s*c,v=a*f,y=a*c,p=o*c,_=l*u,x=l*f,M=l*c,L=i.x,R=i.y,D=i.z;return r[0]=(1-(v+p))*L,r[1]=(d+M)*L,r[2]=(m-x)*L,r[3]=0,r[4]=(d-M)*R,r[5]=(1-(h+p))*R,r[6]=(y+_)*R,r[7]=0,r[8]=(m+x)*D,r[9]=(y-_)*D,r[10]=(1-(h+v))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Jr.set(r[0],r[1],r[2]).length(),a=Jr.set(r[4],r[5],r[6]).length(),o=Jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let u=1/s,f=1/a,c=1/o;return Ui.elements[0]*=u,Ui.elements[1]*=u,Ui.elements[2]*=u,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=c,Ui.elements[9]*=c,Ui.elements[10]*=c,t.setFromRotationMatrix(Ui),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ms){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),h=(i+r)/(i-r),d,m;if(o===ms)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Gl)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ms){let l=this.elements,u=1/(t-e),f=1/(i-r),c=1/(a-s),h=(t+e)*u,d=(i+r)*f,m,v;if(o===ms)m=(a+s)*c,v=-2*c;else if(o===Gl)m=s*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jr=new O,Ui=new nn,Ig=new O(0,0,0),Lg=new O(1,1,1),Us=new O,hl=new O,li=new O,Wd=new nn,Xd=new Ws,Zl=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],c=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zl.DEFAULT_ORDER="XYZ";var Jl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,qd=new O,$r=new Ws,hs=new nn,ul=new O,Ka=new O,Ng=new O,Og=new Ws,Yd=new O(1,0,0),Zd=new O(0,1,0),Jd=new O(0,0,1),Ug={type:"added"},Fg={type:"removed"},Rn=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Zl,i=new Ws,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nn},normalMatrix:{value:new bt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ul.copy(e):ul.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ka,ul,this.up):hs.lookAt(ul,Ka,this.up),this.quaternion.setFromRotationMatrix(hs),r&&(hs.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(hs),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ug)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let c=l[u];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),c=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rn.DEFAULT_UP=new O(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new O,us=new O,Dh=new O,fs=new O,Kr=new O,jr=new O,$d=new O,Nh=new O,Oh=new O,Uh=new O,fl=!1,yr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fi.subVectors(e,t),r.cross(Fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fi.subVectors(r,t),us.subVectors(i,t),Dh.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(us),l=Fi.dot(Dh),u=us.dot(us),f=us.dot(Dh),c=a*u-o*o;if(c===0)return s.set(0,0,0),null;let h=1/c,d=(u*l-o*f)*h,m=(a*f-o*l)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getUV(e,t,i,r,s,a,o,l){return fl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fl=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static isFrontFacing(e,t,i,r){return Fi.subVectors(i,t),us.subVectors(e,t),Fi.cross(us).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Fi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return fl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fl=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Kr.subVectors(r,i),jr.subVectors(s,i),Nh.subVectors(e,i);let l=Kr.dot(Nh),u=jr.dot(Nh);if(l<=0&&u<=0)return t.copy(i);Oh.subVectors(e,r);let f=Kr.dot(Oh),c=jr.dot(Oh);if(f>=0&&c<=f)return t.copy(r);let h=l*c-f*u;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Kr,a);Uh.subVectors(e,s);let d=Kr.dot(Uh),m=jr.dot(Uh);if(m>=0&&d<=m)return t.copy(s);let v=d*u-l*m;if(v<=0&&u>=0&&m<=0)return o=u/(u-m),t.copy(i).addScaledVector(jr,o);let y=f*m-d*c;if(y<=0&&c-f>=0&&d-m>=0)return $d.subVectors(s,r),o=(c-f)/(c-f+(d-m)),t.copy(r).addScaledVector($d,o);let p=1/(y+v+h);return a=v*p,o=h*p,t.copy(i).addScaledVector(Kr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ot.workingColorSpace){if(e=$u(e,1),t=vn(t,0,1),i=vn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Fh(a,s,e+1/3),this.g=Fh(a,s,e),this.b=Fh(a,s,e-1/3)}return Ot.toWorkingColorSpace(this,r),this}setStyle(e,t=pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let i=em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=Th(e.r),this.g=Th(e.g),this.b=Th(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Ot.fromWorkingColorSpace(Fn.copy(this),e),Math.round(vn(Fn.r*255,0,255))*65536+Math.round(vn(Fn.g*255,0,255))*256+Math.round(vn(Fn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Fn.copy(this),t);let i=Fn.r,r=Fn.g,s=Fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,u,f=(o+a)/2;if(o===a)l=0,u=0;else{let c=a-o;switch(u=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=pn){Ot.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,r=Fn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(dl);let i=so(Fs.h,dl.h,t),r=so(Fs.s,dl.s,t),s=so(Fs.l,dl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ge;Ge.NAMES=em;var zg=0,ts=class extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=es(),this.name="",this.type="Material",this.blending=da,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=eu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==da&&(i.blending=this.blending),this.side!==Gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qh&&(i.blendSrc=this.blendSrc),this.blendDst!==eu&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ul&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xe=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new O,pl=new he,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ji(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var $l=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kl=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bg=0,Mi=new nn,zh=new Rn,Qr=new O,ci=new Er,ja=new Er,wn=new O,Wt=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?Kl:$l)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new bt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(ci.min,ja.min),ci.expandByPoint(wn),wn.addVectors(ci.max,ja.max),ci.expandByPoint(wn)):(ci.expandByPoint(ja.min),ci.expandByPoint(ja.max))}ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)wn.fromBufferAttribute(o,u),l&&(Qr.fromBufferAttribute(e,u),wn.add(Qr)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,u=[],f=[];for(let T=0;T<o;T++)u[T]=new O,f[T]=new O;let c=new O,h=new O,d=new O,m=new he,v=new he,y=new he,p=new O,_=new O;function x(T,B,Y){c.fromArray(r,T*3),h.fromArray(r,B*3),d.fromArray(r,Y*3),m.fromArray(a,T*2),v.fromArray(a,B*2),y.fromArray(a,Y*2),h.sub(c),d.sub(c),v.sub(m),y.sub(m);let ee=1/(v.x*y.y-y.x*v.y);isFinite(ee)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(d,-v.y).multiplyScalar(ee),_.copy(d).multiplyScalar(v.x).addScaledVector(h,-y.x).multiplyScalar(ee),u[T].add(p),u[B].add(p),u[Y].add(p),f[T].add(_),f[B].add(_),f[Y].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let T=0,B=M.length;T<B;++T){let Y=M[T],ee=Y.start,F=Y.count;for(let X=ee,$=ee+F;X<$;X+=3)x(i[X+0],i[X+1],i[X+2])}let L=new O,R=new O,D=new O,V=new O;function S(T){D.fromArray(s,T*3),V.copy(D);let B=u[T];L.copy(B),L.sub(D.multiplyScalar(D.dot(B))).normalize(),R.crossVectors(V,B);let ee=R.dot(f[T])<0?-1:1;l[T*4]=L.x,l[T*4+1]=L.y,l[T*4+2]=L.z,l[T*4+3]=ee}for(let T=0,B=M.length;T<B;++T){let Y=M[T],ee=Y.start,F=Y.count;for(let X=ee,$=ee+F;X<$;X+=3)S(i[X+0]),S(i[X+1]),S(i[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,u=new O,f=new O,c=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),v=e.getX(h+1),y=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,y),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,y),o.add(f),l.add(f),u.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,c=o.normalized,h=new u.constructor(l.length*f),d=0,m=0;for(let v=0,y=l.length;v<y;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)h[m++]=u[d++]}return new Vt(h,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],u=e(l,i);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,c=u.length;f<c;f++){let h=u[f],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let c=0,h=u.length;c<h;c++){let d=u[c];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(t))}let s=e.morphAttributes;for(let u in s){let f=[],c=s[u];for(let h=0,d=c.length;h<d;h++)f.push(c[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kd=new nn,fr=new fo,ml=new Sr,jd=new O,ea=new O,ta=new O,na=new O,Bh=new O,gl=new O,yl=new he,xl=new he,vl=new he,Qd=new O,ep=new O,tp=new O,_l=new O,Ml=new O,k=class extends Rn{constructor(e=new Wt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){gl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],c=s[l];f!==0&&(Bh.fromBufferAttribute(c,e),a?gl.addScaledVector(Bh,f):gl.addScaledVector(Bh.sub(t),f))}t.add(gl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(ml.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ml,jd)===null||fr.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Kd.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let y=h[m],p=a[y.materialIndex],_=Math.max(y.start,d.start),x=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let M=_,L=x;M<L;M+=3){let R=o.getX(M),D=o.getX(M+1),V=o.getX(M+2);r=El(this,p,e,i,u,f,c,R,D,V),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let y=m,p=v;y<p;y+=3){let _=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);r=El(this,a,e,i,u,f,c,_,x,M),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let y=h[m],p=a[y.materialIndex],_=Math.max(y.start,d.start),x=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let M=_,L=x;M<L;M+=3){let R=M,D=M+1,V=M+2;r=El(this,p,e,i,u,f,c,R,D,V),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let y=m,p=v;y<p;y+=3){let _=y,x=y+1,M=y+2;r=El(this,a,e,i,u,f,c,_,x,M),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function Hg(n,e,t,i,r,s,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Gs,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Ml);return u<t.near||u>t.far?null:{distance:u,point:Ml.clone(),object:n}}function El(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,ea),n.getVertexPosition(l,ta),n.getVertexPosition(u,na);let f=Hg(n,e,t,i,ea,ta,na,_l);if(f){r&&(yl.fromBufferAttribute(r,o),xl.fromBufferAttribute(r,l),vl.fromBufferAttribute(r,u),f.uv=yr.getInterpolation(_l,ea,ta,na,yl,xl,vl,new he)),s&&(yl.fromBufferAttribute(s,o),xl.fromBufferAttribute(s,l),vl.fromBufferAttribute(s,u),f.uv1=yr.getInterpolation(_l,ea,ta,na,yl,xl,vl,new he),f.uv2=f.uv1),a&&(Qd.fromBufferAttribute(a,o),ep.fromBufferAttribute(a,l),tp.fromBufferAttribute(a,u),f.normal=yr.getInterpolation(_l,ea,ta,na,Qd,ep,tp,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new O,materialIndex:0};yr.getNormal(ea,ta,na,c.normal),f.face=c}return f}var qt=class n extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],u=[],f=[],c=[],h=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(c,2));function m(v,y,p,_,x,M,L,R,D,V,S){let T=M/D,B=L/V,Y=M/2,ee=L/2,F=R/2,X=D+1,$=V+1,se=0,ae=0,re=new O;for(let de=0;de<$;de++){let fe=de*B-ee;for(let Ce=0;Ce<X;Ce++){let ne=Ce*T-Y;re[v]=ne*_,re[y]=fe*x,re[p]=F,u.push(re.x,re.y,re.z),re[v]=0,re[y]=0,re[p]=R>0?1:-1,f.push(re.x,re.y,re.z),c.push(Ce/D),c.push(1-de/V),se+=1}}for(let de=0;de<V;de++)for(let fe=0;fe<D;fe++){let Ce=h+fe+X*de,ne=h+fe+X*(de+1),ge=h+(fe+1)+X*(de+1),Ue=h+(fe+1)+X*de;l.push(Ce,ne,Ue),l.push(ne,ge,Ue),ae+=6}o.addGroup(d,ae,S),d+=ae,h+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Yn(n){let e={};for(let t=0;t<n.length;t++){let i=va(n[t]);for(let r in i)e[r]=i[r]}return e}function kg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tm(n){return n.getRenderTarget()===null?n.outputColorSpace:Ot.workingColorSpace}var qs={clone:va,merge:Yn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},jl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ms}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=class extends jl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ia=-90,sa=1,cu=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(ia,sa,e,t);r.layers=this.layers,this.add(r);let s=new zn(ia,sa,e,t);s.layers=this.layers,this.add(s);let a=new zn(ia,sa,e,t);a.layers=this.layers,this.add(a);let o=new zn(ia,sa,e,t);o.layers=this.layers,this.add(o);let l=new zn(ia,sa,e,t);l.layers=this.layers,this.add(l);let u=new zn(ia,sa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let u of t)this.remove(u);if(e===ms)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,u,f]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(c,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ql=class extends bi{constructor(e,t,i,r,s,a,o,l,u,f){e=e!==void 0?e:[],t=t!==void 0?t:ga,super(e,t,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ro("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===_r?pn:Si),this.texture=new Ql(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Qi});s.uniforms.tEquirect.value=t;let a=new k(r,s),o=t.minFilter;return t.minFilter===ho&&(t.minFilter=Ei),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Hh=new O,Wg=new O,Xg=new bt,ps=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hh.subVectors(i,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xg.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new Sr,Sl=new O,po=class{constructor(e=new ps,t=new ps,i=new ps,r=new ps,s=new ps,a=new ps){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ms){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],f=r[5],c=r[6],h=r[7],d=r[8],m=r[9],v=r[10],y=r[11],p=r[12],_=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,h-u,y-d,M-p).normalize(),i[1].setComponents(l+s,h+u,y+d,M+p).normalize(),i[2].setComponents(l+a,h+f,y+m,M+_).normalize(),i[3].setComponents(l-a,h-f,y-m,M-_).normalize(),i[4].setComponents(l-o,h-c,y-v,M-x).normalize(),t===ms)i[5].setComponents(l+o,h+c,y+v,M+x).normalize();else if(t===Gl)i[5].setComponents(o,c,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qg(n,e){let t=e.isWebGL2,i=new WeakMap;function r(u,f){let c=u.array,h=u.usage,d=c.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,c,h),u.onUploadCallback();let v;if(c instanceof Float32Array)v=n.FLOAT;else if(c instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=n.SHORT;else if(c instanceof Uint32Array)v=n.UNSIGNED_INT;else if(c instanceof Int32Array)v=n.INT;else if(c instanceof Int8Array)v=n.BYTE;else if(c instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:u.version,size:d}}function s(u,f,c){let h=f.array,d=f._updateRange,m=f.updateRanges;if(n.bindBuffer(c,u),d.count===-1&&m.length===0&&n.bufferSubData(c,0,h),m.length!==0){for(let v=0,y=m.length;v<y;v++){let p=m[v];t?n.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count):n.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h.subarray(p.start,p.start+p.count))}f.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):n.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=i.get(u);f&&(n.deleteBuffer(f.buffer),i.delete(u))}function l(u,f){if(u.isGLBufferAttribute){let h=i.get(u);(!h||h.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let c=i.get(u);if(c===void 0)i.set(u,r(u,f));else if(c.version<u.version){if(c.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,u,f),c.version=u.version}}return{get:a,remove:o,update:l}}var ys=class n extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,c=e/o,h=t/l,d=[],m=[],v=[],y=[];for(let p=0;p<f;p++){let _=p*h-a;for(let x=0;x<u;x++){let M=x*c-s;m.push(M,-_,0),v.push(0,0,1),y.push(x/o),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+u*p,M=_+u*(p+1),L=_+1+u*(p+1),R=_+1+u*p;d.push(x,M,R),d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ay=`#ifdef USE_IRIDESCENCE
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
#endif`,oy=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,yy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xy=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,My=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",by=`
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
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Oy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,qy=`struct PhysicalMaterial {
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
}`,Yy=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ky=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Qy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:$g,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:ey,batching_pars_vertex:ty,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:ay,bumpmap_pars_fragment:oy,clipping_planes_fragment:ly,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:hy,clipping_planes_vertex:uy,color_fragment:fy,color_pars_fragment:dy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:yy,defaultnormal_vertex:xy,displacementmap_pars_vertex:vy,displacementmap_vertex:_y,emissivemap_fragment:My,emissivemap_pars_fragment:Ey,colorspace_fragment:Sy,colorspace_pars_fragment:by,envmap_fragment:Ty,envmap_common_pars_fragment:wy,envmap_pars_fragment:Ay,envmap_pars_vertex:Ry,envmap_physical_pars_fragment:Hy,envmap_vertex:Cy,fog_vertex:Py,fog_pars_vertex:Iy,fog_fragment:Ly,fog_pars_fragment:Dy,gradientmap_pars_fragment:Ny,lightmap_fragment:Oy,lightmap_pars_fragment:Uy,lights_lambert_fragment:Fy,lights_lambert_pars_fragment:zy,lights_pars_begin:By,lights_toon_fragment:ky,lights_toon_pars_fragment:Gy,lights_phong_fragment:Vy,lights_phong_pars_fragment:Wy,lights_physical_fragment:Xy,lights_physical_pars_fragment:qy,lights_fragment_begin:Yy,lights_fragment_maps:Zy,lights_fragment_end:Jy,logdepthbuf_fragment:$y,logdepthbuf_pars_fragment:Ky,logdepthbuf_pars_vertex:jy,logdepthbuf_vertex:Qy,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphcolor_vertex:ax,morphnormal_vertex:ox,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:fx,normal_pars_vertex:dx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:vx,opaque_fragment:_x,packing:Mx,premultiplied_alpha_fragment:Ex,project_vertex:Sx,dithering_fragment:bx,dithering_pars_fragment:Tx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ox,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:zx,tonemapping_pars_fragment:Bx,transmission_fragment:Hx,transmission_pars_fragment:kx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Kx,depth_vert:jx,depth_frag:Qx,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:yv,meshtoon_vert:xv,meshtoon_frag:vv,points_vert:_v,points_frag:Mv,shadow_vert:Ev,shadow_frag:Sv,sprite_vert:bv,sprite_frag:Tv},Ae={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ki={basic:{uniforms:Yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Yn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Yn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Yn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Yn([Ae.points,Ae.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Yn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Yn([Ae.common,Ae.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Yn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Yn([Ae.sprite,Ae.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Yn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Yn([Ae.lights,Ae.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ki.physical={uniforms:Yn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var bl={r:0,b:0,g:0};function wv(n,e,t,i,r,s,a){let o=new Ge(0),l=s===!0?0:1,u,f,c=null,h=0,d=null;function m(y,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===vc)?(f===void 0&&(f=new k(new qt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:va(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Bt,(c!==x||h!==x.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,c=x,h=x.version,d=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new k(new ys(2,2),new gn({name:"BackgroundMaterial",uniforms:va(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||h!==x.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,h=x.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function v(y,p){y.getRGB(bl,tm(n)),i.buffers.color.setClear(bl.r,bl.g,bl.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(y,p=1){o.set(y),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,v(o,l)},render:m}}function Av(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=y(null),u=l,f=!1;function c(F,X,$,se,ae){let re=!1;if(a){let de=v(se,$,X);u!==de&&(u=de,d(u.object)),re=p(F,se,$,ae),re&&_(F,se,$,ae)}else{let de=X.wireframe===!0;(u.geometry!==se.id||u.program!==$.id||u.wireframe!==de)&&(u.geometry=se.id,u.program=$.id,u.wireframe=de,re=!0)}ae!==null&&t.update(ae,n.ELEMENT_ARRAY_BUFFER),(re||f)&&(f=!1,V(F,X,$,se),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ae).buffer))}function h(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(F){return i.isWebGL2?n.bindVertexArray(F):s.bindVertexArrayOES(F)}function m(F){return i.isWebGL2?n.deleteVertexArray(F):s.deleteVertexArrayOES(F)}function v(F,X,$){let se=$.wireframe===!0,ae=o[F.id];ae===void 0&&(ae={},o[F.id]=ae);let re=ae[X.id];re===void 0&&(re={},ae[X.id]=re);let de=re[se];return de===void 0&&(de=y(h()),re[se]=de),de}function y(F){let X=[],$=[],se=[];for(let ae=0;ae<r;ae++)X[ae]=0,$[ae]=0,se[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:se,object:F,attributes:{},index:null}}function p(F,X,$,se){let ae=u.attributes,re=X.attributes,de=0,fe=$.getAttributes();for(let Ce in fe)if(fe[Ce].location>=0){let ge=ae[Ce],Ue=re[Ce];if(Ue===void 0&&(Ce==="instanceMatrix"&&F.instanceMatrix&&(Ue=F.instanceMatrix),Ce==="instanceColor"&&F.instanceColor&&(Ue=F.instanceColor)),ge===void 0||ge.attribute!==Ue||Ue&&ge.data!==Ue.data)return!0;de++}return u.attributesNum!==de||u.index!==se}function _(F,X,$,se){let ae={},re=X.attributes,de=0,fe=$.getAttributes();for(let Ce in fe)if(fe[Ce].location>=0){let ge=re[Ce];ge===void 0&&(Ce==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),Ce==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let Ue={};Ue.attribute=ge,ge&&ge.data&&(Ue.data=ge.data),ae[Ce]=Ue,de++}u.attributes=ae,u.attributesNum=de,u.index=se}function x(){let F=u.newAttributes;for(let X=0,$=F.length;X<$;X++)F[X]=0}function M(F){L(F,0)}function L(F,X){let $=u.newAttributes,se=u.enabledAttributes,ae=u.attributeDivisors;$[F]=1,se[F]===0&&(n.enableVertexAttribArray(F),se[F]=1),ae[F]!==X&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,X),ae[F]=X)}function R(){let F=u.newAttributes,X=u.enabledAttributes;for(let $=0,se=X.length;$<se;$++)X[$]!==F[$]&&(n.disableVertexAttribArray($),X[$]=0)}function D(F,X,$,se,ae,re,de){de===!0?n.vertexAttribIPointer(F,X,$,ae,re):n.vertexAttribPointer(F,X,$,se,ae,re)}function V(F,X,$,se){if(i.isWebGL2===!1&&(F.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let ae=se.attributes,re=$.getAttributes(),de=X.defaultAttributeValues;for(let fe in re){let Ce=re[fe];if(Ce.location>=0){let ne=ae[fe];if(ne===void 0&&(fe==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),fe==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let ge=ne.normalized,Ue=ne.itemSize,qe=t.get(ne);if(qe===void 0)continue;let He=qe.buffer,at=qe.type,dt=qe.bytesPerElement,Ye=i.isWebGL2===!0&&(at===n.INT||at===n.UNSIGNED_INT||ne.gpuType===Vp);if(ne.isInterleavedBufferAttribute){let ht=ne.data,z=ht.stride,Te=ne.offset;if(ht.isInstancedInterleavedBuffer){for(let ce=0;ce<Ce.locationSize;ce++)L(Ce.location+ce,ht.meshPerAttribute);F.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ce=0;ce<Ce.locationSize;ce++)M(Ce.location+ce);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ce=0;ce<Ce.locationSize;ce++)D(Ce.location+ce,Ue/Ce.locationSize,at,ge,z*dt,(Te+Ue/Ce.locationSize*ce)*dt,Ye)}else{if(ne.isInstancedBufferAttribute){for(let ht=0;ht<Ce.locationSize;ht++)L(Ce.location+ht,ne.meshPerAttribute);F.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ht=0;ht<Ce.locationSize;ht++)M(Ce.location+ht);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ht=0;ht<Ce.locationSize;ht++)D(Ce.location+ht,Ue/Ce.locationSize,at,ge,Ue*dt,Ue/Ce.locationSize*ht*dt,Ye)}}else if(de!==void 0){let ge=de[fe];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(Ce.location,ge);break;case 3:n.vertexAttrib3fv(Ce.location,ge);break;case 4:n.vertexAttrib4fv(Ce.location,ge);break;default:n.vertexAttrib1fv(Ce.location,ge)}}}}R()}function S(){Y();for(let F in o){let X=o[F];for(let $ in X){let se=X[$];for(let ae in se)m(se[ae].object),delete se[ae];delete X[$]}delete o[F]}}function T(F){if(o[F.id]===void 0)return;let X=o[F.id];for(let $ in X){let se=X[$];for(let ae in se)m(se[ae].object),delete se[ae];delete X[$]}delete o[F.id]}function B(F){for(let X in o){let $=o[X];if($[F.id]===void 0)continue;let se=$[F.id];for(let ae in se)m(se[ae].object),delete se[ae];delete $[F.id]}}function Y(){ee(),f=!0,u!==l&&(u=l,d(u.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:Y,resetDefaultState:ee,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:M,disableUnusedAttributes:R}}function Rv(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,c){n.drawArrays(s,f,c),t.update(c,s,1)}function l(f,c,h){if(h===0)return;let d,m;if(r)d=n,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,f,c,h),t.update(c,s,h)}function u(f,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h;m++)this.render(f[m],c[m]);else{d.multiDrawArraysWEBGL(s,f,0,c,0,h);let m=0;for(let v=0;v<h;v++)m+=c[v];t.update(m,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Cv(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let u=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=h>0,M=a||e.has("OES_texture_float"),L=x&&M,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:y,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:L,maxSamples:R}}function Pv(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ps,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){let d=c.length!==0||h||i!==0||r;return r=h,i=c.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,h){t=f(c,h,0)},this.setState=function(c,h,d){let m=c.clippingPlanes,v=c.clipIntersection,y=c.clipShadows,p=n.get(c);if(!r||m===null||m.length===0||s&&!y)s?f(null):u();else{let _=s?0:i,x=_*4,M=p.clippingState||null;l.value=M,M=f(m,h,x,d);for(let L=0;L!==x;++L)M[L]=t[L];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,h,d,m){let v=c!==null?c.length:0,y=null;if(v!==0){if(y=l.value,m!==!0||y===null){let p=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<p)&&(y=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)a.copy(c[x]).applyMatrix4(_,o),a.normal.toArray(y,M),y[M+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,y}}function Iv(n){let e=new WeakMap;function t(a,o){return o===tu?a.mapping=ga:o===nu&&(a.mapping=ya),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tu||o===nu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new hu(l.height/2);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var _a=class extends jl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ha=4,np=[.125,.215,.35,.446,.526,.582],gr=20,kh=new _a,ip=new Ge,Gh=null,Vh=0,Wh=0,pr=(1+Math.sqrt(5))/2,ra=1/pr,sp=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,pr,ra),new O(0,pr,-ra),new O(ra,0,pr),new O(-ra,0,pr),new O(pr,ra,0),new O(-pr,ra,0)],Ma=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gh,Vh,Wh),e.scissorTest=!1,Tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ga||e.mapping===ya?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:Hi,format:Bi,colorSpace:gs,depthBuffer:!1},r=rp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(s)),this._blurMaterial=Dv(s,e,t)}return r}_compileMaterial(e){let t=new k(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,i,r){let o=new zn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,h=f.toneMapping;f.getClearColor(ip),f.toneMapping=Hs,f.autoClear=!1;let d=new Xe({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),m=new k(new qt,d),v=!1,y=e.background;y?y.isColor&&(d.color.copy(y),e.background=null,v=!0):(d.color.copy(ip),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(u[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,u[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,u[p]));let x=this._cubeSize;Tl(r,_*x,p>2?x:0,x,x),f.setRenderTarget(r),v&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=c,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ga||e.mapping===ya;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new k(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Tl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,kh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sp[(r-1)%sp.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new k(this._lodPlanes[r],u),h=u.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*gr-1),v=s/m,y=isFinite(s)?1+Math.floor(f*v):gr;y>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${gr}`);let p=[],_=0;for(let D=0;D<gr;++D){let V=D/v,S=Math.exp(-V*V/2);p.push(S),D===0?_+=S:D<y&&(_+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/_;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-i;let M=this._sizeLods[r],L=3*M*(r>x-ha?r-x+ha:0),R=4*(this._cubeSize-M);Tl(t,L,R,3*M,2*M),l.setRenderTarget(t),l.render(c,kh)}};function Lv(n){let e=[],t=[],i=[],r=n,s=n-ha+1+np.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ha?l=np[a-n+ha-1]:a===0&&(l=0),i.push(l);let u=1/(o-2),f=-u,c=1+u,h=[f,f,c,f,c,c,f,f,c,c,f,c],d=6,m=6,v=3,y=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(y*m*d),M=new Float32Array(p*m*d);for(let R=0;R<d;R++){let D=R%3*2/3-1,V=R>2?0:-1,S=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];_.set(S,v*m*R),x.set(h,y*m*R);let T=[R,R,R,R,R,R];M.set(T,p*m*R)}let L=new Wt;L.setAttribute("position",new Vt(_,v)),L.setAttribute("uv",new Vt(x,y)),L.setAttribute("faceIndex",new Vt(M,p)),e.push(L),r>ha&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rp(n,e,t){let i=new $n(n,e,t);return i.texture.mapping=vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Dv(n,e,t){let i=new Float32Array(gr),r=new O(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ap(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function op(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function Nv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===tu||l===nu,f=l===ga||l===ya;if(u||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new Ma(n)),c=u?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(u&&c&&c.height>0||f&&c&&r(c)){t===null&&(t=new Ma(n));let h=u?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,h),o.addEventListener("dispose",s),h.texture}else return null}}}return o}function r(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Uv(n,e,t,i){let r={},s=new WeakMap;function a(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);for(let m in h.morphAttributes){let v=h.morphAttributes[m];for(let y=0,p=v.length;y<p;y++)e.remove(v[y])}h.removeEventListener("dispose",a),delete r[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(c,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(c){let h=c.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let m in d){let v=d[m];for(let y=0,p=v.length;y<p;y++)e.update(v[y],n.ARRAY_BUFFER)}}function u(c){let h=[],d=c.index,m=c.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){let L=_[x+0],R=_[x+1],D=_[x+2];h.push(L,R,R,D,D,L)}}else if(m!==void 0){let _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let L=x+0,R=x+1,D=x+2;h.push(L,R,R,D,D,L)}}else return;let y=new(Qp(h)?Kl:$l)(h,1);y.version=v;let p=s.get(c);p&&e.remove(p),s.set(c,y)}function f(c){let h=s.get(c);if(h){let d=c.index;d!==null&&h.version<d.version&&u(c)}else u(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function Fv(n,e,t,i){let r=i.isWebGL2,s;function a(d){s=d}let o,l;function u(d){o=d.type,l=d.bytesPerElement}function f(d,m){n.drawElements(s,m,o,d*l),t.update(m,s,1)}function c(d,m,v){if(v===0)return;let y,p;if(r)y=n,p="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[p](s,m,o,d*l,v),t.update(m,s,v)}function h(d,m,v){if(v===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<v;p++)this.render(d[p]/l,m[p]);else{y.multiDrawElementsWEBGL(s,m,0,o,d,0,v);let p=0;for(let _=0;_<v;_++)p+=m[_];t.update(p,s,1)}}this.setMode=a,this.setIndex=u,this.render=f,this.renderInstances=c,this.renderMultiDraw=h}function zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Bv(n,e){return n[0]-e[0]}function Hv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function kv(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new $t,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function l(u,f,c){let h=u.morphTargetInfluences;if(e.isWebGL2===!0){let d=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=d!==void 0?d.length:0,v=s.get(f);if(v===void 0||v.count!==m){let F=function(){Y.dispose(),s.delete(f),f.removeEventListener("dispose",F)};v!==void 0&&v.texture.dispose();let _=f.morphAttributes.position!==void 0,x=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,L=f.morphAttributes.position||[],R=f.morphAttributes.normal||[],D=f.morphAttributes.color||[],V=0;_===!0&&(V=1),x===!0&&(V=2),M===!0&&(V=3);let S=f.attributes.position.count*V,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let B=new Float32Array(S*T*4*m),Y=new Yl(B,S,T,m);Y.type=Bs,Y.needsUpdate=!0;let ee=V*4;for(let X=0;X<m;X++){let $=L[X],se=R[X],ae=D[X],re=S*T*4*X;for(let de=0;de<$.count;de++){let fe=de*ee;_===!0&&(a.fromBufferAttribute($,de),B[re+fe+0]=a.x,B[re+fe+1]=a.y,B[re+fe+2]=a.z,B[re+fe+3]=0),x===!0&&(a.fromBufferAttribute(se,de),B[re+fe+4]=a.x,B[re+fe+5]=a.y,B[re+fe+6]=a.z,B[re+fe+7]=0),M===!0&&(a.fromBufferAttribute(ae,de),B[re+fe+8]=a.x,B[re+fe+9]=a.y,B[re+fe+10]=a.z,B[re+fe+11]=ae.itemSize===4?a.w:1)}}v={count:m,texture:Y,size:new he(S,T)},s.set(f,v),f.addEventListener("dispose",F)}let y=0;for(let _=0;_<h.length;_++)y+=h[_];let p=f.morphTargetsRelative?1:1-y;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",h),c.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let d=h===void 0?0:h.length,m=i[f.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];i[f.id]=m}for(let x=0;x<d;x++){let M=m[x];M[0]=x,M[1]=h[x]}m.sort(Hv);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Bv);let v=f.morphAttributes.position,y=f.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=o[x],L=M[0],R=M[1];L!==Number.MAX_SAFE_INTEGER&&R?(v&&f.getAttribute("morphTarget"+x)!==v[L]&&f.setAttribute("morphTarget"+x,v[L]),y&&f.getAttribute("morphNormal"+x)!==y[L]&&f.setAttribute("morphNormal"+x,y[L]),r[x]=R,p+=R):(v&&f.hasAttribute("morphTarget"+x)===!0&&f.deleteAttribute("morphTarget"+x),y&&f.hasAttribute("morphNormal"+x)===!0&&f.deleteAttribute("morphNormal"+x),r[x]=0)}let _=f.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Gv(n,e,t,i){let r=new WeakMap;function s(l){let u=i.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return c}function a(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:a}}var ec=class extends bi{constructor(e,t,i,r,s,a,o,l,u,f){if(f=f!==void 0?f:vr,f!==vr&&f!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===vr&&(i=zs),i===void 0&&f===xa&&(i=xr),super(null,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},im=new bi,sm=new ec(1,1);sm.compareFunction=jp;var rm=new Yl,am=new lu,om=new Ql,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);function Ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=lp[r];if(s===void 0&&(s=new Float32Array(r),lp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ec(n,e){let t=cp[e];t===void 0&&(t=new Int32Array(e),cp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function Yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),Mn(t,i)}}function Zv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,i))return;up.set(i),n.uniformMatrix3fv(this.addr,!1,up),Mn(t,i)}}function Jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),Mn(t,i)}}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function e1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function s1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?sm:im;t.setTexture2D(e||s,r)}function r1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||am,r)}function a1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||om,r)}function o1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rm,r)}function l1(n){switch(n){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Kv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(n,e){n.uniform1fv(this.addr,e)}function h1(n,e){let t=Ca(e,this.size,2);n.uniform2fv(this.addr,t)}function u1(n,e){let t=Ca(e,this.size,3);n.uniform3fv(this.addr,t)}function f1(n,e){let t=Ca(e,this.size,4);n.uniform4fv(this.addr,t)}function d1(n,e){let t=Ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p1(n,e){let t=Ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m1(n,e){let t=Ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g1(n,e){n.uniform1iv(this.addr,e)}function y1(n,e){n.uniform2iv(this.addr,e)}function x1(n,e){n.uniform3iv(this.addr,e)}function v1(n,e){n.uniform4iv(this.addr,e)}function _1(n,e){n.uniform1uiv(this.addr,e)}function M1(n,e){n.uniform2uiv(this.addr,e)}function E1(n,e){n.uniform3uiv(this.addr,e)}function S1(n,e){n.uniform4uiv(this.addr,e)}function b1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||im,s[a])}function T1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||am,s[a])}function w1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||om,s[a])}function A1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rm,s[a])}function R1(n){switch(n){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return y1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return M1;case 36295:return E1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return A1}}var uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R1(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function dp(n,e){n.seq.push(e),n.map[e.id]=e}function C1(n,e,t){let i=n.name,r=i.length;for(Xh.lastIndex=0;;){let s=Xh.exec(i),a=Xh.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){dp(t,u===void 0?new uu(o,n,e):new fu(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new du(o),dp(t,c)),t=c}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);C1(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P1=37297,I1=0;function L1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function D1(n){let e=Ot.getPrimaries(Ot.workingColorSpace),t=Ot.getPrimaries(n),i;switch(e===t?i="":e===kl&&t===Hl?i="LinearDisplayP3ToLinearSRGB":e===Hl&&t===kl&&(i="LinearSRGBToLinearDisplayP3"),n){case gs:case _c:return[i,"LinearTransferOETF"];case pn:case Ju:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function mp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+L1(n.getShaderSource(e),a)}else return r}function N1(n,e){let t=D1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function O1(n,e){let t;switch(e){case Wu:t="Linear";break;case Xu:t="Reinhard";break;case qu:t="OptimizedCineon";break;case Ao:t="ACESFilmic";break;case Yu:t="AgX";break;case q0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function U1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ua).join(`
`)}function F1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ua).join(`
`)}function z1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ua(n){return n!==""}function gp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(H1,G1)}var k1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function G1(n,e){let t=vt[e];if(t===void 0){let i=k1.get(e);if(i!==void 0)t=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(n){return n.replace(V1,W1)}function W1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vp(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function X1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(e="SHADOWMAP_TYPE_VSM"),e}function q1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ga:case ya:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ya:e="ENVMAP_MODE_REFRACTION";break}return e}function Z1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kp:e="ENVMAP_BLENDING_MULTIPLY";break;case W0:e="ENVMAP_BLENDING_MIX";break;case X0:e="ENVMAP_BLENDING_ADD";break}return e}function J1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function $1(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X1(t),u=q1(t),f=Y1(t),c=Z1(t),h=J1(t),d=t.isWebGL2?"":U1(t),m=F1(t),v=z1(s),y=r.createProgram(),p,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ua).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ua).join(`
`),_.length>0&&(_+=`
`)):(p=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),_=[d,vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?vt.tonemapping_pars_fragment:"",t.toneMapping!==Hs?O1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=pu(a),a=gp(a,t),a=yp(a,t),o=pu(o),o=gp(o,t),o=yp(o,t),a=xp(a),o=xp(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=x+p+a,L=x+_+o,R=pp(r,r.VERTEX_SHADER,M),D=pp(r,r.FRAGMENT_SHADER,L);r.attachShader(y,R),r.attachShader(y,D),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function V(Y){if(n.debug.checkShaderErrors){let ee=r.getProgramInfoLog(y).trim(),F=r.getShaderInfoLog(R).trim(),X=r.getShaderInfoLog(D).trim(),$=!0,se=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,R,D);else{let ae=mp(r,R,"vertex"),re=mp(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+ae+`
`+re)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(F===""||X==="")&&(se=!1);se&&(Y.diagnostics={runnable:$,programLog:ee,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:_}})}r.deleteShader(R),r.deleteShader(D),S=new ma(r,y),T=B1(r,y)}let S;this.getUniforms=function(){return S===void 0&&V(this),S};let T;this.getAttributes=function(){return T===void 0&&V(this),T};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(y,P1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=D,this}var K1=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gu(e),t.set(e,i)),i}},gu=class{constructor(e){this.id=K1++,this.code=e,this.usedTimes=0}};function j1(n,e,t,i,r,s,a){let o=new Jl,l=new mu,u=[],f=r.isWebGL2,c=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function y(S,T,B,Y,ee){let F=Y.fog,X=ee.geometry,$=S.isMeshStandardMaterial?Y.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),ae=se&&se.mapping===vc?se.image.height:null,re=m[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=de!==void 0?de.length:0,Ce=0;X.morphAttributes.position!==void 0&&(Ce=1),X.morphAttributes.normal!==void 0&&(Ce=2),X.morphAttributes.color!==void 0&&(Ce=3);let ne,ge,Ue,qe;if(re){let Wn=Ki[re];ne=Wn.vertexShader,ge=Wn.fragmentShader}else ne=S.vertexShader,ge=S.fragmentShader,l.update(S),Ue=l.getVertexShaderID(S),qe=l.getFragmentShaderID(S);let He=n.getRenderTarget(),at=ee.isInstancedMesh===!0,dt=ee.isBatchedMesh===!0,Ye=!!S.map,ht=!!S.matcap,z=!!se,Te=!!S.aoMap,ce=!!S.lightMap,Se=!!S.bumpMap,oe=!!S.normalMap,Je=!!S.displacementMap,ze=!!S.emissiveMap,A=!!S.metalnessMap,b=!!S.roughnessMap,K=S.anisotropy>0,Me=S.clearcoat>0,xe=S.iridescence>0,ye=S.sheen>0,We=S.transmission>0,Ie=K&&!!S.anisotropyMap,ke=Me&&!!S.clearcoatMap,Qe=Me&&!!S.clearcoatNormalMap,mt=Me&&!!S.clearcoatRoughnessMap,ve=xe&&!!S.iridescenceMap,Dt=xe&&!!S.iridescenceThicknessMap,wt=ye&&!!S.sheenColorMap,ut=ye&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ve=!!S.specularColorMap,xt=!!S.specularIntensityMap,Ut=We&&!!S.transmissionMap,rn=We&&!!S.thicknessMap,Et=!!S.gradientMap,we=!!S.alphaMap,H=S.alphaTest>0,Le=!!S.alphaHash,De=!!S.extensions,ot=!!X.attributes.uv1,et=!!X.attributes.uv2,Ht=!!X.attributes.uv3,kt=Hs;return S.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(kt=n.toneMapping),{isWebGL2:f,shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:ge,defines:S.defines,customVertexShaderID:Ue,customFragmentShaderID:qe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:dt,instancing:at,instancingColor:at&&ee.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:gs,map:Ye,matcap:ht,envMap:z,envMapMode:z&&se.mapping,envMapCubeUVHeight:ae,aoMap:Te,lightMap:ce,bumpMap:Se,normalMap:oe,displacementMap:h&&Je,emissiveMap:ze,normalMapObjectSpace:oe&&S.normalMapType===sg,normalMapTangentSpace:oe&&S.normalMapType===Kp,metalnessMap:A,roughnessMap:b,anisotropy:K,anisotropyMap:Ie,clearcoat:Me,clearcoatMap:ke,clearcoatNormalMap:Qe,clearcoatRoughnessMap:mt,iridescence:xe,iridescenceMap:ve,iridescenceThicknessMap:Dt,sheen:ye,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:$e,specularColorMap:Ve,specularIntensityMap:xt,transmission:We,transmissionMap:Ut,thicknessMap:rn,gradientMap:Et,opaque:S.transparent===!1&&S.blending===da,alphaMap:we,alphaTest:H,alphaHash:Le,combine:S.combine,mapUv:Ye&&v(S.map.channel),aoMapUv:Te&&v(S.aoMap.channel),lightMapUv:ce&&v(S.lightMap.channel),bumpMapUv:Se&&v(S.bumpMap.channel),normalMapUv:oe&&v(S.normalMap.channel),displacementMapUv:Je&&v(S.displacementMap.channel),emissiveMapUv:ze&&v(S.emissiveMap.channel),metalnessMapUv:A&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:Ie&&v(S.anisotropyMap.channel),clearcoatMapUv:ke&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(S.sheenRoughnessMap.channel),specularMapUv:$e&&v(S.specularMap.channel),specularColorMapUv:Ve&&v(S.specularColorMap.channel),specularIntensityMapUv:xt&&v(S.specularIntensityMap.channel),transmissionMapUv:Ut&&v(S.transmissionMap.channel),thicknessMapUv:rn&&v(S.thicknessMap.channel),alphaMapUv:we&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(oe||K),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:ot,vertexUv2s:et,vertexUv3s:Ht,pointsUvs:ee.isPoints===!0&&!!X.attributes.uv&&(Ye||we),fog:!!F,useFog:S.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:ee.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===Bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:De&&S.extensions.derivatives===!0,extensionFragDepth:De&&S.extensions.fragDepth===!0,extensionDrawBuffers:De&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:De&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)T.push(B),T.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(_(T,S),x(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function _(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function x(S,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function M(S){let T=m[S.type],B;if(T){let Y=Ki[T];B=qs.clone(Y.uniforms)}else B=S.uniforms;return B}function L(S,T){let B;for(let Y=0,ee=u.length;Y<ee;Y++){let F=u[Y];if(F.cacheKey===T){B=F,++B.usedTimes;break}}return B===void 0&&(B=new $1(n,T,S,s),u.push(B)),B}function R(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function D(S){l.remove(S)}function V(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:V}}function Q1(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _p(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c,h,d,m,v,y){let p=n[e];return p===void 0?(p={id:c.id,object:c,geometry:h,material:d,groupOrder:m,renderOrder:c.renderOrder,z:v,group:y},n[e]=p):(p.id=c.id,p.object=c,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=v,p.group=y),e++,p}function o(c,h,d,m,v,y){let p=a(c,h,d,m,v,y);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(c,h,d,m,v,y){let p=a(c,h,d,m,v,y);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function u(c,h){t.length>1&&t.sort(c||e_),i.length>1&&i.sort(h||_p),r.length>1&&r.sort(h||_p)}function f(){for(let c=e,h=n.length;c<h;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:u}}function t_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Mp,n.set(i,[a])):r>=s.length?(a=new Mp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function n_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function i_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var s_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a_(n,e){let t=new n_,i=i_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new O);let s=new O,a=new nn,o=new nn;function l(f,c){let h=0,d=0,m=0;for(let Y=0;Y<9;Y++)r.probe[Y].set(0,0,0);let v=0,y=0,p=0,_=0,x=0,M=0,L=0,R=0,D=0,V=0,S=0;f.sort(r_);let T=c===!0?Math.PI:1;for(let Y=0,ee=f.length;Y<ee;Y++){let F=f[Y],X=F.color,$=F.intensity,se=F.distance,ae=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=X.r*$*T,d+=X.g*$*T,m+=X.b*$*T;else if(F.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(F.sh.coefficients[re],$);S++}else if(F.isDirectionalLight){let re=t.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity*T),F.castShadow){let de=F.shadow,fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.directionalShadow[v]=fe,r.directionalShadowMap[v]=ae,r.directionalShadowMatrix[v]=F.shadow.matrix,M++}r.directional[v]=re,v++}else if(F.isSpotLight){let re=t.get(F);re.position.setFromMatrixPosition(F.matrixWorld),re.color.copy(X).multiplyScalar($*T),re.distance=se,re.coneCos=Math.cos(F.angle),re.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),re.decay=F.decay,r.spot[p]=re;let de=F.shadow;if(F.map&&(r.spotLightMap[D]=F.map,D++,de.updateMatrices(F),F.castShadow&&V++),r.spotLightMatrix[p]=de.matrix,F.castShadow){let fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.spotShadow[p]=fe,r.spotShadowMap[p]=ae,R++}p++}else if(F.isRectAreaLight){let re=t.get(F);re.color.copy(X).multiplyScalar($),re.halfWidth.set(F.width*.5,0,0),re.halfHeight.set(0,F.height*.5,0),r.rectArea[_]=re,_++}else if(F.isPointLight){let re=t.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity*T),re.distance=F.distance,re.decay=F.decay,F.castShadow){let de=F.shadow,fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,fe.shadowCameraNear=de.camera.near,fe.shadowCameraFar=de.camera.far,r.pointShadow[y]=fe,r.pointShadowMap[y]=ae,r.pointShadowMatrix[y]=F.shadow.matrix,L++}r.point[y]=re,y++}else if(F.isHemisphereLight){let re=t.get(F);re.skyColor.copy(F.color).multiplyScalar($*T),re.groundColor.copy(F.groundColor).multiplyScalar($*T),r.hemi[x]=re,x++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=m;let B=r.hash;(B.directionalLength!==v||B.pointLength!==y||B.spotLength!==p||B.rectAreaLength!==_||B.hemiLength!==x||B.numDirectionalShadows!==M||B.numPointShadows!==L||B.numSpotShadows!==R||B.numSpotMaps!==D||B.numLightProbes!==S)&&(r.directional.length=v,r.spot.length=p,r.rectArea.length=_,r.point.length=y,r.hemi.length=x,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=R+D-V,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=S,B.directionalLength=v,B.pointLength=y,B.spotLength=p,B.rectAreaLength=_,B.hemiLength=x,B.numDirectionalShadows=M,B.numPointShadows=L,B.numSpotShadows=R,B.numSpotMaps=D,B.numLightProbes=S,r.version=s_++)}function u(f,c){let h=0,d=0,m=0,v=0,y=0,p=c.matrixWorldInverse;for(let _=0,x=f.length;_<x;_++){let M=f[_];if(M.isDirectionalLight){let L=r.directional[h];L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),h++}else if(M.isSpotLight){let L=r.spot[m];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let L=r.rectArea[v];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let L=r.point[d];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let L=r.hemi[y];L.direction.setFromMatrixPosition(M.matrixWorld),L.direction.transformDirection(p),y++}}}return{setup:l,setupView:u,state:r}}function Ep(n,e){let t=new a_(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(c){i.push(c)}function o(c){r.push(c)}function l(c){t.setup(i,c)}function u(c){t.setupView(i,c)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function o_(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new Ep(n,e),t.set(s,[l])):a>=o.length?(l=new Ep(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var yu=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function h_(n,e,t){let i=new po,r=new he,s=new he,a=new $t,o=new yu({depthPacking:ig}),l=new xu,u={},f=t.maxTextureSize,c={[Gs]:An,[An]:Gs,[mn]:mn},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new k(m,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let p=this.type;this.render=function(R,D,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),T=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Qi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=p!==ds&&this.type===ds,F=p===ds&&this.type!==ds;for(let X=0,$=R.length;X<$;X++){let se=R[X],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let re=ae.getFrameExtents();if(r.multiply(re),s.copy(ae.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,ae.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,ae.mapSize.y=s.y)),ae.map===null||ee===!0||F===!0){let fe=this.type!==ds?{minFilter:Zn,magFilter:Zn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new $n(r.x,r.y,fe),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let de=ae.getViewportCount();for(let fe=0;fe<de;fe++){let Ce=ae.getViewport(fe);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),Y.viewport(a),ae.updateMatrices(se,fe),i=ae.getFrustum(),M(D,V,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===ds&&_(ae,V),ae.needsUpdate=!1}p=this.type,y.needsUpdate=!1,n.setRenderTarget(S,T,B)};function _(R,D){let V=e.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new $n(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(D,null,V,h,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(D,null,V,d,v,null)}function x(R,D,V,S){let T=null,B=V.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)T=B;else if(T=V.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let Y=T.uuid,ee=D.uuid,F=u[Y];F===void 0&&(F={},u[Y]=F);let X=F[ee];X===void 0&&(X=T.clone(),F[ee]=X,D.addEventListener("dispose",L)),T=X}if(T.visible=D.visible,T.wireframe=D.wireframe,S===ds?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:c[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,V.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=V}return T}function M(R,D,V,S,T){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===ds)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld);let ee=e.update(R),F=R.material;if(Array.isArray(F)){let X=ee.groups;for(let $=0,se=X.length;$<se;$++){let ae=X[$],re=F[ae.materialIndex];if(re&&re.visible){let de=x(R,re,S,T);R.onBeforeShadow(n,R,D,V,ee,de,ae),n.renderBufferDirect(V,null,ee,de,R,ae),R.onAfterShadow(n,R,D,V,ee,de,ae)}}}else if(F.visible){let X=x(R,F,S,T);R.onBeforeShadow(n,R,D,V,ee,X,null),n.renderBufferDirect(V,null,ee,X,R,null),R.onAfterShadow(n,R,D,V,ee,X,null)}}let Y=R.children;for(let ee=0,F=Y.length;ee<F;ee++)M(Y[ee],D,V,S,T)}function L(R){R.target.removeEventListener("dispose",L);for(let V in u){let S=u[V],T=R.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function u_(n,e,t){let i=t.isWebGL2;function r(){let H=!1,Le=new $t,De=null,ot=new $t(0,0,0,0);return{setMask:function(et){De!==et&&!H&&(n.colorMask(et,et,et,et),De=et)},setLocked:function(et){H=et},setClear:function(et,Ht,kt,bn,Wn){Wn===!0&&(et*=bn,Ht*=bn,kt*=bn),Le.set(et,Ht,kt,bn),ot.equals(Le)===!1&&(n.clearColor(et,Ht,kt,bn),ot.copy(Le))},reset:function(){H=!1,De=null,ot.set(-1,0,0,0)}}}function s(){let H=!1,Le=null,De=null,ot=null;return{setTest:function(et){et?dt(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(et){Le!==et&&!H&&(n.depthMask(et),Le=et)},setFunc:function(et){if(De!==et){switch(et){case F0:n.depthFunc(n.NEVER);break;case z0:n.depthFunc(n.ALWAYS);break;case B0:n.depthFunc(n.LESS);break;case Ul:n.depthFunc(n.LEQUAL);break;case H0:n.depthFunc(n.EQUAL);break;case k0:n.depthFunc(n.GEQUAL);break;case G0:n.depthFunc(n.GREATER);break;case V0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=et}},setLocked:function(et){H=et},setClear:function(et){ot!==et&&(n.clearDepth(et),ot=et)},reset:function(){H=!1,Le=null,De=null,ot=null}}}function a(){let H=!1,Le=null,De=null,ot=null,et=null,Ht=null,kt=null,bn=null,Wn=null;return{setTest:function(Gt){H||(Gt?dt(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Gt){Le!==Gt&&!H&&(n.stencilMask(Gt),Le=Gt)},setFunc:function(Gt,Xn,$i){(De!==Gt||ot!==Xn||et!==$i)&&(n.stencilFunc(Gt,Xn,$i),De=Gt,ot=Xn,et=$i)},setOp:function(Gt,Xn,$i){(Ht!==Gt||kt!==Xn||bn!==$i)&&(n.stencilOp(Gt,Xn,$i),Ht=Gt,kt=Xn,bn=$i)},setLocked:function(Gt){H=Gt},setClear:function(Gt){Wn!==Gt&&(n.clearStencil(Gt),Wn=Gt)},reset:function(){H=!1,Le=null,De=null,ot=null,et=null,Ht=null,kt=null,bn=null,Wn=null}}}let o=new r,l=new s,u=new a,f=new WeakMap,c=new WeakMap,h={},d={},m=new WeakMap,v=[],y=null,p=!1,_=null,x=null,M=null,L=null,R=null,D=null,V=null,S=new Ge(0,0,0),T=0,B=!1,Y=null,ee=null,F=null,X=null,$=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,re=0,de=n.getParameter(n.VERSION);de.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(de)[1]),ae=re>=1):de.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),ae=re>=2);let fe=null,Ce={},ne=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ue=new $t().fromArray(ne),qe=new $t().fromArray(ge);function He(H,Le,De,ot){let et=new Uint8Array(4),Ht=n.createTexture();n.bindTexture(H,Ht),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<De;kt++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Le,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(Le+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Ht}let at={};at[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(at[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),dt(n.DEPTH_TEST),l.setFunc(Ul),ze(!1),A(id),dt(n.CULL_FACE),oe(Qi);function dt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Ye(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ht(H,Le){return d[H]!==Le?(n.bindFramebuffer(H,Le),d[H]=Le,i&&(H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Le),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Le)),!0):!1}function z(H,Le){let De=v,ot=!1;if(H)if(De=m.get(Le),De===void 0&&(De=[],m.set(Le,De)),H.isWebGLMultipleRenderTargets){let et=H.texture;if(De.length!==et.length||De[0]!==n.COLOR_ATTACHMENT0){for(let Ht=0,kt=et.length;Ht<kt;Ht++)De[Ht]=n.COLOR_ATTACHMENT0+Ht;De.length=et.length,ot=!0}}else De[0]!==n.COLOR_ATTACHMENT0&&(De[0]=n.COLOR_ATTACHMENT0,ot=!0);else De[0]!==n.BACK&&(De[0]=n.BACK,ot=!0);ot&&(t.isWebGL2?n.drawBuffers(De):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(De))}function Te(H){return y!==H?(n.useProgram(H),y=H,!0):!1}let ce={[mr]:n.FUNC_ADD,[E0]:n.FUNC_SUBTRACT,[S0]:n.FUNC_REVERSE_SUBTRACT};if(i)ce[ad]=n.MIN,ce[od]=n.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(ce[ad]=H.MIN_EXT,ce[od]=H.MAX_EXT)}let Se={[b0]:n.ZERO,[T0]:n.ONE,[w0]:n.SRC_COLOR,[Qh]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[R0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[eu]:n.ONE_MINUS_SRC_ALPHA,[I0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[D0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(H,Le,De,ot,et,Ht,kt,bn,Wn,Gt){if(H===Qi){p===!0&&(Ye(n.BLEND),p=!1);return}if(p===!1&&(dt(n.BLEND),p=!0),H!==M0){if(H!==_||Gt!==B){if((x!==mr||R!==mr)&&(n.blendEquation(n.FUNC_ADD),x=mr,R=mr),Gt)switch(H){case da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,L=null,D=null,V=null,S.set(0,0,0),T=0,_=H,B=Gt}return}et=et||Le,Ht=Ht||De,kt=kt||ot,(Le!==x||et!==R)&&(n.blendEquationSeparate(ce[Le],ce[et]),x=Le,R=et),(De!==M||ot!==L||Ht!==D||kt!==V)&&(n.blendFuncSeparate(Se[De],Se[ot],Se[Ht],Se[kt]),M=De,L=ot,D=Ht,V=kt),(bn.equals(S)===!1||Wn!==T)&&(n.blendColor(bn.r,bn.g,bn.b,Wn),S.copy(bn),T=Wn),_=H,B=!1}function Je(H,Le){H.side===mn?Ye(n.CULL_FACE):dt(n.CULL_FACE);let De=H.side===An;Le&&(De=!De),ze(De),H.blending===da&&H.transparent===!1?oe(Qi):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),o.setMask(H.colorWrite);let ot=H.stencilWrite;u.setTest(ot),ot&&(u.setMask(H.stencilWriteMask),u.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),u.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),K(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(H){Y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),Y=H)}function A(H){H!==x0?(dt(n.CULL_FACE),H!==ee&&(H===id?n.cullFace(n.BACK):H===v0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),ee=H}function b(H){H!==F&&(ae&&n.lineWidth(H),F=H)}function K(H,Le,De){H?(dt(n.POLYGON_OFFSET_FILL),(X!==Le||$!==De)&&(n.polygonOffset(Le,De),X=Le,$=De)):Ye(n.POLYGON_OFFSET_FILL)}function Me(H){H?dt(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+se-1),fe!==H&&(n.activeTexture(H),fe=H)}function ye(H,Le,De){De===void 0&&(fe===null?De=n.TEXTURE0+se-1:De=fe);let ot=Ce[De];ot===void 0&&(ot={type:void 0,texture:void 0},Ce[De]=ot),(ot.type!==H||ot.texture!==Le)&&(fe!==De&&(n.activeTexture(De),fe=De),n.bindTexture(H,Le||at[H]),ot.type=H,ot.texture=Le)}function We(){let H=Ce[fe];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(H){Ue.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ue.copy(H))}function Ut(H){qe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),qe.copy(H))}function rn(H,Le){let De=c.get(Le);De===void 0&&(De=new WeakMap,c.set(Le,De));let ot=De.get(H);ot===void 0&&(ot=n.getUniformBlockIndex(Le,H.name),De.set(H,ot))}function Et(H,Le){let ot=c.get(Le).get(H);f.get(Le)!==ot&&(n.uniformBlockBinding(Le,ot,H.__bindingPointIndex),f.set(Le,ot))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},fe=null,Ce={},d={},m=new WeakMap,v=[],y=null,p=!1,_=null,x=null,M=null,L=null,R=null,D=null,V=null,S=new Ge(0,0,0),T=0,B=!1,Y=null,ee=null,F=null,X=null,$=null,Ue.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:dt,disable:Ye,bindFramebuffer:ht,drawBuffers:z,useProgram:Te,setBlending:oe,setMaterial:Je,setFlipSided:ze,setCullFace:A,setLineWidth:b,setPolygonOffset:K,setScissorTest:Me,activeTexture:xe,bindTexture:ye,unbindTexture:We,compressedTexImage2D:Ie,compressedTexImage3D:ke,texImage2D:$e,texImage3D:Ve,updateUBOMapping:rn,uniformBlockBinding:Et,texStorage2D:wt,texStorage3D:ut,texSubImage2D:Qe,texSubImage3D:mt,compressedTexSubImage2D:ve,compressedTexSubImage3D:Dt,scissor:xt,viewport:Ut,reset:we}}function f_(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return d?new OffscreenCanvas(A,b):Wl("canvas")}function v(A,b,K,Me){let xe=1;if((A.width>Me||A.height>Me)&&(xe=Me/Math.max(A.width,A.height)),xe<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let ye=b?Vl:Math.floor,We=ye(xe*A.width),Ie=ye(xe*A.height);c===void 0&&(c=m(We,Ie));let ke=K?m(We,Ie):c;return ke.width=We,ke.height=Ie,ke.getContext("2d").drawImage(A,0,0,We,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+We+"x"+Ie+")."),ke}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function y(A){return au(A.width)&&au(A.height)}function p(A){return o?!1:A.wrapS!==zi||A.wrapT!==zi||A.minFilter!==Zn&&A.minFilter!==Ei}function _(A,b){return A.generateMipmaps&&b&&A.minFilter!==Zn&&A.minFilter!==Ei}function x(A){n.generateMipmap(A)}function M(A,b,K,Me,xe=!1){if(o===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye=b;if(b===n.RED&&(K===n.FLOAT&&(ye=n.R32F),K===n.HALF_FLOAT&&(ye=n.R16F),K===n.UNSIGNED_BYTE&&(ye=n.R8)),b===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ye=n.R8UI),K===n.UNSIGNED_SHORT&&(ye=n.R16UI),K===n.UNSIGNED_INT&&(ye=n.R32UI),K===n.BYTE&&(ye=n.R8I),K===n.SHORT&&(ye=n.R16I),K===n.INT&&(ye=n.R32I)),b===n.RG&&(K===n.FLOAT&&(ye=n.RG32F),K===n.HALF_FLOAT&&(ye=n.RG16F),K===n.UNSIGNED_BYTE&&(ye=n.RG8)),b===n.RGBA){let We=xe?Bl:Ot.getTransfer(Me);K===n.FLOAT&&(ye=n.RGBA32F),K===n.HALF_FLOAT&&(ye=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ye=We===Bt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ye=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ye=n.RGB5_A1)}return(ye===n.R16F||ye===n.R32F||ye===n.RG16F||ye===n.RG32F||ye===n.RGBA16F||ye===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function L(A,b,K){return _(A,K)===!0||A.isFramebufferTexture&&A.minFilter!==Zn&&A.minFilter!==Ei?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){return A===Zn||A===ld||A===yh?n.NEAREST:n.LINEAR}function D(A){let b=A.target;b.removeEventListener("dispose",D),S(b),b.isVideoTexture&&f.delete(b)}function V(A){let b=A.target;b.removeEventListener("dispose",V),B(b)}function S(A){let b=i.get(A);if(b.__webglInit===void 0)return;let K=A.source,Me=h.get(K);if(Me){let xe=Me[b.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&T(A),Object.keys(Me).length===0&&h.delete(K)}i.remove(A)}function T(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let K=A.source,Me=h.get(K);delete Me[b.__cacheKey],a.memory.textures--}function B(A){let b=A.texture,K=i.get(A),Me=i.get(b);if(Me.__webglTexture!==void 0&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(K.__webglFramebuffer[xe]))for(let ye=0;ye<K.__webglFramebuffer[xe].length;ye++)n.deleteFramebuffer(K.__webglFramebuffer[xe][ye]);else n.deleteFramebuffer(K.__webglFramebuffer[xe]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[xe])}else{if(Array.isArray(K.__webglFramebuffer))for(let xe=0;xe<K.__webglFramebuffer.length;xe++)n.deleteFramebuffer(K.__webglFramebuffer[xe]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let xe=0;xe<K.__webglColorRenderbuffer.length;xe++)K.__webglColorRenderbuffer[xe]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[xe]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let xe=0,ye=b.length;xe<ye;xe++){let We=i.get(b[xe]);We.__webglTexture&&(n.deleteTexture(We.__webglTexture),a.memory.textures--),i.remove(b[xe])}i.remove(b),i.remove(A)}let Y=0;function ee(){Y=0}function F(){let A=Y;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),Y+=1,A}function X(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let K=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){let Me=A.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(K,A,b);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+b)}function se(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){Ue(K,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+b)}function ae(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){Ue(K,A,b);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+b)}function re(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){qe(K,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+b)}let de={[Mr]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[iu]:n.MIRRORED_REPEAT},fe={[Zn]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[yh]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[Y0]:n.LINEAR_MIPMAP_NEAREST,[ho]:n.LINEAR_MIPMAP_LINEAR},Ce={[rg]:n.NEVER,[ug]:n.ALWAYS,[ag]:n.LESS,[jp]:n.LEQUAL,[og]:n.EQUAL,[hg]:n.GEQUAL,[lg]:n.GREATER,[cg]:n.NOTEQUAL};function ne(A,b,K){if(K?(n.texParameteri(A,n.TEXTURE_WRAP_S,de[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,de[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,de[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,fe[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,fe[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==zi||b.wrapT!==zi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,R(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==Zn&&b.minFilter!==Ei&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Me=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Zn||b.minFilter!==yh&&b.minFilter!==ho||b.type===Bs&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===Hi&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function ge(A,b){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",D));let Me=b.source,xe=h.get(Me);xe===void 0&&(xe={},h.set(Me,xe));let ye=X(b);if(ye!==A.__cacheKey){xe[ye]===void 0&&(xe[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),xe[ye].usedTimes++;let We=xe[A.__cacheKey];We!==void 0&&(xe[A.__cacheKey].usedTimes--,We.usedTimes===0&&T(b)),A.__cacheKey=ye,A.__webglTexture=xe[ye].texture}return K}function Ue(A,b,K){let Me=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=n.TEXTURE_3D);let xe=ge(A,b),ye=b.source;t.bindTexture(Me,A.__webglTexture,n.TEXTURE0+K);let We=i.get(ye);if(ye.version!==We.__version||xe===!0){t.activeTexture(n.TEXTURE0+K);let Ie=Ot.getPrimaries(Ot.workingColorSpace),ke=b.colorSpace===Si?null:Ot.getPrimaries(b.colorSpace),Qe=b.colorSpace===Si||Ie===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let mt=p(b)&&y(b.image)===!1,ve=v(b.image,mt,!1,r.maxTextureSize);ve=ze(b,ve);let Dt=y(ve)||o,wt=s.convert(b.format,b.colorSpace),ut=s.convert(b.type),$e=M(b.internalFormat,wt,ut,b.colorSpace,b.isVideoTexture);ne(Me,b,Dt);let Ve,xt=b.mipmaps,Ut=o&&b.isVideoTexture!==!0&&$e!==Jp,rn=We.__version===void 0||xe===!0,Et=L(b,ve,Dt);if(b.isDepthTexture)$e=n.DEPTH_COMPONENT,o?b.type===Bs?$e=n.DEPTH_COMPONENT32F:b.type===zs?$e=n.DEPTH_COMPONENT24:b.type===xr?$e=n.DEPTH24_STENCIL8:$e=n.DEPTH_COMPONENT16:b.type===Bs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===vr&&$e===n.DEPTH_COMPONENT&&b.type!==Zu&&b.type!==zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=zs,ut=s.convert(b.type)),b.format===xa&&$e===n.DEPTH_COMPONENT&&($e=n.DEPTH_STENCIL,b.type!==xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=xr,ut=s.convert(b.type))),rn&&(Ut?t.texStorage2D(n.TEXTURE_2D,1,$e,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,$e,ve.width,ve.height,0,wt,ut,null));else if(b.isDataTexture)if(xt.length>0&&Dt){Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,Et,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,ut,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,wt,ut,Ve.data);b.generateMipmaps=!1}else Ut?(rn&&t.texStorage2D(n.TEXTURE_2D,Et,$e,ve.width,ve.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve.width,ve.height,wt,ut,ve.data)):t.texImage2D(n.TEXTURE_2D,0,$e,ve.width,ve.height,0,wt,ut,ve.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,$e,xt[0].width,xt[0].height,ve.depth);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],b.format!==Bi?wt!==null?Ut?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,ve.depth,wt,Ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,ve.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,ve.depth,wt,ut,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,ve.depth,0,wt,ut,Ve.data)}else{Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,Et,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],b.format!==Bi?wt!==null?Ut?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,ut,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,wt,ut,Ve.data)}else if(b.isDataArrayTexture)Ut?(rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,$e,ve.width,ve.height,ve.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,wt,ut,ve.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,ve.width,ve.height,ve.depth,0,wt,ut,ve.data);else if(b.isData3DTexture)Ut?(rn&&t.texStorage3D(n.TEXTURE_3D,Et,$e,ve.width,ve.height,ve.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,wt,ut,ve.data)):t.texImage3D(n.TEXTURE_3D,0,$e,ve.width,ve.height,ve.depth,0,wt,ut,ve.data);else if(b.isFramebufferTexture){if(rn)if(Ut)t.texStorage2D(n.TEXTURE_2D,Et,$e,ve.width,ve.height);else{let we=ve.width,H=ve.height;for(let Le=0;Le<Et;Le++)t.texImage2D(n.TEXTURE_2D,Le,$e,we,H,0,wt,ut,null),we>>=1,H>>=1}}else if(xt.length>0&&Dt){Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,Et,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,wt,ut,Ve):t.texImage2D(n.TEXTURE_2D,we,$e,wt,ut,Ve);b.generateMipmaps=!1}else Ut?(rn&&t.texStorage2D(n.TEXTURE_2D,Et,$e,ve.width,ve.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,ut,ve)):t.texImage2D(n.TEXTURE_2D,0,$e,wt,ut,ve);_(b,Dt)&&x(Me),We.__version=ye.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function qe(A,b,K){if(b.image.length!==6)return;let Me=ge(A,b),xe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+K);let ye=i.get(xe);if(xe.version!==ye.__version||Me===!0){t.activeTexture(n.TEXTURE0+K);let We=Ot.getPrimaries(Ot.workingColorSpace),Ie=b.colorSpace===Si?null:Ot.getPrimaries(b.colorSpace),ke=b.colorSpace===Si||We===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let we=0;we<6;we++)!Qe&&!mt?ve[we]=v(b.image[we],!1,!0,r.maxCubemapSize):ve[we]=mt?b.image[we].image:b.image[we],ve[we]=ze(b,ve[we]);let Dt=ve[0],wt=y(Dt)||o,ut=s.convert(b.format,b.colorSpace),$e=s.convert(b.type),Ve=M(b.internalFormat,ut,$e,b.colorSpace),xt=o&&b.isVideoTexture!==!0,Ut=ye.__version===void 0||Me===!0,rn=L(b,Dt,wt);ne(n.TEXTURE_CUBE_MAP,b,wt);let Et;if(Qe){xt&&Ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rn,Ve,Dt.width,Dt.height);for(let we=0;we<6;we++){Et=ve[we].mipmaps;for(let H=0;H<Et.length;H++){let Le=Et[H];b.format!==Bi?ut!==null?xt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Le.width,Le.height,ut,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Le.width,Le.height,ut,$e,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Le.width,Le.height,0,ut,$e,Le.data)}}}else{Et=b.mipmaps,xt&&Ut&&(Et.length>0&&rn++,t.texStorage2D(n.TEXTURE_CUBE_MAP,rn,Ve,ve[0].width,ve[0].height));for(let we=0;we<6;we++)if(mt){xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ve[we].width,ve[we].height,ut,$e,ve[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,ve[we].width,ve[we].height,0,ut,$e,ve[we].data);for(let H=0;H<Et.length;H++){let De=Et[H].image[we].image;xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,De.width,De.height,ut,$e,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,De.width,De.height,0,ut,$e,De.data)}}else{xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ut,$e,ve[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,ut,$e,ve[we]);for(let H=0;H<Et.length;H++){let Le=Et[H];xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,ut,$e,Le.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,ut,$e,Le.image[we])}}}_(b,wt)&&x(n.TEXTURE_CUBE_MAP),ye.__version=xe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function He(A,b,K,Me,xe,ye){let We=s.convert(K.format,K.colorSpace),Ie=s.convert(K.type),ke=M(K.internalFormat,We,Ie,K.colorSpace);if(!i.get(b).__hasExternalTextures){let mt=Math.max(1,b.width>>ye),ve=Math.max(1,b.height>>ye);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,ye,ke,mt,ve,b.depth,0,We,Ie,null):t.texImage2D(xe,ye,ke,mt,ve,0,We,Ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,xe,i.get(K).__webglTexture,0,Se(b)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,xe,i.get(K).__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(A,b,K){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let Me=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||oe(b)){let xe=b.depthTexture;xe&&xe.isDepthTexture&&(xe.type===Bs?Me=n.DEPTH_COMPONENT32F:xe.type===zs&&(Me=n.DEPTH_COMPONENT24));let ye=Se(b);oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Me,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Me,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,Me,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let Me=Se(b);K&&oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,b.width,b.height):oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let Me=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let xe=0;xe<Me.length;xe++){let ye=Me[xe],We=s.convert(ye.format,ye.colorSpace),Ie=s.convert(ye.type),ke=M(ye.internalFormat,We,Ie,ye.colorSpace),Qe=Se(b);K&&oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ke,b.width,b.height):oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ke,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ke,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let Me=i.get(b.depthTexture).__webglTexture,xe=Se(b);if(b.depthTexture.format===vr)oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0);else if(b.depthTexture.format===xa)oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ye(A){let b=i.get(A),K=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,A)}else if(K){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]=n.createRenderbuffer(),at(b.__webglDepthbuffer[Me],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),at(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(A,b,K){let Me=i.get(A);b!==void 0&&He(Me.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ye(A)}function z(A){let b=A.texture,K=i.get(A),Me=i.get(b);A.addEventListener("dispose",V),A.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=b.version,a.memory.textures++);let xe=A.isWebGLCubeRenderTarget===!0,ye=A.isWebGLMultipleRenderTargets===!0,We=y(A)||o;if(xe){K.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(o&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[Ie]=[];for(let ke=0;ke<b.mipmaps.length;ke++)K.__webglFramebuffer[Ie][ke]=n.createFramebuffer()}else K.__webglFramebuffer[Ie]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)K.__webglFramebuffer[Ie]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ye)if(r.drawBuffers){let Ie=A.texture;for(let ke=0,Qe=Ie.length;ke<Qe;ke++){let mt=i.get(Ie[ke]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&oe(A)===!1){let Ie=ye?b:[b];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ke=0;ke<Ie.length;ke++){let Qe=Ie[ke];K.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ke]);let mt=s.convert(Qe.format,Qe.colorSpace),ve=s.convert(Qe.type),Dt=M(Qe.internalFormat,mt,ve,Qe.colorSpace,A.isXRRenderTarget===!0),wt=Se(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,Dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,K.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),at(K.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b,We);for(let Ie=0;Ie<6;Ie++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)He(K.__webglFramebuffer[Ie][ke],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ke);else He(K.__webglFramebuffer[Ie],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);_(b,We)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){let Ie=A.texture;for(let ke=0,Qe=Ie.length;ke<Qe;ke++){let mt=Ie[ke],ve=i.get(mt);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture),ne(n.TEXTURE_2D,mt,We),He(K.__webglFramebuffer,A,mt,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),_(mt,We)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let Ie=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?Ie=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,Me.__webglTexture),ne(Ie,b,We),o&&b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)He(K.__webglFramebuffer[ke],A,b,n.COLOR_ATTACHMENT0,Ie,ke);else He(K.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,Ie,0);_(b,We)&&x(Ie),t.unbindTexture()}A.depthBuffer&&Ye(A)}function Te(A){let b=y(A)||o,K=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let Me=0,xe=K.length;Me<xe;Me++){let ye=K[Me];if(_(ye,b)){let We=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ie=i.get(ye).__webglTexture;t.bindTexture(We,Ie),x(We),t.unbindTexture()}}}function ce(A){if(o&&A.samples>0&&oe(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],K=A.width,Me=A.height,xe=n.COLOR_BUFFER_BIT,ye=[],We=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(A),ke=A.isWebGLMultipleRenderTargets===!0;if(ke)for(let Qe=0;Qe<b.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<b.length;Qe++){ye.push(n.COLOR_ATTACHMENT0+Qe),A.depthBuffer&&ye.push(We);let mt=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(mt===!1&&(A.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),ke&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]),mt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[We]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[We])),ke){let ve=i.get(b[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,K,Me,0,0,K,Me,xe,n.NEAREST),u&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let Qe=0;Qe<b.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]);let mt=i.get(b[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function Se(A){return Math.min(r.maxSamples,A.samples)}function oe(A){let b=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(A){let b=a.render.frame;f.get(A)!==b&&(f.set(A,b),A.update())}function ze(A,b){let K=A.colorSpace,Me=A.format,xe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ru||K!==gs&&K!==Si&&(Ot.getTransfer(K)===Bt?o===!1?e.has("EXT_sRGB")===!0&&Me===Bi?(A.format=ru,A.minFilter=Ei,A.generateMipmaps=!1):b=Xl.sRGBToLinear(b):(Me!==Bi||xe!==ks)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}this.allocateTextureUnit=F,this.resetTextureUnits=ee,this.setTexture2D=$,this.setTexture2DArray=se,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=He,this.useMultisampledRTT=oe}function d_(n,e,t){let i=t.isWebGL2;function r(s,a=Si){let o,l=Ot.getTransfer(a);if(s===ks)return n.UNSIGNED_BYTE;if(s===Wp)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Xp)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Z0)return n.BYTE;if(s===J0)return n.SHORT;if(s===Zu)return n.UNSIGNED_SHORT;if(s===Vp)return n.INT;if(s===zs)return n.UNSIGNED_INT;if(s===Bs)return n.FLOAT;if(s===Hi)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===$0)return n.ALPHA;if(s===Bi)return n.RGBA;if(s===K0)return n.LUMINANCE;if(s===j0)return n.LUMINANCE_ALPHA;if(s===vr)return n.DEPTH_COMPONENT;if(s===xa)return n.DEPTH_STENCIL;if(s===ru)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Q0)return n.RED;if(s===qp)return n.RED_INTEGER;if(s===eg)return n.RG;if(s===Yp)return n.RG_INTEGER;if(s===Zp)return n.RGBA_INTEGER;if(s===xh||s===vh||s===_h||s===Mh)if(l===Bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===xh)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===vh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_h)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===xh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===vh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_h)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mh)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cd||s===hd||s===ud||s===fd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===cd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ud)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Jp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===dd||s===pd)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===dd)return l===Bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===pd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===md||s===gd||s===yd||s===xd||s===vd||s===_d||s===Md||s===Ed||s===Sd||s===bd||s===Td||s===wd||s===Ad||s===Rd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===md)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_d)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Md)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ed)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Sd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Td)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ad)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Eh||s===Cd||s===Pd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Eh)return l===Bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===tg||s===Id||s===Ld||s===Dd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Eh)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Id)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ld)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Dd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var vu=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},rt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},p_={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let v of e.hand.values()){let y=t.getJointPose(v,i),p=this._getHandJoint(u,v);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let f=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],h=f.position.distanceTo(c.position),d=.02,m=.005;u.inputState.pinching&&h>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_u=class extends Vs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,c=null,h=null,d=null,m=null,v=t.getContextAttributes(),y=null,p=null,_=[],x=[],M=new he,L=null,R=new zn;R.layers.enable(1),R.viewport=new $t;let D=new zn;D.layers.enable(2),D.viewport=new $t;let V=[R,D],S=new vu;S.layers.enable(1),S.layers.enable(2);let T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=_[ne];return ge===void 0&&(ge=new ao,_[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=_[ne];return ge===void 0&&(ge=new ao,_[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=_[ne];return ge===void 0&&(ge=new ao,_[ne]=ge),ge.getHandSpace()};function Y(ne){let ge=x.indexOf(ne.inputSource);if(ge===-1)return;let Ue=_[ge];Ue!==void 0&&(Ue.update(ne.inputSource,ne.frame,u||a),Ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function ee(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",F);for(let ne=0;ne<_.length;ne++){let ge=x[ne];ge!==null&&(x[ne]=null,_[ne].disconnect(ge))}T=null,B=null,e.setRenderTarget(y),d=null,h=null,c=null,r=null,p=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ne){u=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ge={antialias:r.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new $n(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ks,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ge=null,Ue=null,qe=null;v.depth&&(qe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?xa:vr,Ue=v.stencil?xr:zs);let He={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};c=new XRWebGLBinding(r,t),h=c.createProjectionLayer(He),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),p=new $n(h.textureWidth,h.textureHeight,{format:Bi,type:ks,depthTexture:new ec(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let at=e.properties.get(p);at.__ignoreDepthValues=h.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function F(ne){for(let ge=0;ge<ne.removed.length;ge++){let Ue=ne.removed[ge],qe=x.indexOf(Ue);qe>=0&&(x[qe]=null,_[qe].disconnect(Ue))}for(let ge=0;ge<ne.added.length;ge++){let Ue=ne.added[ge],qe=x.indexOf(Ue);if(qe===-1){for(let at=0;at<_.length;at++)if(at>=x.length){x.push(Ue),qe=at;break}else if(x[at]===null){x[at]=Ue,qe=at;break}if(qe===-1)break}let He=_[qe];He&&He.connect(Ue)}}let X=new O,$=new O;function se(ne,ge,Ue){X.setFromMatrixPosition(ge.matrixWorld),$.setFromMatrixPosition(Ue.matrixWorld);let qe=X.distanceTo($),He=ge.projectionMatrix.elements,at=Ue.projectionMatrix.elements,dt=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ht=(He[9]+1)/He[5],z=(He[9]-1)/He[5],Te=(He[8]-1)/He[0],ce=(at[8]+1)/at[0],Se=dt*Te,oe=dt*ce,Je=qe/(-Te+ce),ze=Je*-Te;ge.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ze),ne.translateZ(Je),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert();let A=dt+Je,b=Ye+Je,K=Se-ze,Me=oe+(qe-ze),xe=ht*Ye/b*A,ye=z*Ye/b*A;ne.projectionMatrix.makePerspective(K,Me,xe,ye,A,b),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}function ae(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;S.near=D.near=R.near=ne.near,S.far=D.far=R.far=ne.far,(T!==S.near||B!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,B=S.far);let ge=ne.parent,Ue=S.cameras;ae(S,ge);for(let qe=0;qe<Ue.length;qe++)ae(Ue[qe],ge);Ue.length===2?se(S,R,D):S.projectionMatrix.copy(R.projectionMatrix),re(ne,S,ge)};function re(ne,ge,Ue){Ue===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=uo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)};let de=null;function fe(ne,ge){if(f=ge.getViewerPose(u||a),m=ge,f!==null){let Ue=f.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let qe=!1;Ue.length!==S.cameras.length&&(S.cameras.length=0,qe=!0);for(let He=0;He<Ue.length;He++){let at=Ue[He],dt=null;if(d!==null)dt=d.getViewport(at);else{let ht=c.getViewSubImage(h,at);dt=ht.viewport,He===0&&(e.setRenderTargetTextures(p,ht.colorTexture,h.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(p))}let Ye=V[He];Ye===void 0&&(Ye=new zn,Ye.layers.enable(He),Ye.viewport=new $t,V[He]=Ye),Ye.matrix.fromArray(at.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(at.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(dt.x,dt.y,dt.width,dt.height),He===0&&(S.matrix.copy(Ye.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),qe===!0&&S.cameras.push(Ye)}}for(let Ue=0;Ue<_.length;Ue++){let qe=x[Ue],He=_[Ue];qe!==null&&He!==void 0&&He.update(qe,ge,u||a)}de&&de(ne,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Ce=new nm;Ce.setAnimationLoop(fe),this.setAnimationLoop=function(ne){de=ne},this.dispose=function(){}}};function m_(n,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function i(y,p){p.color.getRGB(y.fogColor.value,tm(n)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function r(y,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(y,p):p.isMeshToonMaterial?(s(y,p),c(y,p)):p.isMeshPhongMaterial?(s(y,p),f(y,p)):p.isMeshStandardMaterial?(s(y,p),h(y,p),p.isMeshPhysicalMaterial&&d(y,p,M)):p.isMeshMatcapMaterial?(s(y,p),m(y,p)):p.isMeshDepthMaterial?s(y,p):p.isMeshDistanceMaterial?(s(y,p),v(y,p)):p.isMeshNormalMaterial?s(y,p):p.isLineBasicMaterial?(a(y,p),p.isLineDashedMaterial&&o(y,p)):p.isPointsMaterial?l(y,p,_,x):p.isSpriteMaterial?u(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===An&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===An&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(y.envMap.value=_,y.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap){y.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,y.lightMapTransform)}p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function a(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function o(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,_,x){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*_,y.scale.value=x*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function f(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function c(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function h(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),e.get(p).envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function d(y,p,_){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&y.clearcoatNormalScale.value.negate())),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=_.texture,y.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function m(y,p){p.matcap&&(y.matcap.value=p.matcap)}function v(y,p){let _=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(_.matrixWorld),y.nearDistance.value=_.shadow.camera.near,y.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function g_(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let M=x.program;i.uniformBlockBinding(_,M)}function u(_,x){let M=r[_.id];M===void 0&&(m(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",y));let L=x.program;i.updateUBOMapping(_,L);let R=e.render.frame;s[_.id]!==R&&(h(_),s[_.id]=R)}function f(_){let x=c();_.__bindingPointIndex=x;let M=n.createBuffer(),L=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let x=r[_.id],M=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,D=M.length;R<D;R++){let V=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,T=V.length;S<T;S++){let B=V[S];if(d(B,R,S,L)===!0){let Y=B.__offset,ee=Array.isArray(B.value)?B.value:[B.value],F=0;for(let X=0;X<ee.length;X++){let $=ee[X],se=v($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,Y+F,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,F),F+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,L){let R=_.value,D=x+"_"+M;if(L[D]===void 0)return typeof R=="number"||typeof R=="boolean"?L[D]=R:L[D]=R.clone(),!0;{let V=L[D];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return L[D]=R,!0}else if(V.equals(R)===!1)return V.copy(R),!0}return!1}function m(_){let x=_.uniforms,M=0,L=16;for(let D=0,V=x.length;D<V;D++){let S=Array.isArray(x[D])?x[D]:[x[D]];for(let T=0,B=S.length;T<B;T++){let Y=S[T],ee=Array.isArray(Y.value)?Y.value:[Y.value];for(let F=0,X=ee.length;F<X;F++){let $=ee[F],se=v($),ae=M%L;ae!==0&&L-ae<se.boundary&&(M+=L-ae),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=se.storage}}}let R=M%L;return R>0&&(M+=L-R),_.__size=M,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function y(_){let x=_.target;x.removeEventListener("dispose",y);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:u,dispose:p}}var mo=class{constructor(e={}){let{canvas:t=wg(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=a;let d=new Uint32Array(4),m=new Int32Array(4),v=null,y=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this._useLegacyLights=!1,this.toneMapping=Hs,this.toneMappingExposure=1;let x=this,M=!1,L=0,R=0,D=null,V=-1,S=null,T=new $t,B=new $t,Y=null,ee=new Ge(0),F=0,X=t.width,$=t.height,se=1,ae=null,re=null,de=new $t(0,0,X,$),fe=new $t(0,0,X,$),Ce=!1,ne=new po,ge=!1,Ue=!1,qe=null,He=new nn,at=new he,dt=new O,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return D===null?se:1}let z=i;function Te(P,J){for(let Q=0;Q<P.length;Q++){let te=P[Q],j=t.getContext(te,J);if(j!==null)return j}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Le,!1),z===null){let J=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&J.shift(),z=Te(J,P),z===null)throw Te(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ce,Se,oe,Je,ze,A,b,K,Me,xe,ye,We,Ie,ke,Qe,mt,ve,Dt,wt,ut,$e,Ve,xt,Ut;function rn(){ce=new Ov(z),Se=new Cv(z,ce,e),ce.init(Se),Ve=new d_(z,ce,Se),oe=new u_(z,ce,Se),Je=new zv(z),ze=new Q1,A=new f_(z,ce,oe,ze,Se,Ve,Je),b=new Iv(x),K=new Nv(x),Me=new qg(z,Se),xt=new Av(z,ce,Me,Se),xe=new Uv(z,Me,Je,xt),ye=new Gv(z,xe,Me,Je),wt=new kv(z,Se,A),mt=new Pv(ze),We=new j1(x,b,K,ce,Se,xt,mt),Ie=new m_(x,ze),ke=new t_,Qe=new o_(ce,Se),Dt=new wv(x,b,K,oe,ye,h,l),ve=new h_(x,ye,Se),Ut=new g_(z,Je,Se,oe),ut=new Rv(z,ce,Je,Se),$e=new Fv(z,ce,Je,Se),Je.programs=We.programs,x.capabilities=Se,x.extensions=ce,x.properties=ze,x.renderLists=ke,x.shadowMap=ve,x.state=oe,x.info=Je}rn();let Et=new _u(x,z);this.xr=Et,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(P){P!==void 0&&(se=P,this.setSize(X,$,!1))},this.getSize=function(P){return P.set(X,$)},this.setSize=function(P,J,Q=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,$=J,t.width=Math.floor(P*se),t.height=Math.floor(J*se),Q===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(X*se,$*se).floor()},this.setDrawingBufferSize=function(P,J,Q){X=P,$=J,se=Q,t.width=Math.floor(P*Q),t.height=Math.floor(J*Q),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(de)},this.setViewport=function(P,J,Q,te){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,J,Q,te),oe.viewport(T.copy(de).multiplyScalar(se).floor())},this.getScissor=function(P){return P.copy(fe)},this.setScissor=function(P,J,Q,te){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,J,Q,te),oe.scissor(B.copy(fe).multiplyScalar(se).floor())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){oe.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){ae=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(P=!0,J=!0,Q=!0){let te=0;if(P){let j=!1;if(D!==null){let Be=D.texture.format;j=Be===Zp||Be===Yp||Be===qp}if(j){let Be=D.texture.type,Ze=Be===ks||Be===zs||Be===Zu||Be===xr||Be===Wp||Be===Xp,st=Dt.getClearColor(),lt=Dt.getClearAlpha(),_t=st.r,pt=st.g,gt=st.b;Ze?(d[0]=_t,d[1]=pt,d[2]=gt,d[3]=lt,z.clearBufferuiv(z.COLOR,0,d)):(m[0]=_t,m[1]=pt,m[2]=gt,m[3]=lt,z.clearBufferiv(z.COLOR,0,m))}else te|=z.COLOR_BUFFER_BIT}J&&(te|=z.DEPTH_BUFFER_BIT),Q&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ke.dispose(),Qe.dispose(),ze.dispose(),b.dispose(),K.dispose(),ye.dispose(),xt.dispose(),Ut.dispose(),We.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Wn),Et.removeEventListener("sessionend",Gt),qe&&(qe.dispose(),qe=null),Xn.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Je.autoReset,J=ve.enabled,Q=ve.autoUpdate,te=ve.needsUpdate,j=ve.type;rn(),Je.autoReset=P,ve.enabled=J,ve.autoUpdate=Q,ve.needsUpdate=te,ve.type=j}function Le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function De(P){let J=P.target;J.removeEventListener("dispose",De),ot(J)}function ot(P){et(P),ze.remove(P)}function et(P){let J=ze.get(P).programs;J!==void 0&&(J.forEach(function(Q){We.releaseProgram(Q)}),P.isShaderMaterial&&We.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,Q,te,j,Be){J===null&&(J=Ye);let Ze=j.isMesh&&j.matrixWorld.determinant()<0,st=p0(P,J,Q,te,j);oe.setMaterial(te,Ze);let lt=Q.index,_t=1;if(te.wireframe===!0){if(lt=xe.getWireframeAttribute(Q),lt===void 0)return;_t=2}let pt=Q.drawRange,gt=Q.attributes.position,cn=pt.start*_t,oi=(pt.start+pt.count)*_t;Be!==null&&(cn=Math.max(cn,Be.start*_t),oi=Math.min(oi,(Be.start+Be.count)*_t)),lt!==null?(cn=Math.max(cn,0),oi=Math.min(oi,lt.count)):gt!=null&&(cn=Math.max(cn,0),oi=Math.min(oi,gt.count));let Tn=oi-cn;if(Tn<0||Tn===1/0)return;xt.setup(j,te,st,Q,lt);let os,en=ut;if(lt!==null&&(os=Me.get(lt),en=$e,en.setIndex(os)),j.isMesh)te.wireframe===!0?(oe.setLineWidth(te.wireframeLinewidth*ht()),en.setMode(z.LINES)):en.setMode(z.TRIANGLES);else if(j.isLine){let St=te.linewidth;St===void 0&&(St=1),oe.setLineWidth(St*ht()),j.isLineSegments?en.setMode(z.LINES):j.isLineLoop?en.setMode(z.LINE_LOOP):en.setMode(z.LINE_STRIP)}else j.isPoints?en.setMode(z.POINTS):j.isSprite&&en.setMode(z.TRIANGLES);if(j.isBatchedMesh)en.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)en.renderInstances(cn,Tn,j.count);else if(Q.isInstancedBufferGeometry){let St=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,dh=Math.min(Q.instanceCount,St);en.renderInstances(cn,Tn,dh)}else en.render(cn,Tn)};function Ht(P,J,Q){P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,il(P,J,Q),P.side=Gs,P.needsUpdate=!0,il(P,J,Q),P.side=mn):il(P,J,Q)}this.compile=function(P,J,Q=null){Q===null&&(Q=P),y=Qe.get(Q),y.init(),_.push(y),Q.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),P!==Q&&P.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(x._useLegacyLights);let te=new Set;return P.traverse(function(j){let Be=j.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let st=Be[Ze];Ht(st,Q,j),te.add(st)}else Ht(Be,Q,j),te.add(Be)}),_.pop(),y=null,te},this.compileAsync=function(P,J,Q=null){let te=this.compile(P,J,Q);return new Promise(j=>{function Be(){if(te.forEach(function(Ze){ze.get(Ze).currentProgram.isReady()&&te.delete(Ze)}),te.size===0){j(P);return}setTimeout(Be,10)}ce.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let kt=null;function bn(P){kt&&kt(P)}function Wn(){Xn.stop()}function Gt(){Xn.start()}let Xn=new nm;Xn.setAnimationLoop(bn),typeof self!="undefined"&&Xn.setContext(self),this.setAnimationLoop=function(P){kt=P,Et.setAnimationLoop(P),P===null?Xn.stop():Xn.start()},Et.addEventListener("sessionstart",Wn),Et.addEventListener("sessionend",Gt),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(J),J=Et.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,J,D),y=Qe.get(P,_.length),y.init(),_.push(y),He.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ne.setFromProjectionMatrix(He),Ue=this.localClippingEnabled,ge=mt.init(this.clippingPlanes,Ue),v=ke.get(P,p.length),v.init(),p.push(v),$i(P,J,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(ae,re),this.info.render.frame++,ge===!0&&mt.beginShadows();let Q=y.state.shadowsArray;if(ve.render(Q,P,J),ge===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Dt.render(v,P),y.setupLights(x._useLegacyLights),J.isArrayCamera){let te=J.cameras;for(let j=0,Be=te.length;j<Be;j++){let Ze=te[j];Kf(v,P,Ze,Ze.viewport)}}else Kf(v,P,J);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(x,P,J),xt.resetDefaultState(),V=-1,S=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function $i(P,J,Q,te){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ne.intersectsSprite(P)){te&&dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(He);let Ze=ye.update(P),st=P.material;st.visible&&v.push(P,Ze,st,Q,dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ne.intersectsObject(P))){let Ze=ye.update(P),st=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),dt.copy(P.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),dt.copy(Ze.boundingSphere.center)),dt.applyMatrix4(P.matrixWorld).applyMatrix4(He)),Array.isArray(st)){let lt=Ze.groups;for(let _t=0,pt=lt.length;_t<pt;_t++){let gt=lt[_t],cn=st[gt.materialIndex];cn&&cn.visible&&v.push(P,Ze,cn,Q,dt.z,gt)}}else st.visible&&v.push(P,Ze,st,Q,dt.z,null)}}let Be=P.children;for(let Ze=0,st=Be.length;Ze<st;Ze++)$i(Be[Ze],J,Q,te)}function Kf(P,J,Q,te){let j=P.opaque,Be=P.transmissive,Ze=P.transparent;y.setupLightsView(Q),ge===!0&&mt.setGlobalState(x.clippingPlanes,Q),Be.length>0&&d0(j,Be,J,Q),te&&oe.viewport(T.copy(te)),j.length>0&&nl(j,J,Q),Be.length>0&&nl(Be,J,Q),Ze.length>0&&nl(Ze,J,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function d0(P,J,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;let Be=Se.isWebGL2;qe===null&&(qe=new $n(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?Hi:ks,minFilter:ho,samples:Be?4:0})),x.getDrawingBufferSize(at),Be?qe.setSize(at.x,at.y):qe.setSize(Vl(at.x),Vl(at.y));let Ze=x.getRenderTarget();x.setRenderTarget(qe),x.getClearColor(ee),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear();let st=x.toneMapping;x.toneMapping=Hs,nl(P,Q,te),A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe);let lt=!1;for(let _t=0,pt=J.length;_t<pt;_t++){let gt=J[_t],cn=gt.object,oi=gt.geometry,Tn=gt.material,os=gt.group;if(Tn.side===mn&&cn.layers.test(te.layers)){let en=Tn.side;Tn.side=An,Tn.needsUpdate=!0,jf(cn,Q,te,oi,Tn,os),Tn.side=en,Tn.needsUpdate=!0,lt=!0}}lt===!0&&(A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe)),x.setRenderTarget(Ze),x.setClearColor(ee,F),x.toneMapping=st}function nl(P,J,Q){let te=J.isScene===!0?J.overrideMaterial:null;for(let j=0,Be=P.length;j<Be;j++){let Ze=P[j],st=Ze.object,lt=Ze.geometry,_t=te===null?Ze.material:te,pt=Ze.group;st.layers.test(Q.layers)&&jf(st,J,Q,lt,_t,pt)}}function jf(P,J,Q,te,j,Be){P.onBeforeRender(x,J,Q,te,j,Be),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(x,J,Q,te,P,Be),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,x.renderBufferDirect(Q,J,te,j,P,Be),j.side=Gs,j.needsUpdate=!0,x.renderBufferDirect(Q,J,te,j,P,Be),j.side=mn):x.renderBufferDirect(Q,J,te,j,P,Be),P.onAfterRender(x,J,Q,te,j,Be)}function il(P,J,Q){J.isScene!==!0&&(J=Ye);let te=ze.get(P),j=y.state.lights,Be=y.state.shadowsArray,Ze=j.state.version,st=We.getParameters(P,j.state,Be,J,Q),lt=We.getProgramCacheKey(st),_t=te.programs;te.environment=P.isMeshStandardMaterial?J.environment:null,te.fog=J.fog,te.envMap=(P.isMeshStandardMaterial?K:b).get(P.envMap||te.environment),_t===void 0&&(P.addEventListener("dispose",De),_t=new Map,te.programs=_t);let pt=_t.get(lt);if(pt!==void 0){if(te.currentProgram===pt&&te.lightsStateVersion===Ze)return ed(P,st),pt}else st.uniforms=We.getUniforms(P),P.onBuild(Q,st,x),P.onBeforeCompile(st,x),pt=We.acquireProgram(st,lt),_t.set(lt,pt),te.uniforms=st.uniforms;let gt=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(gt.clippingPlanes=mt.uniform),ed(P,st),te.needsLights=g0(P),te.lightsStateVersion=Ze,te.needsLights&&(gt.ambientLightColor.value=j.state.ambient,gt.lightProbe.value=j.state.probe,gt.directionalLights.value=j.state.directional,gt.directionalLightShadows.value=j.state.directionalShadow,gt.spotLights.value=j.state.spot,gt.spotLightShadows.value=j.state.spotShadow,gt.rectAreaLights.value=j.state.rectArea,gt.ltc_1.value=j.state.rectAreaLTC1,gt.ltc_2.value=j.state.rectAreaLTC2,gt.pointLights.value=j.state.point,gt.pointLightShadows.value=j.state.pointShadow,gt.hemisphereLights.value=j.state.hemi,gt.directionalShadowMap.value=j.state.directionalShadowMap,gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,gt.spotShadowMap.value=j.state.spotShadowMap,gt.spotLightMatrix.value=j.state.spotLightMatrix,gt.spotLightMap.value=j.state.spotLightMap,gt.pointShadowMap.value=j.state.pointShadowMap,gt.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=pt,te.uniformsList=null,pt}function Qf(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=ma.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function ed(P,J){let Q=ze.get(P);Q.outputColorSpace=J.outputColorSpace,Q.batching=J.batching,Q.instancing=J.instancing,Q.instancingColor=J.instancingColor,Q.skinning=J.skinning,Q.morphTargets=J.morphTargets,Q.morphNormals=J.morphNormals,Q.morphColors=J.morphColors,Q.morphTargetsCount=J.morphTargetsCount,Q.numClippingPlanes=J.numClippingPlanes,Q.numIntersection=J.numClipIntersection,Q.vertexAlphas=J.vertexAlphas,Q.vertexTangents=J.vertexTangents,Q.toneMapping=J.toneMapping}function p0(P,J,Q,te,j){J.isScene!==!0&&(J=Ye),A.resetTextureUnits();let Be=J.fog,Ze=te.isMeshStandardMaterial?J.environment:null,st=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gs,lt=(te.isMeshStandardMaterial?K:b).get(te.envMap||Ze),_t=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),gt=!!Q.morphAttributes.position,cn=!!Q.morphAttributes.normal,oi=!!Q.morphAttributes.color,Tn=Hs;te.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tn=x.toneMapping);let os=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,en=os!==void 0?os.length:0,St=ze.get(te),dh=y.state.lights;if(ge===!0&&(Ue===!0||P!==S)){let _i=P===S&&te.id===V;mt.setState(te,P,_i)}let an=!1;te.version===St.__version?(St.needsLights&&St.lightsStateVersion!==dh.state.version||St.outputColorSpace!==st||j.isBatchedMesh&&St.batching===!1||!j.isBatchedMesh&&St.batching===!0||j.isInstancedMesh&&St.instancing===!1||!j.isInstancedMesh&&St.instancing===!0||j.isSkinnedMesh&&St.skinning===!1||!j.isSkinnedMesh&&St.skinning===!0||j.isInstancedMesh&&St.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&St.instancingColor===!1&&j.instanceColor!==null||St.envMap!==lt||te.fog===!0&&St.fog!==Be||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==mt.numPlanes||St.numIntersection!==mt.numIntersection)||St.vertexAlphas!==_t||St.vertexTangents!==pt||St.morphTargets!==gt||St.morphNormals!==cn||St.morphColors!==oi||St.toneMapping!==Tn||Se.isWebGL2===!0&&St.morphTargetsCount!==en)&&(an=!0):(an=!0,St.__version=te.version);let lr=St.currentProgram;an===!0&&(lr=il(te,J,j));let td=!1,Za=!1,ph=!1,On=lr.getUniforms(),cr=St.uniforms;if(oe.useProgram(lr.program)&&(td=!0,Za=!0,ph=!0),te.id!==V&&(V=te.id,Za=!0),td||S!==P){On.setValue(z,"projectionMatrix",P.projectionMatrix),On.setValue(z,"viewMatrix",P.matrixWorldInverse);let _i=On.map.cameraPosition;_i!==void 0&&_i.setValue(z,dt.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&On.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&On.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Za=!0,ph=!0)}if(j.isSkinnedMesh){On.setOptional(z,j,"bindMatrix"),On.setOptional(z,j,"bindMatrixInverse");let _i=j.skeleton;_i&&(Se.floatVertexTextures?(_i.boneTexture===null&&_i.computeBoneTexture(),On.setValue(z,"boneTexture",_i.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(On.setOptional(z,j,"batchingTexture"),On.setValue(z,"batchingTexture",j._matricesTexture,A));let mh=Q.morphAttributes;if((mh.position!==void 0||mh.normal!==void 0||mh.color!==void 0&&Se.isWebGL2===!0)&&wt.update(j,Q,lr),(Za||St.receiveShadow!==j.receiveShadow)&&(St.receiveShadow=j.receiveShadow,On.setValue(z,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(cr.envMap.value=lt,cr.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),Za&&(On.setValue(z,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&m0(cr,ph),Be&&te.fog===!0&&Ie.refreshFogUniforms(cr,Be),Ie.refreshMaterialUniforms(cr,te,se,$,qe),ma.upload(z,Qf(St),cr,A)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ma.upload(z,Qf(St),cr,A),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&On.setValue(z,"center",j.center),On.setValue(z,"modelViewMatrix",j.modelViewMatrix),On.setValue(z,"normalMatrix",j.normalMatrix),On.setValue(z,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let _i=te.uniformsGroups;for(let gh=0,y0=_i.length;gh<y0;gh++)if(Se.isWebGL2){let nd=_i[gh];Ut.update(nd,lr),Ut.bind(nd,lr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return lr}function m0(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function g0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,J,Q){ze.get(P.texture).__webglTexture=J,ze.get(P.depthTexture).__webglTexture=Q;let te=ze.get(P);te.__hasExternalTextures=!0,te.__hasExternalTextures&&(te.__autoAllocateDepthBuffer=Q===void 0,te.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,J){let Q=ze.get(P);Q.__webglFramebuffer=J,Q.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,Q=0){D=P,L=J,R=Q;let te=!0,j=null,Be=!1,Ze=!1;if(P){let lt=ze.get(P);lt.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(z.FRAMEBUFFER,null),te=!1):lt.__webglFramebuffer===void 0?A.setupRenderTarget(P):lt.__hasExternalTextures&&A.rebindTextures(P,ze.get(P.texture).__webglTexture,ze.get(P.depthTexture).__webglTexture);let _t=P.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Ze=!0);let pt=ze.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(pt[J])?j=pt[J][Q]:j=pt[J],Be=!0):Se.isWebGL2&&P.samples>0&&A.useMultisampledRTT(P)===!1?j=ze.get(P).__webglMultisampledFramebuffer:Array.isArray(pt)?j=pt[Q]:j=pt,T.copy(P.viewport),B.copy(P.scissor),Y=P.scissorTest}else T.copy(de).multiplyScalar(se).floor(),B.copy(fe).multiplyScalar(se).floor(),Y=Ce;if(oe.bindFramebuffer(z.FRAMEBUFFER,j)&&Se.drawBuffers&&te&&oe.drawBuffers(P,j),oe.viewport(T),oe.scissor(B),oe.setScissorTest(Y),Be){let lt=ze.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt.__webglTexture,Q)}else if(Ze){let lt=ze.get(P.texture),_t=J||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.__webglTexture,Q||0,_t)}V=-1},this.readRenderTargetPixels=function(P,J,Q,te,j,Be,Ze){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(st=st[Ze]),st){oe.bindFramebuffer(z.FRAMEBUFFER,st);try{let lt=P.texture,_t=lt.format,pt=lt.type;if(_t!==Bi&&Ve.convert(_t)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let gt=pt===Hi&&(ce.has("EXT_color_buffer_half_float")||Se.isWebGL2&&ce.has("EXT_color_buffer_float"));if(pt!==ks&&Ve.convert(pt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(pt===Bs&&(Se.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float")))&&!gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-te&&Q>=0&&Q<=P.height-j&&z.readPixels(J,Q,te,j,Ve.convert(_t),Ve.convert(pt),Be)}finally{let lt=D!==null?ze.get(D).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,lt)}}},this.copyFramebufferToTexture=function(P,J,Q=0){let te=Math.pow(2,-Q),j=Math.floor(J.image.width*te),Be=Math.floor(J.image.height*te);A.setTexture2D(J,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,P.x,P.y,j,Be),oe.unbindTexture()},this.copyTextureToTexture=function(P,J,Q,te=0){let j=J.image.width,Be=J.image.height,Ze=Ve.convert(Q.format),st=Ve.convert(Q.type);A.setTexture2D(Q,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment),J.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,te,P.x,P.y,j,Be,Ze,st,J.image.data):J.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,te,P.x,P.y,J.mipmaps[0].width,J.mipmaps[0].height,Ze,J.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,te,P.x,P.y,Ze,st,J.image),te===0&&Q.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(P,J,Q,te,j=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Be=P.max.x-P.min.x+1,Ze=P.max.y-P.min.y+1,st=P.max.z-P.min.z+1,lt=Ve.convert(te.format),_t=Ve.convert(te.type),pt;if(te.isData3DTexture)A.setTexture3D(te,0),pt=z.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)A.setTexture2DArray(te,0),pt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,te.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,te.unpackAlignment);let gt=z.getParameter(z.UNPACK_ROW_LENGTH),cn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),oi=z.getParameter(z.UNPACK_SKIP_PIXELS),Tn=z.getParameter(z.UNPACK_SKIP_ROWS),os=z.getParameter(z.UNPACK_SKIP_IMAGES),en=Q.isCompressedTexture?Q.mipmaps[j]:Q.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,en.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,en.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,P.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,P.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,P.min.z),Q.isDataTexture||Q.isData3DTexture?z.texSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,st,lt,_t,en.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,st,lt,en.data)):z.texSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,st,lt,_t,en),z.pixelStorei(z.UNPACK_ROW_LENGTH,gt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,cn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,oi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Tn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,os),j===0&&te.generateMipmaps&&z.generateMipmap(pt),oe.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){L=0,R=0,D=null,oe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ju?"display-p3":"srgb",t.unpackColorSpace=Ot.workingColorSpace===_c?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pn?_r:$p}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===_r?pn:gs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Mu=class extends mo{};Mu.prototype.isWebGL1Renderer=!0;var tc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ea=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qn=new O,go=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ji(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa,Qa=new O,oa=new O,la=new O,ca=new he,eo=new he,lm=new nn,wl=new O,to=new O,Al=new O,Sp=new he,qh=new he,bp=new he,ic=class extends Rn{constructor(e=new yo){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nc(t,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new go(i,3,0,!1)),aa.setAttribute("uv",new go(i,2,3,!1))}this.geometry=aa,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),la.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-la.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Rl(wl.set(-.5,-.5,0),la,a,oa,r,s),Rl(to.set(.5,-.5,0),la,a,oa,r,s),Rl(Al.set(.5,.5,0),la,a,oa,r,s),Sp.set(0,0),qh.set(1,0),bp.set(1,1);let o=e.ray.intersectTriangle(wl,to,Al,!1,Qa);if(o===null&&(Rl(to.set(-.5,.5,0),la,a,oa,r,s),qh.set(0,1),o=e.ray.intersectTriangle(wl,Al,to,!1,Qa),o===null))return;let l=e.ray.origin.distanceTo(Qa);l<e.near||l>e.far||t.push({distance:l,point:Qa.clone(),uv:yr.getInterpolation(Qa,wl,to,Al,Sp,qh,bp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Rl(n,e,t,i,r,s){ca.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(eo.x=s*ca.x-r*ca.y,eo.y=r*ca.x+s*ca.y):eo.copy(ca),n.copy(e),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(lm)}var xo=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tp=new O,wp=new O,Ap=new nn,Yh=new fo,Cl=new Sr,Eu=class extends Rn{constructor(e=new Wt,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Tp.fromBufferAttribute(t,r-1),wp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Tp.distanceTo(wp);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;Ap.copy(r).invert(),Yh.copy(e.ray).applyMatrix4(Ap);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=new O,f=new O,c=new O,h=new O,d=this.isLineSegments?2:1,m=i.index,y=i.attributes.position;if(m!==null){let p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let x=p,M=_-1;x<M;x+=d){let L=m.getX(x),R=m.getX(x+1);if(u.fromBufferAttribute(y,L),f.fromBufferAttribute(y,R),Yh.distanceSqToSegment(u,f,h,c)>l)continue;h.applyMatrix4(this.matrixWorld);let V=e.ray.origin.distanceTo(h);V<e.near||V>e.far||t.push({distance:V,point:c.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),_=Math.min(y.count,a.start+a.count);for(let x=p,M=_-1;x<M;x+=d){if(u.fromBufferAttribute(y,x),f.fromBufferAttribute(y,x+1),Yh.distanceSqToSegment(u,f,h,c)>l)continue;h.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(h);R<e.near||R>e.far||t.push({distance:R,point:c.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},Rp=new O,Cp=new O,sc=class extends Eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Rp.fromBufferAttribute(t,r),Cp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Rp.distanceTo(Cp);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pp=new nn,Su=new fo,Pl=new Sr,Il=new O,vo=class extends Rn{constructor(e=new Wt,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=s,e.ray.intersectsSphere(Pl)===!1)return;Pp.copy(r).invert(),Su.copy(e.ray).applyMatrix4(Pp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,c=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=h,v=d;m<v;m++){let y=u.getX(m);Il.fromBufferAttribute(c,y),Ip(Il,y,l,r,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++)Il.fromBufferAttribute(c,m),Ip(Il,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ip(n,e,t,i,r,s,a){let o=Su.distanceSqToPoint(n);if(o<t){let l=new O;Su.closestPointToPoint(n,l),l.applyMatrix4(i);let u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var rc=class extends bi{constructor(e,t,i,r,s,a,o,l,u){super(e,t,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,u;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),u=i[r]-a,u<0)o=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],h=i[r+1]-f,d=(a-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],s=[],a=[],o=new O,l=new nn;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new O)}s[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,f=Math.abs(r[0].x),c=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),c<=u&&(u=c,i.set(0,1,0)),h<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(vn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(vn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends Ti{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new he,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),h=l-this.aX,d=u-this.aY;l=h*f-d*c+this.aX,u=h*c+d*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bu=class extends _o{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){r(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,f,c){let h=(a-s)/u-(o-s)/(u+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;h*=f,d*=f,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Ll=new O,Zh=new ju,Jh=new ju,$h=new ju,Tu=class extends Ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,f;this.closed||o>0?u=r[(o-1)%s]:(Ll.subVectors(r[0],r[1]).add(r[0]),u=Ll);let c=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Ll.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),y<1e-4&&(y=v),Zh.initNonuniformCatmullRom(u.x,c.x,h.x,f.x,m,v,y),Jh.initNonuniformCatmullRom(u.y,c.y,h.y,f.y,m,v,y),$h.initNonuniformCatmullRom(u.z,c.z,h.z,f.z,m,v,y)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(u.x,c.x,h.x,f.x,this.tension),Jh.initCatmullRom(u.y,c.y,h.y,f.y,this.tension),$h.initCatmullRom(u.z,c.z,h.z,f.z,this.tension));return i.set(Zh.calc(l),Jh.calc(l),$h.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lp(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function y_(n,e){let t=1-n;return t*t*e}function x_(n,e){return 2*(1-n)*n*e}function v_(n,e){return n*n*e}function oo(n,e,t,i){return y_(n,e)+x_(n,t)+v_(n,i)}function __(n,e){let t=1-n;return t*t*t*e}function M_(n,e){let t=1-n;return 3*t*t*n*e}function E_(n,e){return 3*(1-n)*n*n*e}function S_(n,e){return n*n*n*e}function lo(n,e,t,i,r){return __(n,e)+M_(n,t)+E_(n,i)+S_(n,r)}var ac=class extends Ti{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,r.x,s.x,a.x,o.x),lo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends Ti{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,r.x,s.x,a.x,o.x),lo(e,r.y,s.y,a.y,o.y),lo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends Ti{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Ti{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Ti{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(oo(e,r.x,s.x,a.x),oo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Ti{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(oo(e,r.x,s.x,a.x),oo(e,r.y,s.y,a.y),oo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],u=r[a],f=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set(Lp(o,l.x,u.x,f.x,c.x),Lp(o,l.y,u.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:Tu,CubicBezierCurve:ac,CubicBezierCurve3:wu,EllipseCurve:_o,LineCurve:oc,LineCurve3:Au,QuadraticBezierCurve:lc,QuadraticBezierCurve3:ba,SplineCurve:cc}),Ru=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let f=l[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new hc[r.type]().fromJSON(r))}return this}},Mo=class extends Ru{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new oc(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new lc(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new ac(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let u=new _o(e,t,i,r,s,a,o,l);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},uc=class n extends Wt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=vn(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],u=[],f=1/t,c=new O,h=new he,d=new O,m=new O,v=new O,y=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:y=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-y,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:y=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-y,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let x=i+_*f*r,M=Math.sin(x),L=Math.cos(x);for(let R=0;R<=e.length-1;R++){c.x=e[R].x*M,c.y=e[R].y,c.z=e[R].x*L,a.push(c.x,c.y,c.z),h.x=_/t,h.y=R/(e.length-1),o.push(h.x,h.y);let D=l[3*R+0]*M,V=l[3*R+1],S=l[3*R+0]*L;u.push(D,V,S)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let M=x+_*e.length,L=M,R=M+e.length,D=M+e.length+1,V=M+1;s.push(L,R,V),s.push(D,V,R)}this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ns=class n extends uc{constructor(e=1,t=1,i=4,r=8){let s=new Mo;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ta=class n extends Wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],u=new O,f=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,h=3;c<=t;c++,h+=3){let d=i+c/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yn=class n extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let u=this;r=Math.floor(r),s=Math.floor(s);let f=[],c=[],h=[],d=[],m=0,v=[],y=i/2,p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function _(){let M=new O,L=new O,R=0,D=(t-e)/i;for(let V=0;V<=s;V++){let S=[],T=V/s,B=T*(t-e)+e;for(let Y=0;Y<=r;Y++){let ee=Y/r,F=ee*l+o,X=Math.sin(F),$=Math.cos(F);L.x=B*X,L.y=-T*i+y,L.z=B*$,c.push(L.x,L.y,L.z),M.set(X,D,$).normalize(),h.push(M.x,M.y,M.z),d.push(ee,1-T),S.push(m++)}v.push(S)}for(let V=0;V<r;V++)for(let S=0;S<s;S++){let T=v[S][V],B=v[S+1][V],Y=v[S+1][V+1],ee=v[S][V+1];f.push(T,B,ee),f.push(B,Y,ee),R+=6}u.addGroup(p,R,0),p+=R}function x(M){let L=m,R=new he,D=new O,V=0,S=M===!0?e:t,T=M===!0?1:-1;for(let Y=1;Y<=r;Y++)c.push(0,y*T,0),h.push(0,T,0),d.push(.5,.5),m++;let B=m;for(let Y=0;Y<=r;Y++){let F=Y/r*l+o,X=Math.cos(F),$=Math.sin(F);D.x=S*$,D.y=y*T,D.z=S*X,c.push(D.x,D.y,D.z),h.push(0,T,0),R.x=X*.5+.5,R.y=$*.5*T+.5,d.push(R.x,R.y),m++}for(let Y=0;Y<r;Y++){let ee=L+Y,F=B+Y;M===!0?f.push(F,F+1,ee):f.push(F+1,F,ee),V+=3}u.addGroup(p,V,M===!0?1:2),p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kn=class n extends yn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class n extends Wt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),u(i),f(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new O,M=new O,L=new O;for(let R=0;R<t.length;R+=3)d(t[R+0],x),d(t[R+1],M),d(t[R+2],L),l(x,M,L,_)}function l(_,x,M,L){let R=L+1,D=[];for(let V=0;V<=R;V++){D[V]=[];let S=_.clone().lerp(M,V/R),T=x.clone().lerp(M,V/R),B=R-V;for(let Y=0;Y<=B;Y++)Y===0&&V===R?D[V][Y]=S:D[V][Y]=S.clone().lerp(T,Y/B)}for(let V=0;V<R;V++)for(let S=0;S<2*(R-V)-1;S++){let T=Math.floor(S/2);S%2===0?(h(D[V][T+1]),h(D[V+1][T]),h(D[V][T])):(h(D[V][T+1]),h(D[V+1][T+1]),h(D[V+1][T]))}}function u(_){let x=new O;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){let _=new O;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let M=y(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;a.push(M,1-L)}m(),c()}function c(){for(let _=0;_<a.length;_+=6){let x=a[_+0],M=a[_+2],L=a[_+4],R=Math.max(x,M,L),D=Math.min(x,M,L);R>.9&&D<.1&&(x<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){let _=new O,x=new O,M=new O,L=new O,R=new he,D=new he,V=new he;for(let S=0,T=0;S<s.length;S+=9,T+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),R.set(a[T+0],a[T+1]),D.set(a[T+2],a[T+3]),V.set(a[T+4],a[T+5]),L.copy(_).add(x).add(M).divideScalar(3);let B=y(L);v(R,T+0,_,B),v(D,T+2,x,B),v(V,T+4,M,B)}}function v(_,x,M,L){L<0&&_.x===1&&(a[x]=_.x-1),M.x===0&&M.z===0&&(a[x]=L/2/Math.PI+.5)}function y(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},fc=class n extends wa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var xs=class extends Mo{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Mo().fromJSON(r))}return this}},b_={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=cm(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,u,f,c,h,d;if(i&&(s=C_(n,e,s,t)),n.length>80*t){o=u=n[0],l=f=n[1];for(let m=t;m<r;m+=t)c=n[m],h=n[m+1],c<o&&(o=c),h<l&&(l=h),c>u&&(u=c),h>f&&(f=h);d=Math.max(u-o,f-l),d=d!==0?32767/d:0}return Eo(s,a,t,o,l,d,0),a}};function cm(n,e,t,i,r){let s,a;if(r===H_(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Dp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Dp(s,n[s],n[s+1],a);return a&&Sc(a,a.next)&&(bo(a),a=a.next),a}function br(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sc(t,t.next)||tn(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Eo(n,e,t,i,r,s,a){if(!n)return;!a&&s&&N_(n,i,r,s);let o=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,s?w_(n,i,r,s):T_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),bo(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=A_(br(n),e,t),Eo(n,e,t,i,r,s,2)):a===2&&R_(n,e,t,i,r,s):Eo(br(n),e,t,i,r,s,1);break}}}function T_(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,u=i.y,f=r<s?r<a?r:a:s<a?s:a,c=o<l?o<u?o:u:l<u?l:u,h=r>s?r>a?r:a:s>a?s:a,d=o>l?o>u?o:u:l>u?l:u,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=h&&m.y>=c&&m.y<=d&&fa(r,o,s,l,a,u,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w_(n,e,t,i){let r=n.prev,s=n,a=n.next;if(tn(r,s,a)>=0)return!1;let o=r.x,l=s.x,u=a.x,f=r.y,c=s.y,h=a.y,d=o<l?o<u?o:u:l<u?l:u,m=f<c?f<h?f:h:c<h?c:h,v=o>l?o>u?o:u:l>u?l:u,y=f>c?f>h?f:h:c>h?c:h,p=Cu(d,m,e,t,i),_=Cu(v,y,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=p&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=y&&x!==r&&x!==a&&fa(o,f,l,c,u,h,x.x,x.y)&&tn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=y&&M!==r&&M!==a&&fa(o,f,l,c,u,h,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=y&&x!==r&&x!==a&&fa(o,f,l,c,u,h,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=y&&M!==r&&M!==a&&fa(o,f,l,c,u,h,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function A_(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Sc(r,s)&&hm(r,i,i.next,s)&&So(r,s)&&So(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),bo(i),bo(i.next),i=n=s),i=i.next}while(i!==n);return br(i)}function R_(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&F_(a,o)){let l=um(a,o);a=br(a,a.next),l=br(l,l.next),Eo(a,e,t,i,r,s,0),Eo(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function C_(n,e,t,i){let r=[],s,a,o,l,u;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,u=cm(n,o,l,i,!1),u===u.next&&(u.steiner=!0),r.push(U_(u));for(r.sort(P_),s=0;s<r.length;s++)t=I_(r[s],t);return t}function P_(n,e){return n.x-e.x}function I_(n,e){let t=L_(n,e);if(!t)return e;let i=um(t,n);return br(i,i.next),br(t,t.next)}function L_(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>i&&(i=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,u=r.y,f=1/0,c;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&fa(a<u?s:i,a,l,u,a<u?i:s,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(s-t.x),So(t,n)&&(c<f||c===f&&(t.x>r.x||t.x===r.x&&D_(r,t)))&&(r=t,f=c)),t=t.next;while(t!==o);return r}function D_(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function N_(n,e,t,i){let r=n;do r.z===0&&(r.z=Cu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,O_(r)}function O_(n){let e,t,i,r,s,a,o,l,u=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(l=u;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,u*=2}while(a>1);return n}function Cu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function U_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fa(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function F_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!z_(n,e)&&(So(n,e)&&So(e,n)&&B_(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Sc(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sc(n,e){return n.x===e.x&&n.y===e.y}function hm(n,e,t,i){let r=Nl(tn(n,e,t)),s=Nl(tn(n,e,i)),a=Nl(tn(t,i,n)),o=Nl(tn(t,i,e));return!!(r!==s&&a!==o||r===0&&Dl(n,t,e)||s===0&&Dl(n,i,e)||a===0&&Dl(t,n,i)||o===0&&Dl(t,e,i))}function Dl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nl(n){return n>0?1:n<0?-1:0}function z_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function So(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function B_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function um(n,e){let t=new Pu(n.i,n.x,n.y),i=new Pu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dp(n,e,t,i){let r=new Pu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function H_(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var co=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Np(e),Op(i,e);let a=e.length;t.forEach(Np);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Op(i,t[l]);let o=b_.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Op(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xs=class n extends Wt{constructor(e=new xs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:k_,x,M=!1,L,R,D,V;p&&(x=p.getSpacedPoints(f),M=!0,h=!1,L=p.computeFrenetFrames(f,!1),R=new O,D=new O,V=new O),h||(y=0,d=0,m=0,v=0);let S=o.extractPoints(u),T=S.shape,B=S.holes;if(!co.isClockWise(T)){T=T.reverse();for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];co.isClockWise(ce)&&(B[z]=ce.reverse())}}let ee=co.triangulateShape(T,B),F=T;for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];T=T.concat(ce)}function X(z,Te,ce){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(Te,ce)}let $=T.length,se=ee.length;function ae(z,Te,ce){let Se,oe,Je,ze=z.x-Te.x,A=z.y-Te.y,b=ce.x-z.x,K=ce.y-z.y,Me=ze*ze+A*A,xe=ze*K-A*b;if(Math.abs(xe)>Number.EPSILON){let ye=Math.sqrt(Me),We=Math.sqrt(b*b+K*K),Ie=Te.x-A/ye,ke=Te.y+ze/ye,Qe=ce.x-K/We,mt=ce.y+b/We,ve=((Qe-Ie)*K-(mt-ke)*b)/(ze*K-A*b);Se=Ie+ze*ve-z.x,oe=ke+A*ve-z.y;let Dt=Se*Se+oe*oe;if(Dt<=2)return new he(Se,oe);Je=Math.sqrt(Dt/2)}else{let ye=!1;ze>Number.EPSILON?b>Number.EPSILON&&(ye=!0):ze<-Number.EPSILON?b<-Number.EPSILON&&(ye=!0):Math.sign(A)===Math.sign(K)&&(ye=!0),ye?(Se=-A,oe=ze,Je=Math.sqrt(Me)):(Se=ze,oe=A,Je=Math.sqrt(Me/2))}return new he(Se/Je,oe/Je)}let re=[];for(let z=0,Te=F.length,ce=Te-1,Se=z+1;z<Te;z++,ce++,Se++)ce===Te&&(ce=0),Se===Te&&(Se=0),re[z]=ae(F[z],F[ce],F[Se]);let de=[],fe,Ce=re.concat();for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];fe=[];for(let Se=0,oe=ce.length,Je=oe-1,ze=Se+1;Se<oe;Se++,Je++,ze++)Je===oe&&(Je=0),ze===oe&&(ze=0),fe[Se]=ae(ce[Se],ce[Je],ce[ze]);de.push(fe),Ce=Ce.concat(fe)}for(let z=0;z<y;z++){let Te=z/y,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+v;for(let oe=0,Je=F.length;oe<Je;oe++){let ze=X(F[oe],re[oe],Se);He(ze.x,ze.y,-ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let ze=B[oe];fe=de[oe];for(let A=0,b=ze.length;A<b;A++){let K=X(ze[A],fe[A],Se);He(K.x,K.y,-ce)}}}let ne=m+v;for(let z=0;z<$;z++){let Te=h?X(T[z],Ce[z],ne):T[z];M?(D.copy(L.normals[0]).multiplyScalar(Te.x),R.copy(L.binormals[0]).multiplyScalar(Te.y),V.copy(x[0]).add(D).add(R),He(V.x,V.y,V.z)):He(Te.x,Te.y,0)}for(let z=1;z<=f;z++)for(let Te=0;Te<$;Te++){let ce=h?X(T[Te],Ce[Te],ne):T[Te];M?(D.copy(L.normals[z]).multiplyScalar(ce.x),R.copy(L.binormals[z]).multiplyScalar(ce.y),V.copy(x[z]).add(D).add(R),He(V.x,V.y,V.z)):He(ce.x,ce.y,c/f*z)}for(let z=y-1;z>=0;z--){let Te=z/y,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+v;for(let oe=0,Je=F.length;oe<Je;oe++){let ze=X(F[oe],re[oe],Se);He(ze.x,ze.y,c+ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let ze=B[oe];fe=de[oe];for(let A=0,b=ze.length;A<b;A++){let K=X(ze[A],fe[A],Se);M?He(K.x,K.y+x[f-1].y,x[f-1].x+ce):He(K.x,K.y,c+ce)}}}ge(),Ue();function ge(){let z=r.length/3;if(h){let Te=0,ce=$*Te;for(let Se=0;Se<se;Se++){let oe=ee[Se];at(oe[2]+ce,oe[1]+ce,oe[0]+ce)}Te=f+y*2,ce=$*Te;for(let Se=0;Se<se;Se++){let oe=ee[Se];at(oe[0]+ce,oe[1]+ce,oe[2]+ce)}}else{for(let Te=0;Te<se;Te++){let ce=ee[Te];at(ce[2],ce[1],ce[0])}for(let Te=0;Te<se;Te++){let ce=ee[Te];at(ce[0]+$*f,ce[1]+$*f,ce[2]+$*f)}}i.addGroup(z,r.length/3-z,0)}function Ue(){let z=r.length/3,Te=0;qe(F,Te),Te+=F.length;for(let ce=0,Se=B.length;ce<Se;ce++){let oe=B[ce];qe(oe,Te),Te+=oe.length}i.addGroup(z,r.length/3-z,1)}function qe(z,Te){let ce=z.length;for(;--ce>=0;){let Se=ce,oe=ce-1;oe<0&&(oe=z.length-1);for(let Je=0,ze=f+y*2;Je<ze;Je++){let A=$*Je,b=$*(Je+1),K=Te+Se+A,Me=Te+oe+A,xe=Te+oe+b,ye=Te+Se+b;dt(K,Me,xe,ye)}}}function He(z,Te,ce){l.push(z),l.push(Te),l.push(ce)}function at(z,Te,ce){Ye(z),Ye(Te),Ye(ce);let Se=r.length/3,oe=_.generateTopUV(i,r,Se-3,Se-2,Se-1);ht(oe[0]),ht(oe[1]),ht(oe[2])}function dt(z,Te,ce,Se){Ye(z),Ye(Te),Ye(Se),Ye(Te),Ye(ce),Ye(Se);let oe=r.length/3,Je=_.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);ht(Je[0]),ht(Je[1]),ht(Je[3]),ht(Je[1]),ht(Je[2]),ht(Je[3])}function Ye(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function ht(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return G_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hc[r.type]().fromJSON(r)),new n(i,e.options)}},k_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[r*3],f=e[r*3+1];return[new he(s,a),new he(o,l),new he(u,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],f=e[i*3+1],c=e[i*3+2],h=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],y=e[s*3+1],p=e[s*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new he(a,1-l),new he(u,1-c),new he(h,1-m),new he(v,1-p)]:[new he(o,1-l),new he(f,1-c),new he(d,1-m),new he(y,1-p)]}};function G_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ii=class n extends wa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ki=class n extends wa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vs=class n extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],u=[],f=[],c=e,h=(t-e)/r,d=new O,m=new he;for(let v=0;v<=r;v++){for(let y=0;y<=i;y++){let p=s+y/i*a;d.x=c*Math.cos(p),d.y=c*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}c+=h}for(let v=0;v<r;v++){let y=v*(i+1);for(let p=0;p<i;p++){let _=p+y,x=_,M=_+i+1,L=_+i+2,R=_+1;o.push(x,M,R),o.push(M,L,R)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tt=class n extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,f=[],c=new O,h=new O,d=[],m=[],v=[],y=[];for(let p=0;p<=i;p++){let _=[],x=p/i,M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let L=0;L<=t;L++){let R=L/t;c.x=-e*Math.cos(r+R*s)*Math.sin(a+x*o),c.y=e*Math.cos(a+x*o),c.z=e*Math.sin(r+R*s)*Math.sin(a+x*o),m.push(c.x,c.y,c.z),h.copy(c).normalize(),v.push(h.x,h.y,h.z),y.push(R+M,1-x),_.push(u++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let x=f[p][_+1],M=f[p][_],L=f[p+1][_],R=f[p+1][_+1];(p!==0||a>0)&&d.push(x,M,R),(p!==i-1||l<Math.PI)&&d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},dc=class n extends wa{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],u=[],f=new O,c=new O,h=new O;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let v=m/r*s,y=d/i*Math.PI*2;c.x=(e+t*Math.cos(y))*Math.cos(v),c.y=(e+t*Math.cos(y))*Math.sin(v),c.z=t*Math.sin(y),o.push(c.x,c.y,c.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),h.subVectors(c,f).normalize(),l.push(h.x,h.y,h.z),u.push(m/r),u.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,y=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(v,y,_),a.push(y,p,_)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pc=class n extends Wt{constructor(e=new ba(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,u=new he,f=new O,c=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function v(){for(let x=0;x<t;x++)y(x);y(s===!1?t:0),_(),p()}function y(x){f=e.getPointAt(x/t,f);let M=a.normals[x],L=a.binormals[x];for(let R=0;R<=r;R++){let D=R/r*Math.PI*2,V=Math.sin(D),S=-Math.cos(D);l.x=S*M.x+V*L.x,l.y=S*M.y+V*L.y,l.z=S*M.z+V*L.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){let L=(r+1)*(x-1)+(M-1),R=(r+1)*x+(M-1),D=(r+1)*x+M,V=(r+1)*(x-1)+M;m.push(L,R,V),m.push(R,D,V)}}function _(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)u.x=x/t,u.y=M/r,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nt=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gi=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ol(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function V_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Aa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Iu=class extends Aa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Od:s=e,o=2*t-i;break;case Ud:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Od:a=e,l=2*i-t;break;case Ud:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let u=(i-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),v=m*m,y=v*m,p=-h*y+2*h*v-h*m,_=(1+h)*y+(-1.5-2*h)*v+(-.5+h)*m+1,x=(-1-d)*y+(1.5+d)*v+.5*m,M=d*y-d*v;for(let L=0;L!==o;++L)s[L]=p*a[f+L]+_*a[u+L]+x*a[l+L]+M*a[c+L];return s}},Lu=class extends Aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(i-t)/(r-t),c=1-f;for(let h=0;h!==o;++h)s[h]=a[u+h]*c+a[l+h]*f;return s}},Du=class extends Aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ol(t,this.TimeBufferType),this.values=Ol(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ol(e.times,Array),values:Ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fl:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case Sh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fl;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&V_(r))for(let o=0,l=r.length;o!==l;++o){let u=r[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Sh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(r)l=!0;else{let c=o*i,h=c-i,d=c+i;for(let m=0;m!==i;++m){let v=t[c+m];if(v!==t[h+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[c+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=zl;var Tr=class extends Vi{};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Fl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends Vi{};Nu.prototype.ValueTypeName="color";var Ou=class extends Vi{};Ou.prototype.ValueTypeName="number";var Uu=class extends Aa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),u=e*o;for(let f=u+o;u!==f;u+=4)Ws.slerpFlat(s,0,a,u-o,a,u,l);return s}},To=class extends Vi{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion";To.prototype.DefaultInterpolation=zl;To.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Vi{};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Fl;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Vi{};Fu.prototype.ValueTypeName="vector";var zu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return u.push(f,c),this},this.removeHandler=function(f){let c=u.indexOf(f);return c!==-1&&u.splice(c,2),this},this.getHandler=function(f){for(let c=0,h=u.length;c<h;c+=2){let d=u[c],m=u[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},W_=new zu,Bu=class{constructor(e){this.manager=e!==void 0?e:W_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},gc=class extends wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kh=new nn,Up=new O,Fp=new O,yc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zp=new nn,no=new O,jh=new O,Hu=class extends yc{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),no.setFromMatrixPosition(e.matrixWorld),i.position.copy(no),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),r.makeTranslation(-no.x,-no.y,-no.z),zp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zp)}},Ar=class extends wo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ku=class extends yc{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Bp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Bp(){return(typeof performance=="undefined"?Date:performance).now()}var Qu="\\[\\]\\.:\\/",X_=new RegExp("["+Qu+"]","g"),ef="[^"+Qu+"]",q_="[^"+Qu.replace("\\.","")+"]",Y_=/((?:WC+[\/:])*)/.source.replace("WC",ef),Z_=/(WCOD+)?/.source.replace("WCOD",q_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),$_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),K_=new RegExp("^"+Y_+Z_+J_+$_+"$"),j_=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X_,"")}static parseTrackName(e){let t=K_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);j_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[r];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Gu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wS=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);var bc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},eM=new _a(-1,1,1,-1,0,1),tf=class extends Wt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},tM=new tf,Ys=class{constructor(e){this._mesh=new k(tM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tc=class extends hi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qs.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ys(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},wc=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ac=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tc(bc),this.copyPass.material.blending=Qi,this.clock=new xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(a instanceof Co?i=!0:a instanceof wc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rc=class extends hi{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var fm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pa=class n extends hi{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,a,{type:Hi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new $n(s,a,{type:Hi});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new $n(s,a,{type:Hi});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=fm;this.highPassUniforms=qs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new he(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=bc;this.copyUniforms=qs.clone(f.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ge,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new Ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pa.BlurDirectionX=new he(1,0);Pa.BlurDirectionY=new he(0,1);var dm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cc=class extends hi{constructor(){super();let e=dm;this.uniforms=qs.clone(e.uniforms),this.material=new mc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Pc=class extends Ea{constructor(e=null){super();let t=new qt;t.deleteAttribute("uv");let i=new nt({side:An}),r=new nt,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new Ar(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new k(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new k(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let u=new k(t,r);u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),this.add(u);let f=new k(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new k(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new k(t,r);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new k(t,r);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new k(t,Ia(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let v=new k(t,Ia(50));v.position.set(-16.109,18.021,-8.207),v.scale.set(.1,2.425,2.751),this.add(v);let y=new k(t,Ia(17));y.position.set(14.904,12.198,-1.832),y.scale.set(.15,4.265,6.331),this.add(y);let p=new k(t,Ia(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let _=new k(t,Ia(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new k(t,Ia(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ia(n){let e=new Xe;return e.color.setScalar(n),e}function nf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},u={},f=[],c=["getX","getY","getZ","getW"],h=["setX","setY","setZ","setW"];for(let _=0,x=o.length;_<x;_++){let M=o[_],L=n.attributes[M];l[M]=new Vt(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let R=n.morphAttributes[M];R&&(u[M]=new Vt(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized))}let d=e*.5,m=Math.log10(1/e),v=Math.pow(10,m),y=d*v;for(let _=0;_<s;_++){let x=i?i.getX(_):_,M="";for(let L=0,R=o.length;L<R;L++){let D=o[L],V=n.getAttribute(D),S=V.itemSize;for(let T=0;T<S;T++)M+=`${~~(V[c[T]](x)*v+y)},`}if(M in t)f.push(t[M]);else{for(let L=0,R=o.length;L<R;L++){let D=o[L],V=n.getAttribute(D),S=n.morphAttributes[D],T=V.itemSize,B=l[D],Y=u[D];for(let ee=0;ee<T;ee++){let F=c[ee],X=h[ee];if(B[X](a,V[F](x)),S)for(let $=0,se=S.length;$<se;$++)Y[$][X](a,S[$][F](x))}}t[M]=a,f.push(a),a++}}let p=n.clone();for(let _ in n.attributes){let x=l[_];if(p.setAttribute(_,new Vt(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),_ in u)for(let M=0;M<u[_].length;M++){let L=u[_][M];p.morphAttributes[_][M]=new Vt(L.array.slice(0,a*L.itemSize),L.itemSize,L.normalized)}}return p.setIndex(f),p}var Vn={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},yi=Vn.get("lang",0);yi>=0&&yi<=2||(yi=0);document.documentElement.lang=["es","en","zh"][yi];var pm={"Servidor de r\xE9cords":["Records server","\u7EAA\u5F55\u670D\u52A1\u5668"],"URL de la aplicaci\xF3n web de Google Apps Script (termina en /exec). Solo cambia en este dispositivo: los jugadores usan la que va dentro de la app.":["Google Apps Script web app URL (ends in /exec). It only changes on this device: players use the one built into the app.","Google Apps Script \u7F51\u9875\u5E94\u7528\u5730\u5740\uFF08\u4EE5 /exec \u7ED3\u5C3E\uFF09\u3002\u53EA\u5728\u672C\u8BBE\u5907\u751F\u6548\uFF1A\u73A9\u5BB6\u4F7F\u7528\u5E94\u7528\u5185\u7F6E\u7684\u5730\u5740\u3002"],"POR DEFECTO":["DEFAULT","\u9ED8\u8BA4"],GUARDAR:["SAVE","\u4FDD\u5B58"],"La URL debe empezar por https://script.google.com/macros/s/ y terminar en /exec":["The URL must start with https://script.google.com/macros/s/ and end in /exec","\u5730\u5740\u5FC5\u987B\u4EE5 https://script.google.com/macros/s/ \u5F00\u5934\uFF0C\u5E76\u4EE5 /exec \u7ED3\u5C3E"],"Servidor guardado":["Server saved","\u670D\u52A1\u5668\u5DF2\u4FDD\u5B58"],CANCELAR:["CANCEL","\u53D6\u6D88"],"{0} artefactos abiertos \xB7 mejor calidad":["{0} artifacts opened \xB7 best quality","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"CALIDAD DEL PREMIO SEG\xDAN TU RANGO":["PRIZE QUALITY BY YOUR RANK","\u6309\u519B\u8854\u7684\u5956\u52B1\u54C1\u8D28"],"CALIDAD DEL PREMIO":["PRIZE QUALITY","\u5956\u52B1\u54C1\u8D28"],"% = probabilidad de premio \xE9pico o mejor":["% = chance of an epic or better prize","% = \u83B7\u5F97\u53F2\u8BD7\u6216\u66F4\u9AD8\u5956\u52B1\u7684\u6982\u7387"],"PREMIO DEL ARTEFACTO":["ARTIFACT PRIZE","\u795E\u5668\u5956\u52B1"],ADMINISTRADOR:["ADMINISTRATOR","\u7BA1\u7406\u5458"],"Solo para el administrador":["Administrator only","\u4EC5\u9650\u7BA1\u7406\u5458"],ESTAD\u00CDSTICAS:["STATISTICS","\u7EDF\u8BA1"],TIENDA:["SHOP","\u5546\u5E97"],AJUSTES:["SETTINGS","\u8BBE\u7F6E"],"{0} D\xCDAS":["{0} DAYS","{0} \u5929"],"Clave de administrador incorrecta: sal del modo administrador y vuelve a entrar":["Wrong admin key: leave admin mode and enter again","\u7BA1\u7406\u5458\u5BC6\u94A5\u9519\u8BEF\uFF1A\u8BF7\u9000\u51FA\u7BA1\u7406\u5458\u6A21\u5F0F\u540E\u91CD\u65B0\u8FDB\u5165"],"Actualiza el servidor (Code.gs v6)":["Update the server (Code.gs v6)","\u8BF7\u66F4\u65B0\u670D\u52A1\u5668 (Code.gs v6)"],"Sin conexi\xF3n con el servidor":["No connection to the server","\u65E0\u6CD5\u8FDE\u63A5\u670D\u52A1\u5668"],"Estad\xEDsticas ACTIVADAS para todos los jugadores":["Statistics ON for all players","\u5DF2\u4E3A\u6240\u6709\u73A9\u5BB6\u5F00\u542F\u7EDF\u8BA1"],"Estad\xEDsticas DESACTIVADAS":["Statistics OFF","\u7EDF\u8BA1\u5DF2\u5173\u95ED"],"Clave incorrecta":["Wrong key","\u5BC6\u94A5\u9519\u8BEF"],"La recogida de estad\xEDsticas est\xE1 DESACTIVADA (AJUSTES)":["Statistics collection is OFF (SETTINGS)","\u7EDF\u8BA1\u6536\u96C6\u5DF2\u5173\u95ED\uFF08\u8BBE\u7F6E\uFF09"],"jugadores distintos":["different players","\u4E0D\u540C\u73A9\u5BB6"],"min al d\xEDa por jugador":["min per player per day","\u6BCF\u4F4D\u73A9\u5BB6\u6BCF\u5929\u5206\u949F\u6570"],"horas en total":["hours in total","\u603B\u5C0F\u65F6\u6570"],"valoraci\xF3n media \xB7 {0}":["average rating \xB7 {0}","\u5E73\u5747\u8BC4\u5206 \xB7 {0}"],"MINUTOS AL D\xCDA POR MODO":["MINUTES PER DAY BY MODE","\u6309\u6A21\u5F0F\u6BCF\u5929\u5206\u949F\u6570"],"2D libre":["2D endless","2D \u65E0\u5C3D"],"2D aventura":["2D adventure","2D \u5192\u9669"],"3D libre":["3D endless","3D \u65E0\u5C3D"],"3D aventura":["3D adventure","3D \u5192\u9669"],"Men\xFAs y taller":["Menus and workshop","\u83DC\u5355\u548C\u5DE5\u574A"],"REPARTO DEL TIEMPO DE JUEGO":["PLAY TIME BY MODE","\u6E38\u620F\u65F6\u95F4\u5206\u5E03"],"{0} min/d\xEDa":["{0} min/day","{0} \u5206\u949F/\u5929"],"Media por jugador y d\xEDa \xB7 {0} sesiones en total":["Average per player per day \xB7 {0} sessions in total","\u6BCF\u4F4D\u73A9\u5BB6\u6BCF\u5929\u5E73\u5747 \xB7 \u5171 {0} \u6B21\u4F1A\u8BDD"],VALORACIONES:["RATINGS","\u8BC4\u5206"],"siempre: \u2605 {0} \xB7 {1}":["all time: \u2605 {0} \xB7 {1}","\u5168\u90E8\uFF1A\u2605 {0} \xB7 {1}"],"Plataformas (jugador \xD7 d\xEDa) \xB7 {0}":["Platforms (player \xD7 day) \xB7 {0}","\u5E73\u53F0\uFF08\u73A9\u5BB6 \xD7 \u5929\uFF09\xB7 {0}"],"Tambi\xE9n en la hoja \xABResumen\xBB de tu Google Sheet":["Also in the \xABResumen\xBB tab of your Google Sheet","\u4E5F\u53EF\u5728 Google \u8868\u683C\u7684\u300CResumen\u300D\u9875\u67E5\u770B"],"Compras SIMULADAS: as\xED ver\xE1 el jugador la compra cuando actives Google Play Billing. No se cobra nada y solo las ve el administrador.":["SIMULATED purchases: this is how players will see a purchase once Google Play Billing is enabled. Nothing is charged and only the administrator sees them.","\u6A21\u62DF\u8D2D\u4E70\uFF1A\u542F\u7528 Google Play \u7ED3\u7B97\u540E\u73A9\u5BB6\u5C06\u770B\u5230\u8FD9\u6837\u7684\u8D2D\u4E70\u6D41\u7A0B\u3002\u4E0D\u4F1A\u6263\u8D39\uFF0C\u4EC5\u7BA1\u7406\u5458\u53EF\u89C1\u3002"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"QUITAR PASE Y SECTORES (PRUEBAS)":["REMOVE PASS AND SECTORS (TESTING)","\u79FB\u9664\u901A\u884C\u8BC1\u548C\u661F\u533A\uFF08\u6D4B\u8BD5\uFF09"],"Pase y sectores quitados":["Pass and sectors removed","\u5DF2\u79FB\u9664\u901A\u884C\u8BC1\u548C\u661F\u533A"],"ESTAD\xCDSTICAS DE USO":["USAGE STATISTICS","\u4F7F\u7528\u7EDF\u8BA1"],"Tiempo de juego an\xF3nimo por d\xEDa y modo, y la pantalla de valoraci\xF3n. Afecta a todos los jugadores.":["Anonymous play time per day and mode, plus the rating screen. Affects all players.","\u6309\u5929\u548C\u6A21\u5F0F\u7684\u533F\u540D\u6E38\u620F\u65F6\u95F4\uFF0C\u4EE5\u53CA\u8BC4\u5206\u9875\u9762\u3002\u5F71\u54CD\u6240\u6709\u73A9\u5BB6\u3002"],"ACTIVADAS \xB7 TOCA PARA DESACTIVAR":["ON \xB7 TAP TO TURN OFF","\u5DF2\u5F00\u542F \xB7 \u70B9\u51FB\u5173\u95ED"],"DESACTIVADAS \xB7 TOCA PARA ACTIVAR":["OFF \xB7 TAP TO TURN ON","\u5DF2\u5173\u95ED \xB7 \u70B9\u51FB\u5F00\u542F"],"SERVIDOR DE R\xC9CORDS":["RECORDS SERVER","\u7EAA\u5F55\u670D\u52A1\u5668"],"CAMBIAR SERVIDOR":["CHANGE SERVER","\u66F4\u6362\u670D\u52A1\u5668"],"Clave guardada en este dispositivo: {0}":["Key saved on this device: {0}","\u672C\u8BBE\u5907\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF1A{0}"],"SALIR DEL MODO ADMINISTRADOR":["LEAVE ADMIN MODE","\u9000\u51FA\u7BA1\u7406\u5458\u6A21\u5F0F"],"COMPRA SIMULADA":["SIMULATED PURCHASE","\u6A21\u62DF\u8D2D\u4E70"],"cristales c\xF3smicos":["cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Modo administrador: no se realizar\xE1 ning\xFAn cargo. As\xED es como lo ver\xE1 el jugador al comprar.":["Admin mode: you will not be charged. This is how players will see it when buying.","\u7BA1\u7406\u5458\u6A21\u5F0F\uFF1A\u4E0D\u4F1A\u6263\u8D39\u3002\u73A9\u5BB6\u8D2D\u4E70\u65F6\u5C06\u770B\u5230\u8FD9\u6837\u7684\u754C\u9762\u3002"],COMPRAR:["BUY","\u8D2D\u4E70"],"Procesando el pago\u2026":["Processing payment\u2026","\u6B63\u5728\u5904\u7406\u4ED8\u6B3E\u2026"],"Compra completada":["Purchase complete","\u8D2D\u4E70\u5B8C\u6210"],ACEPTAR:["OK","\u786E\u5B9A"],"Administrador: toca un precio para probar la compra simulada":["Admin: tap a price to try the simulated purchase","\u7BA1\u7406\u5458\uFF1A\u70B9\u51FB\u4EF7\u683C\u8BD5\u7528\u6A21\u62DF\u8D2D\u4E70"],"Gratis \xB7 cada nave guarda la suya: {0}":["Free \xB7 each ship keeps its own: {0}","\u514D\u8D39 \xB7 \u6BCF\u8258\u98DE\u8239\u5404\u81EA\u4FDD\u5B58\uFF1A{0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0}":["YOUR ARTIFACT NOW \xB7 RANK {0}","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS":["YOUR ARTIFACT NOW \xB7 RANK {0} \xB7 {1}-DAY STREAK","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0} \xB7 \u8FDE\u7EED {1} \u5929"],RANGO:["RANK","\u519B\u8854"],NOMBRE:["NAME","\u540D\u79F0"],ARTEFACTO:["ARTIFACT","\u795E\u5668"],"% = probabilidad de artefacto \xE9pico o mejor":["% = chance of an epic or better artifact","% = \u83B7\u5F97\u53F2\u8BD7\u6216\u66F4\u9AD8\u54C1\u8D28\u795E\u5668\u7684\u6982\u7387"],Asteroides:["Asteroids","\u5C0F\u884C\u661F"],Escuadrones:["Squadrons","\u4E2D\u961F"],Cometas:["Comets","\u5F57\u661F"],"Minas cazadoras":["Hunter mines","\u8FFD\u8E2A\u5730\u96F7"],"Cementerio de naves":["Ship graveyard","\u98DE\u8239\u5893\u5730"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Centinela estelar":["Star sentinel","\u661F\u9645\u54E8\u5175"],"Drones kamikaze":["Kamikaze drones","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"Cometa gigante":["Giant comet","\u5DE8\u578B\u5F57\u661F"],Medusas:["Jellyfish","\u6C34\u6BCD"],Torretas:["Turrets","\u70AE\u5854"],"Agujero negro errante":["Wandering black hole","\u6E38\u8361\u9ED1\u6D1E"],"Nave nodriza":["Mothership","\u6BCD\u8230"],"Lluvia de estrellas":["Star shower","\u661F\u661F\u96E8"],"Contenedor de carga":["Cargo container","\u8D27\u67DC"],"\xA1TIT\xC1N {0}!":["TITAN {0}!","\u6CF0\u5766 {0}\uFF01"],"TIT\xC1N {0}":["TITAN {0}","\u6CF0\u5766 {0}"],"\xA1TIT\xC1N DERROTADO!":["TITAN DEFEATED!","\u6CF0\u5766\u5DF2\u51FB\u8D25\uFF01"],"El Tit\xE1n se retira":["The Titan withdraws","\u6CF0\u5766\u64A4\u9000\u4E86"],"\xA1COMETA GIGANTE!":["GIANT COMET!","\u5DE8\u578B\u5F57\u661F\uFF01"],"\xA1NAVE NODRIZA!":["MOTHERSHIP!","\u6BCD\u8230\uFF01"],"\xA1NAVE NODRIZA DESTRUIDA!":["MOTHERSHIP DESTROYED!","\u6BCD\u8230\u5DF2\u6467\u6BC1\uFF01"],"\xA1CONTENEDOR DE CARGA!":["CARGO CONTAINER!","\u8D27\u67DC\uFF01"],"\xA1PREMIOS!":["REWARDS!","\u5956\u52B1\uFF01"],"un contenedor":["a container","\u8D27\u67DC"],"unos restos de nave":["ship wreckage","\u98DE\u8239\u6B8B\u9AB8"],"un cometa gigante":["a giant comet","\u5DE8\u578B\u5F57\u661F"],"una medusa":["a jellyfish","\u6C34\u6BCD"],"\xA1CENTINELA ESTELAR!":["STAR SENTINEL!","\u661F\u9645\u54E8\u5175\uFF01"],"\xA1CENTINELA DESTRUIDO!":["SENTINEL DESTROYED!","\u54E8\u5175\u5DF2\u6467\u6BC1\uFF01"],"un proyectil de artiller\xEDa":["an artillery shell","\u70AE\u5F39"],"Centinelas estelares":["Star Sentinels","\u661F\u9645\u54E8\u5175"],"Esquiva la artiller\xEDa de los centinelas: {0} s":["Dodge the sentinels' artillery: {0} s","\u8EB2\u907F\u54E8\u5175\u7684\u70AE\u51FB {0} \u79D2"],centinelas:["sentinels","\u54E8\u5175"],"\xA1TORMENTA!":["STORM!","\u98CE\u66B4\uFF01"],iones:["ions","\u79BB\u5B50"],"Ca\xF1ones de iones":["Ion Cannons","\u79BB\u5B50\u70AE"],"Esquiva las esferas de iones: {0} s":["Dodge the ion spheres: {0} s","\u8EB2\u907F\u79BB\u5B50\u7403 {0} \u79D2"],"una esfera de iones":["an ion sphere","\u79BB\u5B50\u7403"],"Supera el nivel {0} para desbloquearlo":["Beat level {0} to unlock it","\u901A\u8FC7\u7B2C {0} \u5173\u540E\u89E3\u9501"],"\xA1ARMA OCULTA!":["HIDDEN WEAPON!","\u9690\u85CF\u6B66\u5668\uFF01"],"\xA1Dispara al ojo!":["Shoot the eye!","\u5C04\u51FB\u90A3\u53EA\u773C\u775B\uFF01"],"\xA1RAYOS!":["LIGHTNING!","\u95EA\u7535\uFF01"],"\xA1BLINDADO!":["ARMORED!","\u5DF2\u95ED\u5408\uFF01"],"\xA1PUNTO D\xC9BIL!":["WEAK SPOT!","\u5F31\u70B9\uFF01"],"\xA1MEGAMETEORITO!":["MEGA METEOR!","\u5DE8\u578B\u9668\u77F3\uFF01"],"\xA1ESCUADR\xD3N ALIEN\xCDGENA!":["ALIEN SQUADRON!","\u5916\u661F\u4E2D\u961F\uFF01"],"Sube la dificultad":["Difficulty rises","\u96BE\u5EA6\u63D0\u5347"],"LIBRE \xB7 NIVEL {0} \xB7 {1}":["ENDLESS \xB7 LEVEL {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u7EA7 \xB7 {1}"],"Nivel {0} \xB7 {1} s":["Level {0} \xB7 {1} s","\u7B2C {0} \u7EA7 \xB7 {1} \u79D2"],VIENTO:["WIND","\u98CE"],"BOMBARDEROS {0}/{1} \xB7 {2} s":["BOMBERS {0}/{1} \xB7 {2} s","\u8F70\u70B8\u673A {0}/{1} \xB7 {2} \u79D2"],"TORRETAS {0}/{1} \xB7 {2} s":["TURRETS {0}/{1} \xB7 {2} s","\u70AE\u5854 {0}/{1} \xB7 {2} \u79D2"],"BOMBARDEROS {0}/{1}":["BOMBERS {0}/{1}","\u8F70\u70B8\u673A {0}/{1}"],"TORRETAS {0}/{1}":["TURRETS {0}/{1}","\u70AE\u5854 {0}/{1}"],"DRONES {0}/{1}":["DRONES {0}/{1}","\u65E0\u4EBA\u673A {0}/{1}"],"ESTRELLAS {0}/{1}":["STARS {0}/{1}","\u661F\u661F {0}/{1}"],"Te faltaron {0} estrellas":["You were {0} stars short","\u8FD8\u5DEE {0} \u9897\u661F\u661F"],"MODO ADMINISTRADOR \xB7 todos los niveles abiertos":["ADMIN MODE \xB7 all levels unlocked","\u7BA1\u7406\u5458\u6A21\u5F0F \xB7 \u6240\u6709\u5173\u5361\u5DF2\u5F00\u653E"],"AVENTURA 3D":["3D ADVENTURE","3D \u5192\u9669"],"Lluvia de meteoritos":["Meteor Shower","\u6D41\u661F\u96E8"],"Red de l\xE1seres":["Laser Grid","\u6FC0\u5149\u7F51"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Cosecha estelar":["Star Harvest","\u661F\u8FB0\u6536\u96C6"],"Enjambre kamikaze":["Kamikaze Swarm","\u81EA\u6740\u5F0F\u8702\u7FA4"],"Tormenta magn\xE9tica":["Magnetic Storm","\u78C1\u66B4"],"Pozo gravitatorio":["Gravity Well","\u5F15\u529B\u4E95"],"Estaci\xF3n artillera":["Gun Station","\u70AE\u53F0\u7AD9"],"Sobrevive a la lluvia: {0} s":["Survive the shower: {0} s","\u5728\u6D41\u661F\u96E8\u4E2D\u575A\u6301 {0} \u79D2"],"Esquiva los l\xE1seres: {0} s":["Dodge the lasers: {0} s","\u8EB2\u907F\u6FC0\u5149 {0} \u79D2"],"Derriba {0} bombarderos en {1} s":["Shoot down {0} bombers in {1} s","{1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u8F70\u70B8\u673A"],"Recoge {0} estrellas":["Collect {0} stars","\u6536\u96C6 {0} \u9897\u661F\u661F"],"Derriba {0} drones":["Shoot down {0} drones","\u51FB\u843D {0} \u67B6\u65E0\u4EBA\u673A"],"Aguanta el viento: {0} s":["Hold out against the wind: {0} s","\u9876\u4F4F\u72C2\u98CE {0} \u79D2"],"Recoge {0} celdas junto al agujero negro":["Collect {0} cells next to the black hole","\u5728\u9ED1\u6D1E\u65C1\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u5757"],"Destruye {0} torretas en {1} s":["Destroy {0} turrets in {1} s","{1} \u79D2\u5185\u6467\u6BC1 {0} \u5EA7\u70AE\u5854"],"Derrota al Tit\xE1n ar\xE1cnido":["Defeat the arachnid Titan","\u51FB\u8D25\u86DB\u5F62\u6CF0\u5766"],"Derrota a la serpiente colosal":["Defeat the colossal serpent","\u51FB\u8D25\u5DE8\u86C7"],"Derrota a la medusa estelar":["Defeat the star jellyfish","\u51FB\u8D25\u661F\u9645\u6C34\u6BCD"],"Derrota al ojo colosal":["Defeat the colossal eye","\u51FB\u8D25\u5DE8\u773C"],l\u00E1seres:["lasers","\u6FC0\u5149"],bombas:["bombs","\u70B8\u5F39"],viento:["wind","\u98CE"],niebla:["fog","\u8FF7\u96FE"],"una bomba gal\xE1ctica":["a galactic bomb","\u94F6\u6CB3\u70B8\u5F39"],"un dron kamikaze":["a kamikaze drone","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"el agujero negro":["the black hole","\u9ED1\u6D1E"],"una cr\xEDa de medusa":["a baby jellyfish","\u5C0F\u6C34\u6BCD"],"una p\xFAa del Tit\xE1n":["the Titan's spike","\u6CF0\u5766\u7684\u5C16\u523A"],"el \xE1cido del Tit\xE1n":["the Titan's acid","\u6CF0\u5766\u7684\u9178\u6DB2"],"el fuego del Tit\xE1n":["the Titan's fire","\u6CF0\u5766\u7684\u706B\u7130"],"una descarga el\xE9ctrica":["an electric discharge","\u7535\u51FB"],"el ojo del vac\xEDo":["the void eye","\u865A\u7A7A\u4E4B\u773C"],"un disparo enemigo":["an enemy shot","\u654C\u4EBA\u7684\u5B50\u5F39"],AVENTURA:["ADVENTURE","\u5192\u9669"],LIBRE:["ENDLESS","\u65E0\u5C3D"],"MODO LIBRE 3D":["3D ENDLESS MODE","3D \u65E0\u5C3D\u6A21\u5F0F"],"MODO LIBRE":["ENDLESS MODE","\u65E0\u5C3D\u6A21\u5F0F"],"Partida sin fin y gratis":["Endless and free","\u65E0\u5C3D\u4E14\u514D\u8D39"],"Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026":["Every 25 s the challenge changes: asteroids, rings, mines, fighters, comets, nebula\u2026","\u6BCF 25 \u79D2\u66F4\u6362\u6311\u6218\uFF1A\u5C0F\u884C\u661F\u3001\u5706\u73AF\u3001\u5730\u96F7\u3001\u6218\u673A\u3001\u5F57\u661F\u3001\u661F\u4E91\u2026\u2026"],"La dificultad sube en cada fase":["Difficulty rises each phase","\u6BCF\u4E2A\u9636\u6BB5\u96BE\u5EA6\u63D0\u5347"],"Cr\xE9ditos y experiencia seg\xFAn tus puntos":["Credits and experience based on your score","\u6309\u5F97\u5206\u83B7\u5F97\u4FE1\u7528\u70B9\u548C\u7ECF\u9A8C"],"R\xE9cord: {0}":["Best: {0}","\u7EAA\u5F55\uFF1A{0}"],JUGAR:["PLAY","\u5F00\u59CB"],"NIVELES {0}-{1} \xB7 {2}":["LEVELS {0}-{1} \xB7 {2}","\u7B2C {0}-{1} \u5173 \xB7 {2}"],"\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}":["\u{1F512} SECTOR {0} \xB7 LEVELS {1}-{2}","\u{1F512} \u7B2C {0} \u533A \xB7 \u7B2C {1}-{2} \u5173"],"DESBLOQUEAR \xB7 {0} \u25C7":["UNLOCK \xB7 {0} \u25C7","\u89E3\u9501 \xB7 {0} \u25C7"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"PASE GAL\xC1CTICO \xB7 {0}":["GALACTIC PASS \xB7 {0}","\u94F6\u6CB3\u901A\u884C\u8BC1 \xB7 {0}"],"Disponible pr\xF3ximamente en Google Play":["Coming soon on Google Play","\u5373\u5C06\u767B\u9646 Google Play"],"Abre los 90 niveles de una vez":["Unlocks all 90 levels at once","\u4E00\u6B21\u89E3\u9501\u5168\u90E8 90 \u5173"],"Desbloquea el sector {0}":["Unlock sector {0}","\u89E3\u9501\u7B2C {0} \u533A"],"{0} cristales o Pase Gal\xE1ctico ({1})":["{0} crystals or Galactic Pass ({1})","{0} \u9897\u6C34\u6676\u6216\u94F6\u6CB3\u901A\u884C\u8BC1\uFF08{1}\uFF09"],"VER SECTOR":["SEE SECTOR","\u67E5\u770B\u661F\u533A"],"PARTIDA TERMINADA":["GAME OVER","\u6E38\u620F\u7ED3\u675F"],"Fase {0} \xB7 {1} s":["Phase {0} \xB7 {1} s","\u7B2C {0} \u9636\u6BB5 \xB7 {1} \u79D2"],"\xA1NUEVO R\xC9CORD!":["NEW RECORD!","\u65B0\u7EAA\u5F55\uFF01"],"OTRA VEZ":["AGAIN","\u518D\u6765"],"FASE {0}":["PHASE {0}","\u7B2C {0} \u9636\u6BB5"],"LIBRE \xB7 FASE {0} \xB7 {1}":["ENDLESS \xB7 PHASE {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u9636\u6BB5 \xB7 {1}"],"Aguanta todo lo que puedas":["Last as long as you can","\u5C3D\u91CF\u575A\u6301"],"PASE GAL\xC1CTICO: activo":["GALACTIC PASS: active","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A\u5DF2\u6FC0\u6D3B"],"Pase Gal\xE1ctico: niveles 3D 11-100":["Galactic Pass: 3D levels 11-100","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A3D \u7B2C 11-100 \u5173"],"\xD7{0} \xB7 se abren todos a la vez":["\xD7{0} \xB7 all open at once","\xD7{0} \xB7 \u4E00\u6B21\u5168\u90E8\u6253\u5F00"],"Listo para abrir":["Ready to open","\u53EF\u4EE5\u6253\u5F00"],"Toca el artefacto para abrirlos":["Tap the artifact to open them","\u70B9\u51FB\u795E\u5668\u5168\u90E8\u6253\u5F00"],"{0} artefactos abiertos \xB7 mejor rareza":["{0} artifacts opened \xB7 best rarity","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"+{0} carga de energ\xEDa":["+{0} energy charge","+{0} \u80FD\u91CF"],"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y cr\xE9ditos":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y Titanes distintos":["New scenery, enemies and Titans","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u6CF0\u5766"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},G=n=>yi&&pm[n]?pm[n][yi-1]:n,ue=(n,...e)=>G(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),Xc="ui-monospace,Menlo,Consolas,monospace",Nt=null;function Om(){if(!Nt)try{Nt=new(window.AudioContext||window.webkitAudioContext)}catch{}Nt&&Nt.state==="suspended"&&Nt.resume()}function Mt(n,e,t,i,r){if(!Nt)return;let s=Nt.currentTime,a=Nt.createOscillator(),o=Nt.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(Nt.destination),a.start(s),a.stop(s+e)}function Um(n){if(!Nt)return;let e=Nt.currentTime,t=[[180,70,.55,700,26],[900,240,.42,2600,34],[140,55,.6,900,40],[420,160,.5,1500,18],[90,45,.75,420,22]][n|0]||[180,70,.55,700,26],i=t[2],r=Nt.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t[0],e),r.frequency.exponentialRampToValueAtTime(t[1],e+i);let s=Nt.createOscillator(),a=Nt.createGain();s.frequency.value=t[4],a.gain.value=t[0]*.18,s.connect(a),a.connect(r.frequency);let o=Nt.sampleRate*i|0,l=Nt.createBuffer(1,o,Nt.sampleRate),u=l.getChannelData(0);for(let m=0;m<o;m++)u[m]=Math.random()*2-1;let f=Nt.createBufferSource();f.buffer=l;let c=Nt.createGain();c.gain.value=.55;let h=Nt.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(t[3],e),h.frequency.exponentialRampToValueAtTime(t[3]*.4,e+i),h.Q.value=5;let d=Nt.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(.15,e+.05),d.gain.exponentialRampToValueAtTime(1e-4,e+i),r.connect(h),f.connect(c),c.connect(h),h.connect(d),d.connect(Nt.destination),r.start(e),s.start(e),f.start(e),r.stop(e+i),s.stop(e+i),f.stop(e+i)}function Bn(n){if(!Nt)return;let e=Nt.currentTime,t=Nt.sampleRate*.35|0,i=Nt.createBuffer(1,t,Nt.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=Nt.createBufferSource(),a=Nt.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(Nt.destination),s.start(e)}var Oc=1,Pe=()=>(Oc=Oc*16807%2147483647,(Oc-1)/2147483646),w=(n,e)=>n+(e-n)*Pe(),Oe=(n,e,t)=>n<e?e:n>t?t:n,U={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},Z=11,xn=12,Cr=22,Re=150,nM=-3,iM=40,No=-2.6,be=-19,Ne=2.1,$s=0,mm=0,ff=0,Or=Vn.get("h3d_comfort",!1),Lo=1,qc=document.getElementById("g"),_s,Tt,ei,Pr,Yc,Zi,Fm,sf,ct=new O;function Zs(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Oo(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,u=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),h=(d,m,v)=>d+(m-d)*v;return h(h(h(Zs(i,r,s),Zs(i+1,r,s),u),h(Zs(i,r+1,s),Zs(i+1,r+1,s),u),f),h(h(Zs(i,r,s+1),Zs(i+1,r,s+1),u),h(Zs(i,r+1,s+1),Zs(i+1,r+1,s+1),u),f),c)}function zr(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*Oo(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function Cs(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new rc(r);return i!==!1&&(s.colorSpace=pn),s.anisotropy=4,s}function sM(){return Cs(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function rM(){return Cs(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function zm(n){let e=n||ko[0],t=e.seed||0;return Cs(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let u=l/s*Math.PI,f=Math.cos(u),c=Math.sin(u);for(let h=0;h<r;h++){let d=h/r*Math.PI*2,m=c*Math.cos(d)*2.2,v=c*Math.sin(d)*2.2,y=f*2.2,p=zr(m+3+t,y,v,4),_=zr(m*1.7-5,y*1.7+2+t,v*1.7,3),x=Math.exp(-Math.pow(f*2.4+(p-.5)*1.6,2)),M=Math.max(0,p-.42)*2.4*(.35+x),L=Math.max(0,_-.5)*2*x,R=(l*r+h)*4;for(let D=0;D<3;D++)o[R+D]=Math.min(255,e.bg[D]+e.ca[D]*M+e.cb[D]*L+e.bg[D]*x*1.5);o[R+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let u=Math.random()*r,f=Math.random()*s,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(u,f,c,0,7),i.fill()}})}function rf(n,e){return Cs(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Bm(n){let e=n||ko[0],t=e.p0,i=e.p1;return Cs(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let u=0;u<a;u++)for(let f=0;f<s;f++){let c=f/s*8,h=u/a*4,d=zr(c,h*3.2+zr(c*.5,h,1,3)*2.5,1.7,5),m=(u*s+f)*4;for(let v=0;v<3;v++)l[m+v]=t[v]+(i[v]-t[v])*Math.min(1,d*1.25);l[m+3]=255}r.putImageData(o,0,0)})}function aM(){return Cs(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=zr(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),u=(s*e+a)*4;r[u]=30+200*l,r[u+1]=120+135*l,r[u+2]=40+80*l,r[u+3]=255}n.putImageData(i,0,0)})}var ko=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],Zc={},Go=-1,df,Uc,pf,Hm,Pn={};function oM(){let n=Cs(512,8,(m,v,y)=>{for(let p=0;p<v;p++){let _=Oo(p/9,1,1)*.7+Oo(p/40,2,2)*.5,x=p<30||p>v-20?0:_*.85;m.fillStyle=`rgba(255,${200+_*40|0},${150+_*60|0},${x})`,m.fillRect(p,0,1,y)}}),e=new vs(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let m=0;m<t.count;m++){let v=Math.hypot(i.getX(m),i.getY(m));t.setXY(m,(v-330)/290,.5)}let r=new k(e,new Xe({map:n,transparent:!0,side:mn,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),Pn.rings=r;let s=new rt,a=new nt({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new k(new Yt(120,14,16,64),a));for(let m=0;m<4;m++){let v=new k(new yn(5,5,240,10),a);v.rotation.z=m*Math.PI/4,s.add(v)}s.add(new k(new tt(34,32,16),a));for(let m=0;m<24;m++){let v=m/24*Math.PI*2,y=new k(new tt(3.5,8,6),new Xe({color:je(m%3?10479871:16765562,3),toneMapped:!1,fog:!1}));y.position.set(Math.cos(v)*134,Math.sin(v)*134,0),s.add(y)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),Pn.station=s;let o=new rt;o.add(new k(new tt(110,48,24),new Xe({color:0,fog:!1})));let l=Cs(512,8,(m,v,y)=>{for(let p=0;p<v;p++){let _=p/v,x=.6+.4*Oo(p/7,3,3),M=Math.pow(1-_,1.6)*x*(_<.03?_/.03:1);m.fillStyle=`rgba(255,${170+85*(1-_)|0},${90+140*(1-_)|0},${M})`,m.fillRect(p,0,1,y)}}),u=new vs(125,420,160,1),f=u.attributes.uv,c=u.attributes.position;for(let m=0;m<f.count;m++){let v=Math.hypot(c.getX(m),c.getY(m));f.setXY(m,(v-125)/295,.5)}let h=new k(u,new Xe({map:l,color:je(16777215,1.6),transparent:!0,side:mn,blending:Jn,depthWrite:!1,fog:!1,toneMapped:!1}));h.rotation.set(-1.3,0,.2),o.add(h),o.userData.disk=h;let d=It(16756848,700,.35);d.material.fog=!1,o.add(d),o.position.set(-260,210,-1150),Pn.blackhole=o;for(let m in Pn)Pn[m].visible=!1,Tt.add(Pn[m])}function gm(n){if(!Nf||n===Go)return;Go=n;let e=ko[n],t=Zc[n]||(Zc[n]={sky:zm(e),planet:e.planetR?Bm(e):null});tr.material.map=t.sky,tr.material.needsUpdate=!0,Tt.fog.color.set(e.fog),df.color.set(e.hemi),Uc.color.set(e.sun),nr.visible=e.sunSize>0,nr.material.color=je(e.sun,2),nr.scale.set(e.sunSize,e.sunSize,1),Pi.visible=e.planetR>0,e.planetR&&(pf.material.map=t.planet,pf.material.needsUpdate=!0,Pi.scale.setScalar(e.planetR),Pi.position.set(...e.planetPos),Hm.material.color=je(e.atm,2));for(let i in Pn)Pn[i].visible=e.extra===i;e.extra==="rings"&&(Pn.rings.position.copy(Pi.position),Pn.rings.scale.setScalar(e.planetR))}var W={},je=(n,e)=>new Ge(n).multiplyScalar(e);function lM(){let n=rf("#c9d2de","rgba(40,50,70,.55)"),e=rf("#3a4152","rgba(0,0,0,.6)"),t=rf("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=Mr,W.hull=new nt({color:16777215,map:n,metalness:.78,roughness:.3}),W.hullDark=new nt({color:16777215,map:e,metalness:.85,roughness:.38}),W.wing=new nt({color:15265526,map:n,metalness:.75,roughness:.32,side:mn}),W.glass=new Gi({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),W.enemy=new nt({color:16777215,map:t,metalness:.8,roughness:.35}),W.elite=new nt({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),W.raptor=new nt({color:13818084,map:n,metalness:.75,roughness:.3}),W.raptorDark=new nt({color:5923444,map:e,metalness:.85,roughness:.35}),W.raptorRed=new nt({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),W.redGlass=new Gi({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),W.eliteGlass=new Gi({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),W.purpleGlow=new Xe({color:je(11824127,3),toneMapped:!1}),W.engineGlow=new Xe({color:je(16747066,2),toneMapped:!1}),W.enemyWing=new nt({color:9081510,map:e,metalness:.85,roughness:.4,side:mn}),W.cyan=new Xe({color:je(2289919,3),toneMapped:!1}),W.mag=new Xe({color:je(16722902,3),toneMapped:!1}),W.nozzle=new Xe({color:je(16734936,1.1),toneMapped:!1}),W.red=new Xe({color:je(16724804,4),toneMapped:!1}),W.orange=new Xe({color:je(16747050,3.5),toneMapped:!1}),W.green=new Xe({color:je(3800968,3),toneMapped:!1}),W.yellow=new Xe({color:je(16769354,3),toneMapped:!1}),W.white=new Xe({color:je(16777215,3),toneMapped:!1}),W.gold=new nt({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),W.rock=new nt({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),W.lava=new nt({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),W.gate=new nt({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),W.wall=new nt({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:mn}),W.wall.map.wrapS=W.wall.map.wrapT=Mr,W.wall.map.repeat.set(1,18),W.wall.map.needsUpdate=!0,W.blob=new Gi({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:aM(),emissiveIntensity:.55,sheen:.5,sheenColor:new Ge(10158020)}),W.tentacle=new Gi({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),W.tentacleHot=new Gi({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),W.eye=new nt({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),W.pupil=new nt({color:328965,roughness:.1,metalness:.3}),W.core=new nt({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),W.ringFx=new Xe({color:je(16777215,1.5),transparent:!0,opacity:.5,blending:Jn,depthWrite:!1,toneMapped:!1,side:mn})}function It(n,e,t){let i=new ic(new yo({map:Fm,color:je(n,2),transparent:!0,opacity:t==null?1:t,blending:Jn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var fi={};function cM(){if(fi.hull)return fi;let n=new xs;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),fi.hull=new Xs(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new xs;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),fi.spine=new Xs(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new xs;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),fi.fin=new Xs(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),fi.canopy=new tt(.3,20,12),fi.engine=new yn(.22,.27,1.1,16),fi.nozzle=new yn(.19,.19,.05,16),fi.gun=new yn(.05,.06,1,8),fi.edge=new qt(1,.035,.06),fi.halo=new Yt(2.1,.06,8,64),fi}var mf=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function hM(n){let e="fm"+n;if(W[e])return W[e];let t=mf[n];return W[e]={hull:t.hull?new nt({color:t.hull,roughness:.45,metalness:.7}):W.raptor,acc:new Xe({color:je(t.hull?t.acc:16724804,.95),toneMapped:!1})}}function uM(n,e){e=n?0:(e|0)%mf.length;let t=mf[e],i=hM(e);W.eliteAcc=W.eliteAcc||new Xe({color:je(11824127,1),toneMapped:!1});let r=cM(),s=new rt,a=n?W.eliteAcc:i.acc,o=n?W.elite:i.hull,l=new k(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let u=new k(r.spine,n?W.raptorDark:W.raptorRed);u.rotation.x=Math.PI/2,u.position.y=.38,s.add(u);let f=new k(r.canopy,n?W.eliteGlass:W.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let h of[1,-1]){let d=[.5*h,.7],m=[2.75*h,-.65],v=m[0]-d[0],y=m[1]-d[1],p=Math.hypot(v,y),_=new k(r.edge,a);_.scale.x=p,_.position.set((d[0]+m[0])/2,.14,(d[1]+m[1])/2),_.rotation.y=-Math.atan2(y,v),s.add(_);let x=new k(r.fin,W.raptorDark);x.rotation.set(0,Math.PI/2,h*.38),x.position.set(.62*h,.3,-.6),s.add(x);let M=new k(r.engine,W.raptorDark);M.rotation.x=Math.PI/2,M.position.set(.55*h,.05,-1.45),s.add(M);let L=new k(r.nozzle,W.engineGlow);L.rotation.x=Math.PI/2,L.position.set(.55*h,.05,-2.01),s.add(L);let R=It(n?11824127:16742954,.9,.35);R.position.set(.55*h,.05,-2.3),s.add(R);let D=new k(r.gun,W.raptorDark);D.rotation.x=Math.PI/2,D.position.set(2.78*h,.1,-.55),s.add(D);let V=new k(fi.canopy,a);V.scale.setScalar(.22),V.position.set(2.78*h,.1,-.03),s.add(V)}if(n){W.haloDim=W.haloDim||new Xe({color:je(11824127,.8),toneMapped:!1,transparent:!0,opacity:.55});let h=new k(r.halo,W.haloDim);h.rotation.x=Math.PI/2,s.add(h),s.userData.halo=h}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let h=s.clone();h.rotation.z=Math.PI,h.scale.set(.85,.85,.85),s.add(h)}if(t.ring){let h=new k(Fe("fring",()=>new Yt(2.4,.1,8,40)),i.hull||W.raptorDark);h.position.z=-.3,s.add(h)}if(t.fwd&&s.children.forEach(h=>{Math.abs(h.position.x)>1&&(h.position.z=-h.position.z*.6+.6)}),t.twin){let h=s.clone();h.scale.set(.7,.7,.7),h.position.x=2.2;let d=h.clone();d.position.x=-2.2,s.add(h,d)}if(t.saucer){let h=new k(Fe("fsauc",()=>new tt(2.2,20,10)),o);h.scale.set(1,.28,1),s.add(h);let d=new k(Fe("fdome",()=>new tt(.8,14,8)),a);d.position.y=.55,d.scale.set(1,.5,1),s.add(d)}if(t.arrow){let h=new k(Fe("farrow",()=>new Kn(1.6,4.4,4)),o);h.rotation.x=Math.PI/2,h.position.z=.6,s.add(h)}if(t.droop&&s.children.forEach(h=>{Math.abs(h.position.x)>1.2&&(h.position.y-=.45)}),t.heavy)for(let h of[1,-1]){let d=new k(Fe("fpod",()=>new qt(.8,.8,2.6)),o);d.position.set(h*1.6,-.2,-.5),s.add(d);let m=new k(Fe("fpodl",()=>new qt(.1,.1,2)),a);m.position.set(h*1.6,.25,-.5),s.add(m)}}let c=new rt;return c.add(s),c.userData.inner=s,c}var gf=[];function fM(){for(let n=0;n<6;n++){let e=new ii(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=nf(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){ct.fromBufferAttribute(t,s).normalize();let a=zr(ct.x*1.6+r,ct.y*1.6,ct.z*1.6,4),o=Oo(ct.x*5+r,ct.y*5,ct.z*5),l=Math.max(0,.62-zr(ct.x*2.4-r,ct.y*2.4,ct.z*2.4,2))*.5,u=.78+.55*a-l*.5+o*.05;t.setXYZ(s,ct.x*u*(n%2?1.15:1),ct.y*u*.9,ct.z*u);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Vt(i,3)),e.computeVertexNormals(),gf.push(e)}}function dM(n){let e=new rt;e.add(new k(new Yt(n,.2,16,72),W.gold));let t=new k(new Yt(n-.28,.045,8,72),W.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new k(new qt(.5,.5,.5),W.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new k(new tt(.12,8,6),W.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=It(16767050,n*3.2,.25);return e.add(i),e}function pM(n){let e=WM[n||"shield"],t="pk_"+(n||"shield");W[t]=W[t]||new nt({color:e,emissive:e,emissiveIntensity:.32,metalness:.3,roughness:.35}),W[t+"r"]=W[t+"r"]||new Xe({color:je(e,.85),toneMapped:!1});let i=new rt,r;if(n==="cred"){r=new k(Fe("pkcoin",()=>new yn(.8,.8,.2,24)),W[t]),r.rotation.x=Math.PI/2;let a=new k(Fe("pkcoin2",()=>new yn(.5,.5,.24,24)),W[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new k(Fe("pkbomb",()=>new tt(.7,16,12)),W[t]);let a=new k(Fe("pkfuse",()=>new yn(.08,.08,.5,6)),W[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new k(Fe("pkclock",()=>new Yt(.6,.12,8,24)),W[t]);let a=new k(Fe("pkhand",()=>new qt(.08,.5,.08)),W[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new rt;for(let a of[-.45,0,.45]){let o=new k(Fe("pkbolt",()=>new ns(.12,.8,4,8)),W[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else n==="star"?r=new k(Fe("pkstar",()=>{let a=new xs;for(let l=0;l<10;l++){let u=l/10*Math.PI*2+Math.PI/2,f=l%2?.4:.95;l?a.lineTo(Math.cos(u)*f,Math.sin(u)*f):a.moveTo(Math.cos(u)*f,Math.sin(u)*f)}let o=new Xs(a,{depth:.25,bevelEnabled:!1});return o.center(),o}),W[t]):r=new k(new ki(.75,0),W[t]);i.add(r);let s=new k(Fe("pkring",()=>new Yt(1.25,.05,8,48)),W[t+"r"]);return i.add(s),i.add(It(e,2,.16)),i.userData.spin=[r,s],i}function mM(n){let e=new rt,t=n.gap,i=-Z-4,r=Z+4,s=-xn-4,a=xn+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let m of l){let v=m[2]-m[0],y=m[3]-m[1];if(v<.1||y<.1)continue;let p=new k(new qt(v,y,o),W.gate);p.position.set((m[0]+m[2])/2,-(m[1]+m[3])/2,0),e.add(p)}let u=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,h=-(t[1]+t[3])/2;for(let[m,v,y,p]of[[u,.12,c,h+f/2],[u,.12,c,h-f/2],[.12,f,c-u/2,h],[.12,f,c+u/2,h]]){let _=new k(new qt(Math.min(m,60),Math.min(v,60),o+.1),W.orange);_.position.set(y,p,0),e.add(_)}let d=new k(new ys(Math.min(u,40),Math.min(f,40)),new Xe({color:je(3800968,.6),transparent:!0,opacity:.06,blending:Jn,depthWrite:!1,toneMapped:!1}));return d.position.set(c,h,0),e.add(d),e}var si=null,Xi=null,Fc=null;function gM(){let n=new rt;Xi=new ii(8.5,4),Xi.deleteAttribute("uv"),Xi.deleteAttribute("normal"),Xi=nf(Xi);let e=Xi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)ct.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(ct.z,ct.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(ct.y)/Math.PI;Xi.setAttribute("uv",new Vt(t,2)),Fc=Float32Array.from(e.array),Xi.computeVertexNormals();let i=new k(Xi,W.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new k(new tt(1.5,24,16),W.eye);l.position.set(o*3,2,7.2),n.add(l);let u=new k(new tt(.7,16,12),W.pupil);u.position.set(o*3,2,8.4),u.scale.set(1,1.5,.5),n.add(u)}n.userData.pupils=n.children.filter(o=>o.material===W.pupil);let r=new k(new Yt(2.2,.35,10,40,Math.PI),W.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new rt;Tt.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let u=0;u<18;u++){let f=new k(new tt(1.1-u*.048,16,12),W.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}var di={};function yf(n,e,t,i,r){let s=new O().subVectors(e,n),a=s.length(),o=new k(new yn(i,t,a,7),r);return o.position.copy(n).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new O(0,1,0),s.normalize()),o}function xf(n,e,t,i,r){let s=new ba(n,e,t),a=new rt;a.add(new k(new pc(s,16,i,7,!1),r));let o=new k(new Kn(i,i*4,7),r),l=s.getTangent(1);return o.position.copy(t).addScaledVector(l,i*2),o.quaternion.setFromUnitVectors(new O(0,1,0),l),a.add(o),a}function ah(n){return{chit:new Gi({color:n,roughness:.42,metalness:.3,clearcoat:.55,clearcoatRoughness:.35,flatShading:!0,envMapIntensity:.15,emissive:0,side:mn}),dark:new nt({color:1183e3,roughness:.55,metalness:.35,flatShading:!0}),flesh:new nt({color:4853018,emissive:2752520,emissiveIntensity:.4,roughness:.7,side:mn}),bone:new nt({color:8220762,roughness:.6,metalness:.1,envMapIntensity:.2}),eye:new Xe({color:je(16720952,1.25),toneMapped:!1})}}function yM(n){let e=new rt,t=ah(n),i=new Xe({color:je(11553791,1.3),toneMapped:!1});e.scale.setScalar(1.15);let r=new k(new ii(6.4,1),t.chit);r.scale.set(1.15,.85,1.45),r.position.set(0,1.4,-9),e.add(r);for(let x=0;x<6;x++){let M=new k(new Kn(.75,3.6-x*.3,5),t.dark);M.position.set(0,6.4-x*.5,-4-x*2.3),M.rotation.x=-.55,e.add(M);for(let L of[-1,1]){let R=M.clone();R.scale.setScalar(.6),R.position.x=L*2.6,R.position.y-=1.2,R.rotation.z=-L*.5,e.add(R)}}let s=[];for(let x of[-1,1])for(let M=0;M<4;M++){let L=new rt;L.position.set(x*4.2,-.5,1.5-M*3.2),L.userData.s=x;let R=new O(x*(6.5+M*.4),6-M*.6,1.5-M*1.2),D=new O(x*(11+M*.6),-6.5,3.5-M*2.6);L.add(yf(new O,R,.75,.5,t.chit),yf(R,D,.5,.12,t.dark));let V=new k(new tt(.7,8,6),t.dark);V.position.copy(R),L.add(V),e.add(L),s.push(L)}let a=x=>{let M=new rt;M.position.set(0,0,-3);let L=new k(new tt(5.4,18,10,0,Math.PI*2,x?0:Math.PI/2,Math.PI/2),t.chit);return L.position.z=3,L.scale.set(1.2,.82,1.3),M.add(L),e.add(M),[M,L]},[o,l]=a(!0),[u,f]=a(!1),c=new k(new tt(4.5,16,10),t.flesh);c.scale.set(1.1,.7,1.1),e.add(c);let h=[[0,.5],[-.42,.38],[.42,.38],[-.75,.2],[.75,.2],[-.22,.72],[.22,.72]];for(let[x,M]of h){let L=new O(x,M,.85).normalize().multiplyScalar(5.35),R=new k(new tt(M>.6?.45:.62,10,8),t.eye);R.position.copy(L),l.add(R)}for(let x of[-1,1]){l.add(xf(new O(x*2.4,3.6,1),new O(x*5.2,7.5,-1),new O(x*4.2,9.5,-5.5),.5,t.bone));let M=xf(new O(x*2,-2,3.8),new O(x*3.4,-3.4,7),new O(x*.7,-4.6,8.6),.42,t.bone);M.userData.s=x,u.add(M)}let d=u.children.filter(x=>x.userData.s),m=new rt,v=new k(new tt(2,18,12),t.dark);m.add(v);let y=new k(new Yt(1.25,.3,8,28),i);y.position.z=1.75,m.add(y);let p=new k(new tt(.75,12,8),i);p.position.z=1.6,m.add(p);for(let x=0;x<3;x++){let M=x/3*Math.PI*2,L=new k(new yn(.28,.4,3.2,8),t.dark);L.rotation.x=Math.PI/2,L.position.set(Math.cos(M)*1.5,Math.sin(M)*1.5,2.2),m.add(L)}let _=It(11553791,7,0);return m.add(_),e.add(m),e.userData={upd(x,M){let L=x.openA||0,R=x.phase===3;o.rotation.x=-L*.8-Math.sin(M*2)*.03,u.rotation.x=L*.5+Math.sin(M*2)*.03,m.position.set(0,0,-.5+L*4),m.scale.setScalar(.35+L*.75),_.material.opacity=L*(.55+Math.sin(M*18)*.2),y.rotation.z=M*4,p.scale.setScalar(1+(x.open===1?Math.sin(M*30)*.3:0)),s.forEach((D,V)=>{D.rotation.z=D.userData.s*Math.sin(M*(R?4.5:2.6)+V*1.7)*.16,D.rotation.x=Math.sin(M*2+V)*.12}),d.forEach(D=>{D.rotation.y=D.userData.s*(Math.sin(M*7)*.2+.1)}),t.chit.emissive.setHex(R?3801104:0),t.chit.emissiveIntensity=R?.6+Math.sin(M*8)*.3:0,t.eye.color=je(R?16738858:16720952,1.1+Math.sin(M*6)*.15)}},e}function xM(n){let e=new rt,t=ah(n),i=new Xe({color:je(16747050,1.3),toneMapped:!1});e.scale.setScalar(1.6);let r=new k(new tt(3.3,16,12),t.chit);r.scale.set(1.05,.78,1.7),e.add(r);let s=new rt;s.position.set(0,-1.2,-2);let a=new k(new tt(2.8,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2),t.chit);a.scale.set(1,.7,1.8),a.position.z=2.5,s.add(a),e.add(s);let o=new k(new tt(1.5,12,8),i);o.position.set(0,-.8,3.4),e.add(o);for(let c of[-1,1]){let h=new k(new tt(.7,10,8),new Xe({color:je(16769354,1.2),toneMapped:!1}));h.position.set(c*1.9,1.3,3.2),h.scale.set(1,.55,1),e.add(h);for(let d=0;d<3;d++)e.add(xf(new O(c*1.5,2,-1-d*1.4),new O(c*(3+d),4+d*.5,-2.5-d*1.6),new O(c*(2.4+d*.8),5.5+d*.3,-5.5-d*1.8),.32,t.bone));for(let d=0;d<2;d++){let m=new k(new Kn(.22,1.3,6),t.bone);m.position.set(c*(.9+d*.7),-.9,5.2-d*.7),m.rotation.x=Math.PI,e.add(m)}}let l=new rt;Tt.add(l);let u=[];for(let c=0;c<18;c++){let h=3.6-c*.14,d=new k(new tt(h,12,9),c%2?t.chit:t.dark);d.scale.set(1,.85,1.1);let m=new k(new Kn(h*.3,h*1.2,5),t.bone);m.position.y=h*.95,d.add(m),l.add(d),u.push(d)}let f=new k(new Kn(.9,4,7),t.bone);return l.add(f),e.userData={body:l,upd(c,h){s.rotation.x=.15+(c.breath>0?.55:Math.sin(h*3)*.08),o.scale.setScalar(c.breath>0?1.3+Math.sin(h*30)*.2:.6),l.visible=e.visible;let d=c.trail||[];u.forEach((m,v)=>{let y=d[Math.min(d.length-1,(v+1)*4)]||[c.x,c.y,c.z],p=v+1;m.position.set(y[0]+Math.sin(h*1.6-v*.55)*p*.45,-y[1]-p*.3+Math.sin(h*2-v*.4)*.8,-(y[2]+5+p*2.7)),m.rotation.y=Math.sin(h*2-v*.4)*.3});{let m=d[Math.min(d.length-1,76)]||[c.x,c.y,c.z];f.position.set(m[0]+Math.sin(h*1.6-18*.55)*19*.45,-m[1]-19*.3,-(m[2]+5+19*2.7)),f.rotation.x=-Math.PI/2}t.chit.emissive.setHex(c.phase===3?4198400:0),t.chit.emissiveIntensity=c.phase===3?.5+Math.sin(h*8)*.25:0}},e}function vM(n){let e=new rt,t=ah(n),i=new nt({color:n,emissive:n,emissiveIntensity:.12,transparent:!0,opacity:.78,roughness:.25,metalness:.1,side:mn}),r=new k(new tt(7,26,14,0,Math.PI*2,0,Math.PI*.56),i);r.position.y=1,e.add(r);let s=new Xe({color:je(8386303,1.2),toneMapped:!1}),a=new k(new ii(3,1),new nt({color:16736208,emissive:12591242,emissiveIntensity:.45,roughness:.5,flatShading:!0}));a.position.y=2.6,e.add(a);let o=[];for(let f=0;f<16;f++){let c=f/16*Math.PI*2,h=new k(new tt(.38,8,6),s);h.position.set(Math.cos(c)*6.3,-1.2,Math.sin(c)*6.3),e.add(h),o.push(h)}let l=[],u=new nt({color:n,emissive:6953610,emissiveIntensity:.35,roughness:.4,transparent:!0,opacity:.9});for(let f=0;f<12;f++){let c=f/12*Math.PI*2,h=[];for(let d=0;d<14;d++){let m=new k(Fe("medT"+(d>>2),()=>new tt(.42-(d>>2)*.07,7,5)),u);e.add(m),h.push(m)}l.push({a:c,r:5.8,ch:h,thick:0})}for(let f=0;f<4;f++){let c=f/4*Math.PI*2+.4,h=[];for(let d=0;d<10;d++){let m=new k(Fe("medA"+(d>>2),()=>new tt(1-(d>>2)*.2,9,7)),t.flesh);e.add(m),h.push(m)}l.push({a:c,r:1.6,ch:h,thick:1})}return e.userData={upd(f,c){let h=Math.sin(c*(f.phase===3?5:2.8));r.scale.set(1-h*.06,1+h*.1,1-h*.06),a.rotation.y=c*.6,i.emissiveIntensity=(f.zap>0?.5:.12)+(f.phase===3?.15:0),o.forEach((d,m)=>d.scale.setScalar(.8+.4*Math.sin(c*6+m)));for(let d of l)d.ch.forEach((m,v)=>{let y=Math.sin(c*2.2-v*.45+d.a*3)*v*(d.thick?.12:.2);m.position.set(Math.cos(d.a)*d.r*(1-h*.05)+Math.cos(d.a+1.57)*y,-1.6-v*(d.thick?1.3:1.05),Math.sin(d.a)*d.r+Math.sin(d.a+1.57)*y+(f.charging?v*.6:0))})}},e}function _M(n){let e=new rt,t=ah(n),i=new k(new ii(6.2,2),t.flesh);i.position.z=-3.5,i.scale.set(1.1,1,.9),e.add(i);let r=new nt({color:15327954,roughness:.25,metalness:.05,emissive:2759184,emissiveIntensity:.2}),s=new k(new tt(5,28,18),r);e.add(s);let a=new Xe({color:je(n,1.15),toneMapped:!1}),o=new k(new Ta(2.4,32),a);o.position.z=5.02;let l=new k(new Ta(1.15,24),new Xe({color:0}));l.position.z=.02,o.add(l),e.add(o);let u=m=>{let v=new rt,y=new k(new tt(5.35,22,12,0,Math.PI*2,m?0:Math.PI/2,Math.PI/2),t.chit);return y.rotation.x=m?-Math.PI/2:Math.PI/2,v.add(y),e.add(v),v},f=u(!0),c=u(!1),h=new rt;e.add(h);let d=[];for(let m=0;m<8;m++){let v=m/8*Math.PI*2,y=new O(Math.cos(v)*10,Math.sin(v)*10,-1);h.add(yf(new O(Math.cos(v)*4.5,Math.sin(v)*4.5,-3),y,.6,.3,t.flesh));let p=new k(new tt(1.15,14,10),r);p.position.copy(y);let _=new k(new tt(.5,10,8),t.eye);_.position.z=1,_.scale.z=.4,p.add(_),h.add(p),d.push(p)}return e.userData={upd(m,v){let y=m.shut>0?1:0;m.lidA=(m.lidA||0)+(y-(m.lidA||0))*.15;let p=m.lidA;f.rotation.x=-1.35+p*1.35,c.rotation.x=1.35-p*1.35,h.rotation.z=v*.3,d.forEach((_,x)=>{_.rotation.y=Math.sin(v*2+x)*.3,_.scale.setScalar(1+Math.sin(v*4+x)*.08)}),o.position.x=Oe((N.x-m.x)*.06,-1.6,1.6),o.position.y=Oe((m.y-N.y)*.06,-1.4,1.4),o.scale.setScalar(m.sweep>0?.7:1),a.color=je(m.phase===3?16724804:n,1.1+(m.sweep>0?.5:0)),i.rotation.y=Math.sin(v*.7)*.1}},e}var MM=[null,yM,xM,vM,_M];function EM(n,e){let t=n+":"+e;di[t]||(di[t]=MM[n](e),Tt.add(di[t]));for(let i in di)i!==t&&(di[i].visible=!1,di[i].userData.body&&(di[i].userData.body.visible=!1));return di[t]}function ym(){for(let n in di)di[n].visible=!1,di[n].userData.body&&(di[n].userData.body.visible=!1)}function SM(){W.gbomb=W.gbomb||new nt({color:2762288,roughness:.4,metalness:.7,flatShading:!0});let n=new rt,e=new k(Fe("gbomb",()=>new ii(1,1)),W.gbomb);n.add(e);for(let i=0;i<8;i++){let r=new k(Fe("gbombk",()=>new Kn(.22,.8,6)),W.gbomb);ct.set(Math.cos(i*2.4),Math.sin(i*1.7),Math.sin(i*2.4)).normalize(),r.position.copy(ct).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new O(0,1,0),ct),n.add(r)}let t=It(16724804,3.2,.9);return n.add(t),n.userData.blink=t,n}function bM(){let n=new rt,e=W.raptorDark,t=new k(Fe("carh",()=>new qt(4,2.2,22)),e);n.add(t);let i=new k(Fe("card",()=>new qt(7,.5,14)),e);i.position.y=1.2,n.add(i);let r=new k(Fe("carb",()=>new qt(2,2.4,3)),e);r.position.set(0,2.6,-4),n.add(r);let s=new k(Fe("carn",()=>new Kn(2,5,6)),e);s.rotation.x=Math.PI/2,s.position.z=13.5,n.add(s);for(let o of[-1.2,1.2]){let l=It(16742954,2.4,.45);l.position.set(o,0,-11.5),n.add(l)}let a=new k(Fe("carbay",()=>new qt(3,.3,6)),W.orange);return a.position.set(0,-1.15,2),n.add(a),n}function TM(){W.cargo=W.cargo||new nt({color:9071146,roughness:.6,metalness:.5});let n=new rt,e=new k(Fe("cargo",()=>new qt(4,3,4)),W.cargo);n.add(e);for(let i of[-1.1,1.1]){let r=new k(Fe("cargob",()=>new qt(4.15,.3,4.15)),W.raptorDark);r.position.y=i,n.add(r)}let t=It(16765498,2,.3);return t.position.y=1.9,n.add(t),n}function wM(n){W.wreck=W.wreck||new nt({color:10989762,emissive:3817552,emissiveIntensity:.45,roughness:.5,metalness:.55,flatShading:!0});let e=new rt,t=W.wreck,i=new k(Fe("wrk1",()=>new qt(1.6,.4,2.6)),t);e.add(i);let r=new k(Fe("wrk2",()=>new qt(2.2,.15,1)),t);r.position.set(.9,.2,.4),r.rotation.set(.3,.5,.4),e.add(r);let s=new k(Fe("wrk3",()=>new yn(.3,.4,1.6,7)),t);s.position.set(-.6,-.3,-.8),s.rotation.set(1.2,0,.5),e.add(s);let a=It(Pe()<.5?16734778:5953791,1.2,.5);return a.position.set(.7,.3,1.2),e.add(a),e.scale.setScalar(n*.75),e}function AM(){W.jelly=W.jelly||new nt({color:13134847,emissive:5905034,emissiveIntensity:.35,transparent:!0,opacity:.8,roughness:.3});let n=new rt,e=new k(Fe("jbell",()=>new tt(1,14,8,0,Math.PI*2,0,Math.PI*.55)),W.jelly);n.add(e);for(let t=0;t<5;t++){let i=t/5*Math.PI*2,r=new k(Fe("jten",()=>new yn(.06,.02,1.6,5)),W.jelly);r.position.set(Math.cos(i)*.55,-.8,Math.sin(i)*.55),n.add(r)}return n}function RM(){let n=new rt,e=W.raptorDark,t=new k(Fe("sentr",()=>new Yt(4.2,.5,10,48)),e);n.add(t);let i=new k(Fe("sentr2",()=>new Yt(5.6,.16,6,64)),e);n.add(i);for(let l=0;l<6;l++){let u=l/6*Math.PI*2,f=new k(Fe("sents",()=>new qt(.35,1.6,.35)),e);f.position.set(Math.cos(u)*2.6,Math.sin(u)*2.6,0),f.rotation.z=u+Math.PI/2,n.add(f)}let r=new k(Fe("senth",()=>new tt(1.6,16,12)),e);n.add(r);let s=new k(Fe("sentb",()=>new yn(.55,.8,4.5,12)),e);s.rotation.x=Math.PI/2,s.position.z=2.6,n.add(s);let a=new k(Fe("sentc",()=>new tt(.7,12,10)),W.orange);a.position.z=4.9,n.add(a);let o=It(16742938,5,.2);return o.position.z=5,n.add(o),n.scale.setScalar(1.6),n.userData={ring:t,ring2:i,core:a,glow:o},n}function CM(){let n=new rt,e=new k(Fe("turret",()=>new fc(1.9,0)),W.raptorDark);n.add(e);let t=new k(Fe("turretr",()=>new Yt(2.4,.25,8,32)),W.raptorDark);n.add(t),n.userData.ring=t;for(let r=0;r<3;r++){let s=r/3*Math.PI*2,a=new k(Fe("turretb",()=>new yn(.22,.3,2.2,8)),W.raptorDark);a.rotation.x=Math.PI/2,a.position.set(Math.cos(s)*.8,Math.sin(s)*.8,1.9),n.add(a)}let i=new k(Fe("turrete",()=>new tt(.55,12,8)),W.red);return i.position.z=1.6,n.add(i),n}function PM(){let n=new rt,e=new Xe({color:je(16724804,1.6),transparent:!0,opacity:.3,toneMapped:!1,depthWrite:!1,blending:Jn}),t=new k(Fe("lbeamc",()=>new yn(.5,.5,1,10,1,!0)),e);n.add(t);let i=It(16724804,2.5,.8);n.add(i);let r=new k(Fe("lbeamm",()=>new vs(.85,1.05,40)),new Xe({color:je(16724804,1.5),transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1,side:mn})),s=new k(Fe("lbeamx",()=>new ys(.12,1.6)),r.material);r.add(s);let a=s.clone();return a.rotation.z=Math.PI/2,r.add(a),n.add(r),n.userData={beam:t,emit:i,mark:r},n}var Js=null;function IM(){let n=new rt,e=new k(new tt(1.5,20,14),new Xe({color:0}));n.add(e);let t=new k(new Yt(2.6,.45,10,48),new Xe({color:je(16747050,1.3),toneMapped:!1,transparent:!0,opacity:.85}));n.add(t);let i=new k(new Yt(3.8,.18,8,48),new Xe({color:je(11824127,1.2),toneMapped:!1,transparent:!0,opacity:.6}));return n.add(i),n.add(It(9063423,9,.35)),n.userData={disk:t,disk2:i},Tt.add(n),n}function Vo(){if(!Tt)return;En&&Tt.remove(En);let n=pe.p.shipSel,e=pe.p.ships[n],t=Qo(n);En=o0(n,t.tier,e.parts,Ga[pe.p.paint][1],qo[pe.p.trail][1]),Tt.add(En)}var Ir,Do,er,js,tr,Pi,nr,En,af,Es,Qs,km=[],Ua,Jc,Nf=!1,vf=2500;function LM(){_s=new mo({canvas:qc,antialias:!0,powerPreference:"high-performance"}),_s.toneMapping=Ao,_s.toneMappingExposure=1.05,_s.outputColorSpace=pn,Tt=new Ea,Tt.fog=new tc(658210,70,Re+40),ei=new zn(80,1,.1,3e3);let n=new Ma(_s);Tt.environment=n.fromScene(new Pc,.04).texture,Fm=sM(),sf=rM(),lM(),fM(),tr=new k(new tt(1500,48,24),new Xe({map:(Zc[0]={sky:zm(ko[0]),planet:Bm(ko[0])}).sky,side:An,fog:!1,toneMapped:!1})),Tt.add(tr);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){ct.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([ct.x,ct.y,ct.z],c*3);let h=.6+Math.random()*.4;t.set([h,h*(.85+Math.random()*.15),h],c*3)}let i=new Wt;i.setAttribute("position",new Vt(e,3)),i.setAttribute("color",new Vt(t,3)),Tt.add(new vo(i,new Sa({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:sf,transparent:!0,depthWrite:!1,fog:!1,blending:Jn}))),Pi=new rt;let r=pf=new k(new tt(260,64,32),new nt({map:Zc[0].planet,roughness:.9,metalness:0,fog:!1}));Pi.add(r);let s=Hm=It(4892927,640,.55);s.material.fog=!1,Pi.add(s),Pi.position.set(-420,-320,-1050),Tt.add(Pi),nr=It(16769712,420,.9),nr.material.fog=!1,nr.position.set(700,520,-1300),Tt.add(nr),df=new gc(9087231,1706786,.55),Tt.add(df);let a=new Ra(16773340,1.9);a.position.set(30,40,20),Tt.add(a);let o=new Ra(6258175,1.6);o.position.set(-30,10,-60),Tt.add(o),Uc=new Ra(16763024,1.1),Uc.position.set(700,520,-1300),Tt.add(Uc),Ua=new Ar(16752704,0,60,1.6),Tt.add(Ua),Jc=new Ar(16728016,3,10,2),Tt.add(Jc),Zi=new rt,Tt.add(Zi),Vo(),Ir=new k(new Ta(1.2,32),new Xe({color:0,transparent:!0,opacity:.45,depthWrite:!1})),Ir.rotation.x=-Math.PI/2,Tt.add(Ir),js=new rt;{let c=new k(new ki(.55,1),W.hullDark);c.scale.set(1,.6,1.4),js.add(c);let h=new k(new tt(.18,10,8),W.cyan);h.position.z=-.6,js.add(h),js.add(It(2289919,1.6,.7))}Tt.add(js),Es=new Wt,Es.setAttribute("position",new Vt(new Float32Array(vf*3),3).setUsage(Mc)),Es.setAttribute("color",new Vt(new Float32Array(vf*3),3).setUsage(Mc)),af=new vo(Es,new Sa({size:.9,map:sf,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Jn,toneMapped:!1})),af.frustumCulled=!1,Tt.add(af);let l=new Float32Array(260*6),u=new Wt;u.setAttribute("position",new Vt(l,3).setUsage(Mc)),Qs=new sc(u,new xo({color:je(10475775,1.2),transparent:!0,opacity:.35,blending:Jn,depthWrite:!1,toneMapped:!1})),Qs.frustumCulled=!1,Qs.userData.p=[];for(let c=0;c<260;c++)Qs.userData.p.push([w(-40,40),w(-40,40),w(0,Re)]);Tt.add(Qs);let f=Cs(256,256,(c,h)=>{c.fillStyle="#000",c.fillRect(0,0,h,h),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,h-2,h-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(h/2,0),c.lineTo(h/2,h),c.moveTo(0,h/2),c.lineTo(h,h/2),c.stroke()});f.wrapS=f.wrapT=Mr,f.repeat.set(15,40),Do=new k(new ys(90,240),new nt({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),Do.rotation.x=-Math.PI/2,Do.position.set(0,No-.02,-90),Tt.add(Do),er=new k(new ys(90,240),new Xe({map:f,color:je(4245759,.55),transparent:!0,opacity:.55,blending:Jn,depthWrite:!1,toneMapped:!1})),er.rotation.x=-Math.PI/2,er.position.set(0,No,-90),Tt.add(er);for(let c of[-1,1]){let h=new k(new ys(Re+60,30),W.wall);h.rotation.y=Math.PI/2,h.position.set(c*(Z+5),10,-Re/2+20),h.visible=!1,Tt.add(h),km.push(h)}Pr=new Ac(_s),Pr.addPass(new Rc(Tt,ei)),Yc=new Pa(new he(256,256),.8,.45,.9),Pr.addPass(Yc),Pr.addPass(new Cc),oM(),Nf=!0,Go=0,Of()}function Of(){if(!_s)return;let n=parseFloat(qc.style.width),e=parseFloat(qc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*Lo;_s.setPixelRatio(t),_s.setSize(n,e,!1),Pr.setPixelRatio(t),Pr.setSize(n,e),Yc.resolution.set(n*t/2,e*t/2);let i=n/e,r=Oe(9.5/21/i,Math.tan(Ro.degToRad(28)),Math.tan(Ro.degToRad(40)));ei.aspect=i,ei.fov=Ro.radToDeg(2*Math.atan(r)),ei.updateProjectionMatrix()}function Po(n,e,t){if(!ei||(ct.set(n,-e,-t).project(ei),ct.z>1||ct.z<-1))return null;let i=Math.max(1,t+Cr),r=_e/(2*Math.tan(Ro.degToRad(ei.fov/2))*i);return[(ct.x*.5+.5)*E,(-ct.y*.5+.5)*_e,r]}var zc=0,xm={};function Fe(n,e){return xm[n]||(xm[n]=e())}function DM(){let n=new rt;W.mineBody=W.mineBody||new nt({color:3158845,metalness:.85,roughness:.3}),W.mineLight=W.mineLight||new Xe({color:je(16722490,2.4),toneMapped:!1}),n.add(new k(Fe("mineS",()=>new ii(.85,1)),W.mineBody));let e=Fe("mineP",()=>new Kn(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new k(e,W.mineBody);ct.set(...r).normalize(),s.position.copy(ct).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new O(0,1,0),ct),n.add(s)}let t=new k(Fe("mineL",()=>new tt(.28,10,8)),W.mineLight);t.position.set(0,.7,.45),n.add(t);let i=It(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function NM(){let n=new rt;W.cellMat=W.cellMat||new nt({color:3800968,emissive:1743440,emissiveIntensity:.5,roughness:.35,metalness:.2});let e=new k(Fe("cellO",()=>new ki(.8,0)),W.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(It(3800968,2.2,.16)),n.userData.spin=e,n}function OM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"&&n.wreck)e=wM(n.r);else if(n.type==="mine"&&n.jelly)e=AM();else if(n.type==="rock"||n.type==="core"){let t=gf[Math.abs(Math.round(n.r*977+(n.x||0)*13))%gf.length];if(e=new k(t,n.type==="core"?W.core:n.comet?W.ice=W.ice||new nt({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?W.lava:W.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=It(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=uM(n.elite,n.v|0),e.scale.setScalar(n.elite?1.5:n.bomber?2:n.drone?.8:1.15)):n.type==="ring"?e=dM(n.r):n.type==="pow"?(n.pk||(n.pk=Xm()),e=pM(n.pk)):n.type==="mine"?e=DM():n.type==="cell"?e=NM():n.type==="gate"?e=mM(n):n.type==="gbomb"?e=SM():n.type==="turret"?e=CM():n.type==="sentinel"?e=RM():n.type==="carrier"?e=bM():n.type==="cargo"?e=TM():n.type==="lbeam"&&(e=PM());if(e.userData.o=n,Zi.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"&&n.type!=="lbeam"&&n.type!=="sentinel"&&n.type!=="carrier"){let t=new k(Fe("ring",()=>new vs(.92,1,64)),W.ringFx.clone());t.material.color=je(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"||n.type==="gbomb"?16722490:n.type==="fighter"?16731498:16751150,1.4),Zi.add(t),n.ringM=t}return e}function vm(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new k(Fe("elaser",()=>new ns(.12,2.6,4,6)),W.orange),t.add(It(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new k(Fe("ebeam",()=>new ns(.1,3.6,4,6)),W.purpleGlow),t.add(It(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new rt;let i=new k(Fe("emis",()=>new yn(.16,.2,1.4,10)),W.raptorDark);t.add(i);let r=new k(Fe("emistip",()=>new Kn(.17,.5,10)),W.red);r.position.y=.95,t.add(r);let s=It(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new k(Fe("eplasma",()=>new Yt(.55,.16,8,24)),W.green),t.add(It(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){W.spore=W.spore||new nt({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new rt;let i=new k(Fe("spore",()=>new ii(.55,1)),W.spore);t.add(i);for(let r=0;r<6;r++){let s=new k(Fe("sporek",()=>new Kn(.14,.5,5)),W.spore);ct.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(ct).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new O(0,1,0),ct),t.add(s)}t.userData.tumble=1}else if(e&&n.kind==="shard")W.shard=W.shard||new nt({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new k(Fe("shard",()=>new ki(.45,0)),W.shard),t.scale.set(1,3,1),t.userData.orient=1;else if(e&&n.kind==="shell")W.shell=W.shell||new Xe({color:je(16765066,1.6),toneMapped:!1}),t=new k(Fe("shell",()=>new ns(.32,1.8,4,10)),W.shell),t.add(It(16742938,3.2,.75)),t.userData.orient=1;else if(e&&n.kind==="ion"){W.ion=W.ion||new Xe({color:je(10124287,1.3),toneMapped:!1}),t=new k(Fe("ion",()=>new ii(1.1,2)),W.ion);let i=new k(Fe("ionr",()=>new Yt(1.5,.1,8,36)),W.cyan);t.add(i),t.add(It(8350719,5,.7)),t.userData.tumble=1}else if(e&&n.kind==="acid")W.acid=W.acid||new Xe({color:je(11992891,1.3),toneMapped:!1}),t=new k(Fe("acid",()=>new tt(.5,10,8)),W.acid),t.scale.set(1,1,1.8),t.add(It(10288938,2.2,.55)),t.userData.orient=1;else if(e&&n.kind==="fire")W.fireb=W.fireb||new Xe({color:je(16742938,1.5),toneMapped:!1}),t=new k(Fe("fireb",()=>new ii(.6,1)),W.fireb),t.add(It(16734746,3,.7)),t.userData.tumble=1;else if(e&&n.kind==="zap")W.zap=W.zap||new Xe({color:je(8386303,1.6),toneMapped:!1}),t=new k(Fe("zap",()=>new ki(.5,0)),W.zap),t.add(It(6285567,2.6,.7)),t.userData.tumble=1;else if(e&&n.kind==="void"){W.voidb=W.voidb||new Xe({color:1310751}),t=new k(Fe("voidb",()=>new tt(1.1,16,12)),W.voidb);let i=new k(Fe("voidr",()=>new Yt(1.45,.14,8,32)),W.purpleGlow);t.add(i),t.add(It(11553791,4.5,.8)),t.userData.tumble=1}if(t){let i=new k(Fe("ring",()=>new vs(.92,1,64)),W.ringFx.clone());return i.material.color=je(16747050,1.4),Zi.add(i),n.ringM=i,Zi.add(t),n.mesh=t,t}if(e){W.orb=W.orb||new Xe({color:je(16724821,1.15),toneMapped:!1}),t=new k(Fe("eshot",()=>new tt(.55,14,10)),W.orb),t.add(It(16724821,1.9,.35));let i=new k(Fe("ring",()=>new vs(.92,1,64)),W.ringFx.clone());i.material.color=je(16724821,1.4),Zi.add(i),n.ringM=i}else n.target?(t=new k(Fe("missile",()=>new ns(.14,.9,4,8)),W.cyan),t.add(It(2289919,2.2,.9))):t=new k(Fe("bolt",()=>new ns(.07,1.6,4,6)),n.mult?W.yellow:W.cyan);return t.rotation.x=Math.PI/2,Zi.add(t),n.mesh=t,t}function Io(n){n&&(n.userData.f=zc)}function UM(n){if(!Nf)return;zc++;let e=me===or||me===qa||me===el||me===Ya,t=me!==kn&&!e;if(me===kn||e)$s+=(0-$s)*.05,ff=0,ei.position.set($s,10.5,20),ei.lookAt(0,-2,-38);else{let c=-(N.y*.5+-1),h=-N.zs;ei.position.set($s,c+10,h+16),ei.lookAt($s*.9,c+8,h-30),Or||ei.rotateZ(ff)}sr>0&&!Or&&(ei.position.x+=w(-.35,.35),ei.position.y+=w(-.35,.35)),gm(me===kn||e?0:(ni&&C&&C.lv?Math.floor((C.lv-1)/5):on)%5),Pn.blackhole&&Pn.blackhole.visible&&(Pn.blackhole.userData.disk.rotation.z+=n*.15),Pn.station&&Pn.station.visible&&(Pn.station.rotation.z+=n*.03),tr.rotation.y+=n*.004,tr.rotation.x=.25,Pi.rotation.y+=n*.01,Pi.children[0].rotation.y+=n*.02;let i=me===kn&&Ls==="3d"||me===Ko||me===Lt||me===Nn||me===Wa&&Ai;if(En.visible=i&&!(As>0&&Math.floor(As*12)%2),me===kn)En.position.set(0,12.6,5),En.rotation.set(.35,ie*.6,Math.sin(ie*.8)*.15),En.scale.setScalar(.9);else{let c=N.roll>0?(1-N.roll/.6)*Math.PI*2:0;En.scale.setScalar(.82),En.position.set(N.x,-N.y,-N.zs),En.rotation.set(-.05-(N.tz-N.zs)*.03,-N.bank*.25,-N.bank*2.2+c)}for(let c of En.userData.flames){let h=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(ie*50+c.id)*.1+(me===Lt?.12:0));c.scale.set(h,h,1)}{let c=En.userData.shield.material.uniforms;c.time.value=ie,c.opacity.value=N.roll>0?.8:Wo>0?.45+Math.sin(ie*6)*.1:As>0?.35*(1+Math.sin(ie*30)):0}aS(n),js.visible=me!==kn&&i&&ft(14)>0,js.position.set(N.x+3.4,-N.y+1.4+Math.sin(ie*3)*.3,-N.zs+.5),js.rotation.z=ie*2,Ir.visible=En.visible&&me!==kn,Ir.position.set(N.x,No+.03,-N.zs);{let c=(Ne-N.y)/(Ne-be);Ir.scale.set(1.3-c*.5,1-c*.35,1),Ir.material.opacity=.5-c*.3}Jc.position.set(En.position.x,En.position.y,En.position.z+2.4),Jc.intensity=i?1.2:0,er.material.map.offset.y=(er.material.map.offset.y+n*(t?Xt:6)/6)%1,er.material.color=je(C&&t?new Ge(C.col).getHex():4245759,.55),er.position.x=Do.position.x=$s*.5;{let c=t&&C&&(C.kind==="nebula"||C.mix==="fog");if(Tt.fog.near=c?4:70,Tt.fog.far=c?46:Re+40,c){Tt.fog.color.set(460303),tr.material.color.setScalar(.18),Pi.visible=!1,nr.visible=!1;for(let h in Pn)Pn[h].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,tr.material.color.setScalar(1);let h=Go;Go=-1,gm(h)}}for(let c of km)c.visible=t&&C&&C.kind==="trench",c.material.map.offset.y=ie*Xt/18%1;for(let c of le){let h=OM(c);if(Io(h),h.position.set(c.x,-c.y,-c.z),h.visible=c.type==="gate"?c.z>N.zs-1.5:c.z>N.zs-.8,c.type==="rock"||c.type==="core")h.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")h.userData.inner.userData.halo&&(h.userData.inner.userData.halo.rotation.z=ie*3),ct.set(N.x+(c.arrived?0:(c.x-N.x)*.5),-N.y,-N.zs),h.lookAt(ct),h.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")h.rotation.z=c.az||0;else if(c.type==="pow")h.userData.spin[0].rotation.y=ie*2,h.userData.spin[1].rotation.x=ie*1.5;else if(c.type==="carrier")h.rotation.set(0,c.vx>0?Math.PI/2:-Math.PI/2,Math.sin(ie*.5)*.04);else if(c.type==="cargo")h.rotation.set(c.ax||0,(c.ay||0)+ie*.3,0);else if(c.type==="mine"&&c.jelly){h.rotation.set(0,ie*.6+c.ph,0);let d=1+Math.sin(ie*4+c.ph)*.1;h.scale.set(1.1*(2-d),1.1*d,1.1*(2-d))}else if(c.type==="mine")h.rotation.set(ie*.7+c.ph,ie*.5,0),h.userData.blink.material.opacity=Math.sin(ie*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")h.userData.spin.rotation.y=ie*2.5;else if(c.type==="gate"&&c.slide){let d=(c.gap[0]+c.gap[2])/2;h.position.x=d-(c.gx0==null?c.gx0=d:c.gx0)}if(c.type==="gbomb")h.rotation.set(ie*1.3,ie,0),h.userData.blink.material.opacity=c.fuse!=null?Math.sin(ie*(8+(2.4-c.fuse)*14))>0?1:.1:.45;else if(c.type==="turret")ct.set(N.x,-N.y,-N.zs),h.lookAt(ct),h.userData.ring.rotation.z=ie*2;else if(c.type==="sentinel"){ct.set(N.x,-N.y,-N.zs),h.lookAt(ct);let d=h.userData,m=c.charge||0;d.ring.rotation.z=ie*(.6+m*4),d.ring2.rotation.z=-ie*.4,d.core.scale.setScalar(.6+m*.7),d.glow.material.opacity=.15+m*.85,d.glow.scale.setScalar(3+m*6)}else if(c.type==="lbeam"){let d=c.t>c.warn,m=h.userData,v=c.zt==null?N.zs:c.zt,y=(c.ez-(v-3))/Math.max(1,c.ez-v),p=new O(c.ex,-c.ey,-c.ez),_=new O(c.ex+(c.tx-c.ex)*y,-(c.ey+(c.ty-c.ey)*y),-(v-3)),x=_.clone().sub(p),M=x.length();h.position.set(0,0,0),h.rotation.set(0,0,0),h.visible=!0,m.beam.position.copy(p).addScaledVector(x,.5),m.beam.quaternion.setFromUnitVectors(new O(0,1,0),x.normalize());let L=d?.42:.07;m.beam.scale.set(L,M,L),m.beam.material.opacity=d?.95:Math.sin(ie*22)>0?.55:.15,m.emit.position.copy(p),m.emit.material.opacity=d?1:.5+.5*Math.sin(ie*20),m.emit.scale.setScalar(d?4:2.5),m.mark.position.set(c.tx,-c.ty,-v);let R=d?1:.85+.2*Math.sin(ie*14);m.mark.scale.set(R,R,R),m.mark.material.opacity=d?.9:.6}if(c.ringM){Io(c.ringM);let d=Oe(1-c.z/70,0,1),m=c.type==="pow"||c.type==="cell",v=Math.hypot(c.x-N.x,c.y-N.y)<(c.r||1)+2.2,y=c.z-N.zs;c.ringM.visible=c.type!=="ring"&&y>-1&&y<30&&(m||v),c.ringM.position.set(c.x,No+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let p=(c.r||1)*1.1;c.ringM.scale.set(p,p,1),c.ringM.material.opacity=m?.28:.5+.4*Math.sin(ie*14)}if(c.type==="ring"&&c.mesh){let d=Math.abs(c.x-N.x),m=d<c.r-.2&&c.z<40;c.mesh.children[1].material=m?W.green:W.yellow}}for(let c of Cn){let h=vm(c,!1);Io(h),h.position.set(c.x,-c.y,-c.z),c.target&&(ct.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),h.quaternion.setFromUnitVectors(new O(0,1,0),ct))}for(let c of Ii){let h=vm(c,!0);if(Io(h),h.position.set(c.x,-c.y,-c.z),h.visible=c.z>N.zs-.8,h.userData.orient&&(ct.set(c.vx,-c.vy,-c.vz).normalize(),h.quaternion.setFromUnitVectors(new O(0,1,0),ct)),h.userData.spin&&(h.rotation.x=Math.PI/2,h.rotation.z=ie*9),h.userData.tumble&&h.rotation.set(ie*3,ie*2,0),c.ringM){Io(c.ringM);let d=Oe(1-c.z/60,0,1);c.ringM.visible=c.z>N.zs-1&&c.z<N.zs+30&&Math.hypot(c.x-N.x,c.y-N.y)<2.5,c.ringM.position.set(c.x,No+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*d+.2}}if(Ee){si||(si=gM(),Tt.add(si)),si.visible=!0,si.scale.setScalar(1.05),si.position.set(Ee.x,-Ee.y,-Ee.z),si.rotation.set(Math.sin(Ee.t*.7)*.12,Math.sin(Ee.t*.5)*.25,Math.sin(Ee.t*.4)*.08);let c=Xi.attributes.position,h=Ee.t,d=Ee.phase===3?.16:.1,m=Ee.variant===1;for(let v=0;v<c.count;v++){let y=Fc[v*3],p=Fc[v*3+1],_=Fc[v*3+2],x=m?1+.32*Math.pow(Math.abs(Math.sin(y*1.1)*Math.sin(p*1.3)*Math.sin(_*.9+h*.6)),.6):1+d*Math.sin(y*.55+h*2.2)*Math.sin(p*.6+h*1.7)+.05*Math.sin(_*1.3+h*4);c.setXYZ(v,y*x,p*x*.9,_*x)}c.needsUpdate=!0,zc%3===0&&Xi.computeVertexNormals(),W.blob.color.set(Ee.variant===1?Ee.phase===2?4080214:Ee.phase===3?10103910:4927390:Ee.phase===2?7307142:Ee.phase===3?14239546:3134315),W.blob.roughness=Ee.variant===1?.38:.5,W.blob.metalness=Ee.variant===1?.35:.05,W.blob.emissiveIntensity=(Ee.phase===3?.22+Math.sin(h*8)*.08:Ee.phase===2?.03:.07+Math.sin(h*2.5)*.03)*(Ee.variant?.5:1),W.blob.envMapIntensity=Ee.variant?.12:.25,W.blob.clearcoat=Ee.variant?.3:.6,si.userData.tentG.visible=!Ee.variant,Ee.tent&&si.userData.tent.forEach((v,y)=>{let p=Ee.tent[y];v.forEach((_,x)=>{let M=p.pts[x];M&&_.position.set(M[0],-M[1],-M[2]),_.material=p.state===1||p.state===2?W.tentacleHot:W.tentacle})});for(let v of si.userData.pupils){let y=v.position.x>0?1:-1;v.position.set(y*3+Oe((N.x-Ee.x)*.05,-.6,.6),2+Oe((Ee.y-N.y)*.05,-.6,.6),8.4)}if(Ee.variant){si.visible=!1;let v=EM(Ee.variant,C.tint||3808586);v.visible=!0,v.position.set(Ee.x,-Ee.y,-Ee.z),v.rotation.set(Math.sin(Ee.t*.7)*.08,Math.sin(Ee.t*.5)*.18,Math.sin(Ee.t*.4)*.06),v.userData.upd(Ee,Ee.t)}else ym()}else si&&(si.visible=!1,si.userData.tentG.visible=!1),ym();t&&C&&(C.kind==="gravity"||C.holeOn)&&C.hole?(Js=Js||IM(),Js.visible=!0,Js.position.set(C.hole.x,-C.hole.y,-N.zs-6),Js.userData.disk.rotation.set(1.1,0,ie*2),Js.userData.disk2.rotation.set(1.2,.3,-ie*1.3)):Js&&(Js.visible=!1);let r=Es.attributes.position.array,s=Es.attributes.color.array,a=0,o=new Ge;for(let c of mi){if(a>=vf)break;let h=1-c.t/c.life;r[a*3]=c.x,r[a*3+1]=-c.y,r[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*h),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}Es.setDrawRange(0,a),Es.attributes.position.needsUpdate=!0,Es.attributes.color.needsUpdate=!0;let l=Qs.geometry.attributes.position.array,u=t&&me!==Nn?Xt*1.4:8,f=t?2+Xt*.12:.6;Qs.userData.p.forEach((c,h)=>{me!==Nn&&(c[2]-=u*n),c[2]<-Cr+1&&(c[2]+=Re+Cr,c[0]=w(-40,40),c[1]=w(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],h*6)}),Qs.geometry.attributes.position.needsUpdate=!0,Ua.intensity=Math.max(0,Ua.intensity-n*160);for(let c=Zi.children.length-1;c>=0;c--){let h=Zi.children[c];h.userData.f!==zc&&Zi.remove(h)}Pr.render(n)}function FM(n,e,t,i){Ua.position.set(n,-e,-t),Ua.intensity=i?260:120}function q(n,e,t,i,r,s,a,o,l){if(I.globalAlpha=o==null?1:o,I.font=`${a||"bold"} ${i}px ${Xc}`,I.textAlign=s||"center",I.textBaseline="middle",l){let u=I.measureText(n).width;u>l&&(i=Math.max(i*.62,i*l/u),I.font=`${a||"bold"} ${i}px ${Xc}`)}I.lineJoin="round",I.strokeStyle="rgba(0,0,0,.75)",I.lineWidth=Math.max(1.5,i*.2),I.strokeText(n,e,t,l||void 0),I.fillStyle=r,I.fillText(n,e,t,l||void 0),I.globalAlpha=1}function Br(n,e,t,i,r){I.save(),I.shadowColor=r,I.shadowBlur=i*.6,q(n,e,t,i,r),I.restore(),q(n,e,t,i,"#fff","center","bold",.85)}function Ps(n,e,t){I.font=`${t}px ${Xc}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;I.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var Zt=[];function Da(n,e,t,i,r,s){let a=s||g*62,o=g*11.5;I.save(),I.strokeStyle=i,I.lineWidth=2.5*sn,I.shadowColor=i,I.shadowBlur=g*3,I.fillStyle="rgba(10,14,30,.75)",I.beginPath(),I.roundRect(e-a/2,t-o/2,a,o,o/2),I.fill(),I.stroke(),I.restore(),q(G(n),e,t+1,g*4.6,"#fff"),Zt.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var ir=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],of=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],zM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Gm=n=>{var e;return G(of[n%of.length])+((e=zM[Math.floor(n/of.length)])!=null?e:" +")};function Uf(n){if(n>=10)return aE(n);let e=Math.floor(n/5),t=n%5;if(e%2===1){let r=e-1>>1,s=90+6*r,a=28+2*r,o=7+r,l=150+6*r,u=e===1?"VORMULH":ir[(e+3)%ir.length];return t===0?{name:"Campo de minas",goal:()=>ue("Cruza el campo minado: {0} s",s),kind:"mines",time:s,col:U.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>ue("Recoge {0} celdas de energ\xEDa",a),kind:"cells",need:a,total:a+14,col:U.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>ue("Derriba {0} interceptores en {1} s",o,l),kind:"hunt",need:o,time:l,col:U.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>ue("Sobrevive a ciegas: {0} s",s),kind:"nebula",time:s,col:U.cyan,sec:e}:{name:ue("{0} colosal",u),boss:u,goal:()=>G("Derrota al Tit\xE1n ar\xE1cnido"),kind:"boss",variant:1,tint:3808586,col:U.pur,sec:e}}if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>ue("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:U.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>ue("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:U.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>ue("Derriba {0} cazas",r),kind:"squad",need:r,col:U.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>G("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:U.grn,sec:e}}let i=ir[e%ir.length];return{name:ue("{0} colosal",i),boss:i,goal:()=>G("Derrota al Tit\xE1n"),kind:"boss",col:U.grn,sec:e}}var ti=Vn.get("h3d",{stars:[],best:[]});Array.isArray(ti.stars)||(ti.stars=[]);Array.isArray(ti.best)||(ti.best=[]);var as=!1,BM=10,Fa=100,$c=150,za="2,50 \u20AC",Hr=n=>Math.floor(n/10),oh=n=>as?n<Fa:_f(n)&&(n===0||(ti.stars[n-1]|0)>0),_f=n=>n<BM||n<Fa&&(as||pe.p.pass3||(pe.p.sec3||[]).includes(Hr(n)));function HM(n){return jo({crys:$c})?(pe.p.sec3=(pe.p.sec3||[]).concat([n]),fn(),!0):!1}var Vm=()=>{let n=0;for(;n<Fa&&ti.stars[n]>0;)n++;return n},qi=Math.floor(Vm()/5),Ts=0,kn=0,Ko=1,Lt=2,Wa=3,Nn=4,me=kn,on=0,C=null,ie=0,Rt=0,gi=3,As=0,Ai=!1,Mf="",Wm=0,N={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},le=[],Cn=[],Ii=[],mi=[],kM=[],Ur=[],Dn=[],xi=!1,Uo=0,lf=0,jt=0,Xt=34,un=()=>null;var GM=()=>null,Yi={},Bc={atk:1,spd:1},_m=0,ss=1,Gn=1,Kc=0,kr=3,Wo=0,Xo=!1,jc=0,Hc=0,kc=0,Gc=0,Li=0,Ni=0,Fo=0,Ba=0,Fr=0,Ke=0,Di=0,At=0,Ee=null,VM=0,sr=0,Ha=0,Qc=!1,ni=!1,Vc=Vn.get("h3dfree",0);function Rr(n){if(ni=n<0,!(!ni&&!oh(n))){ni&&(n=0),on=n,C=ni?mE():Uf(n),Oc=1234+n*977,Ts=0,En&&Vo(),me=Ko,ie=0,Rt=0,window.__h3dRefresh(),Kc=fh.reduce((e,t)=>e+(t|0),0),ss=Math.pow((1+.5*ft(6))/(1-.1*ft(0))*(1+.6*Math.min(1,ft(7))+.3*(ft(7)>=2))*(1+.3*ft(8))*(1+.25*ft(9)+.25*ft(14)),.6),Gn=1+Math.min(.9,Kc*.035);{let e=C.sec,t=Qo(pe.p.shipSel);ss*=1+.15*e,Gn=Math.min(2.4,Gn*(1+.12*e)),Bc={atk:t.v[0]/1e3,spd:t.v[2]/300},kr=3+ft(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),_m=Math.max(0,(t.v[1]-800)/120)}gi=kr,Wo=[0,4,7,10][ft(1)]+_m,Xo=ft(12)>0,jc=0,Hc=0,kc=2,Gc=0,Li=0,As=0,Ai=!1,N={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Ff=0,La=0,Lr="",Bf.q=[],Ni=ft(15)>0?1:0,Fo=0,Ba=0,Fr=0,le=[],Cn=[],Ii=[],mi=[],Ur=[],Dn=[],xi=!1,Ke=0,Di=0,At=0,Ee=null,jt=.6,Xt=Math.min(58,34*(1+.05*C.sec)),sr=0,C.kind==="boss"&&(Ee={variant:C.variant||0,x:0,y:-2,z:105,hp:Math.round((C.variant?640:560)*ss),max:Math.round((C.variant?640:560)*ss),phase:1,t:0,cores:[],fireT:2})}}var WM={star:16769354,shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function Xm(){let n=Pe()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function XM(n){let e=n.pk;if(Rt+=150,Mt(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*(C.sec|0);ai("cr",t),Li=Li|0,Ct(ue("+{0} cr\xE9ditos",t),n.x,n.y,0,U.yel)}else e==="bomb"?(Ni=Math.min(3,Ni+1),Ct(G("+1 BOMBA"),n.x,n.y,0,U.red)):e==="slow"?(Ba=5,Ct(G("C\xC1MARA LENTA"),n.x,n.y,0,U.pur)):e==="star"?(Rt+=150,C.kind==="stars"&&Ke++,Ct("\u2605",n.x,n.y,0,U.yel)):e==="triple"&&(Fr=8,Ct(G("TRIPLE DISPARO"),n.x,n.y,0,U.cyan))}function qm(){if(!(Ni<=0||me!==Lt)){Ni--,Ha=.5,sr=.4,Bn(.35),Mt(90,.6,"sawtooth",.08,40);for(let n of le)!n.dead&&n.z<Re&&n.z>N.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine"||n.type==="gbomb")&&(n.hp=0,zf(n,1,1));for(let n of Ii)n.done=n.dead=!0;Ii=[],Ee&&e0(Math.round(Ee.max*.08)),Ct(G("\xA1BOMBA!"),N.x,N.y-3,0,U.org)}}function Ct(n,e,t,i,r){Ur.push({s:n,x:e,y:t,z:i,col:r,t:0})}function hn(n,e,t,i,r){FM(n,e,t,(r||22)>40);let s=Math.ceil((r||22)*.55);for(let a=0;a<s;a++)mi.push({x:n,y:e,z:t,vx:w(-15,15),vy:w(-15,15),vz:w(-20,14),t:0,life:w(.22,.45),col:i})}var cf="",Ff=0,La=0,Lr="";window.__h3dRecMsg=n=>{Lr=String(n||"")};function Mm(n){if(Lr="",n.score>0)try{Pt&&Pt.submitRec?Pt.submitRec(JSON.stringify(n)):Xa&&parent.postMessage(Object.assign({h3d:"rec"},n),"*")}catch{}}function Dr(n){if(!(As>0||N.roll>0||Wo>0)){if(n&&(cf=n),Xo){Xo=!1,jc=[0,40,30,20][ft(12)],As=.6,Ct(G("\xA1ABSORBIDO!"),N.x,N.y-2,0,U.cyan),Mt(900,.2,"sine",.05,300);return}gi--,Ff++,As=1.3,sr=.35,Ha=.25,Bn(.22),Mt(140,.3,"sawtooth",.07,50),Ct(G("\xA1IMPACTO!"),N.x,N.y-2,0,U.red),gi<=0&&(hn(N.x,N.y,0,U.cyan,70),hn(N.x,N.y,0,U.org,50),Hn(!1,G("\xA1Sin escudos!")+(cf?" \xB7 "+ue("te alcanz\xF3: {0}",G(cf)):"")))}}function Hn(n,e){if(me!==Lt)return;if(Rt=Math.round(Rt),Ai=n,Mf=e||"",me=Wa,Wm=0,ni){Ai=!1,Li=Math.round(Math.min(400,Rt/400)),Yi={},ai("cr",Li*10),Nr="",Gr(Math.min(200,Math.round(Rt/600))+Ts),fn(),Qc=Rt>Vc,Qc&&(Vc=Rt,Vn.set("h3dfree",Vc)),Mm({kind:"free",score:Math.round(Rt),level:C.lv||1,kills:La});return}let t=Math.min(3,Math.max(1,gi)),i=!(ti.stars[on]>0);if(Li=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*C.sec)*1.2),Yi={},ai("cr",Li*10),n&&C.kind==="boss"?(ai("nuc",2+C.sec),ai("frag",1+Math.floor(C.sec/2)),Yi={nuc:2+C.sec,frag:1+Math.floor(C.sec/2)},i&&(ai("plan",1),Yi.lic=1),Ts+=80):n&&Math.random()<.35&&(ai("nuc",1),Yi={nuc:1}),Nr="",Gr((n?60+6*on+(i?30:0):8)+Ts),fn(),n){let r=t;Rt+=gi*500,ti.stars[on]=Math.max(ti.stars[on]||0,r),ti.best[on]=Math.max(ti.best[on]||0,Rt),Vn.set("h3d",ti),Mm({kind:"adv",n:on+1,score:Math.round(Rt),stars:r,time10:Math.max(1,Math.round(ie*10)),hits:Ff}),Mt(523,.12,"square",.06),setTimeout(()=>Mt(659,.12,"square",.06),120),setTimeout(()=>Mt(784,.25,"square",.06),240)}}function qM(){if(!C)return 0;let n=C.kind;return n==="rocks"||n==="mines"||n==="nebula"||n==="meteor"||n==="lasers"||n==="storm"?ie/C.time:n==="stars"||n==="gravity"?At/(C.total||1):n==="bombers"||n==="turrets"||n==="swarm"?Ke/C.need:n==="rings"||n==="cells"||n==="trench"?At/(C.total||C.len||1):n==="squad"||n==="hunt"?Ke/C.need:n==="boss"&&Ee?1-Ee.hp/Ee.max:0}function YM(){if(!C||C.kind==="boss"||C.free)return!1;let n=Math.min(2,Math.floor(qM()*3));if(n>(C.wave||0)){C.wave=n,C.calm=ie+3,C.bannerT=ie+2.6,Mt(660,.2,"square",.05,990);for(let e=0;e<2;e++)le.push({type:"pow",yset:1,x:w(-Z*.6,Z*.6),y:w(be+2,Ne-1),z:Re+e*25,r:1.2,ax:0,ay:0})}return ie<(C.calm||0)}function ZM(n){var t;if(lE(n),ni&&me===Lt){xE(n);return}if(ni&&me===Lt){let i=Math.floor(ie/25);i!==C.phase&&(C=freePhase(i),Xt=Math.min(64,34*(1+.05*C.sec)),Gn=Math.min(2.6,Gn*1.05),ss*=1.05,C.bannerT=ie+2.6,C.wave=-1,At=0,Ke=0,Di=0,Mt(660,.2,"square",.05,990))}if(jt-=n,jt>0)return;if(YM()){jt=.3;return}let e=C.kind;if(Zm.includes(e)){uE(e);return}if(e==="rocks"){let i=Pe()<.35,r=i?w(2.2,3):w(1,1.7),s=Pe()<.55,a=w(-Z,Z),o=w(be,Ne),l=Re/Xt,u=s?w(-14,14):0,f=s?-w(10,22):0;if(le.push({type:"rock",yset:1,x:a+u,y:o+f,z:Re,r,hp:i?3:1,big:i,hot:s&&Pe()<.5,m:un(r),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-u/l,vy:-f/l,curve:w(-1.5,1.5)}),Pe()<.2*Gn){let c=-w(8,16);le.push({type:"rock",yset:1,hot:!0,x:N.x+w(-1,1),y:N.y+c,z:Re,r:1.3,hp:1,m:un(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-c/l})}Pe()<.08*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.13,.3)*(1-Math.min(.45,ie/C.time*.5))*(C.sec===0?2.6:1.8)/Gn,ie>6&&ie-(C.lastF||0)>11&&!le.some(c=>c.type==="fighter")&&(C.lastF=ie,Ms(Kc>=18?4:3,0,30,50))}else if(e==="rings")if(At<C.total){let i=le.filter(c=>c.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=At*.7+(C.ringPh=(t=C.ringPh)!=null?t:w(0,6)),o=Pe()<.25,l=Oe((be+Ne)/2+Math.sin(a*.9)*(Ne-be)*.38+(o?w(-5,5):w(-2,2)),be+1.5,Ne-1),u=Oe(Math.cos(a*.6)*Z*.7+(o?w(-5,5):w(-1.5,1.5)),-Z*.85,Z*.85),f=At>4&&Pe()<.4;le.push({type:"ring",yset:1,x:u,y:l,z:Re,r:2.7,m:GM(2.7),az:0,vx:f?w(-2.2,2.2):0,vy:f?w(-1.8,1.8):0,orb:At>8&&Pe()<.3?w(1.5,2.5):0,cx0:u,cy0:l}),(At===2||At===9)&&!le.some(c=>c.elite)&&Em(),At%6===4&&le.filter(c=>c.type==="fighter").length<3&&Ms(3,At%2,30,52),At++,jt=1.45;for(let c=0;c<2;c++)le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re+w(10,40),r:1.2,hp:1,m:un(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else le.some(i=>i.type==="ring")?jt=.5:Hn(Di>=C.need,Di>=C.need?"":ue("ANILLOS {0}/{1}",Di,C.need)+" \xB7 "+ue("Te faltaron {0} anillos: pasa por el centro",C.need-Di));else if(e==="squad"){if(le.filter(i=>i.type==="fighter").length<6&&At<C.need+20){let r=w(-4,4),s=w(-8,2),a=At%3;Ms(5,a),At+=5,jt=4.5}else jt=.5;Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(At<C.len){let i=At%6,r=w(-Z*.6,Z*.6),s=w(-xn*.6,xn*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],u=w(be+l,Ne+.4-l*.6);a=[r-o,u-l,r+o,u+l],le.push({type:"gate",x:0,y:0,z:Re,gap:a,slide:At>14&&i===5?w(-3,3):0,ph:w(0,6)}),At++,jt=Math.max(.75,1.25-At*.015),At%5===3&&!le.some(f=>f.type==="fighter")&&Ms(At>15?3:2,0,30,52),At%4===2&&le.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:Re+6,r:1.2,ax:0,ay:0})}else le.some(i=>i.type==="gate")?jt=.5:Hn(!0);else if(e==="mines"){let i=Pe()<.3,r=i?3+Math.floor(Pe()*3):1,s=w(-Z,Z),a=w(be+1,Ne-.5),o=Pe()<.5;for(let l=0;l<r;l++)le.push({type:"mine",yset:1,x:Oe(s+(o?(l-(r-1)/2)*3:0),-Z,Z),y:Oe(a+(o?0:(l-(r-1)/2)*2.6),be,Ne),z:Re+l*(o?0:2),r:1.1,hp:1,ph:w(0,6),hunter:Pe()<.35});Pe()<.06*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.28,.5)*(1-Math.min(.35,ie/90))/Gn}else if(e==="cells"){At<C.total&&ie-(C.lastCell||0)>1.6&&(C.lastCell=ie,At++,le.push({type:"cell",yset:1,x:w(-Z*.85,Z*.85),y:w(be+1,Ne-.3),z:Re,r:1,ax:0,ay:0}));let i=Pe()<.5?1:-1,r=Re/Xt,s=i*w(16,24),a=-w(6,16),o=w(-Z,Z),l=w(be,Ne);ie>5&&ie-(C.lastF||0)>13&&!le.some(u=>u.type==="fighter")&&(C.lastF=ie,Ms(3,1,30,50)),le.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:Re,r:w(.9,1.5),hp:1,m:un(1.2),ax:w(0,6),ay:w(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),jt=w(.22,.4)/Gn,At>=C.total&&!le.some(u=>u.type==="cell")&&Hn(Ke>=C.need,Ke>=C.need?"":ue("CELDAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} celdas de energ\xEDa",C.need-Ke))}else if(e==="hunt"){le.filter(i=>i.elite).length<(ie>30?2:1)&&Ke+le.filter(i=>i.elite).length<C.need+2&&Em();for(let i of le)i.elite&&!i.dead&&i.z<Re-10&&i.z>30&&Pe()<.025&&le.push({type:"mine",yset:1,x:i.x,y:Oe(i.y,be,Ne),z:i.z,r:1.1,hp:1,ph:w(0,6),hunter:!1});Pe()<.25&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.04*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.7,Z*.7),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.3,.6)}else if(e==="nebula"){let i=Pe();if(i<.62){let r=w(1,2);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r,hp:r>1.6?2:1,m:un(r),ax:w(0,6),ay:w(0,6),sx:w(-2,2),sy:w(-2,2),vx:w(-1.5,1.5),vy:0})}else if(i<.8)le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:!1});else if(i<.86&&ie-(C.lastGate||-9)>3){C.lastGate=ie;let r=4.2,s=4,a=w(-Z*.5,Z*.5),o=w(be+s,Ne+.4-s*.6);le.push({type:"gate",x:0,y:0,z:Re,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}Pe()<.05*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.7,Z*.7),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.25,.45)/Gn}else e==="boss"&&(Ee&&!le.some(i=>i.type==="fighter")&&ie>3&&ie-(Ee.lastAdd||0)>7&&(Ee.lastAdd=ie,Ms(Ee.phase===3?4:3,1,26,44)),Pe()<.35&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1.1,hp:1,m:un(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),Pe()<.05*(1+.5*ft(3))&&le.push({type:"pow",x:w(-Z*.7,Z*.7),y:w(-xn*.7,xn*.7),z:Re,r:1.2,ax:0,ay:0}),jt=w(.5,.9))}function Ms(n,e,t,i){let r=[...Array(n).keys()].sort(()=>Pe()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(Pe()*5))%5,u=(r[s]+.5)/n;le.push({type:"fighter",pat:l,x:o*(Z+6+w(0,6)),y:-w(2,7),z:Re+s*18+w(0,12)+(e===1?Math.abs(a)*6:0),bx:Oe(-Z+1+u*(2*Z-2)+w(-1,1),-Z+1,Z-1),by:w(be+1,Ne-1),r:2.4,hp:3,m:null,v:Math.floor(Pe()*10),hold:w(t||30,i||55)*1.5,t:0,fireT:w(.8,2.4),dive:0,ph:s*1.3+w(0,2),diveAt:w(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function JM(n,e){let t={t0:ie,ph:w(0,6),hold:w(34,46)},i=n>5?0:e==null?Math.floor(Pe()*3):e;for(let r=0;r<n;r++){let s=Math.ceil(r/2),a=r%2?1:-1,o=r-(n-1)/2,l=i===0?[a*s*4.4,s*.8,s*6]:i===1?[o*5,0,Math.abs(o)*1.5]:[o*4.6,Math.abs(o)*2,Math.abs(o)*3];le.push({type:"fighter",sq:t,off:l,pat:0,arrived:1,at:0,x:l[0],y:-6+l[1],z:Re+10+l[2],bx:0,by:0,r:2.4,hp:3,m:null,v:t.ph*10%10|0,hold:t.hold,t:0,fireT:w(1.5,3.5),dive:0,ph:r,diveAt:12+r*1.2,wa:0,wf:1,wz:0,ax:0,ay:0,az:0,spin:0,pitch:0})}}function Em(){le.push({type:"fighter",elite:!0,pat:5,x:w(-3,3),y:-12,z:Re+20,bx:0,by:-3,r:2.6,hp:C&&C.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:w(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var $M=["laser","laser","laser","missile","plasma"];function Ln(n,e,t,i,r,s,a){let o=Math.max(1,(t-N.zs)/s);a=a||"orb",Ii.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"||a==="acid"?.6:a==="void"?1.1:a==="ion"?1.2:a==="shell"?.8:.7,hp:a==="missile"||a==="shell"?1:a==="ion"?3:0,t:0})}function KM(n){let e=n;me===Lt&&Ba>0&&(Ba-=n,n*=.5),me===Lt&&Fr>0&&(Fr-=e),me===Lt&&ft(15)>0&&Ni<1&&(Fo+=e,Fo>=[0,90,70,50][ft(15)]&&(Fo=0,Ni=1,Ct(G("\xA1BOMBA LISTA!"),N.x,N.y-2,0,U.org))),ie+=n,VM+=n,me===Ko&&ie>2.4&&(me=Lt,ie=0);for(let s of kM)s[2]-=n*(me===Lt?Xt*1.6:12),s[2]<-Cr+1&&(s[2]+=Re+Cr,s[0]=w(-60,60),s[1]=w(-80,80));let t=N.tx-N.x,i=N.ty-N.y,r=1-Math.exp(-e*14*(1+.12*ft(4))*Bc.spd);N.x+=t*r,N.y+=i*r,N.zs+=(N.tz-N.zs)*r,N.bank+=(-t*.12-N.bank)*r,N.x=Oe(N.x,-Z,Z),N.y=Oe(N.y,be,Ne),N.zs=Oe(N.zs,nM,iM);for(let s of le)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=Xm()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=be+1+(s.y+xn)/(2*xn)*(Ne-be-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*ss)))),s.type==="fighter"?s.y=Oe(s.y,be-2,Ne):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=Oe(s.y,be,Ne));$s+=(N.x*.9-$s)*(1-Math.exp(-n*5)),mm+=(N.y*.3-4.5-mm)*(1-Math.exp(-n*5)),ff=Or?0:N.bank*.25,N.roll>0&&(N.roll-=n),N.rollCd>0&&(N.rollCd-=n),As>0&&(As-=n),sr>0&&(sr-=n),Ha>0&&(Ha-=n);for(let s of mi)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Xt*.5)*n;mi=mi.filter(s=>s.t<s.life);for(let s of Ur)s.t+=n;if(Ur=Ur.filter(s=>s.t<1.1),me===Lt){if(ZM(n),cE(n),hE(n),Ym(Bf,n),Wo>0&&(Wo-=n),!Xo&&ft(12)>0&&(jc-=n,jc<=0&&(Xo=!0)),ft(11)>0&&gi<kr&&(Hc+=n,Hc>=[0,60,45,30][ft(11)]&&(Hc=0,gi++,Ct(G("+1 ESCUDO"),N.x,N.y-2,0,U.grn))),lf-=e,lf<=0&&!xi){lf=.16*(1-.1*ft(0));let s=ft(8),a=N.x,o=N.y;Cn.push({x:a-.9,y:o,z:N.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:N.zs+1.5,vz:120,pierce:s}),ft(7)>=1&&Cn.push({x:a-2.3,y:o,z:N.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:N.zs+1,vz:120,vx:3,pierce:s}),ft(7)>=2&&Cn.push({x:a,y:o-.4,z:N.zs+2,vz:125,pierce:s}),Fr>0&&Cn.push({x:a,y:o,z:N.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:N.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:N.zs+2,vz:130,pierce:s+1,mult:1}),Mt(880,.04,"square",.012,600)}if(ft(9)>0&&(kc-=e,kc<=0)){kc=[0,6,4.5,3][ft(9)];let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-N.x,o.y-N.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&Ee&&Ee.phase!==2&&(s=Ee),s&&(Cn.push({x:N.x,y:N.y,z:N.zs+1,vx:w(-12,12),vy:-14,vz:25,target:s,mult:1}),Mt(420,.2,"sawtooth",.03,900))}if(ft(14)>0&&(Gc-=e,Gc<=0&&(Gc=.5/ft(14),Cn.push({x:N.x+3.4,y:N.y-1.4,z:N.zs+1,vz:115}))),ft(2)>0)for(let s of le)s.type==="pow"&&s.z<45&&(s.x+=(N.x-s.x)*n*.9*ft(2),s.y+=(N.y-s.y)*n*.9*ft(2));if(xi&&(Uo-=n,Uo<=0&&Dn.length<8)){Uo=.14;let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret"||o.type==="bossbody")&&o.z>N.zs+4&&o.z<110&&!Dn.includes(o)){let l=Math.hypot(o.x-N.x,o.y-N.y)+o.z*.05;l<a&&(a=l,s=o)}Ee&&Ee.phase!==2&&!Dn.some(o=>o===Ee)&&Ee.z<110&&Math.hypot(Ee.x-N.x,Ee.y-N.y)+Ee.z*.05<a&&(s=Ee),s&&(Dn.push(s),Mt(1200+Dn.length*90,.05,"sine",.04))}for(let s of Cn){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,u=a.z-s.z,f=Math.hypot(o,l,u)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,e*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(u/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*e,s.y+=(s.vy||0)*e,s.z+=s.vz*e}for(let s of le)if(s.type==="fighter"){s.t+=n,s.bomber&&s.z<Re-10&&s.z>N.zs+15&&(s.bt-=n,s.bt<=0&&(s.bt=w(2,3.2),Jm(s.x,s.y+1.5,s.z-3)));let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=Xt*1.25*n;let h=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*h,s.y+=(s.by-s.y)*h,s.z<=N.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=w(4,9),s.wf=w(.9,1.7),s.wz=w(3,7))}else if(s.dive)s.z-=Xt*1.6*n,s.x+=(N.x-s.x)*n*(s.drone?.5:1.2),s.y+=(N.y-s.y)*Math.min(1,n*(s.drone?.9:2)),s.spin+=n*6;else{s.at+=n,s.bx+=(N.x-s.bx)*n*.08,s.bx=Oe(s.bx,-Z+1,Z-1);let h=s.at,d=N.zs+s.hold,m,v,y,p;switch(s.pat){case 1:p=h*2+s.ph,m=s.bx+Math.cos(p)*5.5,v=-5+Math.sin(p)*5,y=d+Math.sin(h*.6+s.ph)*4,s.spin=p;break;case 2:p=h*1.3+s.ph,m=s.bx+Math.sin(h*.7)*5,v=-5-Math.sin(p)*5.5,y=d+Math.cos(p)*10,s.pitch=p;break;case 3:p=h*1.1+s.ph,m=Oe(N.x+Math.cos(p)*Z*.85,-Z-1,Z+1),v=-5+Math.sin(h*1.4+s.ph)*5.5,y=d+Math.sin(p)*9;break;case 4:p=h*.9+s.ph,m=Math.sin(p)*(Z+.5),v=-5+Math.cos(h*1.8)*5.5,y=d+Math.cos(p)*8;break;default:m=Oe(s.bx+Math.sin(h*s.wf+s.ph)*s.wa,-Z-1,Z+1),v=-5+Math.sin(h*1.3+s.ph)*5,y=d+Math.sin(h*.8+s.ph*1.7)*s.wz*1.5;case 5:p=h*.45+s.ph,m=Oe(N.x*.4+Math.sin(h*1.7+s.ph)*(Z-1),-Z,Z),v=-5+Math.cos(h*1.3)*5.5,y=N.zs+30+(Math.sin(p)*.5+.5)*70,s.spin=Math.sin(h*2.5)*2.2;break}if(s.sq){let x=s.sq,M=ie-x.t0;m=Oe(Math.sin(M*.5+x.ph)*Z*.35+s.off[0],-Z-3,Z+3),v=Oe(-6+Math.sin(M*.8+x.ph)*3.5+s.off[1],be-1,Ne),y=Math.max(N.zs+x.hold,Re+10-M*Xt*1.1)+s.off[2],s.spin=Math.sin(M*.5+x.ph)*.5}if(!s.sq&&(!s.evT||s.evT<=0)){for(let x of Cn)if(!x.target&&x.z<s.z&&s.z-x.z<22&&Math.abs(x.x-s.x)<2.6&&Math.abs(x.y-s.y)<3){s.evx=(s.x>=x.x?1:-1)*w(5,8),s.evy=(s.y>=x.y?1:-1)*w(2,4),s.evT=w(.5,.9);break}}s.evT>0&&(s.evT-=n,m+=s.evx,v+=s.evy,s.spin+=n*5*Math.sign(s.evx));let _=Math.min(1,n*3.5);s.x+=(m-s.x)*_,s.y+=(Oe(v,be-1,Ne)-s.y)*_,s.z+=(y-s.z)*_,s.at>s.diveAt&&(s.dive=1,Ln(s.x,s.y,s.z,N.x,N.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>N.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=w(2,3.4)*(s.elite?.75:1),s.burst=Ii.length>12?0:s.elite?3:2,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let h=s.elite?"beam":$M[on%5]||"laser";h==="missile"?s.burst===1&&Ln(s.x,s.y,s.z-1.5,N.x,N.y,20,"missile"):h==="beam"?(Ln(s.x-1.2,s.y,s.z-1.5,N.x-.6,N.y,44,"beam"),Ln(s.x+1.2,s.y,s.z-1.5,N.x+.6,N.y,44,"beam")):Ln(s.x,s.y,s.z-1.5,N.x+w(-.6,.6),N.y+w(-.5,.5),h==="laser"?46:30,h)}mi.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:U.red}),Mt(330,.06,"triangle",.02,200)}let u=(s.x-a)/n,f=(s.y-o)/n,c=(s.z-l)/n;s.bank=(s.bank||0)+(Oe(-u*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(Oe(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(Oe(u*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Xt*n,s.slide){let a=Math.sin(ie*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else if(s.type==="core")s.a+=n*1.4,s.x=Ee.x+Math.cos(s.a)*7.5,s.y=Ee.y+Math.sin(s.a*1.3)*3,s.z=Ee.z-7+Math.sin(s.a)*5;else if(s.type==="lbeam")s.t+=n,!s.snd&&s.t>s.warn&&(s.snd=1,Mt(1400,.25,"sawtooth",.04,300)),s.t>s.warn&&s.t<s.warn+s.on&&Math.hypot(N.x-s.tx,N.y-s.ty)<1.15&&Dr("un l\xE1ser"),s.t>s.warn+s.on&&(s.dead=!0);else if(s.type==="carrier"){if(s.t+=n,s.x+=s.vx*n,s.dT-=n,s.dT<=0&&Math.abs(s.x)<Z+6){s.dT=3.2;let a=le.length;Hf(2);for(let o=a;o<le.length;o++)le[o].x=s.x+w(-3,3),le[o].y=s.y+w(-1,2),le[o].z=s.z-4}Math.abs(s.x)>Z+42&&(s.dead=!0)}else if(s.type==="sentinel")s.t+=n,s.ax+=n*.4,s.t<5.2?s.z=Math.max(N.zs+105,s.z-Xt*.5*n):s.z+=Xt*.45*n,s.charge=s.t>2&&s.t<4.6?Math.min(1,(s.t-2)/1.2):Math.max(0,(s.charge||0)-n*2),s.t>3.2+s.shots*.45&&s.shots<3&&(s.shots++,Ln(s.x,s.y,s.z-5,N.x+w(-.8,.8),N.y+w(-.6,.6),30,"shell"),Mt(90,.3,"square",.05,50),sr=Math.max(sr,.08)),s.z>Re+40&&(s.dead=!0);else if(s.type==="turret"){if(s.t+=n,s.t<22?s.z=Math.max(N.zs+s.hold,s.z-Xt*.8*n):s.z+=Xt*.6*n,s.x=Oe(s.x+Math.sin(ie*.9+s.ph)*n*3,-Z,Z),s.ax+=n*.5,s.z<Re-5&&s.t<22&&(s.fireT-=n,s.fireT<=0)){s.fireT=w(1.3,2);for(let a=-1;a<=1;a++)Ln(s.x,s.y,s.z-2,N.x+a*2.2,N.y,26);Mt(260,.08,"square",.03,140)}s.z>Re+25&&(s.dead=!0)}else s.z-=Xt*(s.slow||1)*n,s.type==="gbomb"&&(s.fuse==null&&s.z<42&&(s.fuse=2.4),s.fuse!=null&&(s.fuse-=n,s.fuse<=0&&jM(s))),s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&Pe()<.7&&mi.push({x:s.x+w(-.4,.4)*s.r,y:s.y+w(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:w(.25,.5),col:s.comet?Pe()<.5?U.cyan:"#cfefff":Pe()<.5?U.org:U.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=Oe(s.cx0+Math.cos(s.oa)*s.orb*1.6,-Z,Z),s.y=Oe(s.cy0+Math.sin(s.oa)*s.orb,be+1,Ne-.5)),(s.x>Z||s.x<-Z)&&(s.vx=-s.vx),s.vy&&(s.y<be+1||s.y>Ne-.5)&&(s.vy=-s.vy));for(let s of le)if(s.type==="mine"&&!s.dead&&s.z>N.zs+2&&s.z<34&&(s.hunter||C.kind==="hunt")){let a=N.x-s.x,o=N.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}for(let s of le)if(s.jelly&&!s.dead&&s.z>N.zs+2&&s.z<80){let a=N.x-s.x,o=N.y-s.y,l=Math.hypot(a,o)||1;s.x+=a/l*n*2.4,s.y+=o/l*n*1.8}Ee&&vE(n);for(let s of Cn)if(!s.dead){for(let a of le)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"||a.type==="gbomb"||a.type==="turret"||a.type==="sentinel"||a.type==="carrier"||a.type==="cargo"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,zf(a,(s.target?3:1)*(1+.5*ft(6))*Bc.atk,s.mult||1),s.dead)break}!s.dead&&Ee&&Ee.phase!==2&&Math.abs(Ee.z-s.z)<7&&Math.hypot(Ee.x-s.x,Ee.y-s.y)<9.5&&(s.dead=!0,e0((s.target?6:1)*Bc.atk)),s.z>Re+10&&(s.dead=!0)}Cn=Cn.filter(s=>!s.dead);for(let s of le)if(!(s.dead||s.type==="core"||s.type==="lbeam"||s.type==="turret"||s.type==="sentinel"||s.type==="carrier")){if(s.z<=N.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-N.x,s.y-N.y);if(s.type==="ring")a<s.r-.5&&(Di++,Rt+=300+Math.round((s.r-a)*120),Ct(G("\xA1ANILLO!"),s.x,s.y,0,U.yel),Mt(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*ft(2)&&(Ke++,Rt+=200,Ct(G("+1 ENERG\xCDA"),s.x,s.y,0,U.grn),Mt(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*ft(2)&&XM(s);else if(s.type==="pow")a<s.r+1.3+1.5*ft(2)&&(gi<kr&&gi++,Rt+=250,Ct("+1",s.x,s.y,0,U.grn),Mt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;N.x>o[0]+.9&&N.x<o[2]-.9&&N.y>o[1]+.6&&N.y<o[3]-.6?(Rt+=120,Mt(520,.05,"triangle",.03)):Dr("una compuerta"),Di++}else a<s.r+.65?N.roll>0?(s.dead=!0,hn(s.x,s.y,0,U.cyan,12)):Dr(s.type==="mine"?s.jelly?"una medusa":"una mina":s.type==="gbomb"?"una bomba gal\xE1ctica":s.type==="cargo"?"un contenedor":s.wreck?"unos restos de nave":s.r>4?"un cometa gigante":s.type==="fighter"?s.drone?"un dron kamikaze":"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(Rt+=40)}s.z<-Cr+2&&(s.dead=!0)}for(let s of Ii){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>N.zs+4){let a=Math.max(1,(s.z-N.zs)/20);s.vx+=((N.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((N.y-s.y)/a-s.vy)*Math.min(1,n*2.2),Pe()<.8&&mi.push({x:s.x,y:s.y,z:s.z+.8,vx:w(-1,1),vy:w(-1,1),vz:6,t:0,life:w(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.kind==="shell"&&Pe()<.6&&mi.push({x:s.x,y:s.y,z:s.z+.9,vx:w(-1,1),vy:w(-1,1),vz:5,t:0,life:w(.2,.45),col:Pe()<.5?U.org:U.yel}),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=N.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-N.x,s.y-N.y)<s.r+.45&&(N.roll>0?(Ct(G("\xA1DESVIADO!"),N.x,N.y-2,0,U.cyan),Cn.push({x:s.x,y:s.y,z:N.zs+.5,vz:90,mult:2}),Mt(1500,.06,"square",.03)):Dr({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"una p\xFAa del Tit\xE1n",acid:"el \xE1cido del Tit\xE1n",ion:"una esfera de iones",shell:"un proyectil de artiller\xEDa",fire:"el fuego del Tit\xE1n",zap:"una descarga el\xE9ctrica",void:"el ojo del vac\xEDo"}[s.kind]||"un disparo enemigo")))}for(let s of Ii)if((s.kind==="missile"||s.kind==="ion"||s.kind==="shell")&&!s.dead){for(let a of Cn)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<(s.kind==="ion"?1.8:1.1)){a.dead=!0,--s.hp<=0&&(s.dead=!0,hn(s.x,s.y,s.z,s.kind==="ion"?U.pur:U.org,s.kind==="ion"?26:14),Rt+=s.kind==="ion"?120:60);break}}Ii=Ii.filter(s=>!s.dead&&s.z>-Cr+1),le=le.filter(s=>!s.dead),["rocks","mines","nebula","meteor","lasers","storm"].includes(C.kind)&&ie>=C.time&&Hn(!0),(C.kind==="bombers"||C.kind==="turrets"||C.kind==="swarm")&&Ke>=C.need&&Hn(!0),(C.kind==="bombers"||C.kind==="turrets")&&ie>=C.time&&Ke<C.need&&Hn(!1,ue(C.kind==="bombers"?"BOMBARDEROS {0}/{1}":"TORRETAS {0}/{1}",Ke,C.need)+" \xB7 "+G("Se acab\xF3 el tiempo")),C.kind==="swarm"&&At>=C.need+25&&!le.some(s=>s.drone)&&Ke<C.need&&Hn(!1,ue("DRONES {0}/{1}",Ke,C.need)+" \xB7 "+ue("Escaparon demasiados: te faltaron {0}",C.need-Ke)),C.kind==="hunt"&&Ke>=C.need&&Hn(!0),C.kind==="hunt"&&ie>=C.time&&Ke<C.need&&Hn(!1,ue("INTERCEPTORES {0}/{1}",Ke,C.need)+" \xB7 "+G("Se acab\xF3 el tiempo")),C.kind==="squad"&&Ke>=C.need&&Hn(!0),C.kind==="squad"&&At>=C.need+20&&!le.some(s=>s.type==="fighter")&&Ke<C.need&&Hn(!1,ue("CAZAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Escaparon demasiados: te faltaron {0}",C.need-Ke))}}function jM(n){n.dead=!0,hn(n.x,n.y,n.z,U.red,40),hn(n.x,n.y,n.z,U.yel,20),Bn(.15),Mt(90,.4,"sawtooth",.06,40);for(let e=0;e<10;e++){let t=Math.PI*2*e/10;Ln(n.x,n.y,n.z,n.x+Math.cos(t)*9,n.y+Math.sin(t)*7,22,"orb")}Math.abs(n.z-N.zs)<8&&Math.hypot(n.x-N.x,n.y-N.y)<4&&Dr("una bomba gal\xE1ctica")}function zf(n,e,t){if(n.hp-=e,n.hp>0){Mt(300,.04,"square",.02);return}if(n.dead=!0,Dn=Dn.filter(i=>i!==n),n.type==="rock"){if(n.wreck&&Pe()<.35&&le.push({type:"pow",pk:"cred",yset:1,x:n.x,y:n.y,z:n.z,r:1.2,ax:0,ay:0}),Rt+=(n.big?60:25)*t,hn(n.x,n.y,n.z,U.org,n.big?26:12),Bn(.07),n.big)for(let i=0;i<(n.mega?4:3);i++)le.push({type:"rock",yset:1,x:n.x+w(-1,1),y:n.y+w(-1,1),z:n.z,r:n.mega?1.6:1,hp:n.mega?2:1,big:!1,m:un(1),ax:0,ay:0,sx:2,sy:2,vx:w(-4,4),vy:w(-4,4)})}else if(n.type==="fighter")La++,(!(C&&(C.kind==="bombers"||C.kind==="swarm"))||(C.kind==="bombers"?n.bomber:n.drone))&&Ke++,Ts+=3,n.bomber&&(Rt+=400*t),Rt+=(n.dive?300:150)*t,hn(n.x,n.y,n.z,U.mag,30),Bn(.1);else if(n.type==="carrier")La++,Ts+=12,Rt+=1500*t,ai("cr",300),hn(n.x,n.y,n.z,U.org,90),hn(n.x,n.y,n.z,U.yel,50),Bn(.3),Ct(G("\xA1NAVE NODRIZA DESTRUIDA!")+" +300",n.x,n.y-6,0,U.yel);else if(n.type==="cargo"){Rt+=300*t,hn(n.x,n.y,n.z,U.yel,40),Bn(.12);for(let i=0,r=Pe()<.5?1:2;i<r;i++)le.push({type:"pow",yset:1,pk:["shield","bomb","slow","triple"][Math.floor(Pe()*4)],x:Oe(n.x+w(-3,3),-Z,Z),y:Oe(n.y+w(-2,2),be,Ne),z:n.z+i*3,r:1.2,ax:0,ay:0});Ct(G("\xA1PREMIOS!"),n.x,n.y-3,0,U.yel)}else if(n.type==="sentinel")La++,Ts+=8,Rt+=800*t,hn(n.x,n.y,n.z,U.org,70),hn(n.x,n.y,n.z,U.yel,40),Bn(.25),Ct(G("\xA1CENTINELA DESTRUIDO!"),n.x,n.y-5,0,U.yel);else if(n.type==="gbomb")Rt+=100*t,hn(n.x,n.y,n.z,U.org,16),Bn(.06);else if(n.type==="turret")La++,C.kind==="turrets"&&Ke++,Ts+=5,Rt+=400*t,hn(n.x,n.y,n.z,U.org,45),hn(n.x,n.y,n.z,U.yel,25),Bn(.16);else if(n.type==="core")Rt+=500,hn(n.x,n.y,n.z,U.yel,40),Bn(.15);else if(n.type==="mine"){Rt+=80*t,hn(n.x,n.y,n.z,U.red,28),Bn(.12);for(let i of le)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,zf(i,1,t))}}function Is(n,e,t,i,r,s,a,o,l){(n.q=n.q||[]).push({d:e,a:[t,i,r,s,a,o,l]})}function Ym(n,e){if(!(!n.q||!n.q.length)){for(let t of n.q)if(t.d-=e,t.d<=0){let i=t.a;Ln(i[0],i[1],i[2],i[3]==null?N.x:i[3],i[4]==null?N.y:i[4],i[5],i[6])}n.q=n.q.filter(t=>t.d>0)}}function eh(n,e,t,i,r,s,a){if(n=Oe(n,-Z,Z),e=Oe(e,be,Ne),r==null){let o=w(0,Math.PI*2),l=w(5,11);r=n+Math.cos(o)*l,s=e+Math.sin(o)*l*.6-2,a=N.zs+w(85,110)}Is(Ee||Bf,Math.max(0,(t||1)-1),r,s,a,n,e,30,"shell")}var Bf={q:[]};function lh(n,e,t,i,r,s){let a=Math.floor(Pe()*e);for(let o=0;o<e;o++){if((o-a+e)%e<t)continue;let l=Math.PI*2*o/e;Ln(n.x,n.y,n.z-5,N.x+Math.cos(l)*(s||5),N.y+Math.sin(l)*(s||4),i,r)}}function QM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=1.9*e;for(let i=-2;i<=2;i++)Ln(n.x,n.y+2,n.z-6,N.x+i*2.6,N.y+w(-1,1),24,"acid")}else if(t===1)n.fireT=2.3*e,lh(n,14,2,w(18,26),"acid",6);else if(t===2){n.fireT=1.7*e;for(let i of[-1,1])for(let r=0;r<3;r++)Is(n,r*.18,n.x+i*11,n.y+6,n.z-2-r*3,null,null,34,"beam")}else{n.fireT=2*e;for(let i=0;i<7;i++){let r=-Z+i*(2*Z/6);Ln(r,be-4,n.z-10,r+w(-1,1),Oe(N.y+w(-1,1),be,Ne),w(24,32),"acid")}}}function eE(n,e){if(!n.open)n.hwT=(n.hwT==null?7:n.hwT)-e,n.hwT<=0&&!n.charging&&n.phase!==2&&(n.open=1,n.ot=0,Ct(G("\xA1ARMA OCULTA!"),n.x,n.y-8,20,U.pur),Um(1),n.roarT=ie);else if(n.ot+=e,n.open===1&&n.ot>1.3){n.open=2,n.ot=0;let t=Pe()<.5?1:-1,i=26,r=N.y;for(let s=0;s<i;s++){let a=s/(i-1),o=t*(-Z-2+(2*Z+4)*a);Is(n,.25+s*.075,n.x,n.y,n.z-7,o,Oe(r+Math.sin(a*6)*2.5,be,Ne),42,"beam")}Is(n,2.4,n.x,n.y,n.z-7,null,null,20,"void"),Ct(G("\xA1Dispara al ojo!"),n.x,n.y-8,20,U.yel)}else n.open===2&&n.ot>2.8?(n.open=3,n.ot=0):n.open===3&&n.ot>.8&&(n.open=0,n.hwT=n.phase===3?6:9.5);n.openA=(n.openA||0)+((n.open===1||n.open===2?1:0)-(n.openA||0))*Math.min(1,e*4)}function tE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2.4*e,n.breath=1.2;for(let i=0;i<11;i++)Is(n,i*.09,n.x,n.y+1,n.z-6,null,null,30,"fire")}else if(t===1){n.fireT=1.8*e;let i=n.trail||[];for(let r=2;r<14;r+=2){let s=i[Math.min(i.length-1,r*5)]||[n.x,n.y,n.z];Is(n,r*.05,s[0],s[1]-2,s[2]+4+r*2.6,N.x+w(-1.5,1.5),N.y+w(-1,1),26,"shard")}}else if(t===2)n.fireT=2.1*e,lh(n,12,2,w(20,28),"fire",6);else{n.fireT=1.6*e,n.chargeT=0;for(let i=-1;i<=1;i++)Ln(n.x,n.y,n.z-6,N.x+i*3,N.y,28,"fire")}}function nE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(n.zap=.6,t===0)n.fireT=2.2*e,lh(n,16,3,w(18,24),"zap",6.5);else if(t===1){n.fireT=2.4*e;for(let i=0;i<3;i++)eh(N.x+(i-1)*w(2.5,3.5),N.y+w(-1.5,1.5),.95+i*.25,.45,N.x+w(-6,6),be-14,N.zs+w(18,30));Ct(G("\xA1TORMENTA!"),N.x,N.y-3,0,U.cyan)}else if(t===2){n.fireT=2.6*e;for(let i=0;i<3;i++)le.push({type:"mine",yset:1,jelly:1,x:Oe(n.x+w(-6,6),-Z,Z),y:Oe(n.y+w(-2,4),be,Ne),z:n.z-6-i*4,r:1.1,hp:1,ph:w(0,6),hunter:!0})}else{n.fireT=1.7*e;for(let i=0;i<8;i++)Is(n,i*.08,n.x+w(-5,5),n.y+6,n.z-4,N.x+w(-2,2),N.y+w(-1.5,1.5),30,"zap")}}function iE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2*e;for(let i=0;i<8;i++){let r=i/8*Math.PI*2+n.t*.3;Is(n,i*.13,n.x+Math.cos(r)*10,n.y-Math.sin(r)*10,n.z,null,null,40,"laser")}}else if(t===1){n.fireT=2.6*e,n.sweep=2;let i=20,r=Pe()<.5;for(let s=0;s<i;s++){let a=s/(i-1);Is(n,.3+s*.08,n.x,n.y,n.z-5,Oe(N.x+(r?1:-1)*(a-.5)*12,-Z,Z),be+(Ne-be)*(r?a:1-a),40,"beam")}}else t===2?(n.fireT=2.2*e,eh(N.x,N.y,1,.55,n.x,n.y,n.z-5),eh(N.x+w(-4,4),N.y+w(-3,3),1.35,.5,n.x,n.y,n.z-5)):(n.fireT=2.4*e,n.shut=2.2,lh(n,12,2,22,"orb",5))}var Zm=["meteor","lasers","bombers","stars","swarm","storm","gravity","turrets"],Sm=["rocks","squad","mines","cells","hunt","nebula","trench","rings"],sE=["lasers","bombs","wind","fog"],rE={lasers:"centinelas",bombs:"bombas",wind:"viento",fog:"niebla"},th=[5909130,2779722,9058858,2771594,8022570,9054826,3832458,6957610,4864634],Ef=n=>G(n.name)+(n.mix?" + "+G(rE[n.mix]):"");function aE(n){let e=Math.floor(n/10),t=n%10,i=e-1,r=Math.floor(n/5);if(t===4||t===9){let u=i*2+(t===9?1:0),f=ir[(u+2)%ir.length],c=[2,3,4,1,0][u%5];return{name:ue("{0} colosal",f),boss:f,goal:()=>G(["Derrota al Tit\xE1n","Derrota al Tit\xE1n ar\xE1cnido","Derrota a la serpiente colosal","Derrota a la medusa estelar","Derrota al ojo colosal"][c]),kind:"boss",variant:c,tint:th[u%th.length],col:U.mag,sec:r}}let s=t<4?t:t-1,a=(s+i)%8;if(a<6){let u=Zm[(i*3+a)%8],f=80+5*i;if(u==="meteor")return{name:"Lluvia de meteoritos",goal:()=>ue("Sobrevive a la lluvia: {0} s",f),kind:u,time:f,col:U.org,sec:r};if(u==="lasers")return{name:"Centinelas estelares",goal:()=>ue("Esquiva la artiller\xEDa de los centinelas: {0} s",f),kind:u,time:f,col:U.red,sec:r};if(u==="bombers"){let h=6+i;return{name:"Bombarderos",goal:()=>ue("Derriba {0} bombarderos en {1} s",h,140+6*i),kind:u,need:h,time:140+6*i,col:U.yel,sec:r}}if(u==="stars"){let h=28+2*i;return{name:"Cosecha estelar",goal:()=>ue("Recoge {0} estrellas",h),kind:u,need:h,total:h+14,col:U.yel,sec:r}}if(u==="swarm"){let h=45+4*i;return{name:"Enjambre kamikaze",goal:()=>ue("Derriba {0} drones",h),kind:u,need:h,col:U.mag,sec:r}}if(u==="storm")return{name:"Tormenta magn\xE9tica",goal:()=>ue("Aguanta el viento: {0} s",f),kind:u,time:f,col:U.cyan,sec:r};if(u==="gravity"){let h=20+i;return{name:"Pozo gravitatorio",goal:()=>ue("Recoge {0} celdas junto al agujero negro",h),kind:u,need:h,total:h+10,col:U.pur,sec:r}}let c=8+i;return{name:"Estaci\xF3n artillera",goal:()=>ue("Destruye {0} torretas en {1} s",c,150+6*i),kind:"turrets",need:c,time:150+6*i,col:U.org,sec:r}}let o=Uf(Sm[(i*2+a)%8]==="rocks"?0:{rings:1,squad:2,trench:3,mines:5,cells:6,hunt:7,nebula:8}[Sm[(i*2+a)%8]]),l=1+.12*i;return Object.assign({},o,{sec:r,mix:sE[(i+a)%4],time:o.time?Math.round(o.time*l):o.time,need:o.need?Math.round(o.need*l):o.need,total:o.total?Math.round(o.total*l):o.total,len:o.len?Math.round(o.len*l):o.len})}function bm(n){let e=n?w(2.4,3.4):w(1,1.7),t=Re/Xt,i=w(-Z,Z),r=w(be,Ne),s=w(-5,5),a=-w(18,30);le.push({type:"rock",yset:1,x:i+s,y:r+a,z:Re,r:e,hp:n?4:1,big:n,hot:!0,m:un(e),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-s/t,vy:-a/t})}function Jm(n,e,t){le.push({type:"gbomb",yset:1,x:Oe(n,-Z,Z),y:Oe(e,be,Ne),z:t,r:1.2,hp:2,slow:.55,fuse:null,ax:0,ay:0})}function $m(){le.push({type:"fighter",bomber:1,pat:4,x:w(-1,1)*(Z+8),y:-w(4,8),z:Re+20,bx:w(-4,4),by:w(be+2,be+7),r:2.8,hp:10,m:null,v:7,hold:w(50,70),t:0,fireT:3,dive:0,ph:w(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0,bt:w(1.5,2.5)})}function Hf(n){for(let e=0;e<n;e++)le.push({type:"fighter",drone:1,dive:1,pat:0,x:w(-Z-4,Z+4),y:w(be-2,Ne),z:Re+e*6+w(0,10),bx:0,by:0,r:1.5,hp:1,m:null,v:Math.floor(Pe()*10),hold:40,t:0,fireT:99,ph:w(0,6),diveAt:0,ax:0,ay:0,az:0,spin:0,pitch:0})}function Km(){le.push({type:"turret",yset:1,x:w(-Z*.8,Z*.8),y:w(be+3,Ne-2),z:Re,r:2.3,hp:12,hold:w(38,60),t:0,fireT:w(1,2),ph:w(0,6),ax:0,ay:0})}function jm(){let e=w(-Z*.7,Z*.7),t=w(be+2,Ne-1),i=w(-1.4,1.4),r=w(-1,1);for(let s=0;s<5;s++)le.push({type:"pow",pk:"star",yset:1,x:Oe(e+i*s,-Z,Z),y:Oe(t+r*s+Math.sin(s)*.8,be+.5,Ne),z:Re+s*5,r:1.1,ax:0,ay:0});At+=5}function kf(){let n=Pe()<.5?-1:1;le.push({type:"sentinel",yset:1,x:n*w(4,Z-2),y:w(be-4,be+3),z:Re+25,r:4.2,hp:30,t:0,shots:0,ax:0,ay:0}),Ct(G("\xA1CENTINELA ESTELAR!"),0,be+2,60,U.org),Mt(110,.5,"sawtooth",.05,70)}function oE(n){le.some(e=>e.type==="sentinel")||kf()}function lE(n){!C.mix||ie<3||(C.mixT=(C.mixT==null?3:C.mixT)-n,!(C.mixT>0)&&(C.mix==="lasers"?(C.mixT=w(14,20),oE(C.sec)):C.mix==="bombs"?(C.mixT=w(4,6),Jm(w(-Z,Z),w(be+1,Ne),Re)):C.mixT=99))}function cE(n){if(!(C.kind==="storm"||C.mix==="wind")){C.windV=0;return}C.windT=(C.windT||0)-n,C.windT<=0&&(C.windT=w(4,6.5),C.windTo=(Pe()<.5?-1:1)*w(4,7+.4*(C.sec|0))),C.windV=(C.windV||0)+((C.windTo||0)-(C.windV||0))*Math.min(1,n*1.5),N.tx=Oe(N.tx+C.windV*n,-Z,Z),Pe()<.18&&mi.push({x:C.windV>0?-Z-6:Z+6,y:w(be-2,Ne+1),z:w(N.zs+2,N.zs+40),vx:C.windV*6,vy:0,vz:Xt*.5,t:0,life:1.2,col:"#9fd8ff"})}function hE(n){if(C.kind!=="gravity"&&!C.holeOn)return;let e=C.hole=C.hole||{x:0,y:(be+Ne)/2};e.x=Math.sin(ie*.25)*Z*.55,e.y=(be+Ne)/2+Math.sin(ie*.37)*(Ne-be)*.3;let t=e.x-N.x,i=e.y-N.y,r=Math.hypot(t,i)||1,s=(5+.5*(C.sec-4))/Math.max(.6,r/6);N.tx=Oe(N.tx+t/r*s*n,-Z,Z),N.ty=Oe(N.ty+i/r*s*n,be,Ne),r<1.9&&(Dr("el agujero negro"),N.tx=Oe(N.x-t/r*6,-Z,Z),N.ty=Oe(N.y-i/r*4,be,Ne));for(let a of le)if(a.type==="rock"&&a.z<70){let o=e.x-a.x,l=e.y-a.y,u=Math.hypot(o,l)||1;a.vx=(a.vx||0)+(o/u*6-l/u*4)*n,a.vy=(a.vy||0)+(l/u*6+o/u*4)*n}}function uE(n){let e=Math.max(0,(C.sec|0)-2)/2;if(n==="meteor"){if(bm(Pe()<.45),Pe()<.35&&bm(!1),ie-(C.megaT||0)>6){C.megaT=ie;let t=3.8,i=Re/Xt,r=Oe(N.x+w(-3,3),-Z,Z),s=-30;le.push({type:"rock",yset:1,mega:1,x:r,y:Oe(N.y,be,Ne)+s,z:Re,r:t,hp:8,big:!0,hot:!0,m:un(t),ax:0,ay:0,sx:1,sy:1,vx:0,vy:-s/i}),Ct(G("\xA1MEGAMETEORITO!"),r,be,40,U.org)}Pe()<.06*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.16,.3)/Gn}else if(n==="lasers")ie-(C.lasT||0)>Math.max(5,9-.3*e)&&le.filter(t=>t.type==="sentinel").length<2&&(C.lasT=ie,kf()),Pe()<.45&&le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:w(.9,1.4),hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.06&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.3,.5);else if(n==="bombers")le.filter(t=>t.bomber).length<(ie>40?3:2)&&ie-(C.bT||-9)>4&&(C.bT=ie,$m()),ie>8&&ie-(C.lastF||0)>14&&le.filter(t=>t.type==="fighter"&&!t.bomber).length<3&&(C.lastF=ie,Ms(3,0,30,50)),Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.4,.7);else if(n==="stars"){At<C.total&&ie-(C.sT||-9)>3.2&&(C.sT=ie,jm());let t=Pe();if(t<.45){let i=w(1,2.2);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:i,hp:i>1.7?3:1,big:i>1.7,m:un(i),ax:w(0,6),ay:w(0,6),sx:1,sy:1,vx:w(-2,2),vy:w(-1,1)})}else t<.6&&le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:Pe()<.5});jt=w(.3,.5)/Gn,At>=C.total&&!le.some(i=>i.pk==="star")&&Hn(Ke>=C.need,Ke>=C.need?"":ue("ESTRELLAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} estrellas",C.need-Ke))}else if(n==="swarm"){if(At<C.need+25&&le.filter(t=>t.drone).length<14){let t=4+Math.floor(Pe()*4);Hf(t),At+=t}Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(1.1,1.8)/Gn}else if(n==="storm"){let t=w(.9,1.6);if(le.push({type:"rock",yset:1,hot:Pe()<.3,x:w(-Z-6,Z+6),y:w(be,Ne),z:Re,r:t,hp:1,m:un(t),ax:w(0,6),ay:w(0,6),sx:2,sy:2,vx:(C.windV||0)*.8,vy:0}),ie-(C.zT||0)>5.5){C.zT=ie;let i=Pe()<.5?N.x:w(-Z,Z),r=Pe()<.5?N.y:w(be,Ne);eh(i,r,1,.4,i+w(-4,4),be-16,N.zs+w(25,45))}Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.2,.35)/Gn}else if(n==="gravity"){let t=C.hole||{x:0,y:-8};if(At<C.total&&ie-(C.lastCell||0)>1.9){C.lastCell=ie,At++;let r=w(0,6.28),s=w(3.2,6);le.push({type:"cell",yset:1,x:Oe(t.x+Math.cos(r)*s,-Z,Z),y:Oe(t.y+Math.sin(r)*s*.7,be+.5,Ne),z:Re,r:1,ax:0,ay:0})}let i=w(.9,1.5);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:i,hp:1,m:un(i),ax:0,ay:0,sx:2,sy:2,vx:0,vy:0}),jt=w(.3,.5)/Gn,At>=C.total&&!le.some(r=>r.type==="cell")&&Hn(Ke>=C.need,Ke>=C.need?"":ue("CELDAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} celdas de energ\xEDa",C.need-Ke))}else n==="turrets"&&(le.filter(t=>t.type==="turret").length<(ie>50?3:2)&&ie-(C.tT||-9)>5&&(C.tT=ie,Km()),ie>10&&ie-(C.lastF||0)>16&&!le.some(t=>t.type==="fighter")&&(C.lastF=ie,Ms(3,1,30,50)),Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.4,.7))}var fE=["rocks","squad","comets","mines","graveyard","bombers","sentinel","drones","giantcomet","jellies","turrets","hole","carrier"],dE={rocks:1,squad:1,comets:2,mines:2,graveyard:2,bombers:3,sentinel:3,drones:4,giantcomet:4,jellies:5,turrets:6,hole:6,carrier:7},pE={rocks:"Asteroides",squad:"Escuadrones",comets:"Cometas",mines:"Minas cazadoras",graveyard:"Cementerio de naves",bombers:"Bombarderos",sentinel:"Centinela estelar",drones:"Drones kamikaze",giantcomet:"Cometa gigante",jellies:"Medusas",turrets:"Torretas",hole:"Agujero negro errante",carrier:"Nave nodriza",stars:"Lluvia de estrellas",cargo:"Contenedor de carga"};function mE(){return{free:!0,kind:"free",lv:1,lt:0,sec:0,name:"Modo libre",goal:()=>G("Aguanta todo lo que puedas"),time:1e9,col:U.grn,scene:["rocks","squad"],tm:{}}}function gE(n,e){if(n%4===3)return["cargo","rocks","squad"];let t=fE.filter(s=>dE[s]<=n),i=Math.min(t.length,Pe()<.5?3:4),r=null;for(let s=0;s<40;s++){let a=t.slice().sort(()=>Pe()-.5).slice(0,i),o=a.filter(l=>e.includes(l)).length;if(!(a.includes("hole")&&a.includes("giantcomet"))&&(r=a,o<=Math.max(0,i-2)))break}return r}function yE(n){let e=(n/5-1)%5,t=[0,1,2,3,4][e],i=ir[(n/5-1)%ir.length];C.tint=th[n/5%th.length],C.bossName=i,C.bossT=ie,C.titanLv=n;let r=Math.round(520*ss);Ee={variant:t,x:0,y:-2,z:105,hp:r,max:r,phase:1,t:0,cores:[],fireT:2.5},C.bannerT=ie+3,C.sceneTxt=ue("\xA1TIT\xC1N {0}!",i),Mt(80,.8,"sawtooth",.07,40)}var Qm=.016;function xE(n){Qm=n,Ee||(C.lt+=n);let e=1+Math.floor(C.lt/20);if(e!==C.lv){if(C.lv=e,C.sec=Math.floor(e/2),Xt=Math.min(60,34*(1+.03*e)),ss*=1.04,C.bannerT=ie+2.6,C.tm={},C.holeOn=!1,C.hole=null,Mt(660,.2,"square",.05,990),e%5===0&&C.titanLv!==e){yE(e);return}C.scene=gE(e,C.scene||[]),C.sceneTxt=C.scene.map(t=>G(pE[t])).join(" \xB7 ")}if(Ee){ie-C.bossT>90?(Ct(G("El Tit\xE1n se retira"),Ee.x,Ee.y-6,30,U.gry),Ee=null):In("rocks",w(2.2,3.2),()=>Sf());return}for(let t of C.scene)Tm[t]&&Tm[t]();In("pow",w(5,8),()=>le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0})),C.holeOn=C.scene.includes("hole")}function In(n,e,t){C.tm[n]=(C.tm[n]==null?.5:C.tm[n])-Qm,C.tm[n]<=0&&(C.tm[n]=e,t())}var is=n=>le.reduce((e,t)=>e+(!t.dead&&n(t)?1:0),0);function Sf(){let n=Pe()<.2,e=n?w(2,2.7):w(.9,1.5),t=Pe()<.5,i=Re/Xt,r=t?w(-12,12):0,s=t?-w(10,20):0;le.push({type:"rock",yset:1,x:w(-Z,Z)+r,y:w(be,Ne)+s,z:Re,r:e,hp:n?3:1,big:n,hot:t&&Pe()<.5,m:un(e),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-r/i,vy:-s/i})}var Tm={rocks:()=>In("rocks",w(.7,1.1),Sf),squad:()=>In("squad",9,()=>{is(n=>n.sq)||JM(3+Math.min(2,C.lv>>3))}),comets:()=>In("comets",w(1.1,1.6),()=>{let n=Pe()<.5?1:-1,e=Re/Xt,t=n*w(16,24),i=-w(6,16);le.push({type:"rock",comet:!0,yset:1,hot:!0,x:w(-Z,Z)+t,y:w(be,Ne)+i,z:Re,r:w(.9,1.4),hp:1,m:un(1.2),ax:0,ay:0,sx:4,sy:3,vx:-t/e*1.1,vy:-i/e})}),mines:()=>In("mines",1.7,()=>{is(n=>n.type==="mine")<5&&le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:!0})}),graveyard:()=>In("graveyard",w(.8,1.2),()=>{if(is(n=>n.wreck)<8){let n=w(1.3,2.2);le.push({type:"rock",wreck:1,yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:n,hp:2,m:null,ax:w(0,6),ay:w(0,6),sx:w(-.8,.8),sy:w(-.8,.8),vx:w(-1,1),vy:w(-.5,.5)})}}),bombers:()=>In("bombers",10,()=>{is(n=>n.bomber)||$m()}),sentinel:()=>In("sentinel",13,()=>{is(n=>n.type==="sentinel")||kf()}),drones:()=>In("drones",7,()=>{is(n=>n.drone)<3&&Hf(4)}),giantcomet:()=>In("giantcomet",7,()=>{let n=Pe()<.5?1:-1,e=Re/Xt*1.3,t=n*w(20,26),i=-w(10,16),r=Oe(N.x+w(-3,3),-Z,Z);le.push({type:"rock",comet:!0,big:!0,yset:1,hot:!0,x:r+t,y:Oe(N.y,be,Ne)+i,z:Re,r:4.5,hp:12,slow:.75,m:un(4.5),ax:0,ay:0,sx:1.5,sy:1,vx:-t/e,vy:-i/e}),Ct(G("\xA1COMETA GIGANTE!"),r,be+3,60,U.cyan)}),jellies:()=>In("jellies",2,()=>{is(n=>n.jelly)<5&&le.push({type:"mine",jelly:1,yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.2,hp:2,ph:w(0,6),hunter:!0,slow:.55})}),turrets:()=>In("turrets",9,()=>{is(n=>n.type==="turret")<2&&Km()}),hole:()=>{},carrier:()=>In("carrier",25,()=>{if(!is(n=>n.type==="carrier")){let n=Pe()<.5?-1:1;le.push({type:"carrier",yset:1,x:n*(Z+30),y:be+1,z:95,vx:-n*3.2,r:7,hp:Math.round(60*ss),t:0,dT:2,ax:0,ay:0}),Ct(G("\xA1NAVE NODRIZA!"),0,be+2,60,U.org)}}),stars:()=>{In("stars",2.4,()=>jm()),In("rocks",w(2,3),Sf)},cargo:()=>In("cargo",14,()=>{if(!is(n=>n.type==="cargo")){let n=w(-Z*.6,Z*.6),e=w(be+3,Ne-2);le.push({type:"cargo",yset:1,x:n,y:e,z:Re,r:2.6,hp:15,slow:.45,ax:0,ay:0,sx:.3,sy:.2}),Ct(G("\xA1CONTENEDOR DE CARGA!"),n,e-4,60,U.yel),Ms(2,0,30,45)}})};function vE(n){let e=Ee;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let i=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,Mt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,i=e.ct<1.3?N.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(i-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}e.variant===2?(e.x=Math.sin(e.t*.75)*12,e.y=-7+Math.sin(e.t*1.1)*5.5):(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2),e.variant||_E(n),Ym(e,n);for(let i of["breath","zap","shut","sweep"])e[i]>0&&(e[i]-=n);e.variant===2&&((e.trail=e.trail||[]).unshift([e.x,e.y,e.z]),e.trail.length>100&&(e.trail.length=100)),e.variant===1&&eE(e,n);let t=1/(1+.035*(C.sec|0))*(e.phase===3?.75:1);if(e.fireT-=n,e.fireT<=0&&!(e.variant===1&&e.open)){if(ie-(e.roarT==null?-9:e.roarT)>2.4&&(e.roarT=ie,Um(e.variant)),e.phase===2){e.fireT=1.2;for(let i of le)i.type==="core"&&Ln(i.x,i.y,i.z,N.x,N.y,w(28,40),["spore","acid","fire","zap","beam"][e.variant])}else if(e.variant===1)QM(e,t);else if(e.variant===2)tE(e,t);else if(e.variant===3)nE(e,t);else if(e.variant===4)iE(e,t);else if(e.phase===1){e.fireT=1.8;let i=6,r=w(17,27);for(let s=0;s<i;s++){let a=Math.PI*2*s/i+e.t;Ln(e.x,e.y,e.z-4,N.x+Math.cos(a)*4,N.y+Math.sin(a)*2,r+s,"spore")}Ln(e.x,e.y,e.z-4,N.x,N.y,r+8,"spore")}else{e.fireT=.9;for(let i=0;i<7;i++){let r=Math.PI*2*i/7+e.t*2;Ln(e.x,e.y,e.z-4,N.x+Math.cos(r)*6,N.y+Math.sin(r)*2,w(20,32),"spore")}}Mt(180,.2,"sawtooth",.04,90)}e.phase===2&&!le.some(i=>i.type==="core")&&(e.phase=3,Ct(G("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,U.yel),Mt(400,.4,"square",.05,900))}function _E(n){let e=Ee;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+Pe()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,u=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-N.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=N.x,t.ty=N.y,t.tz=N.zs,Mt(120,.3,"sawtooth",.05,60)),t.state===2){let h=Math.min(1,t.st/.55),d=h*h*(3-2*h);u+=(t.tx-u)*d,f+=(t.ty-f)*d,c+=(t.tz-c)*d,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let h=1-Math.min(1,t.st/.9);u+=(t.tx-u)*h,f+=(t.ty-f)*h,c+=(t.tz-c)*h,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+Pe()*2.5)}}t.pts.length=0;for(let h=0;h<18;h++){let d=h/17,m=a+r*6,v=o+s*6+2,y=(l+c)/2+3,p=1-d;t.pts.push([p*p*a+2*p*d*m+d*d*u,p*p*o+2*p*d*v+d*d*f,p*p*l+2*p*d*y+d*d*c])}if(me===Lt)for(let h=11;h<18;h++){let d=t.pts[h];if(Math.abs(d[2]-N.zs)<1.8&&Math.hypot(d[0]-N.x,d[1]-N.y)<1.1+(1.1-h*.048)){Dr("un tent\xE1culo");break}}}}function e0(n){let e=Ee;if(e.phase!==2){if(e.variant===4&&e.shut>0){Pe()<.06&&Ct(G("\xA1BLINDADO!"),e.x,e.y-7,20,U.gry);return}if(e.variant===1&&e.open===2&&(n*=2.5,Pe()<.05&&Ct(G("\xA1PUNTO D\xC9BIL!"),e.x,e.y-7,20,U.yel)),e.hp-=n,Rt+=10*n,Pe()<.3&&hn(e.x+w(-4,4),e.y+w(-4,4),e.z-5,U.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,Ct(G("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,U.yel),Mt(260,.4,"square",.05,700),Dn=Dn.filter(t=>t!==e);for(let t=0;t<3;t++)le.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:un(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(hn(e.x,e.y,e.z,U.grn,90),hn(e.x,e.y,e.z,U.yel,60),Bn(.3),Rt+=3e3,Ee=null,ni?(ai("cr",1500),Ts+=100,Ct(G("\xA1TIT\xC1N DERROTADO!")+" +1.500",0,-8,20,U.yel),C.bannerT=ie+2.5,C.sceneTxt=G("\xA1TIT\xC1N DERROTADO!")):Hn(!0))}}function ME(){if(Ni>0||ft(15)>0){let t=g*8,i=_e-g*21,r=Ni>0;I.save(),I.globalAlpha=r?.95:.35,I.fillStyle="rgba(255,77,94,.25)",I.strokeStyle=U.red,I.lineWidth=2*sn,I.beginPath(),I.arc(t,i,g*4.6,0,7),I.fill(),I.stroke(),I.restore(),q("\u{1F4A3}",t,i,g*4.4,"#fff","center","bold",r?1:.4),(Ni>1||!r)&&q(r?"x"+Ni:Math.ceil([0,90,70,50][ft(15)]-Fo)+"s",t+g*4.5,i-g*3.8,g*2.6,r?U.yel:U.gry)}{let t=g*15;Ba>0&&(q(ue("C\xC1MARA LENTA {0} s",Math.ceil(Ba)),g*3,t,g*2.8,U.pur,"left"),t+=g*4),Fr>0&&q(ue("TRIPLE DISPARO {0} s",Math.ceil(Fr)),g*3,t,g*2.8,U.cyan,"left")}if(C&&C.bannerT&&ie<C.bannerT&&me===Lt&&C.free)Br(ue("NIVEL {0}",C.lv),E/2,_e*.3,g*8,U.yel),q(C.sceneTxt||"",E/2,_e*.3+g*8,g*3.2,Ee?U.mag:U.cyan,"center","bold",1,E*.92);else if(C&&C.bannerT&&ie<C.bannerT&&me===Lt){let t=Math.min(1,(C.bannerT-ie)*2);Br(ue("OLEADA {0}/3",(C.wave||0)+1),E/2,_e*.3,g*8,U.yel),q(G("\xA1Respira! Premios a la vista"),E/2,_e*.3+g*8,g*3.4,U.grn,"center","bold",t)}for(let t=0;t<kr;t++){I.strokeStyle=t<gi?U.cyan:"#334",I.fillStyle=t<gi?"rgba(34,240,255,.25)":"transparent",I.lineWidth=2*sn;let i=Math.min(g*5.6,g*26/kr),r=g*5+t*i,s=g*7;I.beginPath(),I.moveTo(r,s-g*2.4),I.lineTo(r+g*2.2,s-g*1.4),I.lineTo(r+g*1.8,s+g*1.4),I.lineTo(r,s+g*2.6),I.lineTo(r-g*1.8,s+g*1.4),I.lineTo(r-g*2.2,s-g*1.4),I.closePath(),I.fill(),I.stroke()}q(ln(Math.round(Rt)),E-g*15,g*7,g*5,"#fff","right"),I.strokeStyle="#fff",I.lineWidth=2*sn,I.beginPath(),I.arc(E-g*7,g*7,g*4,0,7),I.stroke(),I.fillStyle="#fff",I.fillRect(E-g*8.4,g*5.2,g*.9,g*3.6),I.fillRect(E-g*6.5,g*5.2,g*.9,g*3.6);let n="",e=0;if(C.free&&Ee)n=ue("TIT\xC1N {0}",C.bossName),e=Ee.hp/Ee.max;else if(C.free)n=ue("LIBRE \xB7 NIVEL {0} \xB7 {1}",C.lv,Math.floor(ie)+" s"),e=C.lt%20/20;else if(C.kind==="meteor"||C.kind==="lasers"||C.kind==="storm")n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time;else if(C.kind==="stars")n=ue("ESTRELLAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="bombers")n=ue("BOMBARDEROS {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need;else if(C.kind==="turrets")n=ue("TORRETAS {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need;else if(C.kind==="swarm")n=ue("DRONES {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="gravity")n=ue("CELDAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="rocks")n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time;else if(C.kind==="rings")n=ue("ANILLOS {0}/{1}",Di,C.need),e=Di/C.need;else if(C.kind==="squad")n=ue("CAZAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="trench"){let t=Math.round(Di/C.len*100);n=ue("TRINCHERA {0} %",t),e=Di/C.len}else C.kind==="boss"?(n=C.boss,e=Ee?Ee.hp/Ee.max:0):C.kind==="mines"||C.kind==="nebula"?(n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time):C.kind==="cells"?(n=ue("CELDAS {0}/{1}",Ke,C.need),e=Ke/C.need):C.kind==="hunt"&&(n=ue("INTERCEPTORES {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need);q(n,E/2,g*5,g*3.6,C.col,"center","bold",1,E*.36),Math.abs(C.windV||0)>1&&q(C.windV>0?G("VIENTO")+" \u25B6\u25B6":"\u25C0\u25C0 "+G("VIENTO"),E/2,g*12.5,g*3,"#9fd8ff","center","bold",.6+.4*Math.sin(ie*6)),I.fillStyle="rgba(255,255,255,.12)",I.fillRect(E*.3,g*8,E*.4,g*1.2),I.fillStyle=C.col,I.fillRect(E*.3,g*8,E*.4*Oe(e,0,1),g*1.2),I.globalAlpha=N.rollCd>0?.3:.9,I.strokeStyle=U.cyan,I.lineWidth=2*sn,I.beginPath(),I.arc(g*8,_e-g*9,g*4.2,0,7),I.stroke(),q("\u27F2",g*8,_e-g*9,g*5,U.cyan),I.globalAlpha=1}function EE(){I.save(),I.shadowColor=U.cyan,I.shadowBlur=g*4,q(G("HORIZONTE"),E/2,_e*.075,g*11,"#E9FDFF"),I.restore(),q("E S Q U I V A",E/2,_e*.075+g*9,g*3.6,U.yel),q(G("AVENTURA 3D"),E/2,_e*.075+g*15,g*3.4,U.mag),q(`\u25C6 ${ln(Ji("cr"))}`,g*5,g*6,g*3.4,"#FFD23A","left"),as&&q(G("MODO ADMINISTRADOR \xB7 todos los niveles abiertos"),E/2,_e*.075+g*22,g*2.8,U.org,"center","bold",1,E*.9);let n=_e*.36,e=g*13.4,t=g*11.6;{let s=Vm(),a=Fa/5-1;qi=Oe(qi,0,a);let o=qi,l=Hr(o*5),u=!_f(o*5);q(ue("NIVELES {0}-{1} \xB7 {2}",o*5+1,o*5+5,Gm(Hr(o*5))),E/2,_e*.335,g*3.1,u?U.yel:U.gry,"center","bold",1,E*.7),qi>0&&(q("\u25C0",g*6,_e*.335,g*5,"#fff"),Zt.push({id:"secprev",x:0,y:_e*.335-g*5,w:g*14,h:g*10})),qi<a&&(q("\u25B6",E-g*6,_e*.335,g*5,"#fff"),Zt.push({id:"secnext",x:E-g*14,y:_e*.335-g*5,w:g*14,h:g*10}));for(let f=0;f<5;f++){let c=qi*5+f,h=n+f*e,d=Uf(c),m=E*.08,v=E*.84,y=!oh(c),p=!(!y||!_f(c));I.save(),I.globalAlpha=y?.35:1,I.strokeStyle=d.col,I.lineWidth=2*sn,I.shadowColor=d.col,I.shadowBlur=g*1.5,I.fillStyle="rgba(6,10,26,.72)",I.beginPath(),I.roundRect(m,h,v,t,g*3),I.fill(),I.stroke(),I.restore(),q(String(c+1),m+g*6.5,h+t/2,g*(c+1>99?4:5.5),d.col,"center","bold",y?.4:1),q(y?"\u{1F512} "+Ef(d):Ef(d),m+g*13,h+t*.36,g*3.6,"#fff","left","bold",y?.5:1,v*.55),q(p?ue("Supera el nivel {0} para desbloquearlo",c):d.goal(),m+g*13,h+t*.7,g*2.6,p?U.yel:U.gry,"left","normal",y?.75:1,v*.62);let _=ti.stars[c]||0;for(let x=0;x<3;x++)q("\u2605",m+v-g*14+x*g*4.4,h+t*.36,g*3.8,x<_?U.yel:"#333");ti.best[c]&&q(ue("R\xC9CORD {0}",ln(ti.best[c])),m+v-g*3,h+t*.72,g*2.5,U.gry,"right","normal"),y||Zt.push({id:"lv"+c,x:m,y:h,w:v,h:t})}if(u){let f=E*.1,c=E*.8,h=n+e*1.1,d=e*2.9;I.save(),I.strokeStyle=U.yel,I.lineWidth=2.5*sn,I.shadowColor=U.yel,I.shadowBlur=g*3,I.fillStyle="rgba(8,10,24,.94)",I.beginPath(),I.roundRect(f,h,c,d,g*3),I.fill(),I.stroke(),I.restore(),q(ue("\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}",qf(l),l*10+1,l*10+10),E/2,h+g*6,g*3.4,U.yel,"center","bold",1,c*.92);let m=Ji("crys")>=$c;Qt(ue("DESBLOQUEAR \xB7 {0} \u25C7",$c),E/2,h+g*15,c*.86,g*8.5,m?U.cyan:"#556","buysec"),q(ue("Tienes {0} cristales",ln(Ji("crys"))),E/2,h+g*22,g*2.6,m?U.grn:U.gry,"center","normal"),Qt(ue("PASE GAL\xC1CTICO \xB7 {0}",za),E/2,h+g*30,c*.86,g*8.5,U.mag,"pass3"),q(Zo>0?G("Disponible pr\xF3ximamente en Google Play"):G("Abre los 90 niveles de una vez"),E/2,h+g*37,g*2.6,Zo>0?U.yel:U.gry,"center","normal",1,c*.9)}}let i=n+5*e+g*2;q(ue("Comodidad (c\xE1mara fija): {0}",G(Or?"S\xCD":"NO")),E/2,i,g*3,U.gry,"center","normal"),Zt.push({id:"comfort",x:E*.1,y:i-g*3,w:E*.8,h:g*6}),i+=g*4.4,q(ue("Pilotas: {0} \xB7 nivel {1}",G(Sn[pe.p.shipSel].name),pe.p.ships[pe.p.shipSel].lv),E/2,i,g*2.6,U.gry,"center","normal",.9);let r=Math.min(_e-g*9,i+g*11);Da("TALLER",E*.28,r,U.org,"taller",E*.4),Da("VOLVER",E*.72,r,U.pur,"back",E*.4)}function SE(){I.globalAlpha=.55,I.fillStyle="#000",I.fillRect(0,_e*.27,E,_e*.36),I.globalAlpha=1,ni?Br(G("MODO LIBRE"),E/2,_e*.33,g*8,U.grn):(Br(ue("NIVEL {0}",on+1),E/2,_e*.33,g*8,C.col),q(ue("SECTOR {0} \xB7 {1}",qf(Hr(on)),Gm(Hr(on))),E/2,_e*.295,g*2.8,U.gry)),q(Ef(C),E/2,_e*.4,g*4.6,"#fff","center","bold",1,E*.92),q(C.goal(),E/2,_e*.45,g*3.6,U.yel);let n=_e*.5;for(let e of Ps(G("Arrastra: lados y altura \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),E*.86,g*2.8))q(e,E/2,n,g*2.8,U.gry,"center","normal"),n+=g*3.8;for(let e of Ps(G("Ordenador: flechas (lados y altura) \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),E*.86,g*2.6))q(e,E/2,n,g*2.6,U.gry,"center","normal",.7),n+=g*3.6}function bE(){if(I.globalAlpha=.6,I.fillStyle="#000",I.fillRect(0,0,E,_e),I.globalAlpha=1,ni){Br(G("PARTIDA TERMINADA"),E/2,_e*.22,g*7,U.cyan),q(ue("Nivel {0} \xB7 {1} s",C.lv,Math.floor(ie)),E/2,_e*.285,g*3.6,U.yel),q(`${ln(Math.round(Rt))} ${G("puntos")}`,E/2,_e*.35,g*5,"#fff"),q(Qc?G("\xA1NUEVO R\xC9CORD!"):ue("R\xE9cord: {0}",ln(Vc)),E/2,_e*.395,g*3.4,Qc?U.yel:U.gry);let t=_e*.435;Li&&(q(ue("+{0} cr\xE9ditos",ln(Li*10)),E/2,t,g*3.2,"#FFD23A"),t+=g*4.6),Nr&&(q(Nr,E/2,t,g*3.4,U.cyan,"center","bold",1,E*.9),t+=g*4.6),Lr&&(q(Lr,E/2,t,g*3.2,U.grn,"center","bold",1,E*.9),t+=g*4.6),wm(t,[["OTRA VEZ",U.cyan,"freeagain"],["TALLER",U.org,"taller"],["MEN\xDA",U.pur,"menu"]]);return}if(Br(G(Ai?"NIVEL SUPERADO":"NIVEL FALLIDO"),E/2,_e*.22,g*7,Ai?U.grn:U.red),!Ai&&Mf){let t=Mf.split(" \xB7 ");q(t[0],E/2,_e*.285,g*3.8,U.yel,"center","bold",1,E*.9),t[1]&&q(t[1],E/2,_e*.325,g*3,"#fff","center","normal",1,E*.9)}if(Ai)for(let t=0;t<3;t++)q("\u2605",E/2+(t-1)*g*13,_e*.3,g*11,t<Math.max(1,gi)?U.yel:"#333");q(`${ln(Math.round(Rt))} ${G("puntos")}`,E/2,_e*.39,g*5,"#fff"),Li&&q(ue("+{0} cr\xE9ditos",ln(Li*10))+(Yi.nuc?ue(" \xB7 +{0} n\xFAcleos",Yi.nuc):"")+(Yi.frag?ue(" \xB7 +{0} fragmentos",Yi.frag):"")+(Yi.lic?ue(" \xB7 +{0} licencia de vuelo",Yi.lic):""),E/2,_e*.43,g*3.2,"#FFD23A","center","bold",1,E*.94);let n=Li?_e*.43+g*4.6:_e*.43;Nr&&(q(Nr,E/2,n,g*3.4,U.cyan,"center","bold",1,E*.9),n+=g*4.6),Lr&&(q(Lr,E/2,n,g*3.1,U.grn,"center","bold",1,E*.9),n+=g*4.6);let e=[];Ai&&on+1<Fa&&oh(on+1)?e.push(["SIGUIENTE",U.grn,"next"]):Ai&&on+1<Fa&&(n+=g*2,q(ue("Desbloquea el sector {0}",qf(Hr(on+1))),E/2,n,g*3.2,U.yel),n+=g*4.4,q(ue("{0} cristales o Pase Gal\xE1ctico ({1})",$c,za),E/2,n,g*2.6,U.gry,"center","normal"),n+=g*3.6,e.push(["VER SECTOR",U.yel,"gosector"])),Ai||e.push(["REINTENTAR",U.cyan,"retry"]),e.push(["TALLER",U.org,"taller"],["MEN\xDA",U.pur,"menu"]),wm(n,e)}function wm(n,e){let t=g*11.5,i=e.length,r=Math.max(_e*.52,n+t/2+g*2.5),s=g*15,a=_e-g*4-t/2-r;i>1&&(i-1)*s>a&&(s=Math.max(t+g*1.5,a/(i-1)));for(let[o,l,u]of e)Da(o,E/2,r,l,u),r+=s}function TE(){I.globalAlpha=.6,I.fillStyle="#000",I.fillRect(0,0,E,_e),I.globalAlpha=1,Br(G("PAUSA"),E/2,_e*.3,g*9,U.cyan),Da("CONTINUAR",E/2,_e*.45,U.grn,"resume"),Da("TALLER",E/2,_e*.45+g*15,U.org,"taller"),Da("MEN\xDA",E/2,_e*.45+g*30,U.pur,"menu")}var Pt=window.EsquivaAndroid||null,Xa=window.parent!==window;if(Pt)try{yi=Pt.getLang()|0,document.documentElement.lang=["es","en","zh"][yi]}catch{}var ka=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Gf=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],bf=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],rr=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],Sn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],t0=["Ataque","Escudo","Velocidad","Casco"],Tf=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],wE=[10,20,35,50],AE=[0,6,14,30],RE=[0,3e3,9e3,22e3],Vf=["MORRO","ALAS","MOTORES","CA\xD1ONES"],ws=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],Ga=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],qo=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],wf=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],CE=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y cr\xE9ditos","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],n0=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],PE=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],IE=[1,2,3.2],i0=(n,e)=>Math.round(PE[n]*IE[Math.min(2,e)]/5)*5,s0=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],ch=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],pe={p:null};function LE(){return Sn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function DE(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==Sn.length)&&(n.ships=LE());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=Oe(n.paint,0,Ga.length-1),n.trail=Oe(n.trail,0,qo.length-1),n.shipSel=Oe(n.shipSel,0,Sn.length-1),n.ships[n.shipSel].own||(n.shipSel=0);for(let e of n.ships)e.paint=Oe(e.paint==null?n.paint:+e.paint||0,0,Ga.length-1),e.trail=Oe(e.trail==null?n.trail:+e.trail||0,0,qo.length-1);return n.paint=n.ships[n.shipSel].paint,n.trail=n.ships[n.shipSel].trail,n}function Wf(){try{as=Pt&&Pt.isAdmin?!!Pt.isAdmin():!!Vn.get("admin_ok",!1)}catch{as=!1}let n=null;if(Pt)try{n=JSON.parse(Pt.getProg())}catch{}return n||(n=Vn.get("prog",{})),pe.p=DE(n),pe.p}function fn(){let n=pe.p,e=Qo(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:Ga[n.paint][1]||0},n.hull=Sn[n.shipSel].hull,Pt)try{Pt.setProg(JSON.stringify(n))}catch{}else{let t=Vn.get("prog",{});Vn.set("prog",Object.assign(t,n))}}var Ji=n=>n==="cr"?pe.p.scrap*10:pe.p[n]|0;function ai(n,e){n==="cr"?pe.p.scrap=Math.max(0,pe.p.scrap+Math.round(e/10)):pe.p[n]=Math.max(0,(pe.p[n]|0)+e)}var Af=n=>Object.keys(n).every(e=>Ji(e)>=n[e]);function jo(n){if(!Af(n))return!1;for(let e in n)ai(e,-n[e]);return!0}var ln=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,yi===0?".":",");function NE(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${ln(n[e])} ${G(ka.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var hf=n=>Math.round(50+8*Math.pow(n,1.3));function Rs(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=hf(e);)t-=hf(e),e++;return{lv:e,into:t,need:e<100?hf(e):0,name:Gf[Math.min(10,Math.floor(e/10))]}}var Nr="";function Gr(n){let e=Rs(pe.p.xp).lv;pe.p.xp+=Math.max(0,Math.round(n));let t=Rs(pe.p.xp).lv;return t>e&&(pe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(pe.p.crys+=2,pe.p.plan+=1),Nr=ue("\xA1RANGO {0}! \xB7 {1}",t,G(Rs(pe.p.xp).name))),t>e}function Qo(n,e){let t=Sn[n],i=pe.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,u)=>l+t.gr[u]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,u)=>{let f=(ws[u][l]||{}).m;f&&f.forEach((c,h)=>o[h]+=c)}),{tier:s,lv:r,v:a.map((l,u)=>Math.round(l*o[u]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function Xf(n){let e=pe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=wE[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:RE[t],frag:AE[t]}}}return{evolve:!1,cost:{cr:Math.round((220+60*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/3)}}}function OE(n){let e=Xf(n);if(!e||!jo(e.cost))return!1;let t=pe.p.ships[n];return e.evolve?(t.evo++,Gr(80)):(t.lv++,Gr(15)),fn(),!0}function UE(n){let e=Sn[n],t=Rs(pe.p.xp).lv;return pe.p.ships[n].own||t<e.rank||!jo({plan:e.plans})?!1:(pe.p.ships[n].own=1,fn(),!0)}function Rf(n,e){let t=ws[n][e];return e===0||Rs(pe.p.xp).lv>=(t.rank||0)||(pe.p.partsOwned[n]||[]).includes(e)}var r0=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},FE=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},a0=()=>pe.p.lastChestDay!==r0(),Yo=()=>(a0()?1:0)+(pe.p.artPend|0);function nh(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var Am={cr:[150,300,600,1200,2500,5e3],nuc:[1,1,2,4,7,12],frag:[0,1,2,3,6,10],crys:[0,0,0,1,3,6],plan:[0,0,0,1,1,2],caps:[0,0,1,1,2,3]};function zE(){if(!Yo())return null;let n=pe.p.chestStreak;a0()?(pe.p.chestStreak=pe.p.lastChestDay===FE()?pe.p.chestStreak+1:1,n=pe.p.chestStreak,pe.p.lastChestDay=r0()):pe.p.artPend--;let e=nh(Rs(pe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in Am){let o=Am[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;ai(a,l),s[a]=l}}return typeof pe.p.cores=="number"&&(pe.p.cores=Math.min(9,pe.p.cores+1)),pe.p.artSeen=!0,Gr(20),fn(),{rar:r,got:s}}function BE(){let n=null,e=0;for(;Yo()&&e<50;){let t=zE();if(!t)break;e++,n||(n={rar:t.rar,got:{}}),n.rar=Math.max(n.rar,t.rar);for(let i in t.got)n.got[i]=(n.got[i]||0)+t.got[i]}return n&&(n.n=e),n}function HE(){if(!jo({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(ws.forEach((i,r)=>i.forEach((s,a)=>{Rf(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(pe.p.partsOwned[i]=pe.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);ai(t,i),e={k:t,n:i}}return Gr(5),fn(),e}var kE=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],Rm=[null,11824127,16756768,4181920,16726862],Cm=[null,2757712,9067038,2906746,3811886];function GE(n,e,t){t=t|0;let i=Object.assign({},kE[n]);Rm[t]&&(i.glow=Rm[t],i.body=new Ge(i.body).lerp(new Ge(Cm[t]),.55).getHex(),i.body2=new Ge(i.body2).lerp(new Ge(Cm[t]),.35).getHex());let r=e!=null?new Ge(e).lerp(new Ge(i.body),.35):new Ge(i.body);return{body:new nt({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?W.hull.map:null}),body2:new nt({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new Xe({color:je(i.glow,2.6),toneMapped:!1}),dark:new nt({color:789776,roughness:.25,metalness:.3}),panel:new nt({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:W.glass,glowHex:i.glow}}function VE(n,e,t){return new Xs(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function WE(n){let e=new xs;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function ui(n,e,t,i){let r=new k(VE(WE(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Kt=(n,e,t,i)=>new k(new qt(n,e,t),i),wi=(n,e,t,i,r)=>new k(new yn(n,e,t,i),r);function o0(n,e,t,i,r){let s=Sn[n],a=GE(e,i,n),o=new rt,l=new rt;o.add(l);let[u,f,c,h]=t||[0,0,0,0],d=[],m=[1,1.35,.85,1.5][u],v=[1,.8,1.35,.7][u],y=[1,.85,1,1.2][f],p=[1,1.5,1,1.25][f];if(e===0){let S=new k(new ki(1,0),a.body);S.scale.set(2.3*y,.42,2.5*m),l.add(S);let T=new k(new ki(1,0),a.body2);T.scale.set(.75*v,.6,1.9*m),T.position.y=.18,l.add(T);for(let Y of[1,-1]){let ee=wi(.52,.52,.14,8,a.body2);ee.position.set(Y*1.05*y,.28,.15),l.add(ee);let F=wi(.42,.42,.16,8,a.glow);F.position.set(Y*1.05*y,.29,.15),l.add(F);for(let $=-2;$<=2;$++){let se=Kt(.7,.02,.05,a.dark);se.position.set(Y*1.05*y,.38,.15+$*.14),l.add(se)}let X=Kt(.06,.04,.7,a.glow);X.position.set(Y*.5,.22,-1.2*m),X.rotation.y=Y*.35,l.add(X)}let B=Kt(.5,.05,.12,a.glow);B.position.set(0,.42,-.8*m),l.add(B)}else if(e===1){let S=ui([0,2.6*m,.55*v,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*v,1.4],.42,a.body,.06);S.position.y=-.1,l.add(S);let T=ui([0,1.9*m,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);T.position.y=.3,l.add(T);for(let B of[1,-1]){let Y=Kt(.42,.38,3.6,a.body2);Y.position.set(B*.95,0,-.1),l.add(Y);let ee=ui([.2,.2,2.4*y,-.4*p,2.5*y,-1.6*p,.3,-1.2],.18,a.body,.04);ee.scale.x=B,ee.position.set(0,-.05,.3),l.add(ee);let F=ui([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);F.rotation.set(0,0,B*1.2),F.position.set(B*2.3*y,.2,-.9*p),l.add(F);for(let $=0;$<3;$++){let se=Kt(.06,.05,.5,a.glow);se.position.set(B*(1.2+$*.38)*y,.16,-.4-$*.25),l.add(se)}let X=Kt(.05,.05,1.6,a.glow);X.position.set(B*.7,.24,.2),l.add(X)}}else if(e===2){let S=new k(new ns(.62*v,1.9*m,6,14),a.body);S.rotation.x=Math.PI/2,S.position.z=-1.5*m,l.add(S);let T=new k(new tt(.4,16,10),a.glass);T.scale.set(1,.7,1.6),T.position.set(0,.48,-2.2*m),l.add(T);let B=Kt(1.1,.7,3.2,a.body);B.position.set(0,.05,.6),l.add(B);let Y=Kt(.9,.3,1.6,a.panel);Y.position.set(0,.45,.3),l.add(Y);for(let F of[1,-1]){let X=ui([.4,.8,2.9*y,1.6*p,3.1*y,1*p,.6,-1.2],.16,a.body,.05);X.scale.x=F,l.add(X);let $=ui([.8,.55,2.4*y,1.25*p,2.45*y,.95*p,.9,-.5],.06,a.panel,0);$.scale.x=F,$.position.y=.12,l.add($);let se=[.5*F,-.8],ae=[2.95*F*y,-1.6*p],re=ae[0]-se[0],de=ae[1]-se[1],fe=Kt(Math.hypot(re,de),.05,.08,a.glow);fe.position.set((se[0]+ae[0])/2,.14,(se[1]+ae[1])/2),fe.rotation.y=-Math.atan2(de,re),l.add(fe);let Ce=wi(.34,.4,1.8,14,a.body2);Ce.rotation.x=Math.PI/2,Ce.position.set(F*1.25,-.3,.9),l.add(Ce);let ne=ui([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);ne.rotation.set(0,Math.PI/2,F*.25),ne.position.set(F*.3,.4,1.6),l.add(ne);let ge=Kt(.06,.1,.35,a.glow);ge.position.set(F*.45,1.05,2.3),l.add(ge)}let ee=wi(.02,.02,1.6,5,a.body2);ee.rotation.x=Math.PI/2.4,ee.position.set(.6,.5,1.8),l.add(ee)}else{let S=ui([0,2.8*m,.7*v,2.4*m,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*v,2.4*m],.5,a.body,.03);S.position.y=-.25,l.add(S);let T=Kt(1.9,.54,.32,a.body2);T.position.set(0,.02,-.9),T.rotation.y=.35,l.add(T);for(let B=0;B<4;B++){let Y=Kt(.32,.03,.5,a.dark);Y.position.set(B%2?.2:-.2,.27,.35+Math.floor(B/2)*.58),l.add(Y)}for(let B of[1,-1]){let Y=wi(.42,.42,1.6,6,a.body);Y.rotation.x=Math.PI/2,Y.rotation.y=Math.PI/6,Y.position.set(B*1.25,.25,.6),l.add(Y);let ee=wi(.44,.44,.22,6,a.body2);ee.rotation.x=Math.PI/2,ee.position.set(B*1.25,.25,.25),l.add(ee);let F=ui([.4,-.2,2.3*y,-1*p,2.3*y,-2.1*p,.6,-1.7],.12,a.body,0);F.scale.x=B,F.position.y=-.15,l.add(F);let X=Kt(1.8*y,.05,.1,a.body2);X.position.set(B*1.4*y,-.17,-1.45*p+1.1),X.rotation.y=B*-.45,l.add(X);let $=Kt(.14,.14,1.4,a.body);$.position.set(B*2.15*y,-.08,-.2),l.add($)}}let _=h===2?a.glow:a.body2,x=[.06,.1,.045,.08][h],M=[1,1,1.5,.9][h];for(let S of[1,-1]){let T=S*[1.6,1.2,1.55,2.15][e]*y,B=e===0?-.9:e===3?-.95:-1,Y=wi(x,x*1.2,M,8,_);if(Y.rotation.x=Math.PI/2,Y.position.set(T,0,B),l.add(Y),h===3){let ee=new k(new tt(.16,10,8),a.glow);ee.position.set(T,0,B-M/2-.1),l.add(ee)}}let L=[2,3,4,2][c],R=r!=null?r:a.glowHex,D=c===3;for(let S=0;S<L;S++){let T=L===2?S?.55:-.55:L===3?(S-1)*.6:(S-1.5)*.45,B=[2.4,2.45,2.1,2.3][e],Y=wi(D?.3:.2,D?.3:.22,.3,12,a.body2);Y.rotation.x=Math.PI/2,Y.position.set(T,0,B),l.add(Y);let ee=wi(D?.24:.15,D?.24:.15,.05,12,new Xe({color:je(D?6737151:R,2),toneMapped:!1}));ee.rotation.x=Math.PI/2,ee.position.set(T,0,B+.16),l.add(ee);let F=It(D?6737151:R,D?1.2:.9,.4);F.position.set(T,0,B+.45),l.add(F),d.push(F)}if(n===1)for(let S of[1,-1]){let T=Kt(.2,.2,3,a.body2);T.position.set(S*1.75,.05,.7),l.add(T);let B=ui([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);B.rotation.set(0,Math.PI/2,S*-.2),B.position.set(S*1.75,.2,2.2),l.add(B);let Y=Kt(.05,.5,.05,a.glow);Y.position.set(S*1.85,.7,1.9),l.add(Y);let ee=ui([0,.5,.55,.1,.55,-.15,0,.15],.06,a.body2,0);ee.scale.x=S,ee.position.set(S*.45,-.1,-1.35),l.add(ee);let F=wi(.06,.07,2.4,8,a.body2);F.rotation.x=Math.PI/2,F.position.set(S*.9,-.15,-1.9),l.add(F);let X=Kt(.08,.08,.12,a.glow);X.position.set(S*.9,-.15,-3.15),l.add(X)}else if(n===2){let S=new k(new Kn(.2,2.4,10),a.body2);S.rotation.x=-Math.PI/2,S.position.set(0,.1,-3.3),l.add(S);let T=Kt(.06,.06,.5,a.glow);T.position.set(0,.15,-2.6),l.add(T);for(let ee of[1,-1]){let F=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let $=0;$<3;$++){let se=F[$],ae=F[$+1],re=(ae[0]-se[0])*ee,de=ae[1]-se[1],fe=Kt(Math.hypot(re,de),.06,.09,a.glow);fe.position.set((se[0]+ae[0])/2*ee,.32,(se[1]+ae[1])/2),fe.rotation.y=-Math.atan2(de,re),l.add(fe)}let X=ui([0,0,.9,-.8,.2,-.8],.08,a.body,0);X.scale.x=ee,X.position.set(ee*.35,.05,2),l.add(X)}let B=new k(new Yt(.62,.1,8,28),a.body2);B.position.set(0,.1,2.35),l.add(B);let Y=new k(new Yt(.62,.035,6,28),a.glow);Y.position.set(0,.1,2.42),l.add(Y)}else if(n===3){let S=new Xe({color:je(a.glowHex,.9),toneMapped:!1}),T=new k(new Yt(2.55,.09,8,48),a.body2);T.rotation.x=Math.PI/2,T.position.y=.05,l.add(T);let B=new k(new Yt(2.55,.025,6,48),S);B.rotation.x=Math.PI/2,B.position.y=.14,l.add(B);for(let Y=0;Y<4;Y++){let ee=Y*Math.PI/2+Math.PI/4,F=new k(new tt(.13,10,8),S);F.position.set(Math.cos(ee)*2.55,.1,Math.sin(ee)*2.55),l.add(F)}for(let Y of[1,-1]){let ee=Kt(.3,.55,2.2,a.body);ee.position.set(Y*1.85,.05,.1),l.add(ee);let F=Kt(.04,.04,1.6,S);F.position.set(Y*2.02,.2,.1),l.add(F)}}else if(n===4){let S=Kt(.8,.55,1.3,a.body2);S.position.set(0,.6,.8),l.add(S);let T=Kt(.62,.12,.05,a.glow);T.position.set(0,.72,.14),l.add(T);let B=ui([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);B.rotation.set(0,Math.PI/2,0),B.position.set(-.04,.85,1.6),l.add(B);for(let Y of[1,-1]){let ee=wi(.28,.32,.25,12,a.body2);ee.position.set(Y*1.35,.42,-.3),l.add(ee);for(let X of[-.09,.09]){let $=wi(.045,.05,1.1,6,a.body);$.rotation.x=Math.PI/2,$.position.set(Y*1.35+X,.5,-.85),l.add($)}let F=Kt(.16,.16,3.4,a.body2);F.position.set(Y*.75,-.25,.2),l.add(F)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let V=new k(new tt(2.6,32,16),new gn({uniforms:{c:{value:new Ge(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Jn,depthWrite:!1}));return V.scale.set(.85,.5,.95),o.add(V),o.userData={flames:d,shield:V,body:l},o}var or=5,qa=6,el=7,Ls=new URLSearchParams(location.search).get("mode")||"3d",Ic=0,Zo=0,qf=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n+1),Ri=0,Ss=0,Na=0,Cf=0,hh="",ar=0,Wi=null,Pm="",ri=null,Qn=null,Vr=0,Jo=null,XE=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function Ci(n){hh=n,ar=2.4}var bs=!1,Va=!1;function qE(){for(let n of[le,Cn,Ii])for(let e of n)e.mesh=null,e.ringM=null;En&&Vo()}function Yf(){me=Nn,qE(),fh=pe.p.up}function Zf(n){Wf(),Na=0,Jo=null,Qn=null,(!(bs||Va)||n==="3d")&&(bs=!1,$o()),n==="hangar"?(me=or,Ss=pe.p.shipSel):n==="artifact"?(me=qa,Vr=0):n==="rank"?me=el:n==="admin"?(me=Ya,it.tab=0,it.scroll=0,it.data=null,Bo()):n==="3dfree"?bs&&C&&ni?(bs=!1,Yf()):(bs=!1,$o(),me=kn,Rr(-1)):me=kn}window.__openMode=n=>{Ls=n||"3d",Zf(Ls)};function tl(){if(Va){Va=!1,Yf();return}Ls!=="3d"?Wc(bs):me=kn}function YE(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=E/e.length;e.forEach((i,r)=>{let s=ka.find(o=>o[0]===i),a=t*r+t/2;q(s[3],a-g*4.2,n,g*3.4,s[2]),q(ln(Ji(i)),a+g*.8,n,g*2.9,"#fff","center")})}function uh(){I.strokeStyle="#fff",I.lineWidth=2.5*sn,I.beginPath(),I.moveTo(g*9,g*5),I.lineTo(g*5,g*9),I.lineTo(g*9,g*13),I.stroke(),Zt.push({id:"hback",x:0,y:0,w:g*16,h:g*18})}function vi(n,e,t,i,r,s){I.save(),I.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,I.strokeStyle=r||"rgba(120,160,255,.35)",I.lineWidth=1.5*sn,I.beginPath(),I.roundRect(n,e,t,i,g*2.5),I.fill(),I.stroke(),I.restore()}function Qt(n,e,t,i,r,s,a,o){I.save(),I.globalAlpha=o?.4:1,I.strokeStyle=s,I.lineWidth=2*sn,I.fillStyle="rgba(10,14,30,.85)",I.beginPath(),I.roundRect(e-i/2,t-r/2,i,r,r/2),I.fill(),I.stroke(),I.restore(),q(G(n),e,t+1,Math.min(g*3.6,r*.42),o?"#889":"#fff"),o||Zt.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var ZE=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function JE(n){uh(),q(G("TALLER"),E/2,g*9,g*6,U.org),YE(g*17),XE.forEach((t,i)=>{let r=E*(.18+i%3*.32),s=_e*.43+Math.floor(i/3)*g*9;Qt(t,r,s,E*.29,g*7.2,i===Ri?U.org:"rgba(150,170,220,.5)","tab"+i),i===Ri&&(I.fillStyle=U.org,I.fillRect(r-E*.1,s+g*3.4,E*.2,g*.5))});let e=_e*.43+g*19;if(Ri===0?$E(e):Ri===1?KE(e):Ri===2?jE(e):Ri===3?QE(e):Ri===4?eS(e):tS(e),Zo>0&&(Zo-=n),ar>0){ar-=n;let t=Math.min(1,ar*2);vi(E*.08,_e*.36-g*5,E*.84,g*9,U.yel,.9*t),q(hh,E/2,_e*.36,g*3.2,U.yel,"center","bold",t)}}function $E(n){let e=Ss,t=Sn[e],i=pe.p.ships[e],r=Qo(e),s=Rs(pe.p.xp).lv;q("\u25C0",g*8,_e*.25,g*7,"#fff"),Zt.push({id:"sprev",x:0,y:_e*.16,w:g*16,h:_e*.18}),q("\u25B6",E-g*8,_e*.25,g*7,"#fff"),Zt.push({id:"snext",x:E-g*16,y:_e*.16,w:g*16,h:_e*.18}),q(G(t.name),E/2,g*24,g*5,"#fff"),q(ue("Nivel {0} / 50",i.lv)+"  "+ZE(r.stars),E/2,g*29.5,g*3.4,U.yel),vi(E*.06,_e*.37-g*3,E*.88,g*6,null,.6),q(G("Forma")+": "+G(Tf[r.tier])+" \xB7 "+G(t.desc),E/2,_e*.37,g*2.7,"#fff","center","normal",1,E*.84);let a=[2600,2100,520,3800],o=n;if(vi(E*.04,o-g*4,E*.92,g*5.4*4+g*2.4,null,.72),t0.forEach((u,f)=>{q(G(u),E*.08,o,g*3,"#fff","left","bold",1,E*.25),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.34,o-g*1,E*.42,g*2),I.fillStyle=[U.red,U.cyan,U.grn,U.org][f],I.fillRect(E*.34,o-g*1,E*.42*Oe(r.v[f]/a[f],0,1),g*2),q(ln(r.v[f]),E*.92,o,g*3.2,"#fff","right"),o+=g*5.4}),o+=g*2,!i.own){let u=s>=t.rank;q(ue("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,G(Gf[Math.min(10,Math.floor(t.rank/10))]),t.plans),E/2,o,g*2.8,u?U.grn:U.red,"center","bold",1,E*.9),Qt("DESBLOQUEAR",E/2,o+g*9,E*.6,g*9,U.grn,"sunlock",!u||Ji("plan")<t.plans);return}let l=Xf(e);l?(q(G("Coste de mejora")+": "+NE(l.cost),E/2,o,g*2.8,Af(l.cost)?"#fff":U.red,"center","bold",1,E*.9),Qt(l.evolve?"EVOLUCIONAR":"MEJORAR",E*.3,o+g*9,E*.4,g*9,l.evolve?U.pur:U.org,"sup",!Af(l.cost))):q(G("\xA1Nivel m\xE1ximo!"),E*.3,o+g*9,g*3.4,U.yel),l&&l.evolve&&q(ue("Evoluciona a {0}",G(Tf[i.evo+1])),E/2,o+g*4.2,g*2.6,U.pur,"center","normal"),Qt(pe.p.shipSel===e?"EN USO":"USAR",E*.73,o+g*9,E*.36,g*9,U.cyan,"suse",pe.p.shipSel===e)}function KE(n){let e=pe.p.shipSel,t=pe.p.ships[e];q(G(Sn[e].name),E/2,g*24,g*5,"#fff"),q(G("Piezas de la nave que est\xE1s usando"),E/2,g*29.5,g*2.8,U.gry,"center","normal",1,E*.94);let i=n;Vf.forEach((r,s)=>{let a=t.parts[s],o=ws[s][a];vi(E*.05,i-g*4.5,E*.9,g*11),q(G(r),E/2,i-g*2.2,g*2.5,U.cyan,"center","bold",1,E*.55),q(G(o.n),E/2,i+g*1.2,g*3.6,"#fff","center","bold",1,E*.55);let l=o.m?o.m.map((u,f)=>u?`+${Math.round(u*100)}% ${G(t0[f])}`:"").filter(Boolean).join(" \xB7 "):G("Sin bonificaci\xF3n");q(l,E/2,i+g*4.3,g*2.4,U.grn,"center","normal",1,E*.58),q("\u25C0",E*.12,i+g*1,g*5,"#fff"),Zt.push({id:"pp"+s,x:E*.05,y:i-g*4.5,w:E*.2,h:g*10.5}),q("\u25B6",E*.88,i+g*1,g*5,"#fff"),Zt.push({id:"pn"+s,x:E*.75,y:i-g*4.5,w:E*.2,h:g*10.5}),i+=g*12.5}),q(G("Las piezas se desbloquean con tu rango o en c\xE1psulas."),E/2,i,g*2.6,U.gry,"center","normal",1,E*.9)}function jE(n){q(G("TECNOLOG\xCDAS"),E/2,g*24,g*4.6,"#fff"),q(G("Mejoras generales para todas las naves"),E/2,g*29.5,g*2.8,U.gry,"center","normal",1,E*.94),I.save(),I.beginPath(),I.rect(0,n-g*5,E,_e-n+g*5),I.clip();let e=g*12.5,t=Math.max(0,wf.length*e-(_e-n));Na=Oe(Na,0,t),wf.forEach((i,r)=>{let s=n+r*e-Na;if(s<n-e||s>_e+e)return;let a=pe.p.up[r]|0,o=n0[r];vi(E*.04,s-g*4.8,E*.92,g*11),q(G(i),E*.08,s-g*1.4,g*3.1,"#fff","left","bold",1,E*.48),q(G(CE[r]),E*.08,s+g*3,g*2.3,U.gry,"left","normal",1,E*.62);for(let l=0;l<o;l++)I.fillStyle=l<a?U.org:"rgba(255,255,255,.15)",I.fillRect(E*.58+l*g*3,s-g*2.8,g*2.3,g*1.4);if(a<o){let l=i0(r,a)*10;Qt(ln(l)+" \u25C6",E*.82,s+g*.5,E*.22,g*7,U.yel,"up"+r,Ji("cr")<l)}else q(G("M\xC1X"),E*.82,s+g*.5,g*3,U.grn)}),I.restore()}function QE(n){q(G("PINTURA Y ESTELA"),E/2,g*24,g*4.6,"#fff"),q(ue("Gratis \xB7 cada nave guarda la suya: {0}",Sn[pe.p.shipSel].name),E/2,g*29.5,g*2.8,U.gry,"center","normal",1,E*.94);let e=n;q(G("PINTURA"),E*.08,e,g*3,U.gry,"left","normal"),e+=g*7,Ga.forEach((t,i)=>{let r=E*(.12+i%5*.19),s=e+Math.floor(i/5)*g*13;I.beginPath(),I.arc(r,s,g*4.2,0,7),I.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),I.fill(),I.strokeStyle="rgba(255,255,255,.45)",I.lineWidth=1.5*sn,I.stroke(),pe.p.paint===i&&(I.strokeStyle=U.yel,I.lineWidth=3*sn,I.stroke()),q(G(t[0]),r,s+g*6.3,g*2.3,"#fff","center","normal",1,E*.18),Zt.push({id:"paint"+i,x:r-g*5,y:s-g*5,w:g*10,h:g*12})}),e+=g*30,q(G("ESTELA DE LOS MOTORES"),E*.08,e,g*3,U.gry,"left","normal"),e+=g*7,qo.forEach((t,i)=>{let r=E*(.12+i*.19);I.beginPath(),I.arc(r,e,g*4.2,0,7),I.fillStyle="#"+t[1].toString(16).padStart(6,"0"),I.fill(),pe.p.trail===i&&(I.strokeStyle="#fff",I.lineWidth=3*sn,I.stroke()),q(G(t[0]),r,e+g*6.3,g*2.3,"#fff","center","normal",1,E*.18),Zt.push({id:"trail"+i,x:r-g*5,y:e-g*5,w:g*10,h:g*12})})}function eS(n){q(G("C\xC1PSULAS ESPACIALES"),E/2,g*24,g*4.6,"#fff"),q(ue("Tienes {0}",Ji("caps")),E/2,g*29.5,g*3.2,U.org);let e=n,t=Ps(G("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),E*.84,g*2.8);vi(E*.05,e-g*3.5,E*.9,t.length*g*4.2+g*2.6,null,.72),t.forEach(i=>{q(i,E/2,e,g*2.8,"#fff","center","normal"),e+=g*4.2}),Qt("ABRIR C\xC1PSULA",E/2,e+g*8,E*.62,g*10,U.org,"capopen",Ji("caps")<1),Jo&&(e+=g*22,vi(E*.1,e-g*6,E*.8,g*12,U.yel),q(Jo,E/2,e,g*3.6,U.yel))}function tS(n){q(G("TIENDA DE CRISTALES"),E/2,g*24,g*4.6,"#fff"),q(G("Todo se puede ganar jugando: los cristales solo aceleran"),E/2,g*29.5,g*2.6,U.gry,"center","normal",1,E*.94);let e=n;s0.forEach((t,i)=>{let r=ka.find(s=>s[0]===t.give[0]);vi(E*.05,e-g*4.2,E*.9,g*8.4),q(`${r[3]} ${ln(t.give[1])} ${G(r[1])}`,E*.09,e,g*2.9,r[2],"left","bold",1,E*.6),Qt(`${t.c} \u25C7`,E*.82,e,E*.2,g*6.4,"#7FFFF0","shop"+i,Ji("crys")<t.c),e+=g*9.6}),e+=g*3,q(G("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),E/2,e,g*2.6,U.yel,"center","bold",1,E*.9),e+=g*6,ch.forEach((t,i)=>{q(`\u25C7 ${t[1]} \xB7 ${G(t[0])}`,E*.09,e,g*2.7,"#7FFFF0","left","normal",1,E*.62),as?Qt(t[2],E*.84,e,E*.2,g*4.6,U.grn,"pack"+i):q(G(t[2]),E*.91,e,g*2.7,U.gry,"right","normal"),e+=g*5.4}),q(pe.p.pass3?G("PASE GAL\xC1CTICO: activo"):`\u2605 ${G("Pase Gal\xE1ctico: niveles 3D 11-100")}`,E*.09,e,g*2.7,U.mag,"left","bold",1,E*.62),pe.p.pass3||(as?Qt(za,E*.84,e,E*.2,g*4.6,U.grn,"passbuy"):q(za,E*.91,e,g*2.7,U.gry,"right","normal"))}function l0(n){let e=Ss;if(n==="hback")fn(),tl();else if(n.startsWith("tab"))Ri=+n.slice(3),Na=0,Jo=null;else if(n==="sprev")Ss=(Ss+Sn.length-1)%Sn.length;else if(n==="snext")Ss=(Ss+1)%Sn.length;else if(n==="sup"){let t=Xf(e).evolve;OE(e)&&(Ci(t?ue("\xA1{0} evoluciona a {1}!",Sn[e].name,G(Tf[pe.p.ships[e].evo])):ue("{0} sube al nivel {1}",Sn[e].name,pe.p.ships[e].lv)),Bn(.1))}else if(n==="sunlock")UE(e)&&Ci(ue("\xA1{0} desbloqueada!",Sn[e].name));else if(n==="suse")pe.p.shipSel=e,pe.p.paint=pe.p.ships[e].paint|0,pe.p.trail=pe.p.ships[e].trail|0,fn(),Ci(ue("Pilotas la {0}",Sn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=pe.p.ships[pe.p.shipSel],r=ws[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!Rf(t,s));o++);s===i.parts[t]?Ci(G("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,fn());let a=ws[t].map((o,l)=>l).filter(o=>!Rf(t,o));if(a.length&&s===i.parts[t]){let o=ws[t][a[0]];Ci(ue("Siguiente: {0} (rango {1})",G(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=i0(t,pe.p.up[t]|0);pe.p.scrap>=i&&pe.p.up[t]<n0[t]&&(pe.p.scrap-=i,pe.p.up[t]++,Gr(10),fn(),Ci(ue("{0} nivel {1}",G(wf[t]),pe.p.up[t])))}else if(n.startsWith("paint"))pe.p.paint=pe.p.ships[pe.p.shipSel].paint=+n.slice(5),fn();else if(n.startsWith("trail"))pe.p.trail=pe.p.ships[pe.p.shipSel].trail=+n.slice(5),fn();else if(n.startsWith("pack"))Ft={k:"pack",i:+n.slice(4),ph:0,t:0};else if(n==="passbuy")Ft={k:"pass",ph:0,t:0};else if(n==="capopen"){let t=HE();t&&(Jo=t.part?ue("\xA1Pieza nueva: {0} ({1})!",G(ws[t.part[0]][t.part[1]].n),G(Vf[t.part[0]])):`+${ln(t.n)} ${G(ka.find(i=>i[0]===t.k)[1])}`,Bn(.08))}else if(n.startsWith("shop")){let t=s0[+n.slice(4)];jo({crys:t.c})&&(ai(t.give[0],t.give[1]),fn(),Ci(`+${ln(t.give[1])} ${G(ka.find(i=>i[0]===t.give[0])[1])}`))}}function nS(n){Vr+=n,uh(),q(G("ARTEFACTO ALIEN\xCDGENA"),E/2,g*10,g*5,"#C8F7FF");let e=Yo();if(Qn){let t=rr[Qn.rar];I.save(),I.shadowColor=t,I.shadowBlur=g*4,q(G(bf[Qn.rar]),E/2,g*18,g*7,t),I.restore(),q(G("CALIDAD DEL PREMIO"),E/2,g*13.5,g*2.4,U.gry,"center","normal"),Qn.n>1&&q(ue("{0} artefactos abiertos \xB7 mejor calidad",Qn.n),E/2,g*25,g*2.8,U.gry,"center","normal");let i=_e*.6;for(let r in Qn.got){let s=ka.find(a=>a[0]===r);q(`${s[3]} +${ln(Qn.got[r])} ${G(s[1])}`,E/2,i,g*3.3,s[2]),i+=g*5.2}typeof pe.p.cores=="number"&&(q(ue("+{0} carga de energ\xEDa",Qn.n||1),E/2,i,g*3,U.cyan),i+=g*5.2)}else{if(q(e?e>1?ue("\xD7{0} \xB7 se abren todos a la vez",e):G("Listo para abrir"):G("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),E/2,g*17,g*3,e?U.grn:U.gry,"center","normal"),e>1&&(I.save(),I.fillStyle=U.red,I.beginPath(),I.arc(E*.66,_e*.24,g*5,0,7),I.fill(),I.restore(),q("\xD7"+e,E*.66,_e*.24,g*4,"#fff")),e){let s=.6+.4*Math.sin(Vr*5);q(G(e>1?"Toca el artefacto para abrirlos":"Toca el artefacto para abrirlo"),E/2,_e*.55,g*3.4,"#fff","center","bold",s),Zt.push({id:"artopen",x:E*.15,y:_e*.2,w:E*.7,h:_e*.4})}let t=nh(Rs(pe.p.xp).lv,pe.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=_e*.7;q(G("CALIDAD DEL PREMIO SEG\xDAN TU RANGO"),E/2,r,g*2.6,U.gry),r+=g*5,bf.forEach((s,a)=>{let o=E*(.1+a%3*.3)+E*.05,l=r+Math.floor(a/3)*g*6;q(`${G(s)} ${(t[a]/i*100).toFixed(1)}%`,o+E*.04,l,g*2.5,rr[a])})}Qt("VOLVER",E/2,_e-g*11,E*.6,g*10,U.pur,"hback")}function iS(n){if(n==="hback")tl();else if(n==="artopen"){let e=BE();if(e){Qn=e,Vr=0;for(let t=0;t<70;t++)mi.push({x:0,y:-10.8,z:-2,vx:w(-12,12),vy:w(-12,12),vz:w(-12,12),t:0,life:w(.6,1.4),col:rr[e.rar]});Bn(.2),Mt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(Qn=null,Vr=0)}function sS(){uh();let n=Rs(pe.p.xp);q(G("RANGO GAL\xC1CTICO"),E/2,g*10,g*6,U.yel),q(G(n.name),E/2,g*21,g*8,"#fff"),q(ue("Nivel {0}",n.lv),E/2,g*29,g*4.8,U.cyan),I.fillStyle="rgba(255,255,255,.12)",I.fillRect(E*.1,g*33.5,E*.8,g*2.6),I.fillStyle=U.cyan,I.fillRect(E*.1,g*33.5,E*.8*(n.need?n.into/n.need:1),g*2.6),q(n.need?ue("{0} / {1} EXP",ln(n.into),ln(n.need)):G("\xA1Rango m\xE1ximo!"),E/2,g*40,g*3.4,"#fff","center","normal");let e=g*50,t=_e-g*35,i=Oe((t-e-g*58)/11,g*3.8,g*6),r=Math.min(g*4,i*.7);vi(E*.05,e-i*.7-g*4.5,E*.9,i*11+i*.4+g*4.5,null,.55),q(G("RANGO"),E*.1,e-g*4,g*2.3,U.gry,"left"),q(G("NOMBRE"),E*.27,e-g*4,g*2.3,U.gry,"left"),q(G("PREMIO DEL ARTEFACTO"),E*.78,e-g*4,g*2.3,U.gry,"center","bold",1,E*.3);let s=e;Gf.forEach((o,l)=>{let u=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=u&&n.lv<=f;q(l===10?"100":`${u}-${f}`,E*.1,s,r,c?U.yel:U.gry,"left",c?"bold":"normal"),q(G(o),E*.27,s,r*1,c?U.yel:"#dde","left",c?"bold":"normal",1,E*.38);let h=nh(c?n.lv:u,0),d=h.reduce((x,M)=>x+M,0),m=E*.67,v=E*.17,y=i*.42,p=s-y/2,_=m;I.save(),I.globalAlpha=c?1:.75,h.forEach((x,M)=>{let L=v*x/d;I.fillStyle=rr[M],I.fillRect(_,p,L+.5,y),_+=L}),I.restore(),c&&(I.strokeStyle=U.yel,I.lineWidth=g*.35,I.strokeRect(m-g*.4,p-g*.4,v+g*.8,y+g*.8)),q(Math.round((h[3]+h[4]+h[5])/d*100)+"%",E*.91,s,r*.85,c?U.yel:rr[3],"right",c?"bold":"normal"),s+=i}),q(G("% = probabilidad de premio \xE9pico o mejor"),E/2,s+i*.05,g*2.3,U.gry,"center","normal");{let o=Math.min(6,pe.p.chestStreak|0),l=nh(n.lv,o),u=l.reduce((h,d)=>h+d,0),f=g*2.8,c=s+i*.05+g*6.5;q(o>1?ue("TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS",n.lv,o):ue("TU ARTEFACTO AHORA \xB7 RANGO {0}",n.lv),E/2,c,g*2.9,U.cyan,"center","bold",1,E*.9),c+=g*5.2,bf.forEach((h,d)=>{let m=E*(d%2?.54:.1),v=c+Math.floor(d/2)*g*5;I.fillStyle=rr[d],I.fillRect(m,v-f*.4,f*.8,f*.8),q(`${G(h)} ${(l[d]/u*100).toFixed(1).replace(".",yi?".":",")}%`,m+f*1.15,v,f*1.1,rr[d],"left","normal",1,E*.36)}),s=c+g*15}s+=g*3,q(G("PR\xD3XIMOS DESBLOQUEOS"),E/2,s,g*3.6,U.grn),s+=g*6;let a=[];Sn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,ue("Nave {0}",G(o.name))])}),ws.forEach((o,l)=>o.forEach(u=>{u.rank>n.lv&&a.push([u.rank,ue("{0}: {1}",G(Vf[l]),G(u.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,3).forEach(o=>{q(`${G("Rango")} ${o[0]} \xB7 ${o[1]}`,E/2,s,g*3.2,"#fff","center","normal",1,E*.9),s+=g*4.8}),Ps(G("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),E*.88,g*3).forEach((o,l)=>q(o,E/2,_e-g*31+l*g*4.2,g*3,U.gry,"center","normal")),Qt("VOLVER",E/2,_e-g*11,E*.6,g*10,U.pur,"hback")}function rS(){let n=new rt,e=new k(new ii(1.4,0),new Gi({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new k(new ki(.8,0),new Xe({color:je(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new k(new Yt(2.1+a*.45,.05,8,80),new Xe({color:je(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=It(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new k(new dc(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function aS(n){if(me===or&&Ri<=1){let t=Ri===1?pe.p.shipSel:Ss,i=pe.p.ships[t],r=Qo(t),s=[t,r.tier,i.parts.join(""),i.paint|0,i.trail|0].join("|");s!==Pm&&(Wi&&Tt.remove(Wi),Wi=o0(t,r.tier,i.parts,Ga[i.paint|0][1],qo[i.trail|0][1]),Pm=s,Tt.add(Wi)),Wi.visible=!0,Cf+=n*.5,Wi.position.set(0,11.6,6),Wi.rotation.set(.45,Cf,0),Wi.scale.setScalar(1.05),i.own||Wi.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else Wi&&(Wi.visible=!1);if(me===qa){ri||(ri=rS(),Tt.add(ri)),ri.visible=!Qn||Vr<.25;let t=Qn?rr[Qn.rar]:"#66aaff",i=new Ge(t);ri.position.set(0,10.8,2),ri.rotation.y+=n*(Yo()?.9:.3);let r=Yo()?1+Math.sin(ie*4)*.06:1;ri.scale.setScalar(r*(Qn?1+Vr*4:1)),ri.userData.core.material.emissive.copy(i),ri.userData.inner.material.color.copy(i).multiplyScalar(2.5),ri.userData.halo.material.color.copy(i).multiplyScalar(2),ri.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),ri.userData.shards.forEach((s,a)=>{let o=ie*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(ie*2,ie*3,0)})}else ri&&(ri.visible=!1)}var oS={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch(Ls==="3dfree"?"musica-3d-libre.mp3":"musica-3d-aventura.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function Wc(n){if(Ho(),fn(),Pt)try{Pt.close()}catch{}else if(Xa)try{parent.postMessage({h3d:"close",keep:!!n},"*")}catch{}else location.href="index.html"}function lS(){fn(),me===Nn&&(Va=!0),Zf("hangar")}Wf();var fh=pe.p.up,ft=n=>fh[n]|0;window.__h3dState=()=>me;window.__h3dRefresh=()=>{Wf(),fh=pe.p.up,typeof Vo=="function"&&Vo()};window.__h3dKeep=()=>bs;window.__h3dBack=()=>me===Lt?(me=Nn,!0):me===Nn||me===Wa||me===Ko?Ls==="3dfree"?(me===Nn&&(bs=!0),fn(),!1):(me=kn,$o(),!0):Ft?(Ft.ph!==1&&(Ft=null),!0):me===or||me===qa||me===el||me===Ya?(fn(),Va?(Va=!1,Yf(),!0):Ls!=="3d"?!1:(me=kn,!0)):!1;var Ya=8,ih="https://script.google.com/macros/s/AKfycbzfh_TxZWCefIgPWmMGJVAtsGrjHIKasIQqOqbxrEaQVS0CgegLUZQJnL3Oa7wwz9goSg/exec",Lc={l2:"#22F0FF",a2:"#FF2BD6",l3:"#39FF88",a3:"#FFE14A",ot:"#5B6478"},Im={l2:"2D libre",a2:"2D aventura",l3:"3D libre",a3:"3D aventura",ot:"Men\xFAs y taller"},it={tab:0,days:7,data:null,busy:!1,err:"",scroll:0,maxScroll:0,statsOn:null,setBusy:!1},Ft=null;function Jf(){try{if(Pt&&Pt.recUrl)return String(Pt.recUrl()||"")||ih}catch{}return String(Vn.get("lb_url","")||"").trim()||ih}function sh(){try{if(Pt&&Pt.adminKey)return String(Pt.adminKey()||"")}catch{}return String(Vn.get("admin_key","")||"")}var cS=0,zo={};window.__recCb=(n,e)=>{let t=zo[n];delete zo[n],t&&t(e)};async function c0(n){if(Pt&&Pt.recGet)return new Promise((i,r)=>{let s=++cS;zo[s]=a=>{if(!a)r(new Error("net"));else try{i(JSON.parse(a))}catch(o){r(o)}},Pt.recGet(s,n),setTimeout(()=>{zo[s]&&(delete zo[s],r(new Error("timeout")))},25e3)});let e=Jf(),t=await fetch(e+(e.includes("?")?"&":"?")+n,{cache:"no-store",redirect:"follow"});if(!t.ok)throw new Error("http "+t.status);return t.json()}async function Bo(){if(!it.busy){it.busy=!0,it.err="";try{let n=await c0("action=stats&days="+it.days+"&key="+encodeURIComponent(sh()));n&&typeof n.stats=="boolean"&&(it.statsOn=n.stats),n&&n.ok&&n.total?(it.data=n,it.statsOn=!!n.stats):n&&n.error==="clave incorrecta"?it.err=G("Clave de administrador incorrecta: sal del modo administrador y vuelve a entrar"):it.err=G("Actualiza el servidor (Code.gs v6)")}catch{it.err=G("Sin conexi\xF3n con el servidor")}it.busy=!1}}async function hS(n){if(!it.setBusy){it.setBusy=!0;try{let e=await c0("action=setstats&on="+(n?1:0)+"&key="+encodeURIComponent(sh()));e&&e.ok?(it.statsOn=!!e.stats,Ci(G(it.statsOn?"Estad\xEDsticas ACTIVADAS para todos los jugadores":"Estad\xEDsticas DESACTIVADAS"))):Ci(G(e&&e.error==="clave incorrecta"?"Clave incorrecta":"Actualiza el servidor (Code.gs v6)"))}catch{Ci(G("Sin conexi\xF3n con el servidor"))}it.setBusy=!1}}function uS(){try{Pt&&Pt.adminExit?Pt.adminExit():(Vn.set("admin_ok",!1),Vn.set("admin_key",""),Xa&&parent.postMessage({h3d:"adminexit"},"*"))}catch{}as=!1,tl()}function fS(){if(document.getElementById("srvdlg"))return;let n=document.createElement("div");n.id="srvdlg",n.style.cssText="position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;font:15px system-ui,-apple-system,Roboto,sans-serif";let e="flex:1;padding:11px 6px;border-radius:22px;border:2px solid;background:#0a0e1e;color:#fff;font-weight:bold;font-size:13px";n.innerHTML='<div style="background:#0a1022;border:2px solid #22F0FF;border-radius:16px;padding:18px;width:88%;max-width:440px;color:#fff;box-sizing:border-box"><div style="font-weight:bold;font-size:18px;margin-bottom:6px">'+G("Servidor de r\xE9cords")+'</div><div style="font-size:13px;color:#C3CBDD;margin-bottom:10px">'+G("URL de la aplicaci\xF3n web de Google Apps Script (termina en /exec). Solo cambia en este dispositivo: los jugadores usan la que va dentro de la app.")+'</div><textarea id="srvu" rows="4" spellcheck="false" style="width:100%;box-sizing:border-box;font:13px monospace;background:#05081A;color:#fff;border:1px solid #567;border-radius:8px;padding:8px;resize:none"></textarea><div id="srvm" style="font-size:12px;color:#FF4D5E;min-height:16px;margin-top:6px"></div><div style="display:flex;gap:8px;margin-top:8px"><button id="srvc" style="'+e+';border-color:#8890a8">'+G("CANCELAR")+'</button><button id="srvd" style="'+e+';border-color:#FFE14A">'+G("POR DEFECTO")+'</button><button id="srvs" style="'+e+';border-color:#39FF88">'+G("GUARDAR")+"</button></div></div>",document.body.appendChild(n);let t=n.querySelector("#srvu"),i=n.querySelector("#srvm");t.value=Jf();let r=()=>n.remove();n.querySelector("#srvc").onclick=r,n.querySelector("#srvd").onclick=()=>{t.value=ih},n.querySelector("#srvs").onclick=()=>{let s=t.value.trim().replace(/\s+/g,"");if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(s)&&!/^http:\/\/(localhost|127\.0\.0\.1)[:\/]/.test(s)){i.textContent=G("La URL debe empezar por https://script.google.com/macros/s/ y terminar en /exec");return}let a=s===ih?"":s;try{Pt&&Pt.setRecUrl?Pt.setRecUrl(a):(Vn.set("lb_url",a),Xa&&parent.postMessage({h3d:"srvset"},"*"))}catch{}r(),Ci(G("Servidor guardado")),it.data=null,it.statsOn=null,Bo()},setTimeout(()=>t.focus(),50)}var Lm=n=>(n/60).toFixed(n<600?1:0).replace(".",yi?".":",");function dS(n){if(uh(),ar>0&&(ar-=n),q(G("ADMINISTRADOR"),E/2,g*10,g*5.4,U.org),!as){q(G("Solo para el administrador"),E/2,_e/2,g*3.6,U.gry),Qt("VOLVER",E/2,_e-g*11,E*.6,g*10,U.pur,"hback");return}["ESTAD\xCDSTICAS","TIENDA","AJUSTES"].forEach((s,a)=>Qt(s,E*(.2+a*.3),g*19,E*.28,g*7,a===it.tab?U.org:"rgba(150,170,220,.5)","atab"+a));let e=g*25,t=_e-g*19;I.save(),I.beginPath(),I.rect(0,e,E,t-e),I.clip();let i=Zt.length,r=e+g*5-it.scroll;it.tab===0?r=pS(r):it.tab===1?r=mS(r):r=gS(r),I.restore();for(let s=Zt.length-1;s>=i;s--){let a=Zt[s];(a.y+a.h<e||a.y>t)&&Zt.splice(s,1)}if(it.maxScroll=Math.max(0,r+it.scroll-t+g*4),it.scroll=Oe(it.scroll,0,it.maxScroll),it.maxScroll>0){let s=t-e,a=Math.max(g*6,s*s/(s+it.maxScroll)),o=e+(s-a)*(it.scroll/it.maxScroll);I.fillStyle="rgba(255,255,255,.3)",I.fillRect(E-g*2.2,o,g*1.1,a)}ar>0&&q(hh,E/2,_e-g*22,g*3,U.yel,"center","bold",Math.min(1,ar*2),E*.92),Qt("VOLVER",E/2,_e-g*11,E*.6,g*10,U.pur,"hback")}function Dc(n,e,t,i,r,s,a){vi(n,e,t,i,null,.7),q(s,n+t/2,e+i*.42,g*5,a,"center","bold",1,t*.9),q(G(r),n+t/2,e+i*.78,g*2.3,U.gry,"center","normal",1,t*.92)}function pS(n){[7,30,90].forEach((h,d)=>Qt(ue("{0} D\xCDAS",h),E*(.2+d*.25),n,E*.22,g*6.4,h===it.days?U.cyan:"rgba(150,170,220,.45)","adays"+h)),Qt("\u21BB",E*.88,n,E*.12,g*6.4,U.grn,"areload"),n+=g*8;let e=it.data;if(it.busy&&!e)return q(G("Cargando\u2026"),E/2,n+g*10,g*3.6,U.cyan),n+g*20;if(it.err&&(Ps(it.err,E*.86,g*3.2).forEach((h,d)=>q(h,E/2,n+g*6+d*g*4.5,g*3.2,U.red,"center","normal")),n+=g*16,!e)||!e)return n;e.stats||(q(G("La recogida de estad\xEDsticas est\xE1 DESACTIVADA (AJUSTES)"),E/2,n,g*2.8,U.yel,"center","bold",1,E*.92),n+=g*6);let t=E*.43,i=g*15;Dc(E*.05,n,t,i,"jugadores distintos",ln(e.users),U.cyan),Dc(E*.52,n,t,i,"min al d\xEDa por jugador",Lm(e.perUserDay),U.grn),n+=i+g*2.5,Dc(E*.05,n,t,i,"horas en total",(e.total.tt/3600).toFixed(1).replace(".",yi?".":","),U.yel),Dc(E*.52,n,t,i,ue("valoraci\xF3n media \xB7 {0}",e.rate.n),e.rate.n?"\u2605 "+e.rate.avg.toFixed(1).replace(".",yi?".":","):"\u2014","#FFC83A"),n+=i+g*6,q(G("MINUTOS AL D\xCDA POR MODO"),E*.06,n,g*3,"#fff","left"),n+=g*4;let r=g*34,s=E*.12,a=E*.82,o=e.daily.length,l=Math.max(60,...e.daily.map(h=>h.tt))/60;vi(E*.04,n-g*1.5,E*.92,r+g*11,null,.6),I.strokeStyle="rgba(255,255,255,.12)",I.lineWidth=1;for(let h=0;h<=4;h++){let d=n+r-r*h/4;I.beginPath(),I.moveTo(s,d),I.lineTo(s+a,d),I.stroke(),q(String(Math.round(l*h/4)),s-g*1.2,d,g*2,U.gry,"right","normal")}let u=a/o;e.daily.forEach((h,d)=>{let m=n+r;[["l2",h.l2],["a2",h.a2],["l3",h.l3],["a3",h.a3],["ot",Math.max(0,h.tt-h.l2-h.a2-h.l3-h.a3)]].forEach(([y,p])=>{let _=r*(p/60)/l;_>0&&(I.fillStyle=Lc[y],I.fillRect(s+d*u+u*.15,m-_,Math.max(1,u*.7),_),m-=_)}),(o<=10||d%Math.ceil(o/7)===0||d===o-1)&&q(h.d.slice(8)+"/"+h.d.slice(5,7),s+d*u+u/2,n+r+g*2.6,g*1.9,U.gry,"center","normal")});{let h=E*.07,d=n+r+g*7;["l2","a2","l3","a3","ot"].forEach(m=>{I.fillStyle=Lc[m],I.fillRect(h,d-g*.9,g*1.8,g*1.8);let v=G(Im[m]);q(v,h+g*2.4,d,g*2,"#dde","left","normal"),I.font=`normal ${g*2}px ${Xc}`,h+=I.measureText(v).width+g*5})}n+=r+g*15,q(G("REPARTO DEL TIEMPO DE JUEGO"),E*.06,n,g*3,"#fff","left"),n+=g*5,["l2","a2","l3","a3"].forEach(h=>{let d=e.modePct[h]||0;q(G(Im[h]),E*.06,n,g*2.6,Lc[h],"left","bold",1,E*.26),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.32,n-g*1.4,E*.3,g*2.8),I.fillStyle=Lc[h],I.fillRect(E*.32,n-g*1.4,E*.3*d,g*2.8),q(Math.round(d*100)+"%",E*.64,n,g*2.5,"#fff","left"),q(ue("{0} min/d\xEDa",Lm(e.modeAvg[h]||0)),E*.95,n,g*2.2,U.gry,"right","normal"),n+=g*5.4}),q(ue("Media por jugador y d\xEDa \xB7 {0} sesiones en total",ln(e.total.ses)),E/2,n,g*2.2,U.gry,"center","normal",1,E*.9),n+=g*7,q(G("VALORACIONES"),E*.06,n,g*3,"#fff","left"),q(ue("siempre: \u2605 {0} \xB7 {1}",e.rateAll.n?e.rateAll.avg.toFixed(1):"\u2014",e.rateAll.n),E*.94,n,g*2.3,U.gry,"right","normal"),n+=g*5;let f=Math.max(1,...e.rate.dist);for(let h=5;h>=1;h--){let d=e.rate.dist[h-1];q("\u2605".repeat(h),E*.06,n,g*2.4,"#FFC83A","left","bold"),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.34,n-g*1.3,E*.48,g*2.6),I.fillStyle="#FFC83A",I.fillRect(E*.34,n-g*1.3,E*.48*d/f,g*2.6),q(String(d),E*.94,n,g*2.4,"#fff","right"),n+=g*4.6}let c=Object.keys(e.plat||{}).map(h=>`${h}: ${e.plat[h]}`).join(" \xB7 ");return c&&(n+=g*2,q(ue("Plataformas (jugador \xD7 d\xEDa) \xB7 {0}",c),E/2,n,g*2.2,U.gry,"center","normal",1,E*.92),n+=g*4),q(G("Tambi\xE9n en la hoja \xABResumen\xBB de tu Google Sheet"),E/2,n+g*2,g*2.2,U.gry,"center","normal"),n+g*6}function mS(n){return Ps(G("Compras SIMULADAS: as\xED ver\xE1 el jugador la compra cuando actives Google Play Billing. No se cobra nada y solo las ve el administrador."),E*.88,g*2.7).forEach((e,t)=>q(e,E/2,n+t*g*3.8,g*2.7,U.yel,"center","normal")),n+=g*13,q(ue("Tienes {0} cristales",ln(Ji("crys"))),E/2,n,g*3.2,"#7FFFF0"),n+=g*7,ch.forEach((e,t)=>{vi(E*.05,n-g*4.5,E*.9,g*9),q(`\u25C7 ${e[1]} \xB7 ${G(e[0])}`,E*.09,n,g*2.9,"#7FFFF0","left","bold",1,E*.55),Qt(e[2],E*.8,n,E*.24,g*6.4,U.grn,"pack"+t),n+=g*11}),vi(E*.05,n-g*4.5,E*.9,g*9),q(pe.p.pass3?G("PASE GAL\xC1CTICO: activo"):`\u2605 ${G("Pase Gal\xE1ctico: niveles 3D 11-100")}`,E*.09,n,g*2.7,U.mag,"left","bold",1,E*.55),pe.p.pass3||Qt(za,E*.8,n,E*.24,g*6.4,U.grn,"passbuy"),n+=g*13,Qt("QUITAR PASE Y SECTORES (PRUEBAS)",E/2,n,E*.8,g*7,U.red,"apassreset"),n+g*8}function gS(n){let e=it.statsOn;return q(G("ESTAD\xCDSTICAS DE USO"),E*.06,n,g*3,"#fff","left"),n+=g*5,Ps(G("Tiempo de juego an\xF3nimo por d\xEDa y modo, y la pantalla de valoraci\xF3n. Afecta a todos los jugadores."),E*.88,g*2.6).forEach((t,i)=>q(t,E*.06,n+i*g*3.6,g*2.6,U.gry,"left","normal")),n+=g*10,Qt(e==null?G("Cargando\u2026"):e?"ACTIVADAS \xB7 TOCA PARA DESACTIVAR":"DESACTIVADAS \xB7 TOCA PARA ACTIVAR",E/2,n,E*.86,g*8,e?U.grn:U.red,"astats",e==null||it.setBusy),n+=g*13,q(G("SERVIDOR DE R\xC9CORDS"),E*.06,n,g*3,"#fff","left"),n+=g*4.5,q(Jf().replace("https://","").slice(0,46)+"\u2026",E*.06,n,g*2.2,U.gry,"left","normal",1,E*.88),n+=g*6,Qt("CAMBIAR SERVIDOR",E/2,n,E*.6,g*7,U.cyan,"asrv"),n+=g*12,q(ue("Clave guardada en este dispositivo: {0}",G(sh()?"S\xCD":"NO")),E/2,n,g*2.5,sh()?U.grn:U.red,"center","normal"),n+=g*7,Qt("SALIR DEL MODO ADMINISTRADOR",E/2,n,E*.86,g*8,U.red,"aexit"),n+g*8}function yS(n){n==="hback"?(fn(),tl()):n.startsWith("atab")?(it.tab=+n.slice(4),it.scroll=0,it.tab!==1&&!it.data&&Bo()):n.startsWith("adays")?(it.days=+n.slice(5),it.data=null,Bo()):n==="areload"?Bo():n==="astats"?hS(!it.statsOn):n==="asrv"?fS():n==="aexit"?uS():n==="apassreset"?(pe.p.pass3=0,pe.p.sec3=[],fn(),Ci(G("Pase y sectores quitados"))):n.startsWith("pack")?Ft={k:"pack",i:+n.slice(4),ph:0,t:0}:n==="passbuy"&&(Ft={k:"pass",ph:0,t:0})}function xS(n){Ft.t+=n,Ft.ph===1&&Ft.t>1.4&&(Ft.ph=2,Ft.t=0,vS()),I.fillStyle="rgba(0,0,0,.6)",I.fillRect(0,0,E,_e),Zt.length=0;let e=g*62,t=_e-e;I.save(),I.fillStyle="#F4F6FA",I.beginPath(),I.roundRect(0,t,E,e+g*4,g*5),I.fill(),I.restore();let i=Ft.k==="pack"?ch[Ft.i]:null,r=i?`${i[1]} ${G("cristales c\xF3smicos")}`:G("Pase Gal\xE1ctico: niveles 3D 11-100"),s=i?i[2]:za,a="#1F2430",o="#5F6878";q("Google Play",E*.07,t+g*7,g*3,o,"left","normal"),q(G("COMPRA SIMULADA"),E*.93,t+g*7,g*2.4,"#D9480F","right","bold"),I.fillStyle="rgba(0,0,0,.1)",I.fillRect(E*.05,t+g*11,E*.9,1.5),q(r,E*.07,t+g*18,g*3.6,a,"left","bold",1,E*.6),q("Esquiva Arcade",E*.07,t+g*23,g*2.6,o,"left","normal"),q(s,E*.93,t+g*18,g*3.6,a,"right","bold"),Ft.ph===0?(Ps(G("Modo administrador: no se realizar\xE1 ning\xFAn cargo. As\xED es como lo ver\xE1 el jugador al comprar."),E*.86,g*2.5).forEach((l,u)=>q(l,E*.07,t+g*31+u*g*3.6,g*2.5,o,"left","normal")),I.save(),I.fillStyle="#01875F",I.beginPath(),I.roundRect(E*.07,t+g*42,E*.86,g*8.5,g*4.2),I.fill(),I.restore(),q(G("COMPRAR"),E/2,t+g*46.3,g*3.2,"#fff"),Zt.push({id:"bok",x:E*.07,y:t+g*42,w:E*.86,h:g*8.5}),q(G("CANCELAR"),E/2,t+g*56,g*3,"#01875F"),Zt.push({id:"bno",x:E*.2,y:t+g*52,w:E*.6,h:g*8})):Ft.ph===1?(I.save(),I.strokeStyle="#01875F",I.lineWidth=g*.9,I.beginPath(),I.arc(E/2,t+g*40,g*5,Ft.t*7,Ft.t*7+4.4),I.stroke(),I.restore(),q(G("Procesando el pago\u2026"),E/2,t+g*52,g*3,o,"center","normal")):(q("\u2713",E/2,t+g*36,g*9,"#01875F"),q(G("Compra completada"),E/2,t+g*44,g*3.4,a),q(i?`+${i[1]} \u25C7`:G("PASE GAL\xC1CTICO: activo"),E/2,t+g*49.5,g*3,"#0B7285"),I.save(),I.fillStyle="#01875F",I.beginPath(),I.roundRect(E*.25,t+g*53,E*.5,g*7,g*3.5),I.fill(),I.restore(),q(G("ACEPTAR"),E/2,t+g*56.5,g*3,"#fff"),Zt.push({id:"bdone",x:E*.25,y:t+g*53,w:E*.5,h:g*7}))}function vS(){Ft.k==="pack"?ai("crys",ch[Ft.i][1]):pe.p.pass3=1,fn(),Mt(880,.2,"square",.06,1320)}function _S(n){n==="bok"&&Ft.ph===0?(Ft.ph=1,Ft.t=0):(n==="bno"&&Ft.ph===0||n==="bdone")&&(Ft=null)}var Oa=0,rh="a3";function Ho(){if(Oa<1)return;let n=Math.round(Oa);Oa=0;try{Pt&&Pt.addPlay3d?Pt.addPlay3d(rh,n):Xa&&parent.postMessage({h3d:"play3d",k:rh,s:n},"*")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&Ho()});var rs=document.getElementById("c"),I=rs.getContext("2d"),E=0,_e=0,g=1,sn=1;function Pf(){sn=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[rs,qc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",E=rs.width=Math.round(i*sn),_e=rs.height=Math.round(t*sn),g=E/100,Of()}window.addEventListener("resize",Pf);function MS(){for(let e of Dn){let t=Po(e.x,e.y,e.z);if(!t)continue;let i=Math.max(g*3.5,(e.r||8)*t[2]*1.15);I.strokeStyle=U.cyan,I.lineWidth=2.5*sn,I.save(),I.translate(t[0],t[1]),I.rotate(ie*3),I.beginPath();for(let r=0;r<4;r++)I.rotate(Math.PI/2),I.moveTo(i,i*.45),I.lineTo(i,i),I.lineTo(i*.45,i);I.stroke(),I.restore()}if(xi){let e=Po(N.x,N.y,N.zs+30);e&&(I.strokeStyle=U.cyan,I.globalAlpha=.7,I.lineWidth=1.5*sn,I.beginPath(),I.arc(e[0],e[1],g*(11+Math.sin(ie*10)*2),0,7),I.stroke(),I.globalAlpha=1,q(`${Dn.length}/8`,e[0],e[1]-g*15,g*3.6,U.cyan))}for(let e of Ur){let t=Po(e.x,e.y-e.t*3,e.z);t&&(I.save(),I.shadowColor=e.col,I.shadowBlur=g*2,q(e.s,t[0],t[1],g*4.4,e.col,"center","bold",1-e.t/1.1),I.restore())}if(Ee&&Ee.phase===2){for(let e of le)if(e.type==="core"){let t=Po(e.x,e.y,e.z),i=Po(Ee.x,Ee.y,Ee.z);t&&i&&(I.strokeStyle=U.yel,I.globalAlpha=.45,I.lineWidth=2*sn,I.beginPath(),I.moveTo(t[0],t[1]),I.lineTo(i[0],i[1]),I.stroke(),I.globalAlpha=1)}}let n=I.createRadialGradient(E/2,_e/2,_e*.3,E/2,_e/2,_e*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),I.fillStyle=n,I.fillRect(0,0,E,_e),Ha>0&&(I.globalAlpha=Ha*1.4,I.fillStyle=U.red,I.fillRect(0,0,E,_e),I.globalAlpha=1)}function $o(){le=[],Cn=[],Ii=[],mi=[],Ur=[],Dn=[],xi=!1,Ee=null}var If=performance.now(),uf=0,Nc=0;function ES(n){if(UM(n),I.clearRect(0,0,E,_e),Zt.length=0,me===kn){EE();return}if(me===or){JE(n);return}if(me===qa){nS(n);return}if(me===el){sS();return}if(me===Ya){dS(n);return}MS(),(me===Lt||me===Nn)&&ME(),me===Ko&&SE(),me===Wa&&bE(),me===Nn&&TE()}function h0(n){let e=(n-If)/1e3,t=Math.min(.05,e);If=n,me===Lt&&(uf+=e,Nc++,Nc>=90&&(Nc/uf<38&&Lo>.6&&(Lo=Math.max(.6,Lo-.2),Of(),Lo<=.6&&(Yc.enabled=!1)),uf=0,Nc=0));try{me!==Nn&&!window.__frz&&(me===Wa&&(Wm+=t),KM(t)),ES(me===Nn?0:t),Ft&&xS(t)}catch(i){console.error(i)}if(me===Lt){let i=ni?"l3":"a3";i!==rh&&(Ho(),rh=i),Oa+=t,Oa>=20&&Ho()}else Oa>0&&Ho();requestAnimationFrame(h0)}function SS(){Pf(),I.fillStyle="#05081A",I.fillRect(0,0,E,_e),q(G("Cargando\u2026"),E/2,_e/2,g*4.5,U.cyan),setTimeout(()=>{try{LM()}catch(n){console.error(n),I.fillStyle="#05081A",I.fillRect(0,0,E,_e),Ps(G("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),E*.8,g*4).forEach((t,i)=>q(t,E/2,_e/2+i*g*6,g*4,U.red));return}Pf(),Zf(Ls),If=performance.now(),requestAnimationFrame(h0)},30)}SS();var jn=null,Dm=0,Nm=null,pi=null;var bS=()=>Z*2.6/E;function Lf(n){let e=rs.getBoundingClientRect();return[(n.clientX-e.left)*sn,(n.clientY-e.top)*sn]}function TS(n,e){for(let t=Zt.length-1;t>=0;t--){let i=Zt[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function u0(n){if(Mt(660,.06,"square",.04),Ft){_S(n);return}if(me===Ya){yS(n);return}if(me===or){l0(n);return}if(me===qa){iS(n);return}if(me===el){n==="hback"&&tl();return}if(n==="secprev"){qi--;return}if(n==="secnext"){qi++;return}if(n&&n.startsWith("lv"))Rr(+n.slice(2));else if(n==="back")Wc();else if(n==="taller")lS();else if(n==="comfort")Or=!Or,Vn.set("h3d_comfort",Or);else if(n==="next")oh(on+1)&&Rr(on+1);else if(n==="freeagain")Rr(-1);else if(n==="gosector")me=kn,$o(),Ic=0,qi=Math.floor((on+1)/5);else if(n==="tabadv")Ic=0;else if(n==="tabfree")Ic=1;else if(n==="playfree")Rr(-1);else if(n==="buysec")HM(Hr(qi*5))?(hh="",Mt(880,.2,"square",.06,1320)):Mt(140,.2,"sawtooth",.05);else if(n==="pass3")as?Ft={k:"pass",ph:0,t:0}:Zo=3;else if(n==="retry")Rr(on);else if(n==="menu"){if(Ls==="3dfree"){me===Nn?(bs=!0,Wc(!0)):Wc();return}me=kn,$o(),ni||(qi=Math.floor(on/5)),Ic=ni?1:0}else n==="resume"&&(me=Lt)}function $f(){if(Dn.length){let n=Dn.length;n>=2&&Ct(ue("\xA1FIJADOS x{0}!",n),N.x,N.y-3,0,U.cyan);for(let e of Dn)Cn.push({x:N.x,y:N.y,z:N.zs+1,vx:w(-20,20),vy:w(-25,-5),vz:30,target:e,mult:n});Mt(500,.25,"sawtooth",.05,1600)}Dn=[],xi=!1}function Df(){N.rollCd>0||me!==Lt||(N.roll=.6,N.rollCd=2.5*(1-.2*ft(5)),Ct(G("\xA1TONEL!"),N.x,N.y-2.5,0,U.wht),Mt(400,.3,"sine",.05,1200))}rs.addEventListener("pointerdown",n=>{Om(),!Pt&&!Xa&&oS.start();let[e,t]=Lf(n);if(rs.setPointerCapture(n.pointerId),me===Lt&&Math.hypot(e-(E-g*7),t-g*7)<g*6){me=Nn;return}if(me===Lt&&Math.hypot(e-g*8,t-(_e-g*9))<g*6){Df();return}if(me===Lt&&Ni>0&&Math.hypot(e-g*8,t-(_e-g*21))<g*6){qm();return}if(me!==Lt){pi={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}let i=performance.now();i-Dm<280&&Df(),Dm=i,jn={id:n.pointerId,x:e,y:t,sx:N.tx,sy:N.ty,still:0,lx:e,ly:t,t:i}});rs.addEventListener("pointermove",n=>{if(pi&&n.pointerId===pi.id){let[r,s]=Lf(n),a=s-pi.ly,o=r-pi.lx;pi.moved+=Math.abs(o)+Math.abs(a),me===or&&Ri===2&&(Na-=a),me===Ya&&(it.scroll-=a),me===or&&Ri<=1&&pi.y<_e*.38&&(Cf+=o*.01),pi.lx=r,pi.ly=s;return}if(!jn||n.pointerId!==jn.id||me!==Lt)return;let[e,t]=Lf(n),i=bS();N.tx=Oe(N.tx+(e-jn.lx)*i,-Z,Z),N.ty=Oe(N.ty+(t-jn.ly)*i*.9,be,Ne),Math.hypot(e-jn.lx,t-jn.ly)>3*sn&&(jn.t=performance.now(),xi&&$f()),jn.lx=e,jn.ly=t});var f0=n=>{if(pi&&n.pointerId===pi.id){let e=pi;if(pi=null,e.moved<12*sn){let t=TS(e.x,e.y);t&&u0(t)}return}Nm===n.pointerId&&(Nm=null),jn&&n.pointerId===jn.id&&(jn=null,xi&&$f())};rs.addEventListener("pointerup",f0);rs.addEventListener("pointercancel",f0);setInterval(()=>{jn&&me===Lt&&!xi&&performance.now()-jn.t>350&&(xi=!0,Uo=0,Mt(900,.08,"sine",.04))},50);var Ks={};addEventListener("keydown",n=>{n.target&&/INPUT|TEXTAREA/.test(n.target.tagName)||(Om(),Ks[n.key.toLowerCase()]=!0,n.key==="Escape"&&(me===Lt?me=Nn:me===Nn&&(me=Lt)),n.key==="Shift"&&Df(),(n.key==="b"||n.key==="B")&&qm(),n.key===" "&&me===Lt&&!xi&&(xi=!0,Uo=0,n.preventDefault()),n.key==="Enter"&&me===Wa&&u0(Ai?"next":"retry"))});addEventListener("keyup",n=>{Ks[n.key.toLowerCase()]=!1,n.key===" "&&xi&&$f()});setInterval(()=>{if(me!==Lt)return;let n=.32;(Ks.arrowleft||Ks.a)&&(N.tx=Oe(N.tx-n,-Z,Z)),(Ks.arrowright||Ks.d)&&(N.tx=Oe(N.tx+n,-Z,Z)),Ks.arrowup&&(N.ty=Oe(N.ty-n*.8,be,Ne)),Ks.arrowdown&&(N.ty=Oe(N.ty+n*.8,be,Ne))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&me===Lt&&(me=Nn)});window.__h3d={dbg:()=>({SUMUP:Kc,DENS:Gn,ARMOR:ss,counter:Ke,t:ie}),prog:()=>pe.p,hact:(n,e)=>{e!=null&&(Ss=e),l0(n)},startLevel:Rr,get state(){return me},set t(n){ie=n},finish:(n,e)=>Hn(n,e),objs:()=>le,setShip:(n,e)=>{N.tx=n,N.ty=e},god:()=>{gi=99,kr=99},boss:()=>Ee,L:()=>C,freeze:n=>{window.__frz=n},tc:()=>di,setScore:n=>{Rt=n}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
