(()=>{var Vu="160";var S0=0,id=1,b0=2;var Hp=1,T0=2,ms=3,Ws=0,Rn=1,mn=2;var es=0,ga=1,$n=2,sd=3,rd=4,w0=5,xr=100,A0=101,R0=102,ad=103,od=104,C0=200,P0=201,I0=202,L0=203,Qh=204,eu=205,D0=206,N0=207,O0=208,U0=209,F0=210,z0=211,B0=212,H0=213,k0=214,G0=0,V0=1,W0=2,Fl=3,X0=4,q0=5,Y0=6,Z0=7,kp=0,J0=1,$0=2,Gs=0,Wu=1,Xu=2,qu=3,Co=4,K0=5,Yu=6;var Gp=300,va=301,_a=302,tu=303,nu=304,vc=306,br=1e3,Bi=1001,iu=1002,Jn=1003,ld=1004;var yh=1005;var Ei=1006,j0=1007;var fo=1008;var Vs=1009,Q0=1010,eg=1011,Zu=1012,Vp=1013,Hs=1014,ks=1015,ki=1016,Wp=1017,Xp=1018,Mr=1020,tg=1021,Hi=1023,ng=1024,ig=1025,Er=1026,Ma=1027,sg=1028,qp=1029,rg=1030,Yp=1031,Zp=1033,xh=33776,vh=33777,_h=33778,Mh=33779,cd=35840,hd=35841,ud=35842,fd=35843,Jp=36196,dd=37492,pd=37496,md=37808,gd=37809,yd=37810,xd=37811,vd=37812,_d=37813,Md=37814,Ed=37815,Sd=37816,bd=37817,Td=37818,wd=37819,Ad=37820,Rd=37821,Eh=36492,Cd=36494,Pd=36495,ag=36283,Id=36284,Ld=36285,Dd=36286;var zl=2300,Bl=2301,Sh=2302,Nd=2400,Od=2401,Ud=2402;var $p=3e3,Sr=3001,og=3200,lg=3201,Kp=0,cg=1,Si="",pn="srgb",xs="srgb-linear",Ju="display-p3",_c="display-p3-linear",Hl="linear",Bt="srgb",kl="rec709",Gl="p3";var Yr=7680;var Fd=519,hg=512,ug=513,fg=514,jp=515,dg=516,pg=517,mg=518,gg=519,su=35044,Mc=35048;var zd="300 es",ru=1035,ys=2e3,Vl=2001,Xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,ro=Math.PI/180,po=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function _n(n,e,t){return Math.max(e,Math.min(t,n))}function $u(n,e){return(n%e+e)%e}function yg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xg(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function vg(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function _g(n,e=1){return e-Math.abs($u(n,e*2)-e)}function Mg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bg(n,e){return n+Math.random()*(e-n)}function Tg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(Bd=n);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(n){return n*ro}function Rg(n){return n*po}function au(n){return(n&n-1)===0&&n!==0}function Cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+i)/2),f=a((e+i)/2),c=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*c,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*c,o*h);break;case"ZXZ":n.set(l*c,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*m,l*d,o*h);break;case"YXY":n.set(l*d,o*f,l*m,o*h);break;case"ZYZ":n.set(l*m,l*d,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pr={DEG2RAD:ro,RAD2DEG:po,generateUUID:ts,clamp:_n,euclideanModulo:$u,mapLinear:yg,inverseLerp:xg,lerp:ao,damp:vg,pingpong:_g,smoothstep:Mg,smootherstep:Eg,randInt:Sg,randFloat:bg,randFloatSpread:Tg,seededRandom:wg,degToRad:Ag,radToDeg:Rg,isPowerOfTwo:au,ceilPowerOfTwo:Cg,floorPowerOfTwo:Wl,setQuaternionFromProperEuler:Pg,normalize:zt,denormalize:Qi},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,r,s,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],c=i[7],u=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],_=r[1],x=r[4],M=r[7],L=r[2],R=r[5],D=r[8];return s[0]=a*v+o*_+l*L,s[3]=a*g+o*x+l*R,s[6]=a*p+o*M+l*D,s[1]=h*v+f*_+c*L,s[4]=h*g+f*x+c*R,s[7]=h*p+f*M+c*D,s[2]=u*v+d*_+m*L,s[5]=u*g+d*x+m*R,s[8]=u*p+d*M+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=f*a-o*h,u=o*l-f*s,d=h*s-a*l,m=t*c+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(r*h-f*i)*v,e[2]=(o*i-r*a)*v,e[3]=u*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bh.makeScale(e,t)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new Tt;function Qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ig(){let n=Xl("canvas");return n.style.display="block",n}var Hd={};function oo(n){n in Hd||(Hd[n]=!0,console.warn(n))}var kd=new Tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gd=new Tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rl={[xs]:{transfer:Hl,primaries:kl,toReference:n=>n,fromReference:n=>n},[pn]:{transfer:Bt,primaries:kl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[_c]:{transfer:Hl,primaries:Gl,toReference:n=>n.applyMatrix3(Gd),fromReference:n=>n.applyMatrix3(kd)},[Ju]:{transfer:Bt,primaries:Gl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gd),fromReference:n=>n.applyMatrix3(kd).convertLinearToSRGB()}},Lg=new Set([xs,_c]),Ot={enabled:!0,_workingColorSpace:xs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Lg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=rl[e].toReference,r=rl[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return rl[n].primaries},getTransfer:function(n){return n===Si?Hl:rl[n].transfer}};function ya(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Th(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zr===void 0&&(Zr=Xl("canvas")),Zr.width=e.width,Zr.height=e.height;let i=Zr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Zr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Xl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ya(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ya(t[i]/255)*255):t[i]=ya(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dg=0,Yl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ts(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wh(r[a].image)):s.push(wh(r[a]))}else s=wh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ng=0,bi=class n extends Xs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,r=Bi,s=Ei,a=fo,o=Hi,l=Vs,h=n.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ts(),this.name="",this.source=new Yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Sr?pn:Si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pn?Sr:$p}set encoding(e){oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Sr?pn:Si}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Gp;bi.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,M=(d+1)/2,L=(p+1)/2,R=(f+u)/4,D=(c+v)/4,V=(m+g)/4;return x>M&&x>L?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=R/i,s=D/i):M>L?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=V/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=D/s,r=V/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(c-v)*(c-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(c-v)/_,this.z=(u-f)/_,this.w=Math.acos((h+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ou=class extends Xs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(oo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Sr?pn:Si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new bi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends ou{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zl=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lu=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],f=i[r+2],c=i[r+3],u=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(c!==v||l!==u||h!==d||f!==m){let g=1-o,p=l*u+h*d+f*m+c*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),R=Math.atan2(L,p*_);g=Math.sin(g*R)/L,o=Math.sin(o*R)/L}let M=o*_;if(l=l*g+u*M,h=h*g+d*M,f=f*g+m*M,c=c*g+v*M,g===1-o){let L=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=L,h*=L,f*=L,c*=L}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],f=i[r+3],c=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+f*c+l*d-h*u,e[t+1]=l*m+f*u+h*c-o*d,e[t+2]=h*m+f*d+o*u-l*c,e[t+3]=f*m-o*c-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(r/2),c=o(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"YXZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"ZXY":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"ZYX":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"YZX":this._x=u*f*c+h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c-u*d*m;break;case"XZY":this._x=u*f*c-h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],c=t[10],u=i+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-h)*d,this._z=(a-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(s-h)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-r)/d,this._x=(s+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*l,this._y=r*f+a*l+s*o-i*h,this._z=s*f+a*h+i*l-r*o,this._w=a*f-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-t)*f)/h,u=Math.sin(t*f)/h;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=s*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*f,this.y=i+l*f+o*h-s*c,this.z=r+l*c+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new O,Vd=new qs,ns=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(s,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),ol.subVectors(this.max,Ka),Jr.subVectors(e.a,Ka),$r.subVectors(e.b,Ka),Kr.subVectors(e.c,Ka),Os.subVectors($r,Jr),Us.subVectors(Kr,$r),dr.subVectors(Jr,Kr);let t=[0,-Os.z,Os.y,0,-Us.z,Us.y,0,-dr.z,dr.y,Os.z,0,-Os.x,Us.z,0,-Us.x,dr.z,0,-dr.x,-Os.y,Os.x,0,-Us.y,Us.x,0,-dr.y,dr.x,0];return!Rh(t,Jr,$r,Kr,ol)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,Jr,$r,Kr,ol))?!1:(ll.crossVectors(Os,Us),t=[ll.x,ll.y,ll.z],Rh(t,Jr,$r,Kr,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],Ui=new O,al=new ns,Jr=new O,$r=new O,Kr=new O,Os=new O,Us=new O,dr=new O,Ka=new O,ol=new O,ll=new O,pr=new O;function Rh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){pr.fromArray(n,s);let o=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),l=e.dot(pr),h=t.dot(pr),f=i.dot(pr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var Og=new ns,ja=new O,Ch=new O,vs=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Og.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ja,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Ch)),this.expandByPoint(ja.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},us=new O,Ph=new O,cl=new O,Fs=new O,Ih=new O,hl=new O,Lh=new O,mo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ph.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Ph);let s=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=Fs.dot(this.direction),l=-Fs.dot(cl),h=Fs.lengthSq(),f=Math.abs(1-a*a),c,u,d,m;if(f>0)if(c=a*l-o,u=a*o-l,m=s*f,c>=0)if(u>=-m)if(u<=m){let v=1/f;c*=v,u*=v,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-m?(c=Math.max(0,-(-a*s+o)),u=c>0?-s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h):u<=m?(c=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+h):(c=Math.max(0,-(a*s+o)),u=c>0?s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h);else u=a>0?-s:s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ph).addScaledVector(cl,u),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let i=us.dot(this.direction),r=us.dot(us)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-u.z)*c,l=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,l=(e.min.z-u.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,i,r,s){Ih.subVectors(t,e),hl.subVectors(i,e),Lh.crossVectors(Ih,hl);let a=this.direction.dot(Lh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fs.subVectors(this.origin,e);let l=o*this.direction.dot(hl.crossVectors(Fs,hl));if(l<0)return null;let h=o*this.direction.dot(Ih.cross(Fs));if(h<0||l+h>a)return null;let f=-o*Fs.dot(Lh);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class n{constructor(e,t,i,r,s,a,o,l,h,f,c,u,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,v,g)}set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=c,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let u=a*f,d=a*c,m=o*f,v=o*c;t[0]=l*f,t[4]=-l*c,t[8]=h,t[1]=d+m*h,t[5]=u-v*h,t[9]=-o*l,t[2]=v-u*h,t[6]=m+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*c,m=h*f,v=h*c;t[0]=u+v*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*c,m=h*f,v=h*c;t[0]=u-v*o,t[4]=-a*c,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=v-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*c,m=o*f,v=o*c;t[0]=l*f,t[4]=m*h-d,t[8]=u*h+v,t[1]=l*c,t[5]=v*h+u,t[9]=d*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,m=o*l,v=o*h;t[0]=l*f,t[4]=v-u*c,t[8]=m*c+d,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*c+m,t[10]=u-v*c}else if(e.order==="XZY"){let u=a*l,d=a*h,m=o*l,v=o*h;t[0]=l*f,t[4]=-c,t[8]=h*f,t[1]=u*c+v,t[5]=a*f,t[9]=d*c-m,t[2]=m*c-d,t[6]=o*f,t[10]=v*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,Fg)}lookAt(e,t,i){let r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),zs.crossVectors(i,ci),zs.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),zs.crossVectors(i,ci)),zs.normalize(),ul.crossVectors(ci,zs),r[0]=zs.x,r[4]=ul.x,r[8]=ci.x,r[1]=zs.y,r[5]=ul.y,r[9]=ci.y,r[2]=zs.z,r[6]=ul.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],c=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],x=i[7],M=i[11],L=i[15],R=r[0],D=r[4],V=r[8],S=r[12],T=r[1],B=r[5],Y=r[9],ee=r[13],F=r[2],X=r[6],$=r[10],se=r[14],ae=r[3],re=r[7],de=r[11],fe=r[15];return s[0]=a*R+o*T+l*F+h*ae,s[4]=a*D+o*B+l*X+h*re,s[8]=a*V+o*Y+l*$+h*de,s[12]=a*S+o*ee+l*se+h*fe,s[1]=f*R+c*T+u*F+d*ae,s[5]=f*D+c*B+u*X+d*re,s[9]=f*V+c*Y+u*$+d*de,s[13]=f*S+c*ee+u*se+d*fe,s[2]=m*R+v*T+g*F+p*ae,s[6]=m*D+v*B+g*X+p*re,s[10]=m*V+v*Y+g*$+p*de,s[14]=m*S+v*ee+g*se+p*fe,s[3]=_*R+x*T+M*F+L*ae,s[7]=_*D+x*B+M*X+L*re,s[11]=_*V+x*Y+M*$+L*de,s[15]=_*S+x*ee+M*se+L*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],c=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*c-r*h*c-s*o*u+i*h*u+r*o*d-i*l*d)+v*(+t*l*d-t*h*u+s*a*u-r*a*d+r*h*f-s*l*f)+g*(+t*h*c-t*o*d-s*a*c+i*a*d+s*o*f-i*h*f)+p*(-r*o*f-t*l*c+t*o*u+r*a*c-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=c*g*h-v*u*h+v*l*d-o*g*d-c*l*p+o*u*p,x=m*u*h-f*g*h-m*l*d+a*g*d+f*l*p-a*u*p,M=f*v*h-m*c*h+m*o*d-a*v*d-f*o*p+a*c*p,L=m*c*l-f*v*l-m*o*u+a*v*u+f*o*g-a*c*g,R=t*_+i*x+r*M+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return e[0]=_*D,e[1]=(v*u*s-c*g*s-v*r*d+i*g*d+c*r*p-i*u*p)*D,e[2]=(o*g*s-v*l*s+v*r*h-i*g*h-o*r*p+i*l*p)*D,e[3]=(c*l*s-o*u*s-c*r*h+i*u*h+o*r*d-i*l*d)*D,e[4]=x*D,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*D,e[6]=(m*l*s-a*g*s-m*r*h+t*g*h+a*r*p-t*l*p)*D,e[7]=(a*u*s-f*l*s+f*r*h-t*u*h-a*r*d+t*l*d)*D,e[8]=M*D,e[9]=(m*c*s-f*v*s-m*i*d+t*v*d+f*i*p-t*c*p)*D,e[10]=(a*v*s-m*o*s+m*i*h-t*v*h-a*i*p+t*o*p)*D,e[11]=(f*o*s-a*c*s-f*i*h+t*c*h+a*i*d-t*o*d)*D,e[12]=L*D,e[13]=(f*v*r-m*c*r+m*i*u-t*v*u-f*i*g+t*c*g)*D,e[14]=(m*o*r-a*v*r-m*i*l+t*v*l+a*i*g-t*o*g)*D,e[15]=(a*c*r-f*o*r+f*i*l-t*c*l-a*i*u+t*o*u)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,f*o+i,f*l-r*a,0,h*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,c=o+o,u=s*h,d=s*f,m=s*c,v=a*f,g=a*c,p=o*c,_=l*h,x=l*f,M=l*c,L=i.x,R=i.y,D=i.z;return r[0]=(1-(v+p))*L,r[1]=(d+M)*L,r[2]=(m-x)*L,r[3]=0,r[4]=(d-M)*R,r[5]=(1-(u+p))*R,r[6]=(g+_)*R,r[7]=0,r[8]=(m+x)*D,r[9]=(g-_)*D,r[10]=(1-(u+v))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=jr.set(r[0],r[1],r[2]).length(),a=jr.set(r[4],r[5],r[6]).length(),o=jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fi.copy(this);let h=1/s,f=1/a,c=1/o;return Fi.elements[0]*=h,Fi.elements[1]*=h,Fi.elements[2]*=h,Fi.elements[4]*=f,Fi.elements[5]*=f,Fi.elements[6]*=f,Fi.elements[8]*=c,Fi.elements[9]*=c,Fi.elements[10]*=c,t.setFromRotationMatrix(Fi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ys){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),u=(i+r)/(i-r),d,m;if(o===ys)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Vl)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ys){let l=this.elements,h=1/(t-e),f=1/(i-r),c=1/(a-s),u=(t+e)*h,d=(i+r)*f,m,v;if(o===ys)m=(a+s)*c,v=-2*c;else if(o===Vl)m=s*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new O,Fi=new nn,Ug=new O(0,0,0),Fg=new O(1,1,1),zs=new O,ul=new O,ci=new O,Wd=new nn,Xd=new qs,Jl=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],f=r[9],c=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jl.DEFAULT_ORDER="XYZ";var $l=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,qd=new O,Qr=new qs,fs=new nn,fl=new O,Qa=new O,Bg=new O,Hg=new qs,Yd=new O(1,0,0),Zd=new O(0,1,0),Jd=new O(0,0,1),kg={type:"added"},Gg={type:"removed"},Cn=class n extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Jl,i=new qs,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nn},normalMatrix:{value:new Tt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fl.copy(e):fl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Qa,fl,this.up):fs.lookAt(fl,Qa,this.up),this.quaternion.setFromRotationMatrix(fs),r&&(fs.extractRotation(r.matrixWorld),Qr.setFromRotationMatrix(fs),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(kg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Cn.DEFAULT_UP=new O(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new O,ds=new O,Dh=new O,ps=new O,ea=new O,ta=new O,$d=new O,Nh=new O,Oh=new O,Uh=new O,dl=!1,_r=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),zi.subVectors(e,t),r.cross(zi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){zi.subVectors(r,t),ds.subVectors(i,t),Dh.subVectors(e,t);let a=zi.dot(zi),o=zi.dot(ds),l=zi.dot(Dh),h=ds.dot(ds),f=ds.dot(Dh),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;let u=1/c,d=(h*l-o*f)*u,m=(a*f-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getUV(e,t,i,r,s,a,o,l){return dl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dl=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static isFrontFacing(e,t,i,r){return zi.subVectors(i,t),ds.subVectors(e,t),zi.cross(ds).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),zi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return dl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dl=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ea.subVectors(r,i),ta.subVectors(s,i),Nh.subVectors(e,i);let l=ea.dot(Nh),h=ta.dot(Nh);if(l<=0&&h<=0)return t.copy(i);Oh.subVectors(e,r);let f=ea.dot(Oh),c=ta.dot(Oh);if(f>=0&&c<=f)return t.copy(r);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(ea,a);Uh.subVectors(e,s);let d=ea.dot(Uh),m=ta.dot(Uh);if(m>=0&&d<=m)return t.copy(s);let v=d*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(ta,o);let g=f*m-d*c;if(g<=0&&c-f>=0&&d-m>=0)return $d.subVectors(s,r),o=(c-f)/(c-f+(d-m)),t.copy(r).addScaledVector($d,o);let p=1/(g+v+u);return a=v*p,o=u*p,t.copy(i).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ot.workingColorSpace){if(e=$u(e,1),t=_n(t,0,1),i=_n(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Fh(a,s,e+1/3),this.g=Fh(a,s,e),this.b=Fh(a,s,e-1/3)}return Ot.toWorkingColorSpace(this,r),this}setStyle(e,t=pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let i=em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=Th(e.r),this.g=Th(e.g),this.b=Th(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Ot.fromWorkingColorSpace(Bn.copy(this),e),Math.round(_n(Bn.r*255,0,255))*65536+Math.round(_n(Bn.g*255,0,255))*256+Math.round(_n(Bn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Bn.copy(this),t);let i=Bn.r,r=Bn.g,s=Bn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=pn){Ot.fromWorkingColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,r=Bn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(pl);let i=ao(Bs.h,pl.h,t),r=ao(Bs.s,pl.s,t),s=ao(Bs.l,pl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ge;Ge.NAMES=em;var Vg=0,is=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ga,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=eu,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ga&&(i.blending=this.blending),this.side!==Ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qh&&(i.blendSrc=this.blendSrc),this.blendDst!==eu&&(i.blendDst=this.blendDst),this.blendEquation!==xr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xe=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new O,ml=new he,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ks,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var Kl=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jl=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Wg=0,Mi=new nn,zh=new Cn,na=new O,hi=new ns,eo=new ns,An=new O,Wt=class n extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?jl:Kl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(hi.min,eo.min),hi.expandByPoint(An),An.addVectors(hi.max,eo.max),hi.expandByPoint(An)):(hi.expandByPoint(eo.min),hi.expandByPoint(eo.max))}hi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)An.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(An));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)An.fromBufferAttribute(o,h),l&&(na.fromBufferAttribute(e,h),An.add(na)),r=Math.max(r,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let T=0;T<o;T++)h[T]=new O,f[T]=new O;let c=new O,u=new O,d=new O,m=new he,v=new he,g=new he,p=new O,_=new O;function x(T,B,Y){c.fromArray(r,T*3),u.fromArray(r,B*3),d.fromArray(r,Y*3),m.fromArray(a,T*2),v.fromArray(a,B*2),g.fromArray(a,Y*2),u.sub(c),d.sub(c),v.sub(m),g.sub(m);let ee=1/(v.x*g.y-g.x*v.y);isFinite(ee)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(d,-v.y).multiplyScalar(ee),_.copy(d).multiplyScalar(v.x).addScaledVector(u,-g.x).multiplyScalar(ee),h[T].add(p),h[B].add(p),h[Y].add(p),f[T].add(_),f[B].add(_),f[Y].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let T=0,B=M.length;T<B;++T){let Y=M[T],ee=Y.start,F=Y.count;for(let X=ee,$=ee+F;X<$;X+=3)x(i[X+0],i[X+1],i[X+2])}let L=new O,R=new O,D=new O,V=new O;function S(T){D.fromArray(s,T*3),V.copy(D);let B=h[T];L.copy(B),L.sub(D.multiplyScalar(D.dot(B))).normalize(),R.crossVectors(V,B);let ee=R.dot(f[T])<0?-1:1;l[T*4]=L.x,l[T*4+1]=L.y,l[T*4+2]=L.z,l[T*4+3]=ee}for(let T=0,B=M.length;T<B;++T){let Y=M[T],ee=Y.start,F=Y.count;for(let X=ee,$=ee+F;X<$;X+=3)S(i[X+0]),S(i[X+1]),S(i[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,h=new O,f=new O,c=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(f),l.add(f),h.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=h[d++]}return new Vt(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let d=h[c];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],c=s[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kd=new nn,mr=new mo,gl=new vs,jd=new O,ia=new O,sa=new O,ra=new O,Bh=new O,yl=new O,xl=new he,vl=new he,_l=new he,Qd=new O,ep=new O,tp=new O,Ml=new O,El=new O,k=class extends Cn{constructor(e=new Wt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){yl.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let f=o[l],c=s[l];f!==0&&(Bh.fromBufferAttribute(c,e),a?yl.addScaledVector(Bh,f):yl.addScaledVector(Bh.sub(t),f))}t.add(yl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),mr.copy(e.ray).recast(e.near),!(gl.containsPoint(mr.origin)===!1&&(mr.intersectSphere(gl,jd)===null||mr.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Kd.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,L=x;M<L;M+=3){let R=o.getX(M),D=o.getX(M+1),V=o.getX(M+2);r=Sl(this,p,e,i,h,f,c,R,D,V),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),x=o.getX(g+1),M=o.getX(g+2);r=Sl(this,a,e,i,h,f,c,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,L=x;M<L;M+=3){let R=M,D=M+1,V=M+2;r=Sl(this,p,e,i,h,f,c,R,D,V),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,x=g+1,M=g+2;r=Sl(this,a,e,i,h,f,c,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Xg(n,e,t,i,r,s,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ws,o),l===null)return null;El.copy(o),El.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(El);return h<t.near||h>t.far?null:{distance:h,point:El.clone(),object:n}}function Sl(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,ia),n.getVertexPosition(l,sa),n.getVertexPosition(h,ra);let f=Xg(n,e,t,i,ia,sa,ra,Ml);if(f){r&&(xl.fromBufferAttribute(r,o),vl.fromBufferAttribute(r,l),_l.fromBufferAttribute(r,h),f.uv=_r.getInterpolation(Ml,ia,sa,ra,xl,vl,_l,new he)),s&&(xl.fromBufferAttribute(s,o),vl.fromBufferAttribute(s,l),_l.fromBufferAttribute(s,h),f.uv1=_r.getInterpolation(Ml,ia,sa,ra,xl,vl,_l,new he),f.uv2=f.uv1),a&&(Qd.fromBufferAttribute(a,o),ep.fromBufferAttribute(a,l),tp.fromBufferAttribute(a,h),f.normal=_r.getInterpolation(Ml,ia,sa,ra,Qd,ep,tp,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new O,materialIndex:0};_r.getNormal(ia,sa,ra,c.normal),f.face=c}return f}var qt=class n extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(c,2));function m(v,g,p,_,x,M,L,R,D,V,S){let T=M/D,B=L/V,Y=M/2,ee=L/2,F=R/2,X=D+1,$=V+1,se=0,ae=0,re=new O;for(let de=0;de<$;de++){let fe=de*B-ee;for(let Ce=0;Ce<X;Ce++){let ne=Ce*T-Y;re[v]=ne*_,re[g]=fe*x,re[p]=F,h.push(re.x,re.y,re.z),re[v]=0,re[g]=0,re[p]=R>0?1:-1,f.push(re.x,re.y,re.z),c.push(Ce/D),c.push(1-de/V),se+=1}}for(let de=0;de<V;de++)for(let fe=0;fe<D;fe++){let Ce=u+fe+X*de,ne=u+fe+X*(de+1),ge=u+(fe+1)+X*(de+1),Ue=u+(fe+1)+X*de;l.push(Ce,ne,Ue),l.push(ne,ge,Ue),ae+=6}o.addGroup(d,ae,S),d+=ae,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ea(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=Ea(n[t]);for(let r in i)e[r]=i[r]}return e}function qg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tm(n){return n.getRenderTarget()===null?n.outputColorSpace:Ot.workingColorSpace}var Js={clone:Ea,merge:Zn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ql=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=class extends Ql{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},aa=-90,oa=1,cu=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ln(aa,oa,e,t);r.layers=this.layers,this.add(r);let s=new Ln(aa,oa,e,t);s.layers=this.layers,this.add(s);let a=new Ln(aa,oa,e,t);a.layers=this.layers,this.add(a);let o=new Ln(aa,oa,e,t);o.layers=this.layers,this.add(o);let l=new Ln(aa,oa,e,t);l.layers=this.layers,this.add(l);let h=new Ln(aa,oa,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===ys)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ec=class extends bi{constructor(e,t,i,r,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:va,super(e,t,i,r,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(oo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Sr?pn:Si),this.texture=new ec(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:es});s.uniforms.tEquirect.value=t;let a=new k(r,s),o=t.minFilter;return t.minFilter===fo&&(t.minFilter=Ei),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Hh=new O,Jg=new O,$g=new Tt,gs=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hh.subVectors(i,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$g.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new vs,bl=new O,go=class{constructor(e=new gs,t=new gs,i=new gs,r=new gs,s=new gs,a=new gs){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ys){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],f=r[5],c=r[6],u=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],_=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,u-h,g-d,M-p).normalize(),i[1].setComponents(l+s,u+h,g+d,M+p).normalize(),i[2].setComponents(l+a,u+f,g+m,M+_).normalize(),i[3].setComponents(l-a,u-f,g-m,M-_).normalize(),i[4].setComponents(l-o,u-c,g-v,M-x).normalize(),t===ys)i[5].setComponents(l+o,u+c,g+v,M+x).normalize();else if(t===Vl)i[5].setComponents(o,c,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(bl.x=r.normal.x>0?e.max.x:e.min.x,bl.y=r.normal.y>0?e.max.y:e.min.y,bl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Kg(n,e){let t=e.isWebGL2,i=new WeakMap;function r(h,f){let c=h.array,u=h.usage,d=c.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,c,u),h.onUploadCallback();let v;if(c instanceof Float32Array)v=n.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=n.SHORT;else if(c instanceof Uint32Array)v=n.UNSIGNED_INT;else if(c instanceof Int32Array)v=n.INT;else if(c instanceof Int8Array)v=n.BYTE;else if(c instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:d}}function s(h,f,c){let u=f.array,d=f._updateRange,m=f.updateRanges;if(n.bindBuffer(c,h),d.count===-1&&m.length===0&&n.bufferSubData(c,0,u),m.length!==0){for(let v=0,g=m.length;v<g;v++){let p=m[v];t?n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}f.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);f&&(n.deleteBuffer(f.buffer),i.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,r(h,f));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,h,f),c.version=h.version}}return{get:a,remove:o,update:l}}var _s=class n extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,f=l+1,c=e/o,u=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let x=0;x<h;x++){let M=x*c-s;m.push(M,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+h*p,M=_+h*(p+1),L=_+1+h*(p+1),R=_+1+h*p;d.push(x,M,R),d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sy=`#ifdef USE_AOMAP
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
#endif`,ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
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
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uy=`#ifdef USE_IRIDESCENCE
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
#endif`,fy=`#ifdef USE_BUMPMAP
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,My=`#define PI 3.141592653589793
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
} // validated`,Ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sy=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`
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
}`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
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
}`,Hy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wy=`uniform bool receiveShadow;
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
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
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
#endif`,Ky=`struct PhysicalMaterial {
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
}`,jy=`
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
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:jg,alphahash_pars_fragment:Qg,alphamap_fragment:ey,alphamap_pars_fragment:ty,alphatest_fragment:ny,alphatest_pars_fragment:iy,aomap_fragment:sy,aomap_pars_fragment:ry,batching_pars_vertex:ay,batching_vertex:oy,begin_vertex:ly,beginnormal_vertex:cy,bsdfs:hy,iridescence_fragment:uy,bumpmap_pars_fragment:fy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:py,clipping_planes_pars_vertex:my,clipping_planes_vertex:gy,color_fragment:yy,color_pars_fragment:xy,color_pars_vertex:vy,color_vertex:_y,common:My,cube_uv_reflection_fragment:Ey,defaultnormal_vertex:Sy,displacementmap_pars_vertex:by,displacementmap_vertex:Ty,emissivemap_fragment:wy,emissivemap_pars_fragment:Ay,colorspace_fragment:Ry,colorspace_pars_fragment:Cy,envmap_fragment:Py,envmap_common_pars_fragment:Iy,envmap_pars_fragment:Ly,envmap_pars_vertex:Dy,envmap_physical_pars_fragment:Xy,envmap_vertex:Ny,fog_vertex:Oy,fog_pars_vertex:Uy,fog_fragment:Fy,fog_pars_fragment:zy,gradientmap_pars_fragment:By,lightmap_fragment:Hy,lightmap_pars_fragment:ky,lights_lambert_fragment:Gy,lights_lambert_pars_fragment:Vy,lights_pars_begin:Wy,lights_toon_fragment:qy,lights_toon_pars_fragment:Yy,lights_phong_fragment:Zy,lights_phong_pars_fragment:Jy,lights_physical_fragment:$y,lights_physical_pars_fragment:Ky,lights_fragment_begin:jy,lights_fragment_maps:Qy,lights_fragment_end:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:yx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:Tx,packing:wx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:zx,skinning_vertex:Bx,skinnormal_vertex:Hx,specularmap_fragment:kx,specularmap_pars_fragment:Gx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:$x,background_vert:Kx,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:ev,cube_vert:tv,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:rv,distanceRGBA_frag:av,equirect_vert:ov,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:fv,meshlambert_vert:dv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:yv,meshnormal_frag:xv,meshphong_vert:vv,meshphong_frag:_v,meshphysical_vert:Mv,meshphysical_frag:Ev,meshtoon_vert:Sv,meshtoon_frag:bv,points_vert:Tv,points_frag:wv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},Ae={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ji={basic:{uniforms:Zn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Zn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Zn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Zn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Zn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Zn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Zn([Ae.points,Ae.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Zn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Zn([Ae.common,Ae.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Zn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Zn([Ae.sprite,Ae.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Zn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Zn([Ae.lights,Ae.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};ji.physical={uniforms:Zn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Tl={r:0,b:0,g:0};function Iv(n,e,t,i,r,s,a){let o=new Ge(0),l=s===!0?0:1,h,f,c=null,u=0,d=null;function m(g,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===vc)?(f===void 0&&(f=new k(new qt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ea(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Bt,(c!==x||u!==x.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,c=x,u=x.version,d=n.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new k(new _s(2,2),new gn({name:"BackgroundMaterial",uniforms:Ea(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function v(g,p){g.getRGB(Tl,tm(n)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:m}}function Lv(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=g(null),h=l,f=!1;function c(F,X,$,se,ae){let re=!1;if(a){let de=v(se,$,X);h!==de&&(h=de,d(h.object)),re=p(F,se,$,ae),re&&_(F,se,$,ae)}else{let de=X.wireframe===!0;(h.geometry!==se.id||h.program!==$.id||h.wireframe!==de)&&(h.geometry=se.id,h.program=$.id,h.wireframe=de,re=!0)}ae!==null&&t.update(ae,n.ELEMENT_ARRAY_BUFFER),(re||f)&&(f=!1,V(F,X,$,se),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ae).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(F){return i.isWebGL2?n.bindVertexArray(F):s.bindVertexArrayOES(F)}function m(F){return i.isWebGL2?n.deleteVertexArray(F):s.deleteVertexArrayOES(F)}function v(F,X,$){let se=$.wireframe===!0,ae=o[F.id];ae===void 0&&(ae={},o[F.id]=ae);let re=ae[X.id];re===void 0&&(re={},ae[X.id]=re);let de=re[se];return de===void 0&&(de=g(u()),re[se]=de),de}function g(F){let X=[],$=[],se=[];for(let ae=0;ae<r;ae++)X[ae]=0,$[ae]=0,se[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:se,object:F,attributes:{},index:null}}function p(F,X,$,se){let ae=h.attributes,re=X.attributes,de=0,fe=$.getAttributes();for(let Ce in fe)if(fe[Ce].location>=0){let ge=ae[Ce],Ue=re[Ce];if(Ue===void 0&&(Ce==="instanceMatrix"&&F.instanceMatrix&&(Ue=F.instanceMatrix),Ce==="instanceColor"&&F.instanceColor&&(Ue=F.instanceColor)),ge===void 0||ge.attribute!==Ue||Ue&&ge.data!==Ue.data)return!0;de++}return h.attributesNum!==de||h.index!==se}function _(F,X,$,se){let ae={},re=X.attributes,de=0,fe=$.getAttributes();for(let Ce in fe)if(fe[Ce].location>=0){let ge=re[Ce];ge===void 0&&(Ce==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),Ce==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let Ue={};Ue.attribute=ge,ge&&ge.data&&(Ue.data=ge.data),ae[Ce]=Ue,de++}h.attributes=ae,h.attributesNum=de,h.index=se}function x(){let F=h.newAttributes;for(let X=0,$=F.length;X<$;X++)F[X]=0}function M(F){L(F,0)}function L(F,X){let $=h.newAttributes,se=h.enabledAttributes,ae=h.attributeDivisors;$[F]=1,se[F]===0&&(n.enableVertexAttribArray(F),se[F]=1),ae[F]!==X&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,X),ae[F]=X)}function R(){let F=h.newAttributes,X=h.enabledAttributes;for(let $=0,se=X.length;$<se;$++)X[$]!==F[$]&&(n.disableVertexAttribArray($),X[$]=0)}function D(F,X,$,se,ae,re,de){de===!0?n.vertexAttribIPointer(F,X,$,ae,re):n.vertexAttribPointer(F,X,$,se,ae,re)}function V(F,X,$,se){if(i.isWebGL2===!1&&(F.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let ae=se.attributes,re=$.getAttributes(),de=X.defaultAttributeValues;for(let fe in re){let Ce=re[fe];if(Ce.location>=0){let ne=ae[fe];if(ne===void 0&&(fe==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),fe==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let ge=ne.normalized,Ue=ne.itemSize,qe=t.get(ne);if(qe===void 0)continue;let He=qe.buffer,at=qe.type,dt=qe.bytesPerElement,Ye=i.isWebGL2===!0&&(at===n.INT||at===n.UNSIGNED_INT||ne.gpuType===Vp);if(ne.isInterleavedBufferAttribute){let ht=ne.data,z=ht.stride,Te=ne.offset;if(ht.isInstancedInterleavedBuffer){for(let ce=0;ce<Ce.locationSize;ce++)L(Ce.location+ce,ht.meshPerAttribute);F.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ce=0;ce<Ce.locationSize;ce++)M(Ce.location+ce);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ce=0;ce<Ce.locationSize;ce++)D(Ce.location+ce,Ue/Ce.locationSize,at,ge,z*dt,(Te+Ue/Ce.locationSize*ce)*dt,Ye)}else{if(ne.isInstancedBufferAttribute){for(let ht=0;ht<Ce.locationSize;ht++)L(Ce.location+ht,ne.meshPerAttribute);F.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ht=0;ht<Ce.locationSize;ht++)M(Ce.location+ht);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ht=0;ht<Ce.locationSize;ht++)D(Ce.location+ht,Ue/Ce.locationSize,at,ge,Ue*dt,Ue/Ce.locationSize*ht*dt,Ye)}}else if(de!==void 0){let ge=de[fe];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(Ce.location,ge);break;case 3:n.vertexAttrib3fv(Ce.location,ge);break;case 4:n.vertexAttrib4fv(Ce.location,ge);break;default:n.vertexAttrib1fv(Ce.location,ge)}}}}R()}function S(){Y();for(let F in o){let X=o[F];for(let $ in X){let se=X[$];for(let ae in se)m(se[ae].object),delete se[ae];delete X[$]}delete o[F]}}function T(F){if(o[F.id]===void 0)return;let X=o[F.id];for(let $ in X){let se=X[$];for(let ae in se)m(se[ae].object),delete se[ae];delete X[$]}delete o[F.id]}function B(F){for(let X in o){let $=o[X];if($[F.id]===void 0)continue;let se=$[F.id];for(let ae in se)m(se[ae].object),delete se[ae];delete $[F.id]}}function Y(){ee(),f=!0,h!==l&&(h=l,d(h.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:Y,resetDefaultState:ee,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:M,disableUnusedAttributes:R}}function Dv(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,c){n.drawArrays(s,f,c),t.update(c,s,1)}function l(f,c,u){if(u===0)return;let d,m;if(r)d=n,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,f,c,u),t.update(c,s,u)}function h(f,c,u){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u;m++)this.render(f[m],c[m]);else{d.multiDrawArraysWEBGL(s,f,0,c,0,u);let m=0;for(let v=0;v<u;v++)m+=c[v];t.update(m,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Nv(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,M=a||e.has("OES_texture_float"),L=x&&M,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:L,maxSamples:R}}function Ov(n){let e=this,t=null,i=0,r=!1,s=!1,a=new gs,o=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||r;return r=u,i=c.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,d){let m=c.clippingPlanes,v=c.clipIntersection,g=c.clipShadows,p=n.get(c);if(!r||m===null||m.length===0||s&&!g)s?f(null):h();else{let _=s?0:i,x=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,x,d);for(let L=0;L!==x;++L)M[L]=t[L];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,u,d,m){let v=c!==null?c.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)a.copy(c[x]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Uv(n){let e=new WeakMap;function t(a,o){return o===tu?a.mapping=va:o===nu&&(a.mapping=_a),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tu||o===nu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new hu(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Sa=class extends Ql{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},da=4,np=[.125,.215,.35,.446,.526,.582],vr=20,kh=new Sa,ip=new Ge,Gh=null,Vh=0,Wh=0,yr=(1+Math.sqrt(5))/2,la=1/yr,sp=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,yr,la),new O(0,yr,-la),new O(la,0,yr),new O(-la,0,yr),new O(yr,la,0),new O(-yr,la,0)],ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gh,Vh,Wh),e.scissorTest=!1,wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===va||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:ki,format:Hi,colorSpace:xs,depthBuffer:!1},r=rp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fv(s)),this._blurMaterial=zv(s,e,t)}return r}_compileMaterial(e){let t=new k(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,i,r){let o=new Ln(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(ip),f.toneMapping=Gs,f.autoClear=!1;let d=new Xe({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new k(new qt,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(ip),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let x=this._cubeSize;wl(r,_*x,p>2?x:0,x,x),f.setRenderTarget(r),v&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===va||e.mapping===_a;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new k(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;wl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,kh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sp[(r-1)%sp.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new k(this._lodPlanes[r],h),u=h.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vr-1),v=s/m,g=isFinite(s)?1+Math.floor(f*v):vr;g>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vr}`);let p=[],_=0;for(let D=0;D<vr;++D){let V=D/v,S=Math.exp(-V*V/2);p.push(S),D===0?_+=S:D<g&&(_+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let M=this._sizeLods[r],L=3*M*(r>x-da?r-x+da:0),R=4*(this._cubeSize-M);wl(t,L,R,3*M,2*M),l.setRenderTarget(t),l.render(c,kh)}};function Fv(n){let e=[],t=[],i=[],r=n,s=n-da+1+np.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-da?l=np[a-n+da-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let R=0;R<d;R++){let D=R%3*2/3-1,V=R>2?0:-1,S=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];_.set(S,v*m*R),x.set(u,g*m*R);let T=[R,R,R,R,R,R];M.set(T,p*m*R)}let L=new Wt;L.setAttribute("position",new Vt(_,v)),L.setAttribute("uv",new Vt(x,g)),L.setAttribute("faceIndex",new Vt(M,p)),e.push(L),r>da&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rp(n,e,t){let i=new Kn(n,e,t);return i.texture.mapping=vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function zv(n,e,t){let i=new Float32Array(vr),r=new O(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function ap(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function op(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function Bv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===tu||l===nu,f=l===va||l===_a;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new ba(n)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||f&&c&&r(c)){t===null&&(t=new ba(n));let u=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function r(o){let l=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Hv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function kv(n,e,t,i){let r={},s=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(c){let u=c.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function h(c){let u=[],d=c.index,m=c.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){let L=_[x+0],R=_[x+1],D=_[x+2];u.push(L,R,R,D,D,L)}}else if(m!==void 0){let _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let L=x+0,R=x+1,D=x+2;u.push(L,R,R,D,D,L)}}else return;let g=new(Qp(u)?jl:Kl)(u,1);g.version=v;let p=s.get(c);p&&e.remove(p),s.set(c,g)}function f(c){let u=s.get(c);if(u){let d=c.index;d!==null&&u.version<d.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function Gv(n,e,t,i){let r=i.isWebGL2,s;function a(d){s=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function f(d,m){n.drawElements(s,m,o,d*l),t.update(m,s,1)}function c(d,m,v){if(v===0)return;let g,p;if(r)g=n,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](s,m,o,d*l,v),t.update(m,s,v)}function u(d,m,v){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(s,m,0,o,d,0,v);let p=0;for(let _=0;_<v;_++)p+=m[_];t.update(p,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=c,this.renderMultiDraw=u}function Vv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wv(n,e){return n[0]-e[0]}function Xv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function qv(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new $t,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,f,c){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let d=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=d!==void 0?d.length:0,v=s.get(f);if(v===void 0||v.count!==m){let F=function(){Y.dispose(),s.delete(f),f.removeEventListener("dispose",F)};v!==void 0&&v.texture.dispose();let _=f.morphAttributes.position!==void 0,x=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,L=f.morphAttributes.position||[],R=f.morphAttributes.normal||[],D=f.morphAttributes.color||[],V=0;_===!0&&(V=1),x===!0&&(V=2),M===!0&&(V=3);let S=f.attributes.position.count*V,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let B=new Float32Array(S*T*4*m),Y=new Zl(B,S,T,m);Y.type=ks,Y.needsUpdate=!0;let ee=V*4;for(let X=0;X<m;X++){let $=L[X],se=R[X],ae=D[X],re=S*T*4*X;for(let de=0;de<$.count;de++){let fe=de*ee;_===!0&&(a.fromBufferAttribute($,de),B[re+fe+0]=a.x,B[re+fe+1]=a.y,B[re+fe+2]=a.z,B[re+fe+3]=0),x===!0&&(a.fromBufferAttribute(se,de),B[re+fe+4]=a.x,B[re+fe+5]=a.y,B[re+fe+6]=a.z,B[re+fe+7]=0),M===!0&&(a.fromBufferAttribute(ae,de),B[re+fe+8]=a.x,B[re+fe+9]=a.y,B[re+fe+10]=a.z,B[re+fe+11]=ae.itemSize===4?a.w:1)}}v={count:m,texture:Y,size:new he(S,T)},s.set(f,v),f.addEventListener("dispose",F)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];let p=f.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",u),c.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let d=u===void 0?0:u.length,m=i[f.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];i[f.id]=m}for(let x=0;x<d;x++){let M=m[x];M[0]=x,M[1]=u[x]}m.sort(Xv);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Wv);let v=f.morphAttributes.position,g=f.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=o[x],L=M[0],R=M[1];L!==Number.MAX_SAFE_INTEGER&&R?(v&&f.getAttribute("morphTarget"+x)!==v[L]&&f.setAttribute("morphTarget"+x,v[L]),g&&f.getAttribute("morphNormal"+x)!==g[L]&&f.setAttribute("morphNormal"+x,g[L]),r[x]=R,p+=R):(v&&f.hasAttribute("morphTarget"+x)===!0&&f.deleteAttribute("morphTarget"+x),g&&f.hasAttribute("morphNormal"+x)===!0&&f.deleteAttribute("morphNormal"+x),r[x]=0)}let _=f.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Yv(n,e,t,i){let r=new WeakMap;function s(l){let h=i.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return c}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var tc=class extends bi{constructor(e,t,i,r,s,a,o,l,h,f){if(f=f!==void 0?f:Er,f!==Er&&f!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Er&&(i=Hs),i===void 0&&f===Ma&&(i=Mr),super(null,r,s,a,o,l,f,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},im=new bi,sm=new tc(1,1);sm.compareFunction=jp;var rm=new Zl,am=new lu,om=new ec,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);function Ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=lp[r];if(s===void 0&&(s=new Float32Array(r),lp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ec(n,e){let t=cp[e];t===void 0&&(t=new Int32Array(e),cp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),En(t,i)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;up.set(i),n.uniformMatrix3fv(this.addr,!1,up),En(t,i)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),En(t,i)}}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function c1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?sm:im;t.setTexture2D(e||s,r)}function h1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||am,r)}function u1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||om,r)}function f1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rm,r)}function d1(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(n,e){n.uniform1fv(this.addr,e)}function m1(n,e){let t=Ia(e,this.size,2);n.uniform2fv(this.addr,t)}function g1(n,e){let t=Ia(e,this.size,3);n.uniform3fv(this.addr,t)}function y1(n,e){let t=Ia(e,this.size,4);n.uniform4fv(this.addr,t)}function x1(n,e){let t=Ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v1(n,e){let t=Ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _1(n,e){let t=Ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M1(n,e){n.uniform1iv(this.addr,e)}function E1(n,e){n.uniform2iv(this.addr,e)}function S1(n,e){n.uniform3iv(this.addr,e)}function b1(n,e){n.uniform4iv(this.addr,e)}function T1(n,e){n.uniform1uiv(this.addr,e)}function w1(n,e){n.uniform2uiv(this.addr,e)}function A1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||im,s[a])}function P1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||am,s[a])}function I1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||om,s[a])}function L1(n,e,t){let i=this.cache,r=e.length,s=Ec(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rm,s[a])}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return y1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return E1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return T1;case 36294:return w1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}var uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function dp(n,e){n.seq.push(e),n.map[e.id]=e}function N1(n,e,t){let i=n.name,r=i.length;for(Xh.lastIndex=0;;){let s=Xh.exec(i),a=Xh.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){dp(t,h===void 0?new uu(o,n,e):new fu(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new du(o),dp(t,c)),t=c}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);N1(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var O1=37297,U1=0;function F1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function z1(n){let e=Ot.getPrimaries(Ot.workingColorSpace),t=Ot.getPrimaries(n),i;switch(e===t?i="":e===Gl&&t===kl?i="LinearDisplayP3ToLinearSRGB":e===kl&&t===Gl&&(i="LinearSRGBToLinearDisplayP3"),n){case xs:case _c:return[i,"LinearTransferOETF"];case pn:case Ju:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function mp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+F1(n.getShaderSource(e),a)}else return r}function B1(n,e){let t=z1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function H1(n,e){let t;switch(e){case Wu:t="Linear";break;case Xu:t="Reinhard";break;case qu:t="OptimizedCineon";break;case Co:t="ACESFilmic";break;case Yu:t="AgX";break;case K0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function k1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(pa).join(`
`)}function G1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(pa).join(`
`)}function V1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function W1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function pa(n){return n!==""}function gp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(X1,Y1)}var q1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Y1(n,e){let t=vt[e];if(t===void 0){let i=q1.get(e);if(i!==void 0)t=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(n){return n.replace(Z1,J1)}function J1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vp(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===T0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ms&&(e="SHADOWMAP_TYPE_VSM"),e}function K1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case va:case _a:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _a:e="ENVMAP_MODE_REFRACTION";break}return e}function Q1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kp:e="ENVMAP_BLENDING_MULTIPLY";break;case J0:e="ENVMAP_BLENDING_MIX";break;case $0:e="ENVMAP_BLENDING_ADD";break}return e}function e_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function t_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$1(t),h=K1(t),f=j1(t),c=Q1(t),u=e_(t),d=t.isWebGL2?"":k1(t),m=G1(t),v=V1(s),g=r.createProgram(),p,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(pa).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(pa).join(`
`),_.length>0&&(_+=`
`)):(p=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),_=[d,vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gs?"#define TONE_MAPPING":"",t.toneMapping!==Gs?vt.tonemapping_pars_fragment:"",t.toneMapping!==Gs?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),a=pu(a),a=gp(a,t),a=yp(a,t),o=pu(o),o=gp(o,t),o=yp(o,t),a=xp(a),o=xp(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=x+p+a,L=x+_+o,R=pp(r,r.VERTEX_SHADER,M),D=pp(r,r.FRAGMENT_SHADER,L);r.attachShader(g,R),r.attachShader(g,D),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function V(Y){if(n.debug.checkShaderErrors){let ee=r.getProgramInfoLog(g).trim(),F=r.getShaderInfoLog(R).trim(),X=r.getShaderInfoLog(D).trim(),$=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,D);else{let ae=mp(r,R,"vertex"),re=mp(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+ae+`
`+re)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(F===""||X==="")&&(se=!1);se&&(Y.diagnostics={runnable:$,programLog:ee,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:_}})}r.deleteShader(R),r.deleteShader(D),S=new xa(r,g),T=W1(r,g)}let S;this.getUniforms=function(){return S===void 0&&V(this),S};let T;this.getAttributes=function(){return T===void 0&&V(this),T};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,O1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=D,this}var n_=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gu(e),t.set(e,i)),i}},gu=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(n,e,t,i,r,s,a){let o=new $l,l=new mu,h=[],f=r.isWebGL2,c=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function g(S,T,B,Y,ee){let F=Y.fog,X=ee.geometry,$=S.isMeshStandardMaterial?Y.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),ae=se&&se.mapping===vc?se.image.height:null,re=m[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=de!==void 0?de.length:0,Ce=0;X.morphAttributes.position!==void 0&&(Ce=1),X.morphAttributes.normal!==void 0&&(Ce=2),X.morphAttributes.color!==void 0&&(Ce=3);let ne,ge,Ue,qe;if(re){let Xn=ji[re];ne=Xn.vertexShader,ge=Xn.fragmentShader}else ne=S.vertexShader,ge=S.fragmentShader,l.update(S),Ue=l.getVertexShaderID(S),qe=l.getFragmentShaderID(S);let He=n.getRenderTarget(),at=ee.isInstancedMesh===!0,dt=ee.isBatchedMesh===!0,Ye=!!S.map,ht=!!S.matcap,z=!!se,Te=!!S.aoMap,ce=!!S.lightMap,Se=!!S.bumpMap,oe=!!S.normalMap,Je=!!S.displacementMap,ze=!!S.emissiveMap,A=!!S.metalnessMap,b=!!S.roughnessMap,K=S.anisotropy>0,Me=S.clearcoat>0,ve=S.iridescence>0,xe=S.sheen>0,We=S.transmission>0,Ie=K&&!!S.anisotropyMap,ke=Me&&!!S.clearcoatMap,Qe=Me&&!!S.clearcoatNormalMap,mt=Me&&!!S.clearcoatRoughnessMap,_e=ve&&!!S.iridescenceMap,Dt=ve&&!!S.iridescenceThicknessMap,wt=xe&&!!S.sheenColorMap,ut=xe&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ve=!!S.specularColorMap,xt=!!S.specularIntensityMap,Ut=We&&!!S.transmissionMap,rn=We&&!!S.thicknessMap,St=!!S.gradientMap,we=!!S.alphaMap,H=S.alphaTest>0,Le=!!S.alphaHash,De=!!S.extensions,ot=!!X.attributes.uv1,et=!!X.attributes.uv2,Ht=!!X.attributes.uv3,kt=Gs;return S.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(kt=n.toneMapping),{isWebGL2:f,shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:ge,defines:S.defines,customVertexShaderID:Ue,customFragmentShaderID:qe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:dt,instancing:at,instancingColor:at&&ee.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:xs,map:Ye,matcap:ht,envMap:z,envMapMode:z&&se.mapping,envMapCubeUVHeight:ae,aoMap:Te,lightMap:ce,bumpMap:Se,normalMap:oe,displacementMap:u&&Je,emissiveMap:ze,normalMapObjectSpace:oe&&S.normalMapType===cg,normalMapTangentSpace:oe&&S.normalMapType===Kp,metalnessMap:A,roughnessMap:b,anisotropy:K,anisotropyMap:Ie,clearcoat:Me,clearcoatMap:ke,clearcoatNormalMap:Qe,clearcoatRoughnessMap:mt,iridescence:ve,iridescenceMap:_e,iridescenceThicknessMap:Dt,sheen:xe,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:$e,specularColorMap:Ve,specularIntensityMap:xt,transmission:We,transmissionMap:Ut,thicknessMap:rn,gradientMap:St,opaque:S.transparent===!1&&S.blending===ga,alphaMap:we,alphaTest:H,alphaHash:Le,combine:S.combine,mapUv:Ye&&v(S.map.channel),aoMapUv:Te&&v(S.aoMap.channel),lightMapUv:ce&&v(S.lightMap.channel),bumpMapUv:Se&&v(S.bumpMap.channel),normalMapUv:oe&&v(S.normalMap.channel),displacementMapUv:Je&&v(S.displacementMap.channel),emissiveMapUv:ze&&v(S.emissiveMap.channel),metalnessMapUv:A&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:Ie&&v(S.anisotropyMap.channel),clearcoatMapUv:ke&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(S.sheenRoughnessMap.channel),specularMapUv:$e&&v(S.specularMap.channel),specularColorMapUv:Ve&&v(S.specularColorMap.channel),specularIntensityMapUv:xt&&v(S.specularIntensityMap.channel),transmissionMapUv:Ut&&v(S.transmissionMap.channel),thicknessMapUv:rn&&v(S.thicknessMap.channel),alphaMapUv:we&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(oe||K),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:ot,vertexUv2s:et,vertexUv3s:Ht,pointsUvs:ee.isPoints===!0&&!!X.attributes.uv&&(Ye||we),fog:!!F,useFog:S.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:ee.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===Bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===Rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:De&&S.extensions.derivatives===!0,extensionFragDepth:De&&S.extensions.fragDepth===!0,extensionDrawBuffers:De&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:De&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)T.push(B),T.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(_(T,S),x(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function _(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function x(S,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function M(S){let T=m[S.type],B;if(T){let Y=ji[T];B=Js.clone(Y.uniforms)}else B=S.uniforms;return B}function L(S,T){let B;for(let Y=0,ee=h.length;Y<ee;Y++){let F=h[Y];if(F.cacheKey===T){B=F,++B.usedTimes;break}}return B===void 0&&(B=new t_(n,T,S,s),h.push(B)),B}function R(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function D(S){l.remove(S)}function V(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:R,releaseShaderCache:D,programs:h,dispose:V}}function s_(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function r_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _p(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c,u,d,m,v,g){let p=n[e];return p===void 0?(p={id:c.id,object:c,geometry:u,material:d,groupOrder:m,renderOrder:c.renderOrder,z:v,group:g},n[e]=p):(p.id=c.id,p.object=c,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=v,p.group=g),e++,p}function o(c,u,d,m,v,g){let p=a(c,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(c,u,d,m,v,g){let p=a(c,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function h(c,u){t.length>1&&t.sort(c||r_),i.length>1&&i.sort(u||_p),r.length>1&&r.sort(u||_p)}function f(){for(let c=e,u=n.length;c<u;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:h}}function a_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Mp,n.set(i,[a])):r>=s.length?(a=new Mp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function o_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function l_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var c_=0;function h_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function u_(n,e){let t=new o_,i=l_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new O);let s=new O,a=new nn,o=new nn;function l(f,c){let u=0,d=0,m=0;for(let Y=0;Y<9;Y++)r.probe[Y].set(0,0,0);let v=0,g=0,p=0,_=0,x=0,M=0,L=0,R=0,D=0,V=0,S=0;f.sort(h_);let T=c===!0?Math.PI:1;for(let Y=0,ee=f.length;Y<ee;Y++){let F=f[Y],X=F.color,$=F.intensity,se=F.distance,ae=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=X.r*$*T,d+=X.g*$*T,m+=X.b*$*T;else if(F.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(F.sh.coefficients[re],$);S++}else if(F.isDirectionalLight){let re=t.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity*T),F.castShadow){let de=F.shadow,fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.directionalShadow[v]=fe,r.directionalShadowMap[v]=ae,r.directionalShadowMatrix[v]=F.shadow.matrix,M++}r.directional[v]=re,v++}else if(F.isSpotLight){let re=t.get(F);re.position.setFromMatrixPosition(F.matrixWorld),re.color.copy(X).multiplyScalar($*T),re.distance=se,re.coneCos=Math.cos(F.angle),re.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),re.decay=F.decay,r.spot[p]=re;let de=F.shadow;if(F.map&&(r.spotLightMap[D]=F.map,D++,de.updateMatrices(F),F.castShadow&&V++),r.spotLightMatrix[p]=de.matrix,F.castShadow){let fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.spotShadow[p]=fe,r.spotShadowMap[p]=ae,R++}p++}else if(F.isRectAreaLight){let re=t.get(F);re.color.copy(X).multiplyScalar($),re.halfWidth.set(F.width*.5,0,0),re.halfHeight.set(0,F.height*.5,0),r.rectArea[_]=re,_++}else if(F.isPointLight){let re=t.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity*T),re.distance=F.distance,re.decay=F.decay,F.castShadow){let de=F.shadow,fe=i.get(F);fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,fe.shadowCameraNear=de.camera.near,fe.shadowCameraFar=de.camera.far,r.pointShadow[g]=fe,r.pointShadowMap[g]=ae,r.pointShadowMatrix[g]=F.shadow.matrix,L++}r.point[g]=re,g++}else if(F.isHemisphereLight){let re=t.get(F);re.skyColor.copy(F.color).multiplyScalar($*T),re.groundColor.copy(F.groundColor).multiplyScalar($*T),r.hemi[x]=re,x++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=m;let B=r.hash;(B.directionalLength!==v||B.pointLength!==g||B.spotLength!==p||B.rectAreaLength!==_||B.hemiLength!==x||B.numDirectionalShadows!==M||B.numPointShadows!==L||B.numSpotShadows!==R||B.numSpotMaps!==D||B.numLightProbes!==S)&&(r.directional.length=v,r.spot.length=p,r.rectArea.length=_,r.point.length=g,r.hemi.length=x,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=R+D-V,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=S,B.directionalLength=v,B.pointLength=g,B.spotLength=p,B.rectAreaLength=_,B.hemiLength=x,B.numDirectionalShadows=M,B.numPointShadows=L,B.numSpotShadows=R,B.numSpotMaps=D,B.numLightProbes=S,r.version=c_++)}function h(f,c){let u=0,d=0,m=0,v=0,g=0,p=c.matrixWorldInverse;for(let _=0,x=f.length;_<x;_++){let M=f[_];if(M.isDirectionalLight){let L=r.directional[u];L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),u++}else if(M.isSpotLight){let L=r.spot[m];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let L=r.rectArea[v];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let L=r.point[d];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let L=r.hemi[g];L.direction.setFromMatrixPosition(M.matrixWorld),L.direction.transformDirection(p),g++}}}return{setup:l,setupView:h,state:r}}function Ep(n,e){let t=new u_(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(c){i.push(c)}function o(c){r.push(c)}function l(c){t.setup(i,c)}function h(c){t.setupView(i,c)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function f_(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new Ep(n,e),t.set(s,[l])):a>=o.length?(l=new Ep(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var yu=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(n,e,t){let i=new go,r=new he,s=new he,a=new $t,o=new yu({depthPacking:lg}),l=new xu,h={},f=t.maxTextureSize,c={[Ws]:Rn,[Rn]:Ws,[mn]:mn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new k(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let p=this.type;this.render=function(R,D,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),T=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(es),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=p!==ms&&this.type===ms,F=p===ms&&this.type!==ms;for(let X=0,$=R.length;X<$;X++){let se=R[X],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let re=ae.getFrameExtents();if(r.multiply(re),s.copy(ae.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,ae.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,ae.mapSize.y=s.y)),ae.map===null||ee===!0||F===!0){let fe=this.type!==ms?{minFilter:Jn,magFilter:Jn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new Kn(r.x,r.y,fe),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let de=ae.getViewportCount();for(let fe=0;fe<de;fe++){let Ce=ae.getViewport(fe);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),Y.viewport(a),ae.updateMatrices(se,fe),i=ae.getFrustum(),M(D,V,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===ms&&_(ae,V),ae.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,T,B)};function _(R,D){let V=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Kn(r.x,r.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(D,null,V,u,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(D,null,V,d,v,null)}function x(R,D,V,S){let T=null,B=V.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)T=B;else if(T=V.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let Y=T.uuid,ee=D.uuid,F=h[Y];F===void 0&&(F={},h[Y]=F);let X=F[ee];X===void 0&&(X=T.clone(),F[ee]=X,D.addEventListener("dispose",L)),T=X}if(T.visible=D.visible,T.wireframe=D.wireframe,S===ms?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:c[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,V.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=V}return T}function M(R,D,V,S,T){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===ms)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld);let ee=e.update(R),F=R.material;if(Array.isArray(F)){let X=ee.groups;for(let $=0,se=X.length;$<se;$++){let ae=X[$],re=F[ae.materialIndex];if(re&&re.visible){let de=x(R,re,S,T);R.onBeforeShadow(n,R,D,V,ee,de,ae),n.renderBufferDirect(V,null,ee,de,R,ae),R.onAfterShadow(n,R,D,V,ee,de,ae)}}}else if(F.visible){let X=x(R,F,S,T);R.onBeforeShadow(n,R,D,V,ee,X,null),n.renderBufferDirect(V,null,ee,X,R,null),R.onAfterShadow(n,R,D,V,ee,X,null)}}let Y=R.children;for(let ee=0,F=Y.length;ee<F;ee++)M(Y[ee],D,V,S,T)}function L(R){R.target.removeEventListener("dispose",L);for(let V in h){let S=h[V],T=R.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function g_(n,e,t){let i=t.isWebGL2;function r(){let H=!1,Le=new $t,De=null,ot=new $t(0,0,0,0);return{setMask:function(et){De!==et&&!H&&(n.colorMask(et,et,et,et),De=et)},setLocked:function(et){H=et},setClear:function(et,Ht,kt,Tn,Xn){Xn===!0&&(et*=Tn,Ht*=Tn,kt*=Tn),Le.set(et,Ht,kt,Tn),ot.equals(Le)===!1&&(n.clearColor(et,Ht,kt,Tn),ot.copy(Le))},reset:function(){H=!1,De=null,ot.set(-1,0,0,0)}}}function s(){let H=!1,Le=null,De=null,ot=null;return{setTest:function(et){et?dt(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(et){Le!==et&&!H&&(n.depthMask(et),Le=et)},setFunc:function(et){if(De!==et){switch(et){case G0:n.depthFunc(n.NEVER);break;case V0:n.depthFunc(n.ALWAYS);break;case W0:n.depthFunc(n.LESS);break;case Fl:n.depthFunc(n.LEQUAL);break;case X0:n.depthFunc(n.EQUAL);break;case q0:n.depthFunc(n.GEQUAL);break;case Y0:n.depthFunc(n.GREATER);break;case Z0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=et}},setLocked:function(et){H=et},setClear:function(et){ot!==et&&(n.clearDepth(et),ot=et)},reset:function(){H=!1,Le=null,De=null,ot=null}}}function a(){let H=!1,Le=null,De=null,ot=null,et=null,Ht=null,kt=null,Tn=null,Xn=null;return{setTest:function(Gt){H||(Gt?dt(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Gt){Le!==Gt&&!H&&(n.stencilMask(Gt),Le=Gt)},setFunc:function(Gt,qn,Ki){(De!==Gt||ot!==qn||et!==Ki)&&(n.stencilFunc(Gt,qn,Ki),De=Gt,ot=qn,et=Ki)},setOp:function(Gt,qn,Ki){(Ht!==Gt||kt!==qn||Tn!==Ki)&&(n.stencilOp(Gt,qn,Ki),Ht=Gt,kt=qn,Tn=Ki)},setLocked:function(Gt){H=Gt},setClear:function(Gt){Xn!==Gt&&(n.clearStencil(Gt),Xn=Gt)},reset:function(){H=!1,Le=null,De=null,ot=null,et=null,Ht=null,kt=null,Tn=null,Xn=null}}}let o=new r,l=new s,h=new a,f=new WeakMap,c=new WeakMap,u={},d={},m=new WeakMap,v=[],g=null,p=!1,_=null,x=null,M=null,L=null,R=null,D=null,V=null,S=new Ge(0,0,0),T=0,B=!1,Y=null,ee=null,F=null,X=null,$=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,re=0,de=n.getParameter(n.VERSION);de.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(de)[1]),ae=re>=1):de.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),ae=re>=2);let fe=null,Ce={},ne=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ue=new $t().fromArray(ne),qe=new $t().fromArray(ge);function He(H,Le,De,ot){let et=new Uint8Array(4),Ht=n.createTexture();n.bindTexture(H,Ht),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<De;kt++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Le,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(Le+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Ht}let at={};at[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(at[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),dt(n.DEPTH_TEST),l.setFunc(Fl),ze(!1),A(id),dt(n.CULL_FACE),oe(es);function dt(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Ye(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ht(H,Le){return d[H]!==Le?(n.bindFramebuffer(H,Le),d[H]=Le,i&&(H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Le),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Le)),!0):!1}function z(H,Le){let De=v,ot=!1;if(H)if(De=m.get(Le),De===void 0&&(De=[],m.set(Le,De)),H.isWebGLMultipleRenderTargets){let et=H.texture;if(De.length!==et.length||De[0]!==n.COLOR_ATTACHMENT0){for(let Ht=0,kt=et.length;Ht<kt;Ht++)De[Ht]=n.COLOR_ATTACHMENT0+Ht;De.length=et.length,ot=!0}}else De[0]!==n.COLOR_ATTACHMENT0&&(De[0]=n.COLOR_ATTACHMENT0,ot=!0);else De[0]!==n.BACK&&(De[0]=n.BACK,ot=!0);ot&&(t.isWebGL2?n.drawBuffers(De):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(De))}function Te(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let ce={[xr]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[R0]:n.FUNC_REVERSE_SUBTRACT};if(i)ce[ad]=n.MIN,ce[od]=n.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(ce[ad]=H.MIN_EXT,ce[od]=H.MAX_EXT)}let Se={[C0]:n.ZERO,[P0]:n.ONE,[I0]:n.SRC_COLOR,[Qh]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[O0]:n.DST_COLOR,[D0]:n.DST_ALPHA,[L0]:n.ONE_MINUS_SRC_COLOR,[eu]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[N0]:n.ONE_MINUS_DST_ALPHA,[z0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[H0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(H,Le,De,ot,et,Ht,kt,Tn,Xn,Gt){if(H===es){p===!0&&(Ye(n.BLEND),p=!1);return}if(p===!1&&(dt(n.BLEND),p=!0),H!==w0){if(H!==_||Gt!==B){if((x!==xr||R!==xr)&&(n.blendEquation(n.FUNC_ADD),x=xr,R=xr),Gt)switch(H){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,L=null,D=null,V=null,S.set(0,0,0),T=0,_=H,B=Gt}return}et=et||Le,Ht=Ht||De,kt=kt||ot,(Le!==x||et!==R)&&(n.blendEquationSeparate(ce[Le],ce[et]),x=Le,R=et),(De!==M||ot!==L||Ht!==D||kt!==V)&&(n.blendFuncSeparate(Se[De],Se[ot],Se[Ht],Se[kt]),M=De,L=ot,D=Ht,V=kt),(Tn.equals(S)===!1||Xn!==T)&&(n.blendColor(Tn.r,Tn.g,Tn.b,Xn),S.copy(Tn),T=Xn),_=H,B=!1}function Je(H,Le){H.side===mn?Ye(n.CULL_FACE):dt(n.CULL_FACE);let De=H.side===Rn;Le&&(De=!De),ze(De),H.blending===ga&&H.transparent===!1?oe(es):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),o.setMask(H.colorWrite);let ot=H.stencilWrite;h.setTest(ot),ot&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),K(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(H){Y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),Y=H)}function A(H){H!==S0?(dt(n.CULL_FACE),H!==ee&&(H===id?n.cullFace(n.BACK):H===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),ee=H}function b(H){H!==F&&(ae&&n.lineWidth(H),F=H)}function K(H,Le,De){H?(dt(n.POLYGON_OFFSET_FILL),(X!==Le||$!==De)&&(n.polygonOffset(Le,De),X=Le,$=De)):Ye(n.POLYGON_OFFSET_FILL)}function Me(H){H?dt(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function ve(H){H===void 0&&(H=n.TEXTURE0+se-1),fe!==H&&(n.activeTexture(H),fe=H)}function xe(H,Le,De){De===void 0&&(fe===null?De=n.TEXTURE0+se-1:De=fe);let ot=Ce[De];ot===void 0&&(ot={type:void 0,texture:void 0},Ce[De]=ot),(ot.type!==H||ot.texture!==Le)&&(fe!==De&&(n.activeTexture(De),fe=De),n.bindTexture(H,Le||at[H]),ot.type=H,ot.texture=Le)}function We(){let H=Ce[fe];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(H){Ue.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ue.copy(H))}function Ut(H){qe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),qe.copy(H))}function rn(H,Le){let De=c.get(Le);De===void 0&&(De=new WeakMap,c.set(Le,De));let ot=De.get(H);ot===void 0&&(ot=n.getUniformBlockIndex(Le,H.name),De.set(H,ot))}function St(H,Le){let ot=c.get(Le).get(H);f.get(Le)!==ot&&(n.uniformBlockBinding(Le,ot,H.__bindingPointIndex),f.set(Le,ot))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},fe=null,Ce={},d={},m=new WeakMap,v=[],g=null,p=!1,_=null,x=null,M=null,L=null,R=null,D=null,V=null,S=new Ge(0,0,0),T=0,B=!1,Y=null,ee=null,F=null,X=null,$=null,Ue.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:dt,disable:Ye,bindFramebuffer:ht,drawBuffers:z,useProgram:Te,setBlending:oe,setMaterial:Je,setFlipSided:ze,setCullFace:A,setLineWidth:b,setPolygonOffset:K,setScissorTest:Me,activeTexture:ve,bindTexture:xe,unbindTexture:We,compressedTexImage2D:Ie,compressedTexImage3D:ke,texImage2D:$e,texImage3D:Ve,updateUBOMapping:rn,uniformBlockBinding:St,texStorage2D:wt,texStorage3D:ut,texSubImage2D:Qe,texSubImage3D:mt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Dt,scissor:xt,viewport:Ut,reset:we}}function y_(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return d?new OffscreenCanvas(A,b):Xl("canvas")}function v(A,b,K,Me){let ve=1;if((A.width>Me||A.height>Me)&&(ve=Me/Math.max(A.width,A.height)),ve<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let xe=b?Wl:Math.floor,We=xe(ve*A.width),Ie=xe(ve*A.height);c===void 0&&(c=m(We,Ie));let ke=K?m(We,Ie):c;return ke.width=We,ke.height=Ie,ke.getContext("2d").drawImage(A,0,0,We,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+We+"x"+Ie+")."),ke}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return au(A.width)&&au(A.height)}function p(A){return o?!1:A.wrapS!==Bi||A.wrapT!==Bi||A.minFilter!==Jn&&A.minFilter!==Ei}function _(A,b){return A.generateMipmaps&&b&&A.minFilter!==Jn&&A.minFilter!==Ei}function x(A){n.generateMipmap(A)}function M(A,b,K,Me,ve=!1){if(o===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xe=b;if(b===n.RED&&(K===n.FLOAT&&(xe=n.R32F),K===n.HALF_FLOAT&&(xe=n.R16F),K===n.UNSIGNED_BYTE&&(xe=n.R8)),b===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(xe=n.R8UI),K===n.UNSIGNED_SHORT&&(xe=n.R16UI),K===n.UNSIGNED_INT&&(xe=n.R32UI),K===n.BYTE&&(xe=n.R8I),K===n.SHORT&&(xe=n.R16I),K===n.INT&&(xe=n.R32I)),b===n.RG&&(K===n.FLOAT&&(xe=n.RG32F),K===n.HALF_FLOAT&&(xe=n.RG16F),K===n.UNSIGNED_BYTE&&(xe=n.RG8)),b===n.RGBA){let We=ve?Hl:Ot.getTransfer(Me);K===n.FLOAT&&(xe=n.RGBA32F),K===n.HALF_FLOAT&&(xe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(xe=We===Bt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function L(A,b,K){return _(A,K)===!0||A.isFramebufferTexture&&A.minFilter!==Jn&&A.minFilter!==Ei?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){return A===Jn||A===ld||A===yh?n.NEAREST:n.LINEAR}function D(A){let b=A.target;b.removeEventListener("dispose",D),S(b),b.isVideoTexture&&f.delete(b)}function V(A){let b=A.target;b.removeEventListener("dispose",V),B(b)}function S(A){let b=i.get(A);if(b.__webglInit===void 0)return;let K=A.source,Me=u.get(K);if(Me){let ve=Me[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&T(A),Object.keys(Me).length===0&&u.delete(K)}i.remove(A)}function T(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let K=A.source,Me=u.get(K);delete Me[b.__cacheKey],a.memory.textures--}function B(A){let b=A.texture,K=i.get(A),Me=i.get(b);if(Me.__webglTexture!==void 0&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(K.__webglFramebuffer[ve]))for(let xe=0;xe<K.__webglFramebuffer[ve].length;xe++)n.deleteFramebuffer(K.__webglFramebuffer[ve][xe]);else n.deleteFramebuffer(K.__webglFramebuffer[ve]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[ve])}else{if(Array.isArray(K.__webglFramebuffer))for(let ve=0;ve<K.__webglFramebuffer.length;ve++)n.deleteFramebuffer(K.__webglFramebuffer[ve]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ve=0;ve<K.__webglColorRenderbuffer.length;ve++)K.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[ve]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ve=0,xe=b.length;ve<xe;ve++){let We=i.get(b[ve]);We.__webglTexture&&(n.deleteTexture(We.__webglTexture),a.memory.textures--),i.remove(b[ve])}i.remove(b),i.remove(A)}let Y=0;function ee(){Y=0}function F(){let A=Y;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),Y+=1,A}function X(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let K=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){let Me=A.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(K,A,b);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+b)}function se(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){Ue(K,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+b)}function ae(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){Ue(K,A,b);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+b)}function re(A,b){let K=i.get(A);if(A.version>0&&K.__version!==A.version){qe(K,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+b)}let de={[br]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[iu]:n.MIRRORED_REPEAT},fe={[Jn]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[yh]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[j0]:n.LINEAR_MIPMAP_NEAREST,[fo]:n.LINEAR_MIPMAP_LINEAR},Ce={[hg]:n.NEVER,[gg]:n.ALWAYS,[ug]:n.LESS,[jp]:n.LEQUAL,[fg]:n.EQUAL,[mg]:n.GEQUAL,[dg]:n.GREATER,[pg]:n.NOTEQUAL};function ne(A,b,K){if(K?(n.texParameteri(A,n.TEXTURE_WRAP_S,de[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,de[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,de[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,fe[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,fe[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Bi||b.wrapT!==Bi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,R(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==Jn&&b.minFilter!==Ei&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Me=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Jn||b.minFilter!==yh&&b.minFilter!==fo||b.type===ks&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===ki&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function ge(A,b){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",D));let Me=b.source,ve=u.get(Me);ve===void 0&&(ve={},u.set(Me,ve));let xe=X(b);if(xe!==A.__cacheKey){ve[xe]===void 0&&(ve[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ve[xe].usedTimes++;let We=ve[A.__cacheKey];We!==void 0&&(ve[A.__cacheKey].usedTimes--,We.usedTimes===0&&T(b)),A.__cacheKey=xe,A.__webglTexture=ve[xe].texture}return K}function Ue(A,b,K){let Me=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=n.TEXTURE_3D);let ve=ge(A,b),xe=b.source;t.bindTexture(Me,A.__webglTexture,n.TEXTURE0+K);let We=i.get(xe);if(xe.version!==We.__version||ve===!0){t.activeTexture(n.TEXTURE0+K);let Ie=Ot.getPrimaries(Ot.workingColorSpace),ke=b.colorSpace===Si?null:Ot.getPrimaries(b.colorSpace),Qe=b.colorSpace===Si||Ie===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let mt=p(b)&&g(b.image)===!1,_e=v(b.image,mt,!1,r.maxTextureSize);_e=ze(b,_e);let Dt=g(_e)||o,wt=s.convert(b.format,b.colorSpace),ut=s.convert(b.type),$e=M(b.internalFormat,wt,ut,b.colorSpace,b.isVideoTexture);ne(Me,b,Dt);let Ve,xt=b.mipmaps,Ut=o&&b.isVideoTexture!==!0&&$e!==Jp,rn=We.__version===void 0||ve===!0,St=L(b,_e,Dt);if(b.isDepthTexture)$e=n.DEPTH_COMPONENT,o?b.type===ks?$e=n.DEPTH_COMPONENT32F:b.type===Hs?$e=n.DEPTH_COMPONENT24:b.type===Mr?$e=n.DEPTH24_STENCIL8:$e=n.DEPTH_COMPONENT16:b.type===ks&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Er&&$e===n.DEPTH_COMPONENT&&b.type!==Zu&&b.type!==Hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Hs,ut=s.convert(b.type)),b.format===Ma&&$e===n.DEPTH_COMPONENT&&($e=n.DEPTH_STENCIL,b.type!==Mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Mr,ut=s.convert(b.type))),rn&&(Ut?t.texStorage2D(n.TEXTURE_2D,1,$e,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,$e,_e.width,_e.height,0,wt,ut,null));else if(b.isDataTexture)if(xt.length>0&&Dt){Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,St,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,ut,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,wt,ut,Ve.data);b.generateMipmaps=!1}else Ut?(rn&&t.texStorage2D(n.TEXTURE_2D,St,$e,_e.width,_e.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,wt,ut,_e.data)):t.texImage2D(n.TEXTURE_2D,0,$e,_e.width,_e.height,0,wt,ut,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,St,$e,xt[0].width,xt[0].height,_e.depth);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],b.format!==Hi?wt!==null?Ut?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,_e.depth,wt,Ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,_e.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ve.width,Ve.height,_e.depth,wt,ut,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ve.width,Ve.height,_e.depth,0,wt,ut,Ve.data)}else{Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,St,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],b.format!==Hi?wt!==null?Ut?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ve.width,Ve.height,wt,ut,Ve.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ve.width,Ve.height,0,wt,ut,Ve.data)}else if(b.isDataArrayTexture)Ut?(rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,St,$e,_e.width,_e.height,_e.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,wt,ut,_e.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,_e.width,_e.height,_e.depth,0,wt,ut,_e.data);else if(b.isData3DTexture)Ut?(rn&&t.texStorage3D(n.TEXTURE_3D,St,$e,_e.width,_e.height,_e.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,wt,ut,_e.data)):t.texImage3D(n.TEXTURE_3D,0,$e,_e.width,_e.height,_e.depth,0,wt,ut,_e.data);else if(b.isFramebufferTexture){if(rn)if(Ut)t.texStorage2D(n.TEXTURE_2D,St,$e,_e.width,_e.height);else{let we=_e.width,H=_e.height;for(let Le=0;Le<St;Le++)t.texImage2D(n.TEXTURE_2D,Le,$e,we,H,0,wt,ut,null),we>>=1,H>>=1}}else if(xt.length>0&&Dt){Ut&&rn&&t.texStorage2D(n.TEXTURE_2D,St,$e,xt[0].width,xt[0].height);for(let we=0,H=xt.length;we<H;we++)Ve=xt[we],Ut?t.texSubImage2D(n.TEXTURE_2D,we,0,0,wt,ut,Ve):t.texImage2D(n.TEXTURE_2D,we,$e,wt,ut,Ve);b.generateMipmaps=!1}else Ut?(rn&&t.texStorage2D(n.TEXTURE_2D,St,$e,_e.width,_e.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,ut,_e)):t.texImage2D(n.TEXTURE_2D,0,$e,wt,ut,_e);_(b,Dt)&&x(Me),We.__version=xe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function qe(A,b,K){if(b.image.length!==6)return;let Me=ge(A,b),ve=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+K);let xe=i.get(ve);if(ve.version!==xe.__version||Me===!0){t.activeTexture(n.TEXTURE0+K);let We=Ot.getPrimaries(Ot.workingColorSpace),Ie=b.colorSpace===Si?null:Ot.getPrimaries(b.colorSpace),ke=b.colorSpace===Si||We===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let we=0;we<6;we++)!Qe&&!mt?_e[we]=v(b.image[we],!1,!0,r.maxCubemapSize):_e[we]=mt?b.image[we].image:b.image[we],_e[we]=ze(b,_e[we]);let Dt=_e[0],wt=g(Dt)||o,ut=s.convert(b.format,b.colorSpace),$e=s.convert(b.type),Ve=M(b.internalFormat,ut,$e,b.colorSpace),xt=o&&b.isVideoTexture!==!0,Ut=xe.__version===void 0||Me===!0,rn=L(b,Dt,wt);ne(n.TEXTURE_CUBE_MAP,b,wt);let St;if(Qe){xt&&Ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rn,Ve,Dt.width,Dt.height);for(let we=0;we<6;we++){St=_e[we].mipmaps;for(let H=0;H<St.length;H++){let Le=St[H];b.format!==Hi?ut!==null?xt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Le.width,Le.height,ut,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Le.width,Le.height,ut,$e,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ve,Le.width,Le.height,0,ut,$e,Le.data)}}}else{St=b.mipmaps,xt&&Ut&&(St.length>0&&rn++,t.texStorage2D(n.TEXTURE_CUBE_MAP,rn,Ve,_e[0].width,_e[0].height));for(let we=0;we<6;we++)if(mt){xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,_e[we].width,_e[we].height,ut,$e,_e[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,_e[we].width,_e[we].height,0,ut,$e,_e[we].data);for(let H=0;H<St.length;H++){let De=St[H].image[we].image;xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,De.width,De.height,ut,$e,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,De.width,De.height,0,ut,$e,De.data)}}else{xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ut,$e,_e[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ve,ut,$e,_e[we]);for(let H=0;H<St.length;H++){let Le=St[H];xt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,ut,$e,Le.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ve,ut,$e,Le.image[we])}}}_(b,wt)&&x(n.TEXTURE_CUBE_MAP),xe.__version=ve.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function He(A,b,K,Me,ve,xe){let We=s.convert(K.format,K.colorSpace),Ie=s.convert(K.type),ke=M(K.internalFormat,We,Ie,K.colorSpace);if(!i.get(b).__hasExternalTextures){let mt=Math.max(1,b.width>>xe),_e=Math.max(1,b.height>>xe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,xe,ke,mt,_e,b.depth,0,We,Ie,null):t.texImage2D(ve,xe,ke,mt,_e,0,We,Ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ve,i.get(K).__webglTexture,0,Se(b)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,ve,i.get(K).__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(A,b,K){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let Me=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||oe(b)){let ve=b.depthTexture;ve&&ve.isDepthTexture&&(ve.type===ks?Me=n.DEPTH_COMPONENT32F:ve.type===Hs&&(Me=n.DEPTH_COMPONENT24));let xe=Se(b);oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Me,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Me,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,Me,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let Me=Se(b);K&&oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,b.width,b.height):oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let Me=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ve=0;ve<Me.length;ve++){let xe=Me[ve],We=s.convert(xe.format,xe.colorSpace),Ie=s.convert(xe.type),ke=M(xe.internalFormat,We,Ie,xe.colorSpace),Qe=Se(b);K&&oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ke,b.width,b.height):oe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ke,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ke,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let Me=i.get(b.depthTexture).__webglTexture,ve=Se(b);if(b.depthTexture.format===Er)oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0);else if(b.depthTexture.format===Ma)oe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ye(A){let b=i.get(A),K=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,A)}else if(K){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]=n.createRenderbuffer(),at(b.__webglDepthbuffer[Me],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),at(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(A,b,K){let Me=i.get(A);b!==void 0&&He(Me.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ye(A)}function z(A){let b=A.texture,K=i.get(A),Me=i.get(b);A.addEventListener("dispose",V),A.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=b.version,a.memory.textures++);let ve=A.isWebGLCubeRenderTarget===!0,xe=A.isWebGLMultipleRenderTargets===!0,We=g(A)||o;if(ve){K.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(o&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[Ie]=[];for(let ke=0;ke<b.mipmaps.length;ke++)K.__webglFramebuffer[Ie][ke]=n.createFramebuffer()}else K.__webglFramebuffer[Ie]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)K.__webglFramebuffer[Ie]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(xe)if(r.drawBuffers){let Ie=A.texture;for(let ke=0,Qe=Ie.length;ke<Qe;ke++){let mt=i.get(Ie[ke]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&oe(A)===!1){let Ie=xe?b:[b];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ke=0;ke<Ie.length;ke++){let Qe=Ie[ke];K.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ke]);let mt=s.convert(Qe.format,Qe.colorSpace),_e=s.convert(Qe.type),Dt=M(Qe.internalFormat,mt,_e,Qe.colorSpace,A.isXRRenderTarget===!0),wt=Se(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,Dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,K.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),at(K.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b,We);for(let Ie=0;Ie<6;Ie++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)He(K.__webglFramebuffer[Ie][ke],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ke);else He(K.__webglFramebuffer[Ie],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);_(b,We)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){let Ie=A.texture;for(let ke=0,Qe=Ie.length;ke<Qe;ke++){let mt=Ie[ke],_e=i.get(mt);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),ne(n.TEXTURE_2D,mt,We),He(K.__webglFramebuffer,A,mt,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),_(mt,We)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let Ie=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?Ie=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,Me.__webglTexture),ne(Ie,b,We),o&&b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)He(K.__webglFramebuffer[ke],A,b,n.COLOR_ATTACHMENT0,Ie,ke);else He(K.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,Ie,0);_(b,We)&&x(Ie),t.unbindTexture()}A.depthBuffer&&Ye(A)}function Te(A){let b=g(A)||o,K=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let Me=0,ve=K.length;Me<ve;Me++){let xe=K[Me];if(_(xe,b)){let We=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ie=i.get(xe).__webglTexture;t.bindTexture(We,Ie),x(We),t.unbindTexture()}}}function ce(A){if(o&&A.samples>0&&oe(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],K=A.width,Me=A.height,ve=n.COLOR_BUFFER_BIT,xe=[],We=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(A),ke=A.isWebGLMultipleRenderTargets===!0;if(ke)for(let Qe=0;Qe<b.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<b.length;Qe++){xe.push(n.COLOR_ATTACHMENT0+Qe),A.depthBuffer&&xe.push(We);let mt=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(mt===!1&&(A.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),ke&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]),mt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[We]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[We])),ke){let _e=i.get(b[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,K,Me,0,0,K,Me,ve,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let Qe=0;Qe<b.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]);let mt=i.get(b[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function Se(A){return Math.min(r.maxSamples,A.samples)}function oe(A){let b=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(A){let b=a.render.frame;f.get(A)!==b&&(f.set(A,b),A.update())}function ze(A,b){let K=A.colorSpace,Me=A.format,ve=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ru||K!==xs&&K!==Si&&(Ot.getTransfer(K)===Bt?o===!1?e.has("EXT_sRGB")===!0&&Me===Hi?(A.format=ru,A.minFilter=Ei,A.generateMipmaps=!1):b=ql.sRGBToLinear(b):(Me!==Hi||ve!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}this.allocateTextureUnit=F,this.resetTextureUnits=ee,this.setTexture2D=$,this.setTexture2DArray=se,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=He,this.useMultisampledRTT=oe}function x_(n,e,t){let i=t.isWebGL2;function r(s,a=Si){let o,l=Ot.getTransfer(a);if(s===Vs)return n.UNSIGNED_BYTE;if(s===Wp)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Xp)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Q0)return n.BYTE;if(s===eg)return n.SHORT;if(s===Zu)return n.UNSIGNED_SHORT;if(s===Vp)return n.INT;if(s===Hs)return n.UNSIGNED_INT;if(s===ks)return n.FLOAT;if(s===ki)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===tg)return n.ALPHA;if(s===Hi)return n.RGBA;if(s===ng)return n.LUMINANCE;if(s===ig)return n.LUMINANCE_ALPHA;if(s===Er)return n.DEPTH_COMPONENT;if(s===Ma)return n.DEPTH_STENCIL;if(s===ru)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===sg)return n.RED;if(s===qp)return n.RED_INTEGER;if(s===rg)return n.RG;if(s===Yp)return n.RG_INTEGER;if(s===Zp)return n.RGBA_INTEGER;if(s===xh||s===vh||s===_h||s===Mh)if(l===Bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===xh)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===vh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_h)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===xh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===vh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_h)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mh)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cd||s===hd||s===ud||s===fd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===cd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ud)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Jp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===dd||s===pd)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===dd)return l===Bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===pd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===md||s===gd||s===yd||s===xd||s===vd||s===_d||s===Md||s===Ed||s===Sd||s===bd||s===Td||s===wd||s===Ad||s===Rd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===md)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_d)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Md)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ed)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Sd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Td)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ad)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rd)return l===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Eh||s===Cd||s===Pd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Eh)return l===Bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ag||s===Id||s===Ld||s===Dd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Eh)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Id)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ld)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Dd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var vu=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(h,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_u=class extends Xs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,m=null,v=t.getContextAttributes(),g=null,p=null,_=[],x=[],M=new he,L=null,R=new Ln;R.layers.enable(1),R.viewport=new $t;let D=new Ln;D.layers.enable(2),D.viewport=new $t;let V=[R,D],S=new vu;S.layers.enable(1),S.layers.enable(2);let T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=_[ne];return ge===void 0&&(ge=new lo,_[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=_[ne];return ge===void 0&&(ge=new lo,_[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=_[ne];return ge===void 0&&(ge=new lo,_[ne]=ge),ge.getHandSpace()};function Y(ne){let ge=x.indexOf(ne.inputSource);if(ge===-1)return;let Ue=_[ge];Ue!==void 0&&(Ue.update(ne.inputSource,ne.frame,h||a),Ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function ee(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",F);for(let ne=0;ne<_.length;ne++){let ge=x[ne];ge!==null&&(x[ne]=null,_[ne].disconnect(ge))}T=null,B=null,e.setRenderTarget(g),d=null,u=null,c=null,r=null,p=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ge={antialias:r.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:Vs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ge=null,Ue=null,qe=null;v.depth&&(qe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Ma:Er,Ue=v.stencil?Mr:Hs);let He={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(He),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Kn(u.textureWidth,u.textureHeight,{format:Hi,type:Vs,depthTexture:new tc(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let at=e.properties.get(p);at.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function F(ne){for(let ge=0;ge<ne.removed.length;ge++){let Ue=ne.removed[ge],qe=x.indexOf(Ue);qe>=0&&(x[qe]=null,_[qe].disconnect(Ue))}for(let ge=0;ge<ne.added.length;ge++){let Ue=ne.added[ge],qe=x.indexOf(Ue);if(qe===-1){for(let at=0;at<_.length;at++)if(at>=x.length){x.push(Ue),qe=at;break}else if(x[at]===null){x[at]=Ue,qe=at;break}if(qe===-1)break}let He=_[qe];He&&He.connect(Ue)}}let X=new O,$=new O;function se(ne,ge,Ue){X.setFromMatrixPosition(ge.matrixWorld),$.setFromMatrixPosition(Ue.matrixWorld);let qe=X.distanceTo($),He=ge.projectionMatrix.elements,at=Ue.projectionMatrix.elements,dt=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ht=(He[9]+1)/He[5],z=(He[9]-1)/He[5],Te=(He[8]-1)/He[0],ce=(at[8]+1)/at[0],Se=dt*Te,oe=dt*ce,Je=qe/(-Te+ce),ze=Je*-Te;ge.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ze),ne.translateZ(Je),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert();let A=dt+Je,b=Ye+Je,K=Se-ze,Me=oe+(qe-ze),ve=ht*Ye/b*A,xe=z*Ye/b*A;ne.projectionMatrix.makePerspective(K,Me,ve,xe,A,b),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}function ae(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;S.near=D.near=R.near=ne.near,S.far=D.far=R.far=ne.far,(T!==S.near||B!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,B=S.far);let ge=ne.parent,Ue=S.cameras;ae(S,ge);for(let qe=0;qe<Ue.length;qe++)ae(Ue[qe],ge);Ue.length===2?se(S,R,D):S.projectionMatrix.copy(R.projectionMatrix),re(ne,S,ge)};function re(ne,ge,Ue){Ue===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=po*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)};let de=null;function fe(ne,ge){if(f=ge.getViewerPose(h||a),m=ge,f!==null){let Ue=f.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let qe=!1;Ue.length!==S.cameras.length&&(S.cameras.length=0,qe=!0);for(let He=0;He<Ue.length;He++){let at=Ue[He],dt=null;if(d!==null)dt=d.getViewport(at);else{let ht=c.getViewSubImage(u,at);dt=ht.viewport,He===0&&(e.setRenderTargetTextures(p,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(p))}let Ye=V[He];Ye===void 0&&(Ye=new Ln,Ye.layers.enable(He),Ye.viewport=new $t,V[He]=Ye),Ye.matrix.fromArray(at.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(at.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(dt.x,dt.y,dt.width,dt.height),He===0&&(S.matrix.copy(Ye.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),qe===!0&&S.cameras.push(Ye)}}for(let Ue=0;Ue<_.length;Ue++){let qe=x[Ue],He=_[Ue];qe!==null&&He!==void 0&&He.update(qe,ge,h||a)}de&&de(ne,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Ce=new nm;Ce.setAnimationLoop(fe),this.setAnimationLoop=function(ne){de=ne},this.dispose=function(){}}};function __(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tm(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),c(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function M_(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let M=x.program;i.uniformBlockBinding(_,M)}function h(_,x){let M=r[_.id];M===void 0&&(m(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",g));let L=x.program;i.updateUBOMapping(_,L);let R=e.render.frame;s[_.id]!==R&&(u(_),s[_.id]=R)}function f(_){let x=c();_.__bindingPointIndex=x;let M=n.createBuffer(),L=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let x=r[_.id],M=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,D=M.length;R<D;R++){let V=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,T=V.length;S<T;S++){let B=V[S];if(d(B,R,S,L)===!0){let Y=B.__offset,ee=Array.isArray(B.value)?B.value:[B.value],F=0;for(let X=0;X<ee.length;X++){let $=ee[X],se=v($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,Y+F,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,F),F+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,L){let R=_.value,D=x+"_"+M;if(L[D]===void 0)return typeof R=="number"||typeof R=="boolean"?L[D]=R:L[D]=R.clone(),!0;{let V=L[D];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return L[D]=R,!0}else if(V.equals(R)===!1)return V.copy(R),!0}return!1}function m(_){let x=_.uniforms,M=0,L=16;for(let D=0,V=x.length;D<V;D++){let S=Array.isArray(x[D])?x[D]:[x[D]];for(let T=0,B=S.length;T<B;T++){let Y=S[T],ee=Array.isArray(Y.value)?Y.value:[Y.value];for(let F=0,X=ee.length;F<X;F++){let $=ee[F],se=v($),ae=M%L;ae!==0&&L-ae<se.boundary&&(M+=L-ae),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=se.storage}}}let R=M%L;return R>0&&(M+=L-R),_.__size=M,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:h,dispose:p}}var Ta=class{constructor(e={}){let{canvas:t=Ig(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let d=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this._useLegacyLights=!1,this.toneMapping=Gs,this.toneMappingExposure=1;let x=this,M=!1,L=0,R=0,D=null,V=-1,S=null,T=new $t,B=new $t,Y=null,ee=new Ge(0),F=0,X=t.width,$=t.height,se=1,ae=null,re=null,de=new $t(0,0,X,$),fe=new $t(0,0,X,$),Ce=!1,ne=new go,ge=!1,Ue=!1,qe=null,He=new nn,at=new he,dt=new O,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return D===null?se:1}let z=i;function Te(P,J){for(let Q=0;Q<P.length;Q++){let te=P[Q],j=t.getContext(te,J);if(j!==null)return j}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Le,!1),z===null){let J=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&J.shift(),z=Te(J,P),z===null)throw Te(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ce,Se,oe,Je,ze,A,b,K,Me,ve,xe,We,Ie,ke,Qe,mt,_e,Dt,wt,ut,$e,Ve,xt,Ut;function rn(){ce=new Hv(z),Se=new Nv(z,ce,e),ce.init(Se),Ve=new x_(z,ce,Se),oe=new g_(z,ce,Se),Je=new Vv(z),ze=new s_,A=new y_(z,ce,oe,ze,Se,Ve,Je),b=new Uv(x),K=new Bv(x),Me=new Kg(z,Se),xt=new Lv(z,ce,Me,Se),ve=new kv(z,Me,Je,xt),xe=new Yv(z,ve,Me,Je),wt=new qv(z,Se,A),mt=new Ov(ze),We=new i_(x,b,K,ce,Se,xt,mt),Ie=new __(x,ze),ke=new a_,Qe=new f_(ce,Se),Dt=new Iv(x,b,K,oe,xe,u,l),_e=new m_(x,xe,Se),Ut=new M_(z,Je,Se,oe),ut=new Dv(z,ce,Je,Se),$e=new Gv(z,ce,Je,Se),Je.programs=We.programs,x.capabilities=Se,x.extensions=ce,x.properties=ze,x.renderLists=ke,x.shadowMap=_e,x.state=oe,x.info=Je}rn();let St=new _u(x,z);this.xr=St,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(P){P!==void 0&&(se=P,this.setSize(X,$,!1))},this.getSize=function(P){return P.set(X,$)},this.setSize=function(P,J,Q=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,$=J,t.width=Math.floor(P*se),t.height=Math.floor(J*se),Q===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(X*se,$*se).floor()},this.setDrawingBufferSize=function(P,J,Q){X=P,$=J,se=Q,t.width=Math.floor(P*Q),t.height=Math.floor(J*Q),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(de)},this.setViewport=function(P,J,Q,te){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,J,Q,te),oe.viewport(T.copy(de).multiplyScalar(se).floor())},this.getScissor=function(P){return P.copy(fe)},this.setScissor=function(P,J,Q,te){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,J,Q,te),oe.scissor(B.copy(fe).multiplyScalar(se).floor())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){oe.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){ae=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(P=!0,J=!0,Q=!0){let te=0;if(P){let j=!1;if(D!==null){let Be=D.texture.format;j=Be===Zp||Be===Yp||Be===qp}if(j){let Be=D.texture.type,Ze=Be===Vs||Be===Hs||Be===Zu||Be===Mr||Be===Wp||Be===Xp,rt=Dt.getClearColor(),lt=Dt.getClearAlpha(),_t=rt.r,pt=rt.g,gt=rt.b;Ze?(d[0]=_t,d[1]=pt,d[2]=gt,d[3]=lt,z.clearBufferuiv(z.COLOR,0,d)):(m[0]=_t,m[1]=pt,m[2]=gt,m[3]=lt,z.clearBufferiv(z.COLOR,0,m))}else te|=z.COLOR_BUFFER_BIT}J&&(te|=z.DEPTH_BUFFER_BIT),Q&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ke.dispose(),Qe.dispose(),ze.dispose(),b.dispose(),K.dispose(),xe.dispose(),xt.dispose(),Ut.dispose(),We.dispose(),St.dispose(),St.removeEventListener("sessionstart",Xn),St.removeEventListener("sessionend",Gt),qe&&(qe.dispose(),qe=null),qn.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Je.autoReset,J=_e.enabled,Q=_e.autoUpdate,te=_e.needsUpdate,j=_e.type;rn(),Je.autoReset=P,_e.enabled=J,_e.autoUpdate=Q,_e.needsUpdate=te,_e.type=j}function Le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function De(P){let J=P.target;J.removeEventListener("dispose",De),ot(J)}function ot(P){et(P),ze.remove(P)}function et(P){let J=ze.get(P).programs;J!==void 0&&(J.forEach(function(Q){We.releaseProgram(Q)}),P.isShaderMaterial&&We.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,Q,te,j,Be){J===null&&(J=Ye);let Ze=j.isMesh&&j.matrixWorld.determinant()<0,rt=v0(P,J,Q,te,j);oe.setMaterial(te,Ze);let lt=Q.index,_t=1;if(te.wireframe===!0){if(lt=ve.getWireframeAttribute(Q),lt===void 0)return;_t=2}let pt=Q.drawRange,gt=Q.attributes.position,cn=pt.start*_t,li=(pt.start+pt.count)*_t;Be!==null&&(cn=Math.max(cn,Be.start*_t),li=Math.min(li,(Be.start+Be.count)*_t)),lt!==null?(cn=Math.max(cn,0),li=Math.min(li,lt.count)):gt!=null&&(cn=Math.max(cn,0),li=Math.min(li,gt.count));let wn=li-cn;if(wn<0||wn===1/0)return;xt.setup(j,te,rt,Q,lt);let cs,en=ut;if(lt!==null&&(cs=Me.get(lt),en=$e,en.setIndex(cs)),j.isMesh)te.wireframe===!0?(oe.setLineWidth(te.wireframeLinewidth*ht()),en.setMode(z.LINES)):en.setMode(z.TRIANGLES);else if(j.isLine){let bt=te.linewidth;bt===void 0&&(bt=1),oe.setLineWidth(bt*ht()),j.isLineSegments?en.setMode(z.LINES):j.isLineLoop?en.setMode(z.LINE_LOOP):en.setMode(z.LINE_STRIP)}else j.isPoints?en.setMode(z.POINTS):j.isSprite&&en.setMode(z.TRIANGLES);if(j.isBatchedMesh)en.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)en.renderInstances(cn,wn,j.count);else if(Q.isInstancedBufferGeometry){let bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,dh=Math.min(Q.instanceCount,bt);en.renderInstances(cn,wn,dh)}else en.render(cn,wn)};function Ht(P,J,Q){P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=Rn,P.needsUpdate=!0,sl(P,J,Q),P.side=Ws,P.needsUpdate=!0,sl(P,J,Q),P.side=mn):sl(P,J,Q)}this.compile=function(P,J,Q=null){Q===null&&(Q=P),g=Qe.get(Q),g.init(),_.push(g),Q.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),P!==Q&&P.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights(x._useLegacyLights);let te=new Set;return P.traverse(function(j){let Be=j.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let rt=Be[Ze];Ht(rt,Q,j),te.add(rt)}else Ht(Be,Q,j),te.add(Be)}),_.pop(),g=null,te},this.compileAsync=function(P,J,Q=null){let te=this.compile(P,J,Q);return new Promise(j=>{function Be(){if(te.forEach(function(Ze){ze.get(Ze).currentProgram.isReady()&&te.delete(Ze)}),te.size===0){j(P);return}setTimeout(Be,10)}ce.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let kt=null;function Tn(P){kt&&kt(P)}function Xn(){qn.stop()}function Gt(){qn.start()}let qn=new nm;qn.setAnimationLoop(Tn),typeof self!="undefined"&&qn.setContext(self),this.setAnimationLoop=function(P){kt=P,St.setAnimationLoop(P),P===null?qn.stop():qn.start()},St.addEventListener("sessionstart",Xn),St.addEventListener("sessionend",Gt),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(J),J=St.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,J,D),g=Qe.get(P,_.length),g.init(),_.push(g),He.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ne.setFromProjectionMatrix(He),Ue=this.localClippingEnabled,ge=mt.init(this.clippingPlanes,Ue),v=ke.get(P,p.length),v.init(),p.push(v),Ki(P,J,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(ae,re),this.info.render.frame++,ge===!0&&mt.beginShadows();let Q=g.state.shadowsArray;if(_e.render(Q,P,J),ge===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Dt.render(v,P),g.setupLights(x._useLegacyLights),J.isArrayCamera){let te=J.cameras;for(let j=0,Be=te.length;j<Be;j++){let Ze=te[j];Kf(v,P,Ze,Ze.viewport)}}else Kf(v,P,J);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(x,P,J),xt.resetDefaultState(),V=-1,S=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Ki(P,J,Q,te){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ne.intersectsSprite(P)){te&&dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(He);let Ze=xe.update(P),rt=P.material;rt.visible&&v.push(P,Ze,rt,Q,dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ne.intersectsObject(P))){let Ze=xe.update(P),rt=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),dt.copy(P.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),dt.copy(Ze.boundingSphere.center)),dt.applyMatrix4(P.matrixWorld).applyMatrix4(He)),Array.isArray(rt)){let lt=Ze.groups;for(let _t=0,pt=lt.length;_t<pt;_t++){let gt=lt[_t],cn=rt[gt.materialIndex];cn&&cn.visible&&v.push(P,Ze,cn,Q,dt.z,gt)}}else rt.visible&&v.push(P,Ze,rt,Q,dt.z,null)}}let Be=P.children;for(let Ze=0,rt=Be.length;Ze<rt;Ze++)Ki(Be[Ze],J,Q,te)}function Kf(P,J,Q,te){let j=P.opaque,Be=P.transmissive,Ze=P.transparent;g.setupLightsView(Q),ge===!0&&mt.setGlobalState(x.clippingPlanes,Q),Be.length>0&&x0(j,Be,J,Q),te&&oe.viewport(T.copy(te)),j.length>0&&il(j,J,Q),Be.length>0&&il(Be,J,Q),Ze.length>0&&il(Ze,J,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function x0(P,J,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;let Be=Se.isWebGL2;qe===null&&(qe=new Kn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?ki:Vs,minFilter:fo,samples:Be?4:0})),x.getDrawingBufferSize(at),Be?qe.setSize(at.x,at.y):qe.setSize(Wl(at.x),Wl(at.y));let Ze=x.getRenderTarget();x.setRenderTarget(qe),x.getClearColor(ee),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear();let rt=x.toneMapping;x.toneMapping=Gs,il(P,Q,te),A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe);let lt=!1;for(let _t=0,pt=J.length;_t<pt;_t++){let gt=J[_t],cn=gt.object,li=gt.geometry,wn=gt.material,cs=gt.group;if(wn.side===mn&&cn.layers.test(te.layers)){let en=wn.side;wn.side=Rn,wn.needsUpdate=!0,jf(cn,Q,te,li,wn,cs),wn.side=en,wn.needsUpdate=!0,lt=!0}}lt===!0&&(A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe)),x.setRenderTarget(Ze),x.setClearColor(ee,F),x.toneMapping=rt}function il(P,J,Q){let te=J.isScene===!0?J.overrideMaterial:null;for(let j=0,Be=P.length;j<Be;j++){let Ze=P[j],rt=Ze.object,lt=Ze.geometry,_t=te===null?Ze.material:te,pt=Ze.group;rt.layers.test(Q.layers)&&jf(rt,J,Q,lt,_t,pt)}}function jf(P,J,Q,te,j,Be){P.onBeforeRender(x,J,Q,te,j,Be),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(x,J,Q,te,P,Be),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Rn,j.needsUpdate=!0,x.renderBufferDirect(Q,J,te,j,P,Be),j.side=Ws,j.needsUpdate=!0,x.renderBufferDirect(Q,J,te,j,P,Be),j.side=mn):x.renderBufferDirect(Q,J,te,j,P,Be),P.onAfterRender(x,J,Q,te,j,Be)}function sl(P,J,Q){J.isScene!==!0&&(J=Ye);let te=ze.get(P),j=g.state.lights,Be=g.state.shadowsArray,Ze=j.state.version,rt=We.getParameters(P,j.state,Be,J,Q),lt=We.getProgramCacheKey(rt),_t=te.programs;te.environment=P.isMeshStandardMaterial?J.environment:null,te.fog=J.fog,te.envMap=(P.isMeshStandardMaterial?K:b).get(P.envMap||te.environment),_t===void 0&&(P.addEventListener("dispose",De),_t=new Map,te.programs=_t);let pt=_t.get(lt);if(pt!==void 0){if(te.currentProgram===pt&&te.lightsStateVersion===Ze)return ed(P,rt),pt}else rt.uniforms=We.getUniforms(P),P.onBuild(Q,rt,x),P.onBeforeCompile(rt,x),pt=We.acquireProgram(rt,lt),_t.set(lt,pt),te.uniforms=rt.uniforms;let gt=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(gt.clippingPlanes=mt.uniform),ed(P,rt),te.needsLights=M0(P),te.lightsStateVersion=Ze,te.needsLights&&(gt.ambientLightColor.value=j.state.ambient,gt.lightProbe.value=j.state.probe,gt.directionalLights.value=j.state.directional,gt.directionalLightShadows.value=j.state.directionalShadow,gt.spotLights.value=j.state.spot,gt.spotLightShadows.value=j.state.spotShadow,gt.rectAreaLights.value=j.state.rectArea,gt.ltc_1.value=j.state.rectAreaLTC1,gt.ltc_2.value=j.state.rectAreaLTC2,gt.pointLights.value=j.state.point,gt.pointLightShadows.value=j.state.pointShadow,gt.hemisphereLights.value=j.state.hemi,gt.directionalShadowMap.value=j.state.directionalShadowMap,gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,gt.spotShadowMap.value=j.state.spotShadowMap,gt.spotLightMatrix.value=j.state.spotLightMatrix,gt.spotLightMap.value=j.state.spotLightMap,gt.pointShadowMap.value=j.state.pointShadowMap,gt.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=pt,te.uniformsList=null,pt}function Qf(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=xa.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function ed(P,J){let Q=ze.get(P);Q.outputColorSpace=J.outputColorSpace,Q.batching=J.batching,Q.instancing=J.instancing,Q.instancingColor=J.instancingColor,Q.skinning=J.skinning,Q.morphTargets=J.morphTargets,Q.morphNormals=J.morphNormals,Q.morphColors=J.morphColors,Q.morphTargetsCount=J.morphTargetsCount,Q.numClippingPlanes=J.numClippingPlanes,Q.numIntersection=J.numClipIntersection,Q.vertexAlphas=J.vertexAlphas,Q.vertexTangents=J.vertexTangents,Q.toneMapping=J.toneMapping}function v0(P,J,Q,te,j){J.isScene!==!0&&(J=Ye),A.resetTextureUnits();let Be=J.fog,Ze=te.isMeshStandardMaterial?J.environment:null,rt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xs,lt=(te.isMeshStandardMaterial?K:b).get(te.envMap||Ze),_t=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),gt=!!Q.morphAttributes.position,cn=!!Q.morphAttributes.normal,li=!!Q.morphAttributes.color,wn=Gs;te.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wn=x.toneMapping);let cs=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,en=cs!==void 0?cs.length:0,bt=ze.get(te),dh=g.state.lights;if(ge===!0&&(Ue===!0||P!==S)){let _i=P===S&&te.id===V;mt.setState(te,P,_i)}let an=!1;te.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==dh.state.version||bt.outputColorSpace!==rt||j.isBatchedMesh&&bt.batching===!1||!j.isBatchedMesh&&bt.batching===!0||j.isInstancedMesh&&bt.instancing===!1||!j.isInstancedMesh&&bt.instancing===!0||j.isSkinnedMesh&&bt.skinning===!1||!j.isSkinnedMesh&&bt.skinning===!0||j.isInstancedMesh&&bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&bt.instancingColor===!1&&j.instanceColor!==null||bt.envMap!==lt||te.fog===!0&&bt.fog!==Be||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==mt.numPlanes||bt.numIntersection!==mt.numIntersection)||bt.vertexAlphas!==_t||bt.vertexTangents!==pt||bt.morphTargets!==gt||bt.morphNormals!==cn||bt.morphColors!==li||bt.toneMapping!==wn||Se.isWebGL2===!0&&bt.morphTargetsCount!==en)&&(an=!0):(an=!0,bt.__version=te.version);let ur=bt.currentProgram;an===!0&&(ur=sl(te,J,j));let td=!1,$a=!1,ph=!1,Fn=ur.getUniforms(),fr=bt.uniforms;if(oe.useProgram(ur.program)&&(td=!0,$a=!0,ph=!0),te.id!==V&&(V=te.id,$a=!0),td||S!==P){Fn.setValue(z,"projectionMatrix",P.projectionMatrix),Fn.setValue(z,"viewMatrix",P.matrixWorldInverse);let _i=Fn.map.cameraPosition;_i!==void 0&&_i.setValue(z,dt.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&Fn.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Fn.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,$a=!0,ph=!0)}if(j.isSkinnedMesh){Fn.setOptional(z,j,"bindMatrix"),Fn.setOptional(z,j,"bindMatrixInverse");let _i=j.skeleton;_i&&(Se.floatVertexTextures?(_i.boneTexture===null&&_i.computeBoneTexture(),Fn.setValue(z,"boneTexture",_i.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Fn.setOptional(z,j,"batchingTexture"),Fn.setValue(z,"batchingTexture",j._matricesTexture,A));let mh=Q.morphAttributes;if((mh.position!==void 0||mh.normal!==void 0||mh.color!==void 0&&Se.isWebGL2===!0)&&wt.update(j,Q,ur),($a||bt.receiveShadow!==j.receiveShadow)&&(bt.receiveShadow=j.receiveShadow,Fn.setValue(z,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(fr.envMap.value=lt,fr.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),$a&&(Fn.setValue(z,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&_0(fr,ph),Be&&te.fog===!0&&Ie.refreshFogUniforms(fr,Be),Ie.refreshMaterialUniforms(fr,te,se,$,qe),xa.upload(z,Qf(bt),fr,A)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(xa.upload(z,Qf(bt),fr,A),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Fn.setValue(z,"center",j.center),Fn.setValue(z,"modelViewMatrix",j.modelViewMatrix),Fn.setValue(z,"normalMatrix",j.normalMatrix),Fn.setValue(z,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let _i=te.uniformsGroups;for(let gh=0,E0=_i.length;gh<E0;gh++)if(Se.isWebGL2){let nd=_i[gh];Ut.update(nd,ur),Ut.bind(nd,ur)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ur}function _0(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function M0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,J,Q){ze.get(P.texture).__webglTexture=J,ze.get(P.depthTexture).__webglTexture=Q;let te=ze.get(P);te.__hasExternalTextures=!0,te.__hasExternalTextures&&(te.__autoAllocateDepthBuffer=Q===void 0,te.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,J){let Q=ze.get(P);Q.__webglFramebuffer=J,Q.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,Q=0){D=P,L=J,R=Q;let te=!0,j=null,Be=!1,Ze=!1;if(P){let lt=ze.get(P);lt.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(z.FRAMEBUFFER,null),te=!1):lt.__webglFramebuffer===void 0?A.setupRenderTarget(P):lt.__hasExternalTextures&&A.rebindTextures(P,ze.get(P.texture).__webglTexture,ze.get(P.depthTexture).__webglTexture);let _t=P.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Ze=!0);let pt=ze.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(pt[J])?j=pt[J][Q]:j=pt[J],Be=!0):Se.isWebGL2&&P.samples>0&&A.useMultisampledRTT(P)===!1?j=ze.get(P).__webglMultisampledFramebuffer:Array.isArray(pt)?j=pt[Q]:j=pt,T.copy(P.viewport),B.copy(P.scissor),Y=P.scissorTest}else T.copy(de).multiplyScalar(se).floor(),B.copy(fe).multiplyScalar(se).floor(),Y=Ce;if(oe.bindFramebuffer(z.FRAMEBUFFER,j)&&Se.drawBuffers&&te&&oe.drawBuffers(P,j),oe.viewport(T),oe.scissor(B),oe.setScissorTest(Y),Be){let lt=ze.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt.__webglTexture,Q)}else if(Ze){let lt=ze.get(P.texture),_t=J||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.__webglTexture,Q||0,_t)}V=-1},this.readRenderTargetPixels=function(P,J,Q,te,j,Be,Ze){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(rt=rt[Ze]),rt){oe.bindFramebuffer(z.FRAMEBUFFER,rt);try{let lt=P.texture,_t=lt.format,pt=lt.type;if(_t!==Hi&&Ve.convert(_t)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let gt=pt===ki&&(ce.has("EXT_color_buffer_half_float")||Se.isWebGL2&&ce.has("EXT_color_buffer_float"));if(pt!==Vs&&Ve.convert(pt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(pt===ks&&(Se.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float")))&&!gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-te&&Q>=0&&Q<=P.height-j&&z.readPixels(J,Q,te,j,Ve.convert(_t),Ve.convert(pt),Be)}finally{let lt=D!==null?ze.get(D).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,lt)}}},this.copyFramebufferToTexture=function(P,J,Q=0){let te=Math.pow(2,-Q),j=Math.floor(J.image.width*te),Be=Math.floor(J.image.height*te);A.setTexture2D(J,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,P.x,P.y,j,Be),oe.unbindTexture()},this.copyTextureToTexture=function(P,J,Q,te=0){let j=J.image.width,Be=J.image.height,Ze=Ve.convert(Q.format),rt=Ve.convert(Q.type);A.setTexture2D(Q,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment),J.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,te,P.x,P.y,j,Be,Ze,rt,J.image.data):J.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,te,P.x,P.y,J.mipmaps[0].width,J.mipmaps[0].height,Ze,J.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,te,P.x,P.y,Ze,rt,J.image),te===0&&Q.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(P,J,Q,te,j=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Be=P.max.x-P.min.x+1,Ze=P.max.y-P.min.y+1,rt=P.max.z-P.min.z+1,lt=Ve.convert(te.format),_t=Ve.convert(te.type),pt;if(te.isData3DTexture)A.setTexture3D(te,0),pt=z.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)A.setTexture2DArray(te,0),pt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,te.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,te.unpackAlignment);let gt=z.getParameter(z.UNPACK_ROW_LENGTH),cn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),li=z.getParameter(z.UNPACK_SKIP_PIXELS),wn=z.getParameter(z.UNPACK_SKIP_ROWS),cs=z.getParameter(z.UNPACK_SKIP_IMAGES),en=Q.isCompressedTexture?Q.mipmaps[j]:Q.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,en.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,en.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,P.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,P.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,P.min.z),Q.isDataTexture||Q.isData3DTexture?z.texSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,rt,lt,_t,en.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,rt,lt,en.data)):z.texSubImage3D(pt,j,J.x,J.y,J.z,Be,Ze,rt,lt,_t,en),z.pixelStorei(z.UNPACK_ROW_LENGTH,gt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,cn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,li),z.pixelStorei(z.UNPACK_SKIP_ROWS,wn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,cs),j===0&&te.generateMipmaps&&z.generateMipmap(pt),oe.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){L=0,R=0,D=null,oe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ju?"display-p3":"srgb",t.unpackColorSpace=Ot.workingColorSpace===_c?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pn?Sr:$p}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Sr?pn:xs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Mu=class extends Ta{};Mu.prototype.isWebGL1Renderer=!0;var nc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ic=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new O,yo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xo=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ca,to=new O,ha=new O,ua=new O,fa=new he,no=new he,lm=new nn,Al=new O,io=new O,Rl=new O,Sp=new he,qh=new he,bp=new he,sc=class extends Cn{constructor(e=new xo){if(super(),this.isSprite=!0,this.type="Sprite",ca===void 0){ca=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ic(t,5);ca.setIndex([0,1,2,0,2,3]),ca.setAttribute("position",new yo(i,3,0,!1)),ca.setAttribute("uv",new yo(i,2,3,!1))}this.geometry=ca,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ha.setFromMatrixScale(this.matrixWorld),lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ha.multiplyScalar(-ua.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Cl(Al.set(-.5,-.5,0),ua,a,ha,r,s),Cl(io.set(.5,-.5,0),ua,a,ha,r,s),Cl(Rl.set(.5,.5,0),ua,a,ha,r,s),Sp.set(0,0),qh.set(1,0),bp.set(1,1);let o=e.ray.intersectTriangle(Al,io,Rl,!1,to);if(o===null&&(Cl(io.set(-.5,.5,0),ua,a,ha,r,s),qh.set(0,1),o=e.ray.intersectTriangle(Al,Rl,io,!1,to),o===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:_r.getInterpolation(to,Al,io,Rl,Sp,qh,bp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cl(n,e,t,i,r,s){fa.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(no.x=s*fa.x-r*fa.y,no.y=r*fa.x+s*fa.y):no.copy(fa),n.copy(e),n.x+=no.x,n.y+=no.y,n.applyMatrix4(lm)}var vo=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tp=new O,wp=new O,Ap=new nn,Yh=new mo,Pl=new vs,Eu=class extends Cn{constructor(e=new Wt,t=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Tp.fromBufferAttribute(t,r-1),wp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Tp.distanceTo(wp);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=s,e.ray.intersectsSphere(Pl)===!1)return;Ap.copy(r).invert(),Yh.copy(e.ray).applyMatrix4(Ap);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new O,f=new O,c=new O,u=new O,d=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){let p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let x=p,M=_-1;x<M;x+=d){let L=m.getX(x),R=m.getX(x+1);if(h.fromBufferAttribute(g,L),f.fromBufferAttribute(g,R),Yh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let V=e.ray.origin.distanceTo(u);V<e.near||V>e.far||t.push({distance:V,point:c.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let x=p,M=_-1;x<M;x+=d){if(h.fromBufferAttribute(g,x),f.fromBufferAttribute(g,x+1),Yh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(u);R<e.near||R>e.far||t.push({distance:R,point:c.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},Rp=new O,Cp=new O,rc=class extends Eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Rp.fromBufferAttribute(t,r),Cp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Rp.distanceTo(Cp);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wa=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pp=new nn,Su=new mo,Il=new vs,Ll=new O,_o=class extends Cn{constructor(e=new Wt,t=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Il.radius+=s,e.ray.intersectsSphere(Il)===!1)return;Pp.copy(r).invert(),Su.copy(e.ray).applyMatrix4(Pp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,v=d;m<v;m++){let g=h.getX(m);Ll.fromBufferAttribute(c,g),Ip(Ll,g,l,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,v=d;m<v;m++)Ll.fromBufferAttribute(c,m),Ip(Ll,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ip(n,e,t,i,r,s,a){let o=Su.distanceSqToPoint(n);if(o<t){let l=new O;Su.closestPointToPoint(n,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ac=class extends bi{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],u=i[r+1]-f,d=(a-f)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],s=[],a=[],o=new O,l=new nn;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new O)}s[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_n(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(_n(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mo=class extends Ti{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new he,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bu=class extends Mo{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,c){let u=(a-s)/h-(o-s)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Dl=new O,Zh=new ju,Jh=new ju,$h=new ju,Tu=class extends Ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=r[(o-1)%s]:(Dl.subVectors(r[0],r[1]).add(r[0]),h=Dl);let c=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Dl.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Zh.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,m,v,g),Jh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,m,v,g),$h.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),Jh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),$h.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return i.set(Zh.calc(l),Jh.calc(l),$h.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lp(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function E_(n,e){let t=1-n;return t*t*e}function S_(n,e){return 2*(1-n)*n*e}function b_(n,e){return n*n*e}function co(n,e,t,i){return E_(n,e)+S_(n,t)+b_(n,i)}function T_(n,e){let t=1-n;return t*t*t*e}function w_(n,e){let t=1-n;return 3*t*t*n*e}function A_(n,e){return 3*(1-n)*n*n*e}function R_(n,e){return n*n*n*e}function ho(n,e,t,i,r){return T_(n,e)+w_(n,t)+A_(n,i)+R_(n,r)}var oc=class extends Ti{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,r.x,s.x,a.x,o.x),ho(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends Ti{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ho(e,r.x,s.x,a.x,o.x),ho(e,r.y,s.y,a.y,o.y),ho(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Ti{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Ti{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ti{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(co(e,r.x,s.x,a.x),co(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Ti{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(co(e,r.x,s.x,a.x),co(e,r.y,s.y,a.y),co(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set(Lp(o,l.x,h.x,f.x,c.x),Lp(o,l.y,h.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:Tu,CubicBezierCurve:oc,CubicBezierCurve3:wu,EllipseCurve:Mo,LineCurve:lc,LineCurve3:Au,QuadraticBezierCurve:cc,QuadraticBezierCurve3:Aa,SplineCurve:hc}),Ru=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new uc[r.type]().fromJSON(r))}return this}},Eo=class extends Ru{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new lc(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new cc(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new oc(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new hc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let h=new Mo(e,t,i,r,s,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fc=class n extends Wt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=_n(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],h=[],f=1/t,c=new O,u=new he,d=new O,m=new O,v=new O,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let x=i+_*f*r,M=Math.sin(x),L=Math.cos(x);for(let R=0;R<=e.length-1;R++){c.x=e[R].x*M,c.y=e[R].y,c.z=e[R].x*L,a.push(c.x,c.y,c.z),u.x=_/t,u.y=R/(e.length-1),o.push(u.x,u.y);let D=l[3*R+0]*M,V=l[3*R+1],S=l[3*R+0]*L;h.push(D,V,S)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let M=x+_*e.length,L=M,R=M+e.length,D=M+e.length+1,V=M+1;s.push(L,R,V),s.push(D,V,R)}this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ss=class n extends fc{constructor(e=1,t=1,i=4,r=8){let s=new Eo;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ra=class n extends Wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new O,f=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){let d=i+c/t*r;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yn=class n extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],c=[],u=[],d=[],m=0,v=[],g=i/2,p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function _(){let M=new O,L=new O,R=0,D=(t-e)/i;for(let V=0;V<=s;V++){let S=[],T=V/s,B=T*(t-e)+e;for(let Y=0;Y<=r;Y++){let ee=Y/r,F=ee*l+o,X=Math.sin(F),$=Math.cos(F);L.x=B*X,L.y=-T*i+g,L.z=B*$,c.push(L.x,L.y,L.z),M.set(X,D,$).normalize(),u.push(M.x,M.y,M.z),d.push(ee,1-T),S.push(m++)}v.push(S)}for(let V=0;V<r;V++)for(let S=0;S<s;S++){let T=v[S][V],B=v[S+1][V],Y=v[S+1][V+1],ee=v[S][V+1];f.push(T,B,ee),f.push(B,Y,ee),R+=6}h.addGroup(p,R,0),p+=R}function x(M){let L=m,R=new he,D=new O,V=0,S=M===!0?e:t,T=M===!0?1:-1;for(let Y=1;Y<=r;Y++)c.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),m++;let B=m;for(let Y=0;Y<=r;Y++){let F=Y/r*l+o,X=Math.cos(F),$=Math.sin(F);D.x=S*$,D.y=g*T,D.z=S*X,c.push(D.x,D.y,D.z),u.push(0,T,0),R.x=X*.5+.5,R.y=$*.5*T+.5,d.push(R.x,R.y),m++}for(let Y=0;Y<r;Y++){let ee=L+Y,F=B+Y;M===!0?f.push(F,F+1,ee):f.push(F+1,F,ee),V+=3}h.addGroup(p,V,M===!0?1:2),p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jn=class n extends yn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class n extends Wt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),h(i),f(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new O,M=new O,L=new O;for(let R=0;R<t.length;R+=3)d(t[R+0],x),d(t[R+1],M),d(t[R+2],L),l(x,M,L,_)}function l(_,x,M,L){let R=L+1,D=[];for(let V=0;V<=R;V++){D[V]=[];let S=_.clone().lerp(M,V/R),T=x.clone().lerp(M,V/R),B=R-V;for(let Y=0;Y<=B;Y++)Y===0&&V===R?D[V][Y]=S:D[V][Y]=S.clone().lerp(T,Y/B)}for(let V=0;V<R;V++)for(let S=0;S<2*(R-V)-1;S++){let T=Math.floor(S/2);S%2===0?(u(D[V][T+1]),u(D[V+1][T]),u(D[V][T])):(u(D[V][T+1]),u(D[V+1][T+1]),u(D[V+1][T]))}}function h(_){let x=new O;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){let _=new O;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let M=g(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;a.push(M,1-L)}m(),c()}function c(){for(let _=0;_<a.length;_+=6){let x=a[_+0],M=a[_+2],L=a[_+4],R=Math.max(x,M,L),D=Math.min(x,M,L);R>.9&&D<.1&&(x<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){let _=new O,x=new O,M=new O,L=new O,R=new he,D=new he,V=new he;for(let S=0,T=0;S<s.length;S+=9,T+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),R.set(a[T+0],a[T+1]),D.set(a[T+2],a[T+3]),V.set(a[T+4],a[T+5]),L.copy(_).add(x).add(M).divideScalar(3);let B=g(L);v(R,T+0,_,B),v(D,T+2,x,B),v(V,T+4,M,B)}}function v(_,x,M,L){L<0&&_.x===1&&(a[x]=_.x-1),M.x===0&&M.z===0&&(a[x]=L/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},dc=class n extends Ca{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ms=class extends Eo{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Eo().fromJSON(r))}return this}},C_={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=cm(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,c,u,d;if(i&&(s=N_(n,e,s,t)),n.length>80*t){o=h=n[0],l=f=n[1];for(let m=t;m<r;m+=t)c=n[m],u=n[m+1],c<o&&(o=c),u<l&&(l=u),c>h&&(h=c),u>f&&(f=u);d=Math.max(h-o,f-l),d=d!==0?32767/d:0}return So(s,a,t,o,l,d,0),a}};function cm(n,e,t,i,r){let s,a;if(r===X_(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Dp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Dp(s,n[s],n[s+1],a);return a&&Sc(a,a.next)&&(To(a),a=a.next),a}function wr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sc(t,t.next)||tn(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(n,e,t,i,r,s,a){if(!n)return;!a&&s&&B_(n,i,r,s);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,s?I_(n,i,r,s):P_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),To(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=L_(wr(n),e,t),So(n,e,t,i,r,s,2)):a===2&&D_(n,e,t,i,r,s):So(wr(n),e,t,i,r,s,1);break}}}function P_(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=r<s?r<a?r:a:s<a?s:a,c=o<l?o<h?o:h:l<h?l:h,u=r>s?r>a?r:a:s>a?s:a,d=o>l?o>h?o:h:l>h?l:h,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=c&&m.y<=d&&ma(r,o,s,l,a,h,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function I_(n,e,t,i){let r=n.prev,s=n,a=n.next;if(tn(r,s,a)>=0)return!1;let o=r.x,l=s.x,h=a.x,f=r.y,c=s.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=f<c?f<u?f:u:c<u?c:u,v=o>l?o>h?o:h:l>h?l:h,g=f>c?f>u?f:u:c>u?c:u,p=Cu(d,m,e,t,i),_=Cu(v,g,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=p&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&ma(o,f,l,c,h,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ma(o,f,l,c,h,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&ma(o,f,l,c,h,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ma(o,f,l,c,h,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function L_(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Sc(r,s)&&hm(r,i,i.next,s)&&bo(r,s)&&bo(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),To(i),To(i.next),i=n=s),i=i.next}while(i!==n);return wr(i)}function D_(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G_(a,o)){let l=um(a,o);a=wr(a,a.next),l=wr(l,l.next),So(a,e,t,i,r,s,0),So(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function N_(n,e,t,i){let r=[],s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,h=cm(n,o,l,i,!1),h===h.next&&(h.steiner=!0),r.push(k_(h));for(r.sort(O_),s=0;s<r.length;s++)t=U_(r[s],t);return t}function O_(n,e){return n.x-e.x}function U_(n,e){let t=F_(n,e);if(!t)return e;let i=um(t,n);return wr(i,i.next),wr(t,t.next)}function F_(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0,c;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ma(a<h?s:i,a,l,h,a<h?i:s,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(s-t.x),bo(t,n)&&(c<f||c===f&&(t.x>r.x||t.x===r.x&&z_(r,t)))&&(r=t,f=c)),t=t.next;while(t!==o);return r}function z_(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function B_(n,e,t,i){let r=n;do r.z===0&&(r.z=Cu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,H_(r)}function H_(n){let e,t,i,r,s,a,o,l,h=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,h*=2}while(a>1);return n}function Cu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function k_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ma(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function G_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!V_(n,e)&&(bo(n,e)&&bo(e,n)&&W_(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Sc(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sc(n,e){return n.x===e.x&&n.y===e.y}function hm(n,e,t,i){let r=Ol(tn(n,e,t)),s=Ol(tn(n,e,i)),a=Ol(tn(t,i,n)),o=Ol(tn(t,i,e));return!!(r!==s&&a!==o||r===0&&Nl(n,t,e)||s===0&&Nl(n,i,e)||a===0&&Nl(t,n,i)||o===0&&Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function V_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function bo(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function W_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function um(n,e){let t=new Pu(n.i,n.x,n.y),i=new Pu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dp(n,e,t,i){let r=new Pu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function X_(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var uo=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Np(e),Op(i,e);let a=e.length;t.forEach(Np);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Op(i,t[l]);let o=C_.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Op(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ys=class n extends Wt{constructor(e=new Ms([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:q_,x,M=!1,L,R,D,V;p&&(x=p.getSpacedPoints(f),M=!0,u=!1,L=p.computeFrenetFrames(f,!1),R=new O,D=new O,V=new O),u||(g=0,d=0,m=0,v=0);let S=o.extractPoints(h),T=S.shape,B=S.holes;if(!uo.isClockWise(T)){T=T.reverse();for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];uo.isClockWise(ce)&&(B[z]=ce.reverse())}}let ee=uo.triangulateShape(T,B),F=T;for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];T=T.concat(ce)}function X(z,Te,ce){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(Te,ce)}let $=T.length,se=ee.length;function ae(z,Te,ce){let Se,oe,Je,ze=z.x-Te.x,A=z.y-Te.y,b=ce.x-z.x,K=ce.y-z.y,Me=ze*ze+A*A,ve=ze*K-A*b;if(Math.abs(ve)>Number.EPSILON){let xe=Math.sqrt(Me),We=Math.sqrt(b*b+K*K),Ie=Te.x-A/xe,ke=Te.y+ze/xe,Qe=ce.x-K/We,mt=ce.y+b/We,_e=((Qe-Ie)*K-(mt-ke)*b)/(ze*K-A*b);Se=Ie+ze*_e-z.x,oe=ke+A*_e-z.y;let Dt=Se*Se+oe*oe;if(Dt<=2)return new he(Se,oe);Je=Math.sqrt(Dt/2)}else{let xe=!1;ze>Number.EPSILON?b>Number.EPSILON&&(xe=!0):ze<-Number.EPSILON?b<-Number.EPSILON&&(xe=!0):Math.sign(A)===Math.sign(K)&&(xe=!0),xe?(Se=-A,oe=ze,Je=Math.sqrt(Me)):(Se=ze,oe=A,Je=Math.sqrt(Me/2))}return new he(Se/Je,oe/Je)}let re=[];for(let z=0,Te=F.length,ce=Te-1,Se=z+1;z<Te;z++,ce++,Se++)ce===Te&&(ce=0),Se===Te&&(Se=0),re[z]=ae(F[z],F[ce],F[Se]);let de=[],fe,Ce=re.concat();for(let z=0,Te=B.length;z<Te;z++){let ce=B[z];fe=[];for(let Se=0,oe=ce.length,Je=oe-1,ze=Se+1;Se<oe;Se++,Je++,ze++)Je===oe&&(Je=0),ze===oe&&(ze=0),fe[Se]=ae(ce[Se],ce[Je],ce[ze]);de.push(fe),Ce=Ce.concat(fe)}for(let z=0;z<g;z++){let Te=z/g,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+v;for(let oe=0,Je=F.length;oe<Je;oe++){let ze=X(F[oe],re[oe],Se);He(ze.x,ze.y,-ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let ze=B[oe];fe=de[oe];for(let A=0,b=ze.length;A<b;A++){let K=X(ze[A],fe[A],Se);He(K.x,K.y,-ce)}}}let ne=m+v;for(let z=0;z<$;z++){let Te=u?X(T[z],Ce[z],ne):T[z];M?(D.copy(L.normals[0]).multiplyScalar(Te.x),R.copy(L.binormals[0]).multiplyScalar(Te.y),V.copy(x[0]).add(D).add(R),He(V.x,V.y,V.z)):He(Te.x,Te.y,0)}for(let z=1;z<=f;z++)for(let Te=0;Te<$;Te++){let ce=u?X(T[Te],Ce[Te],ne):T[Te];M?(D.copy(L.normals[z]).multiplyScalar(ce.x),R.copy(L.binormals[z]).multiplyScalar(ce.y),V.copy(x[z]).add(D).add(R),He(V.x,V.y,V.z)):He(ce.x,ce.y,c/f*z)}for(let z=g-1;z>=0;z--){let Te=z/g,ce=d*Math.cos(Te*Math.PI/2),Se=m*Math.sin(Te*Math.PI/2)+v;for(let oe=0,Je=F.length;oe<Je;oe++){let ze=X(F[oe],re[oe],Se);He(ze.x,ze.y,c+ce)}for(let oe=0,Je=B.length;oe<Je;oe++){let ze=B[oe];fe=de[oe];for(let A=0,b=ze.length;A<b;A++){let K=X(ze[A],fe[A],Se);M?He(K.x,K.y+x[f-1].y,x[f-1].x+ce):He(K.x,K.y,c+ce)}}}ge(),Ue();function ge(){let z=r.length/3;if(u){let Te=0,ce=$*Te;for(let Se=0;Se<se;Se++){let oe=ee[Se];at(oe[2]+ce,oe[1]+ce,oe[0]+ce)}Te=f+g*2,ce=$*Te;for(let Se=0;Se<se;Se++){let oe=ee[Se];at(oe[0]+ce,oe[1]+ce,oe[2]+ce)}}else{for(let Te=0;Te<se;Te++){let ce=ee[Te];at(ce[2],ce[1],ce[0])}for(let Te=0;Te<se;Te++){let ce=ee[Te];at(ce[0]+$*f,ce[1]+$*f,ce[2]+$*f)}}i.addGroup(z,r.length/3-z,0)}function Ue(){let z=r.length/3,Te=0;qe(F,Te),Te+=F.length;for(let ce=0,Se=B.length;ce<Se;ce++){let oe=B[ce];qe(oe,Te),Te+=oe.length}i.addGroup(z,r.length/3-z,1)}function qe(z,Te){let ce=z.length;for(;--ce>=0;){let Se=ce,oe=ce-1;oe<0&&(oe=z.length-1);for(let Je=0,ze=f+g*2;Je<ze;Je++){let A=$*Je,b=$*(Je+1),K=Te+Se+A,Me=Te+oe+A,ve=Te+oe+b,xe=Te+Se+b;dt(K,Me,ve,xe)}}}function He(z,Te,ce){l.push(z),l.push(Te),l.push(ce)}function at(z,Te,ce){Ye(z),Ye(Te),Ye(ce);let Se=r.length/3,oe=_.generateTopUV(i,r,Se-3,Se-2,Se-1);ht(oe[0]),ht(oe[1]),ht(oe[2])}function dt(z,Te,ce,Se){Ye(z),Ye(Te),Ye(Se),Ye(Te),Ye(ce),Ye(Se);let oe=r.length/3,Je=_.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);ht(Je[0]),ht(Je[1]),ht(Je[3]),ht(Je[1]),ht(Je[2]),ht(Je[3])}function Ye(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function ht(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Y_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new uc[r.type]().fromJSON(r)),new n(i,e.options)}},q_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[r*3],f=e[r*3+1];return[new he(s,a),new he(o,l),new he(h,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],c=e[i*3+2],u=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new he(a,1-l),new he(h,1-c),new he(u,1-m),new he(v,1-p)]:[new he(o,1-l),new he(f,1-c),new he(d,1-m),new he(g,1-p)]}};function Y_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ii=class n extends Ca{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gi=class n extends Ca{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Es=class n extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],h=[],f=[],c=e,u=(t-e)/r,d=new O,m=new he;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let p=s+g/i*a;d.x=c*Math.cos(p),d.y=c*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}c+=u}for(let v=0;v<r;v++){let g=v*(i+1);for(let p=0;p<i;p++){let _=p+g,x=_,M=_+i+1,L=_+i+2,R=_+1;o.push(x,M,R),o.push(M,L,R)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nt=class n extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new O,u=new O,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let _=[],x=p/i,M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let L=0;L<=t;L++){let R=L/t;c.x=-e*Math.cos(r+R*s)*Math.sin(a+x*o),c.y=e*Math.cos(a+x*o),c.z=e*Math.sin(r+R*s)*Math.sin(a+x*o),m.push(c.x,c.y,c.z),u.copy(c).normalize(),v.push(u.x,u.y,u.z),g.push(R+M,1-x),_.push(h++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let x=f[p][_+1],M=f[p][_],L=f[p+1][_],R=f[p+1][_+1];(p!==0||a>0)&&d.push(x,M,R),(p!==i-1||l<Math.PI)&&d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},pc=class n extends Ca{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],h=[],f=new O,c=new O,u=new O;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/i*Math.PI*2;c.x=(e+t*Math.cos(g))*Math.cos(v),c.y=(e+t*Math.cos(g))*Math.sin(v),c.z=t*Math.sin(g),o.push(c.x,c.y,c.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(m/r),h.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mc=class n extends Wt{constructor(e=new Aa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,h=new he,f=new O,c=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function v(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),_(),p()}function g(x){f=e.getPointAt(x/t,f);let M=a.normals[x],L=a.binormals[x];for(let R=0;R<=r;R++){let D=R/r*Math.PI*2,V=Math.sin(D),S=-Math.cos(D);l.x=S*M.x+V*L.x,l.y=S*M.y+V*L.y,l.z=S*M.z+V*L.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){let L=(r+1)*(x-1)+(M-1),R=(r+1)*x+(M-1),D=(r+1)*x+M,V=(r+1)*(x-1)+M;m.push(L,R,V),m.push(R,D,V)}}function _(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)h.x=x/t,h.y=M/r,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vi=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ul(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Z_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Pa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Iu=class extends Pa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Od:s=e,o=2*t-i;break;case Ud:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Od:a=e,l=2*i-t;break;case Ud:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let L=0;L!==o;++L)s[L]=p*a[f+L]+_*a[h+L]+x*a[l+L]+M*a[c+L];return s}},Lu=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(r-t),c=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*c+a[l+u]*f;return s}},Du=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(t,this.TimeBufferType),this.values=Ul(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zl:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Sh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zl;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Z_(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Sh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let v=t[c+m];if(v!==t[u+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Bl;var Ar=class extends Wi{};Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=zl;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends Wi{};Nu.prototype.ValueTypeName="color";var Ou=class extends Wi{};Ou.prototype.ValueTypeName="number";var Uu=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)qs.slerpFlat(s,0,a,h-o,a,h,l);return s}},wo=class extends Wi{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.DefaultInterpolation=Bl;wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Wi{};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=zl;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Wi{};Fu.prototype.ValueTypeName="vector";var zu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let d=h[c],m=h[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},J_=new zu,Bu=class{constructor(e){this.manager=e!==void 0?e:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ro=class extends Ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kh=new nn,Up=new O,Fp=new O,yc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zp=new nn,so=new O,jh=new O,Hu=class extends yc{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),i.position.copy(so),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),r.makeTranslation(-so.x,-so.y,-so.z),zp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zp)}},Cr=class extends Ao{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ku=class extends yc{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Bp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Bp(){return(typeof performance=="undefined"?Date:performance).now()}var Qu="\\[\\]\\.:\\/",$_=new RegExp("["+Qu+"]","g"),ef="[^"+Qu+"]",K_="[^"+Qu.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",ef),Q_=/(WCOD+)?/.source.replace("WCOD",K_),eM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),tM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),nM=new RegExp("^"+j_+Q_+eM+tM+"$"),iM=["material","materials","bones","map"],Gu=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($_,"")}static parseTrackName(e){let t=nM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);iM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Gu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);var bc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rM=new Sa(-1,1,1,-1,0,1),tf=class extends Wt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},aM=new tf,$s=class{constructor(e){this._mesh=new k(aM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tc=class extends ui{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $s(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Po=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},wc=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ac=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tc(bc),this.copyPass.material.blending=es,this.clock=new xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(a instanceof Po?i=!0:a instanceof wc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rc=class extends ui{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var fm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var La=class n extends ui{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kn(s,a,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Kn(s,a,{type:ki});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Kn(s,a,{type:ki});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=fm;this.highPassUniforms=Js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new he(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=bc;this.copyUniforms=Js.clone(f.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ge,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new $s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};La.BlurDirectionX=new he(1,0);La.BlurDirectionY=new he(0,1);var dm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cc=class extends ui{constructor(){super();let e=dm;this.uniforms=Js.clone(e.uniforms),this.material=new gc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Pc=class extends Tr{constructor(e=null){super();let t=new qt;t.deleteAttribute("uv");let i=new it({side:Rn}),r=new it,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new Cr(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new k(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new k(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new k(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let f=new k(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new k(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new k(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new k(t,r);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new k(t,Da(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let v=new k(t,Da(50));v.position.set(-16.109,18.021,-8.207),v.scale.set(.1,2.425,2.751),this.add(v);let g=new k(t,Da(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new k(t,Da(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let _=new k(t,Da(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new k(t,Da(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Da(n){let e=new Xe;return e.color.setScalar(n),e}function nf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},h={},f=[],c=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let _=0,x=o.length;_<x;_++){let M=o[_],L=n.attributes[M];l[M]=new Vt(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let R=n.morphAttributes[M];R&&(h[M]=new Vt(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized))}let d=e*.5,m=Math.log10(1/e),v=Math.pow(10,m),g=d*v;for(let _=0;_<s;_++){let x=i?i.getX(_):_,M="";for(let L=0,R=o.length;L<R;L++){let D=o[L],V=n.getAttribute(D),S=V.itemSize;for(let T=0;T<S;T++)M+=`${~~(V[c[T]](x)*v+g)},`}if(M in t)f.push(t[M]);else{for(let L=0,R=o.length;L<R;L++){let D=o[L],V=n.getAttribute(D),S=n.morphAttributes[D],T=V.itemSize,B=l[D],Y=h[D];for(let ee=0;ee<T;ee++){let F=c[ee],X=u[ee];if(B[X](a,V[F](x)),S)for(let $=0,se=S.length;$<se;$++)Y[$][X](a,S[$][F](x))}}t[M]=a,f.push(a),a++}}let p=n.clone();for(let _ in n.attributes){let x=l[_];if(p.setAttribute(_,new Vt(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),_ in h)for(let M=0;M<h[_].length;M++){let L=h[_][M];p.morphAttributes[_][M]=new Vt(L.array.slice(0,a*L.itemSize),L.itemSize,L.normalized)}}return p.setIndex(f),p}var Wn={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},yi=Wn.get("lang",0);yi>=0&&yi<=2||(yi=0);document.documentElement.lang=["es","en","zh"][yi];var pm={"Servidor de r\xE9cords":["Records server","\u7EAA\u5F55\u670D\u52A1\u5668"],"URL de la aplicaci\xF3n web de Google Apps Script (termina en /exec). Solo cambia en este dispositivo: los jugadores usan la que va dentro de la app.":["Google Apps Script web app URL (ends in /exec). It only changes on this device: players use the one built into the app.","Google Apps Script \u7F51\u9875\u5E94\u7528\u5730\u5740\uFF08\u4EE5 /exec \u7ED3\u5C3E\uFF09\u3002\u53EA\u5728\u672C\u8BBE\u5907\u751F\u6548\uFF1A\u73A9\u5BB6\u4F7F\u7528\u5E94\u7528\u5185\u7F6E\u7684\u5730\u5740\u3002"],"POR DEFECTO":["DEFAULT","\u9ED8\u8BA4"],GUARDAR:["SAVE","\u4FDD\u5B58"],"La URL debe empezar por https://script.google.com/macros/s/ y terminar en /exec":["The URL must start with https://script.google.com/macros/s/ and end in /exec","\u5730\u5740\u5FC5\u987B\u4EE5 https://script.google.com/macros/s/ \u5F00\u5934\uFF0C\u5E76\u4EE5 /exec \u7ED3\u5C3E"],"Servidor guardado":["Server saved","\u670D\u52A1\u5668\u5DF2\u4FDD\u5B58"],CANCELAR:["CANCEL","\u53D6\u6D88"],"{0} artefactos abiertos \xB7 mejor calidad":["{0} artifacts opened \xB7 best quality","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"CALIDAD DEL PREMIO SEG\xDAN TU RANGO":["PRIZE QUALITY BY YOUR RANK","\u6309\u519B\u8854\u7684\u5956\u52B1\u54C1\u8D28"],"CALIDAD DEL PREMIO":["PRIZE QUALITY","\u5956\u52B1\u54C1\u8D28"],"% = probabilidad de premio \xE9pico o mejor":["% = chance of an epic or better prize","% = \u83B7\u5F97\u53F2\u8BD7\u6216\u66F4\u9AD8\u5956\u52B1\u7684\u6982\u7387"],"PREMIO DEL ARTEFACTO":["ARTIFACT PRIZE","\u795E\u5668\u5956\u52B1"],ADMINISTRADOR:["ADMINISTRATOR","\u7BA1\u7406\u5458"],"Solo para el administrador":["Administrator only","\u4EC5\u9650\u7BA1\u7406\u5458"],ESTAD\u00CDSTICAS:["STATISTICS","\u7EDF\u8BA1"],TIENDA:["SHOP","\u5546\u5E97"],AJUSTES:["SETTINGS","\u8BBE\u7F6E"],"{0} D\xCDAS":["{0} DAYS","{0} \u5929"],"Clave de administrador incorrecta: sal del modo administrador y vuelve a entrar":["Wrong admin key: leave admin mode and enter again","\u7BA1\u7406\u5458\u5BC6\u94A5\u9519\u8BEF\uFF1A\u8BF7\u9000\u51FA\u7BA1\u7406\u5458\u6A21\u5F0F\u540E\u91CD\u65B0\u8FDB\u5165"],"Actualiza el servidor (Code.gs v6)":["Update the server (Code.gs v6)","\u8BF7\u66F4\u65B0\u670D\u52A1\u5668 (Code.gs v6)"],"Sin conexi\xF3n con el servidor":["No connection to the server","\u65E0\u6CD5\u8FDE\u63A5\u670D\u52A1\u5668"],"Estad\xEDsticas ACTIVADAS para todos los jugadores":["Statistics ON for all players","\u5DF2\u4E3A\u6240\u6709\u73A9\u5BB6\u5F00\u542F\u7EDF\u8BA1"],"Estad\xEDsticas DESACTIVADAS":["Statistics OFF","\u7EDF\u8BA1\u5DF2\u5173\u95ED"],"Clave incorrecta":["Wrong key","\u5BC6\u94A5\u9519\u8BEF"],"La recogida de estad\xEDsticas est\xE1 DESACTIVADA (AJUSTES)":["Statistics collection is OFF (SETTINGS)","\u7EDF\u8BA1\u6536\u96C6\u5DF2\u5173\u95ED\uFF08\u8BBE\u7F6E\uFF09"],"jugadores distintos":["different players","\u4E0D\u540C\u73A9\u5BB6"],"min al d\xEDa por jugador":["min per player per day","\u6BCF\u4F4D\u73A9\u5BB6\u6BCF\u5929\u5206\u949F\u6570"],"horas en total":["hours in total","\u603B\u5C0F\u65F6\u6570"],"valoraci\xF3n media \xB7 {0}":["average rating \xB7 {0}","\u5E73\u5747\u8BC4\u5206 \xB7 {0}"],"MINUTOS AL D\xCDA POR MODO":["MINUTES PER DAY BY MODE","\u6309\u6A21\u5F0F\u6BCF\u5929\u5206\u949F\u6570"],"2D libre":["2D endless","2D \u65E0\u5C3D"],"2D aventura":["2D adventure","2D \u5192\u9669"],"3D libre":["3D endless","3D \u65E0\u5C3D"],"3D aventura":["3D adventure","3D \u5192\u9669"],"Men\xFAs y taller":["Menus and workshop","\u83DC\u5355\u548C\u5DE5\u574A"],"REPARTO DEL TIEMPO DE JUEGO":["PLAY TIME BY MODE","\u6E38\u620F\u65F6\u95F4\u5206\u5E03"],"{0} min/d\xEDa":["{0} min/day","{0} \u5206\u949F/\u5929"],"Media por jugador y d\xEDa \xB7 {0} sesiones en total":["Average per player per day \xB7 {0} sessions in total","\u6BCF\u4F4D\u73A9\u5BB6\u6BCF\u5929\u5E73\u5747 \xB7 \u5171 {0} \u6B21\u4F1A\u8BDD"],VALORACIONES:["RATINGS","\u8BC4\u5206"],"siempre: \u2605 {0} \xB7 {1}":["all time: \u2605 {0} \xB7 {1}","\u5168\u90E8\uFF1A\u2605 {0} \xB7 {1}"],"Plataformas (jugador \xD7 d\xEDa) \xB7 {0}":["Platforms (player \xD7 day) \xB7 {0}","\u5E73\u53F0\uFF08\u73A9\u5BB6 \xD7 \u5929\uFF09\xB7 {0}"],"Tambi\xE9n en la hoja \xABResumen\xBB de tu Google Sheet":["Also in the \xABResumen\xBB tab of your Google Sheet","\u4E5F\u53EF\u5728 Google \u8868\u683C\u7684\u300CResumen\u300D\u9875\u67E5\u770B"],"Compras SIMULADAS: as\xED ver\xE1 el jugador la compra cuando actives Google Play Billing. No se cobra nada y solo las ve el administrador.":["SIMULATED purchases: this is how players will see a purchase once Google Play Billing is enabled. Nothing is charged and only the administrator sees them.","\u6A21\u62DF\u8D2D\u4E70\uFF1A\u542F\u7528 Google Play \u7ED3\u7B97\u540E\u73A9\u5BB6\u5C06\u770B\u5230\u8FD9\u6837\u7684\u8D2D\u4E70\u6D41\u7A0B\u3002\u4E0D\u4F1A\u6263\u8D39\uFF0C\u4EC5\u7BA1\u7406\u5458\u53EF\u89C1\u3002"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"QUITAR PASE Y SECTORES (PRUEBAS)":["REMOVE PASS AND SECTORS (TESTING)","\u79FB\u9664\u901A\u884C\u8BC1\u548C\u661F\u533A\uFF08\u6D4B\u8BD5\uFF09"],"Pase y sectores quitados":["Pass and sectors removed","\u5DF2\u79FB\u9664\u901A\u884C\u8BC1\u548C\u661F\u533A"],"ESTAD\xCDSTICAS DE USO":["USAGE STATISTICS","\u4F7F\u7528\u7EDF\u8BA1"],"Tiempo de juego an\xF3nimo por d\xEDa y modo, y la pantalla de valoraci\xF3n. Afecta a todos los jugadores.":["Anonymous play time per day and mode, plus the rating screen. Affects all players.","\u6309\u5929\u548C\u6A21\u5F0F\u7684\u533F\u540D\u6E38\u620F\u65F6\u95F4\uFF0C\u4EE5\u53CA\u8BC4\u5206\u9875\u9762\u3002\u5F71\u54CD\u6240\u6709\u73A9\u5BB6\u3002"],"ACTIVADAS \xB7 TOCA PARA DESACTIVAR":["ON \xB7 TAP TO TURN OFF","\u5DF2\u5F00\u542F \xB7 \u70B9\u51FB\u5173\u95ED"],"DESACTIVADAS \xB7 TOCA PARA ACTIVAR":["OFF \xB7 TAP TO TURN ON","\u5DF2\u5173\u95ED \xB7 \u70B9\u51FB\u5F00\u542F"],"SERVIDOR DE R\xC9CORDS":["RECORDS SERVER","\u7EAA\u5F55\u670D\u52A1\u5668"],"CAMBIAR SERVIDOR":["CHANGE SERVER","\u66F4\u6362\u670D\u52A1\u5668"],"Clave guardada en este dispositivo: {0}":["Key saved on this device: {0}","\u672C\u8BBE\u5907\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF1A{0}"],"SALIR DEL MODO ADMINISTRADOR":["LEAVE ADMIN MODE","\u9000\u51FA\u7BA1\u7406\u5458\u6A21\u5F0F"],"COMPRA SIMULADA":["SIMULATED PURCHASE","\u6A21\u62DF\u8D2D\u4E70"],"cristales c\xF3smicos":["cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Modo administrador: no se realizar\xE1 ning\xFAn cargo. As\xED es como lo ver\xE1 el jugador al comprar.":["Admin mode: you will not be charged. This is how players will see it when buying.","\u7BA1\u7406\u5458\u6A21\u5F0F\uFF1A\u4E0D\u4F1A\u6263\u8D39\u3002\u73A9\u5BB6\u8D2D\u4E70\u65F6\u5C06\u770B\u5230\u8FD9\u6837\u7684\u754C\u9762\u3002"],COMPRAR:["BUY","\u8D2D\u4E70"],"Procesando el pago\u2026":["Processing payment\u2026","\u6B63\u5728\u5904\u7406\u4ED8\u6B3E\u2026"],"Compra completada":["Purchase complete","\u8D2D\u4E70\u5B8C\u6210"],ACEPTAR:["OK","\u786E\u5B9A"],"Administrador: toca un precio para probar la compra simulada":["Admin: tap a price to try the simulated purchase","\u7BA1\u7406\u5458\uFF1A\u70B9\u51FB\u4EF7\u683C\u8BD5\u7528\u6A21\u62DF\u8D2D\u4E70"],"Gratis \xB7 cada nave guarda la suya: {0}":["Free \xB7 each ship keeps its own: {0}","\u514D\u8D39 \xB7 \u6BCF\u8258\u98DE\u8239\u5404\u81EA\u4FDD\u5B58\uFF1A{0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0}":["YOUR ARTIFACT NOW \xB7 RANK {0}","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0}"],"TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS":["YOUR ARTIFACT NOW \xB7 RANK {0} \xB7 {1}-DAY STREAK","\u4F60\u5F53\u524D\u7684\u795E\u5668 \xB7 \u519B\u8854 {0} \xB7 \u8FDE\u7EED {1} \u5929"],RANGO:["RANK","\u519B\u8854"],NOMBRE:["NAME","\u540D\u79F0"],ARTEFACTO:["ARTIFACT","\u795E\u5668"],"% = probabilidad de artefacto \xE9pico o mejor":["% = chance of an epic or better artifact","% = \u83B7\u5F97\u53F2\u8BD7\u6216\u66F4\u9AD8\u54C1\u8D28\u795E\u5668\u7684\u6982\u7387"],Asteroides:["Asteroids","\u5C0F\u884C\u661F"],Escuadrones:["Squadrons","\u4E2D\u961F"],Cometas:["Comets","\u5F57\u661F"],"Minas cazadoras":["Hunter mines","\u8FFD\u8E2A\u5730\u96F7"],"Cementerio de naves":["Ship graveyard","\u98DE\u8239\u5893\u5730"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Centinela estelar":["Star sentinel","\u661F\u9645\u54E8\u5175"],"Drones kamikaze":["Kamikaze drones","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"Cometa gigante":["Giant comet","\u5DE8\u578B\u5F57\u661F"],Medusas:["Jellyfish","\u6C34\u6BCD"],Torretas:["Turrets","\u70AE\u5854"],"Agujero negro errante":["Wandering black hole","\u6E38\u8361\u9ED1\u6D1E"],"Nave nodriza":["Mothership","\u6BCD\u8230"],"Lluvia de estrellas":["Star shower","\u661F\u661F\u96E8"],"Contenedor de carga":["Cargo container","\u8D27\u67DC"],"\xA1TIT\xC1N {0}!":["TITAN {0}!","\u6CF0\u5766 {0}\uFF01"],"TIT\xC1N {0}":["TITAN {0}","\u6CF0\u5766 {0}"],"\xA1TIT\xC1N DERROTADO!":["TITAN DEFEATED!","\u6CF0\u5766\u5DF2\u51FB\u8D25\uFF01"],"El Tit\xE1n se retira":["The Titan withdraws","\u6CF0\u5766\u64A4\u9000\u4E86"],"\xA1COMETA GIGANTE!":["GIANT COMET!","\u5DE8\u578B\u5F57\u661F\uFF01"],"\xA1NAVE NODRIZA!":["MOTHERSHIP!","\u6BCD\u8230\uFF01"],"\xA1NAVE NODRIZA DESTRUIDA!":["MOTHERSHIP DESTROYED!","\u6BCD\u8230\u5DF2\u6467\u6BC1\uFF01"],"\xA1CONTENEDOR DE CARGA!":["CARGO CONTAINER!","\u8D27\u67DC\uFF01"],"\xA1PREMIOS!":["REWARDS!","\u5956\u52B1\uFF01"],"un contenedor":["a container","\u8D27\u67DC"],"unos restos de nave":["ship wreckage","\u98DE\u8239\u6B8B\u9AB8"],"un cometa gigante":["a giant comet","\u5DE8\u578B\u5F57\u661F"],"una medusa":["a jellyfish","\u6C34\u6BCD"],"\xA1CENTINELA ESTELAR!":["STAR SENTINEL!","\u661F\u9645\u54E8\u5175\uFF01"],"\xA1CENTINELA DESTRUIDO!":["SENTINEL DESTROYED!","\u54E8\u5175\u5DF2\u6467\u6BC1\uFF01"],"un proyectil de artiller\xEDa":["an artillery shell","\u70AE\u5F39"],"Centinelas estelares":["Star Sentinels","\u661F\u9645\u54E8\u5175"],"Esquiva la artiller\xEDa de los centinelas: {0} s":["Dodge the sentinels' artillery: {0} s","\u8EB2\u907F\u54E8\u5175\u7684\u70AE\u51FB {0} \u79D2"],centinelas:["sentinels","\u54E8\u5175"],"\xA1TORMENTA!":["STORM!","\u98CE\u66B4\uFF01"],iones:["ions","\u79BB\u5B50"],"Ca\xF1ones de iones":["Ion Cannons","\u79BB\u5B50\u70AE"],"Esquiva las esferas de iones: {0} s":["Dodge the ion spheres: {0} s","\u8EB2\u907F\u79BB\u5B50\u7403 {0} \u79D2"],"una esfera de iones":["an ion sphere","\u79BB\u5B50\u7403"],"Supera el nivel {0} para desbloquearlo":["Beat level {0} to unlock it","\u901A\u8FC7\u7B2C {0} \u5173\u540E\u89E3\u9501"],"\xA1ARMA OCULTA!":["HIDDEN WEAPON!","\u9690\u85CF\u6B66\u5668\uFF01"],"\xA1Dispara al ojo!":["Shoot the eye!","\u5C04\u51FB\u90A3\u53EA\u773C\u775B\uFF01"],"\xA1RAYOS!":["LIGHTNING!","\u95EA\u7535\uFF01"],"\xA1BLINDADO!":["ARMORED!","\u5DF2\u95ED\u5408\uFF01"],"\xA1PUNTO D\xC9BIL!":["WEAK SPOT!","\u5F31\u70B9\uFF01"],"\xA1MEGAMETEORITO!":["MEGA METEOR!","\u5DE8\u578B\u9668\u77F3\uFF01"],"\xA1ESCUADR\xD3N ALIEN\xCDGENA!":["ALIEN SQUADRON!","\u5916\u661F\u4E2D\u961F\uFF01"],"Sube la dificultad":["Difficulty rises","\u96BE\u5EA6\u63D0\u5347"],"LIBRE \xB7 NIVEL {0} \xB7 {1}":["ENDLESS \xB7 LEVEL {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u7EA7 \xB7 {1}"],"Nivel {0} \xB7 {1} s":["Level {0} \xB7 {1} s","\u7B2C {0} \u7EA7 \xB7 {1} \u79D2"],VIENTO:["WIND","\u98CE"],"BOMBARDEROS {0}/{1} \xB7 {2} s":["BOMBERS {0}/{1} \xB7 {2} s","\u8F70\u70B8\u673A {0}/{1} \xB7 {2} \u79D2"],"TORRETAS {0}/{1} \xB7 {2} s":["TURRETS {0}/{1} \xB7 {2} s","\u70AE\u5854 {0}/{1} \xB7 {2} \u79D2"],"BOMBARDEROS {0}/{1}":["BOMBERS {0}/{1}","\u8F70\u70B8\u673A {0}/{1}"],"TORRETAS {0}/{1}":["TURRETS {0}/{1}","\u70AE\u5854 {0}/{1}"],"DRONES {0}/{1}":["DRONES {0}/{1}","\u65E0\u4EBA\u673A {0}/{1}"],"ESTRELLAS {0}/{1}":["STARS {0}/{1}","\u661F\u661F {0}/{1}"],"Te faltaron {0} estrellas":["You were {0} stars short","\u8FD8\u5DEE {0} \u9897\u661F\u661F"],"MODO ADMINISTRADOR \xB7 todos los niveles abiertos":["ADMIN MODE \xB7 all levels unlocked","\u7BA1\u7406\u5458\u6A21\u5F0F \xB7 \u6240\u6709\u5173\u5361\u5DF2\u5F00\u653E"],"AVENTURA 3D":["3D ADVENTURE","3D \u5192\u9669"],"Lluvia de meteoritos":["Meteor Shower","\u6D41\u661F\u96E8"],"Red de l\xE1seres":["Laser Grid","\u6FC0\u5149\u7F51"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Cosecha estelar":["Star Harvest","\u661F\u8FB0\u6536\u96C6"],"Enjambre kamikaze":["Kamikaze Swarm","\u81EA\u6740\u5F0F\u8702\u7FA4"],"Tormenta magn\xE9tica":["Magnetic Storm","\u78C1\u66B4"],"Pozo gravitatorio":["Gravity Well","\u5F15\u529B\u4E95"],"Estaci\xF3n artillera":["Gun Station","\u70AE\u53F0\u7AD9"],"Sobrevive a la lluvia: {0} s":["Survive the shower: {0} s","\u5728\u6D41\u661F\u96E8\u4E2D\u575A\u6301 {0} \u79D2"],"Esquiva los l\xE1seres: {0} s":["Dodge the lasers: {0} s","\u8EB2\u907F\u6FC0\u5149 {0} \u79D2"],"Derriba {0} bombarderos en {1} s":["Shoot down {0} bombers in {1} s","{1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u8F70\u70B8\u673A"],"Recoge {0} estrellas":["Collect {0} stars","\u6536\u96C6 {0} \u9897\u661F\u661F"],"Derriba {0} drones":["Shoot down {0} drones","\u51FB\u843D {0} \u67B6\u65E0\u4EBA\u673A"],"Aguanta el viento: {0} s":["Hold out against the wind: {0} s","\u9876\u4F4F\u72C2\u98CE {0} \u79D2"],"Recoge {0} celdas junto al agujero negro":["Collect {0} cells next to the black hole","\u5728\u9ED1\u6D1E\u65C1\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u5757"],"Destruye {0} torretas en {1} s":["Destroy {0} turrets in {1} s","{1} \u79D2\u5185\u6467\u6BC1 {0} \u5EA7\u70AE\u5854"],"Derrota al Tit\xE1n ar\xE1cnido":["Defeat the arachnid Titan","\u51FB\u8D25\u86DB\u5F62\u6CF0\u5766"],"Derrota a la serpiente colosal":["Defeat the colossal serpent","\u51FB\u8D25\u5DE8\u86C7"],"Derrota a la medusa estelar":["Defeat the star jellyfish","\u51FB\u8D25\u661F\u9645\u6C34\u6BCD"],"Derrota al ojo colosal":["Defeat the colossal eye","\u51FB\u8D25\u5DE8\u773C"],l\u00E1seres:["lasers","\u6FC0\u5149"],bombas:["bombs","\u70B8\u5F39"],viento:["wind","\u98CE"],niebla:["fog","\u8FF7\u96FE"],"una bomba gal\xE1ctica":["a galactic bomb","\u94F6\u6CB3\u70B8\u5F39"],"un dron kamikaze":["a kamikaze drone","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"el agujero negro":["the black hole","\u9ED1\u6D1E"],"una cr\xEDa de medusa":["a baby jellyfish","\u5C0F\u6C34\u6BCD"],"una p\xFAa del Tit\xE1n":["the Titan's spike","\u6CF0\u5766\u7684\u5C16\u523A"],"el \xE1cido del Tit\xE1n":["the Titan's acid","\u6CF0\u5766\u7684\u9178\u6DB2"],"el fuego del Tit\xE1n":["the Titan's fire","\u6CF0\u5766\u7684\u706B\u7130"],"una descarga el\xE9ctrica":["an electric discharge","\u7535\u51FB"],"el ojo del vac\xEDo":["the void eye","\u865A\u7A7A\u4E4B\u773C"],"un disparo enemigo":["an enemy shot","\u654C\u4EBA\u7684\u5B50\u5F39"],AVENTURA:["ADVENTURE","\u5192\u9669"],LIBRE:["ENDLESS","\u65E0\u5C3D"],"MODO LIBRE 3D":["3D ENDLESS MODE","3D \u65E0\u5C3D\u6A21\u5F0F"],"MODO LIBRE":["ENDLESS MODE","\u65E0\u5C3D\u6A21\u5F0F"],"Partida sin fin y gratis":["Endless and free","\u65E0\u5C3D\u4E14\u514D\u8D39"],"Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026":["Every 25 s the challenge changes: asteroids, rings, mines, fighters, comets, nebula\u2026","\u6BCF 25 \u79D2\u66F4\u6362\u6311\u6218\uFF1A\u5C0F\u884C\u661F\u3001\u5706\u73AF\u3001\u5730\u96F7\u3001\u6218\u673A\u3001\u5F57\u661F\u3001\u661F\u4E91\u2026\u2026"],"La dificultad sube en cada fase":["Difficulty rises each phase","\u6BCF\u4E2A\u9636\u6BB5\u96BE\u5EA6\u63D0\u5347"],"Cr\xE9ditos y experiencia seg\xFAn tus puntos":["Credits and experience based on your score","\u6309\u5F97\u5206\u83B7\u5F97\u4FE1\u7528\u70B9\u548C\u7ECF\u9A8C"],"R\xE9cord: {0}":["Best: {0}","\u7EAA\u5F55\uFF1A{0}"],JUGAR:["PLAY","\u5F00\u59CB"],"NIVELES {0}-{1} \xB7 {2}":["LEVELS {0}-{1} \xB7 {2}","\u7B2C {0}-{1} \u5173 \xB7 {2}"],"\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}":["\u{1F512} SECTOR {0} \xB7 LEVELS {1}-{2}","\u{1F512} \u7B2C {0} \u533A \xB7 \u7B2C {1}-{2} \u5173"],"DESBLOQUEAR \xB7 {0} \u25C7":["UNLOCK \xB7 {0} \u25C7","\u89E3\u9501 \xB7 {0} \u25C7"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"PASE GAL\xC1CTICO \xB7 {0}":["GALACTIC PASS \xB7 {0}","\u94F6\u6CB3\u901A\u884C\u8BC1 \xB7 {0}"],"Disponible pr\xF3ximamente en Google Play":["Coming soon on Google Play","\u5373\u5C06\u767B\u9646 Google Play"],"Abre los 90 niveles de una vez":["Unlocks all 90 levels at once","\u4E00\u6B21\u89E3\u9501\u5168\u90E8 90 \u5173"],"Desbloquea el sector {0}":["Unlock sector {0}","\u89E3\u9501\u7B2C {0} \u533A"],"{0} cristales o Pase Gal\xE1ctico ({1})":["{0} crystals or Galactic Pass ({1})","{0} \u9897\u6C34\u6676\u6216\u94F6\u6CB3\u901A\u884C\u8BC1\uFF08{1}\uFF09"],"VER SECTOR":["SEE SECTOR","\u67E5\u770B\u661F\u533A"],"PARTIDA TERMINADA":["GAME OVER","\u6E38\u620F\u7ED3\u675F"],"Fase {0} \xB7 {1} s":["Phase {0} \xB7 {1} s","\u7B2C {0} \u9636\u6BB5 \xB7 {1} \u79D2"],"\xA1NUEVO R\xC9CORD!":["NEW RECORD!","\u65B0\u7EAA\u5F55\uFF01"],"OTRA VEZ":["AGAIN","\u518D\u6765"],"FASE {0}":["PHASE {0}","\u7B2C {0} \u9636\u6BB5"],"LIBRE \xB7 FASE {0} \xB7 {1}":["ENDLESS \xB7 PHASE {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u9636\u6BB5 \xB7 {1}"],"Aguanta todo lo que puedas":["Last as long as you can","\u5C3D\u91CF\u575A\u6301"],"PASE GAL\xC1CTICO: activo":["GALACTIC PASS: active","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A\u5DF2\u6FC0\u6D3B"],"Pase Gal\xE1ctico: niveles 3D 11-100":["Galactic Pass: 3D levels 11-100","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A3D \u7B2C 11-100 \u5173"],"\xD7{0} \xB7 se abren todos a la vez":["\xD7{0} \xB7 all open at once","\xD7{0} \xB7 \u4E00\u6B21\u5168\u90E8\u6253\u5F00"],"Listo para abrir":["Ready to open","\u53EF\u4EE5\u6253\u5F00"],"Toca el artefacto para abrirlos":["Tap the artifact to open them","\u70B9\u51FB\u795E\u5668\u5168\u90E8\u6253\u5F00"],"{0} artefactos abiertos \xB7 mejor rareza":["{0} artifacts opened \xB7 best rarity","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"+{0} carga de energ\xEDa":["+{0} energy charge","+{0} \u80FD\u91CF"],"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y cr\xE9ditos":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y Titanes distintos":["New scenery, enemies and Titans","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u6CF0\u5766"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},G=n=>yi&&pm[n]?pm[n][yi-1]:n,ue=(n,...e)=>G(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),Xc="ui-monospace,Menlo,Consolas,monospace",Nt=null;function Um(){if(!Nt)try{Nt=new(window.AudioContext||window.webkitAudioContext)}catch{}Nt&&Nt.state==="suspended"&&Nt.resume()}function Et(n,e,t,i,r){if(!Nt)return;let s=Nt.currentTime,a=Nt.createOscillator(),o=Nt.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(Nt.destination),a.start(s),a.stop(s+e)}function Fm(n){if(!Nt)return;let e=Nt.currentTime,t=[[180,70,.55,700,26],[900,240,.42,2600,34],[140,55,.6,900,40],[420,160,.5,1500,18],[90,45,.75,420,22]][n|0]||[180,70,.55,700,26],i=t[2],r=Nt.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t[0],e),r.frequency.exponentialRampToValueAtTime(t[1],e+i);let s=Nt.createOscillator(),a=Nt.createGain();s.frequency.value=t[4],a.gain.value=t[0]*.18,s.connect(a),a.connect(r.frequency);let o=Nt.sampleRate*i|0,l=Nt.createBuffer(1,o,Nt.sampleRate),h=l.getChannelData(0);for(let m=0;m<o;m++)h[m]=Math.random()*2-1;let f=Nt.createBufferSource();f.buffer=l;let c=Nt.createGain();c.gain.value=.55;let u=Nt.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(t[3],e),u.frequency.exponentialRampToValueAtTime(t[3]*.4,e+i),u.Q.value=5;let d=Nt.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(.15,e+.05),d.gain.exponentialRampToValueAtTime(1e-4,e+i),r.connect(u),f.connect(c),c.connect(u),u.connect(d),d.connect(Nt.destination),r.start(e),s.start(e),f.start(e),r.stop(e+i),s.stop(e+i),f.stop(e+i)}function Hn(n){if(!Nt)return;let e=Nt.currentTime,t=Nt.sampleRate*.35|0,i=Nt.createBuffer(1,t,Nt.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=Nt.createBufferSource(),a=Nt.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(Nt.destination),s.start(e)}var Oc=1,Pe=()=>(Oc=Oc*16807%2147483647,(Oc-1)/2147483646),w=(n,e)=>n+(e-n)*Pe(),Oe=(n,e,t)=>n<e?e:n>t?t:n,U={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},Z=11,xn=12,Lr=22,Re=150,oM=-3,lM=40,Oo=-2.6,be=-19,Ne=2.1,Qs=0,mm=0,ff=0,zr=Wn.get("h3d_comfort",!1),Do=1,qc=document.getElementById("g"),Pi,Mt,vn,Dr,Yc,Ji,zm,sf,ct=new O;function Ks(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Uo(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,h=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),u=(d,m,v)=>d+(m-d)*v;return u(u(u(Ks(i,r,s),Ks(i+1,r,s),h),u(Ks(i,r+1,s),Ks(i+1,r+1,s),h),f),u(u(Ks(i,r,s+1),Ks(i+1,r,s+1),h),u(Ks(i,r+1,s+1),Ks(i+1,r+1,s+1),h),f),c)}function kr(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*Uo(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function Is(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new ac(r);return i!==!1&&(s.colorSpace=pn),s.anisotropy=4,s}function cM(){return Is(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function hM(){return Is(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Bm(n){let e=n||Go[0],t=e.seed||0;return Is(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let h=l/s*Math.PI,f=Math.cos(h),c=Math.sin(h);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,m=c*Math.cos(d)*2.2,v=c*Math.sin(d)*2.2,g=f*2.2,p=kr(m+3+t,g,v,4),_=kr(m*1.7-5,g*1.7+2+t,v*1.7,3),x=Math.exp(-Math.pow(f*2.4+(p-.5)*1.6,2)),M=Math.max(0,p-.42)*2.4*(.35+x),L=Math.max(0,_-.5)*2*x,R=(l*r+u)*4;for(let D=0;D<3;D++)o[R+D]=Math.min(255,e.bg[D]+e.ca[D]*M+e.cb[D]*L+e.bg[D]*x*1.5);o[R+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let h=Math.random()*r,f=Math.random()*s,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(h,f,c,0,7),i.fill()}})}function rf(n,e){return Is(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Hm(n){let e=n||Go[0],t=e.p0,i=e.p1;return Is(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let h=0;h<a;h++)for(let f=0;f<s;f++){let c=f/s*8,u=h/a*4,d=kr(c,u*3.2+kr(c*.5,u,1,3)*2.5,1.7,5),m=(h*s+f)*4;for(let v=0;v<3;v++)l[m+v]=t[v]+(i[v]-t[v])*Math.min(1,d*1.25);l[m+3]=255}r.putImageData(o,0,0)})}function uM(){return Is(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=kr(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),h=(s*e+a)*4;r[h]=30+200*l,r[h+1]=120+135*l,r[h+2]=40+80*l,r[h+3]=255}n.putImageData(i,0,0)})}var Go=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],Zc={},Vo=-1,df,Uc,pf,km,In={};function fM(){let n=Is(512,8,(m,v,g)=>{for(let p=0;p<v;p++){let _=Uo(p/9,1,1)*.7+Uo(p/40,2,2)*.5,x=p<30||p>v-20?0:_*.85;m.fillStyle=`rgba(255,${200+_*40|0},${150+_*60|0},${x})`,m.fillRect(p,0,1,g)}}),e=new Es(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let m=0;m<t.count;m++){let v=Math.hypot(i.getX(m),i.getY(m));t.setXY(m,(v-330)/290,.5)}let r=new k(e,new Xe({map:n,transparent:!0,side:mn,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),In.rings=r;let s=new tt,a=new it({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new k(new Yt(120,14,16,64),a));for(let m=0;m<4;m++){let v=new k(new yn(5,5,240,10),a);v.rotation.z=m*Math.PI/4,s.add(v)}s.add(new k(new nt(34,32,16),a));for(let m=0;m<24;m++){let v=m/24*Math.PI*2,g=new k(new nt(3.5,8,6),new Xe({color:je(m%3?10479871:16765562,3),toneMapped:!1,fog:!1}));g.position.set(Math.cos(v)*134,Math.sin(v)*134,0),s.add(g)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),In.station=s;let o=new tt;o.add(new k(new nt(110,48,24),new Xe({color:0,fog:!1})));let l=Is(512,8,(m,v,g)=>{for(let p=0;p<v;p++){let _=p/v,x=.6+.4*Uo(p/7,3,3),M=Math.pow(1-_,1.6)*x*(_<.03?_/.03:1);m.fillStyle=`rgba(255,${170+85*(1-_)|0},${90+140*(1-_)|0},${M})`,m.fillRect(p,0,1,g)}}),h=new Es(125,420,160,1),f=h.attributes.uv,c=h.attributes.position;for(let m=0;m<f.count;m++){let v=Math.hypot(c.getX(m),c.getY(m));f.setXY(m,(v-125)/295,.5)}let u=new k(h,new Xe({map:l,color:je(16777215,1.6),transparent:!0,side:mn,blending:$n,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let d=It(16756848,700,.35);d.material.fog=!1,o.add(d),o.position.set(-260,210,-1150),In.blackhole=o;for(let m in In)In[m].visible=!1,Mt.add(In[m])}function gm(n){if(!Nf||n===Vo)return;Vo=n;let e=Go[n],t=Zc[n]||(Zc[n]={sky:Bm(e),planet:e.planetR?Hm(e):null});sr.material.map=t.sky,sr.material.needsUpdate=!0,Mt.fog.color.set(e.fog),df.color.set(e.hemi),Uc.color.set(e.sun),rr.visible=e.sunSize>0,rr.material.color=je(e.sun,2),rr.scale.set(e.sunSize,e.sunSize,1),Ii.visible=e.planetR>0,e.planetR&&(pf.material.map=t.planet,pf.material.needsUpdate=!0,Ii.scale.setScalar(e.planetR),Ii.position.set(...e.planetPos),km.material.color=je(e.atm,2));for(let i in In)In[i].visible=e.extra===i;e.extra==="rings"&&(In.rings.position.copy(Ii.position),In.rings.scale.setScalar(e.planetR))}var W={},je=(n,e)=>new Ge(n).multiplyScalar(e);function dM(){let n=rf("#c9d2de","rgba(40,50,70,.55)"),e=rf("#3a4152","rgba(0,0,0,.6)"),t=rf("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=br,W.hull=new it({color:16777215,map:n,metalness:.78,roughness:.3}),W.hullDark=new it({color:16777215,map:e,metalness:.85,roughness:.38}),W.wing=new it({color:15265526,map:n,metalness:.75,roughness:.32,side:mn}),W.glass=new Vi({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),W.enemy=new it({color:16777215,map:t,metalness:.8,roughness:.35}),W.elite=new it({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),W.raptor=new it({color:13818084,map:n,metalness:.75,roughness:.3}),W.raptorDark=new it({color:5923444,map:e,metalness:.85,roughness:.35}),W.raptorRed=new it({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),W.redGlass=new Vi({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),W.eliteGlass=new Vi({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),W.purpleGlow=new Xe({color:je(11824127,3),toneMapped:!1}),W.engineGlow=new Xe({color:je(16747066,2),toneMapped:!1}),W.enemyWing=new it({color:9081510,map:e,metalness:.85,roughness:.4,side:mn}),W.cyan=new Xe({color:je(2289919,3),toneMapped:!1}),W.mag=new Xe({color:je(16722902,3),toneMapped:!1}),W.nozzle=new Xe({color:je(16734936,1.1),toneMapped:!1}),W.red=new Xe({color:je(16724804,4),toneMapped:!1}),W.orange=new Xe({color:je(16747050,3.5),toneMapped:!1}),W.green=new Xe({color:je(3800968,3),toneMapped:!1}),W.yellow=new Xe({color:je(16769354,3),toneMapped:!1}),W.white=new Xe({color:je(16777215,3),toneMapped:!1}),W.gold=new it({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),W.rock=new it({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),W.lava=new it({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),W.gate=new it({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),W.wall=new it({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:mn}),W.wall.map.wrapS=W.wall.map.wrapT=br,W.wall.map.repeat.set(1,18),W.wall.map.needsUpdate=!0,W.blob=new Vi({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:uM(),emissiveIntensity:.55,sheen:.5,sheenColor:new Ge(10158020)}),W.tentacle=new Vi({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),W.tentacleHot=new Vi({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),W.eye=new it({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),W.pupil=new it({color:328965,roughness:.1,metalness:.3}),W.core=new it({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),W.ringFx=new Xe({color:je(16777215,1.5),transparent:!0,opacity:.5,blending:$n,depthWrite:!1,toneMapped:!1,side:mn})}function It(n,e,t){let i=new sc(new xo({map:zm,color:je(n,2),transparent:!0,opacity:t==null?1:t,blending:$n,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var fi={};function pM(){if(fi.hull)return fi;let n=new Ms;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),fi.hull=new Ys(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new Ms;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),fi.spine=new Ys(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new Ms;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),fi.fin=new Ys(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),fi.canopy=new nt(.3,20,12),fi.engine=new yn(.22,.27,1.1,16),fi.nozzle=new yn(.19,.19,.05,16),fi.gun=new yn(.05,.06,1,8),fi.edge=new qt(1,.035,.06),fi.halo=new Yt(2.1,.06,8,64),fi}var mf=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function mM(n){let e="fm"+n;if(W[e])return W[e];let t=mf[n];return W[e]={hull:t.hull?new it({color:t.hull,roughness:.45,metalness:.7}):W.raptor,acc:new Xe({color:je(t.hull?t.acc:16724804,.95),toneMapped:!1})}}function gM(n,e){e=n?0:(e|0)%mf.length;let t=mf[e],i=mM(e);W.eliteAcc=W.eliteAcc||new Xe({color:je(11824127,1),toneMapped:!1});let r=pM(),s=new tt,a=n?W.eliteAcc:i.acc,o=n?W.elite:i.hull,l=new k(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let h=new k(r.spine,n?W.raptorDark:W.raptorRed);h.rotation.x=Math.PI/2,h.position.y=.38,s.add(h);let f=new k(r.canopy,n?W.eliteGlass:W.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let u of[1,-1]){let d=[.5*u,.7],m=[2.75*u,-.65],v=m[0]-d[0],g=m[1]-d[1],p=Math.hypot(v,g),_=new k(r.edge,a);_.scale.x=p,_.position.set((d[0]+m[0])/2,.14,(d[1]+m[1])/2),_.rotation.y=-Math.atan2(g,v),s.add(_);let x=new k(r.fin,W.raptorDark);x.rotation.set(0,Math.PI/2,u*.38),x.position.set(.62*u,.3,-.6),s.add(x);let M=new k(r.engine,W.raptorDark);M.rotation.x=Math.PI/2,M.position.set(.55*u,.05,-1.45),s.add(M);let L=new k(r.nozzle,W.engineGlow);L.rotation.x=Math.PI/2,L.position.set(.55*u,.05,-2.01),s.add(L);let R=It(n?11824127:16742954,.9,.35);R.position.set(.55*u,.05,-2.3),s.add(R);let D=new k(r.gun,W.raptorDark);D.rotation.x=Math.PI/2,D.position.set(2.78*u,.1,-.55),s.add(D);let V=new k(fi.canopy,a);V.scale.setScalar(.22),V.position.set(2.78*u,.1,-.03),s.add(V)}if(n){W.haloDim=W.haloDim||new Xe({color:je(11824127,.8),toneMapped:!1,transparent:!0,opacity:.55});let u=new k(r.halo,W.haloDim);u.rotation.x=Math.PI/2,s.add(u),s.userData.halo=u}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=s.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),s.add(u)}if(t.ring){let u=new k(Fe("fring",()=>new Yt(2.4,.1,8,40)),i.hull||W.raptorDark);u.position.z=-.3,s.add(u)}if(t.fwd&&s.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=s.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let d=u.clone();d.position.x=-2.2,s.add(u,d)}if(t.saucer){let u=new k(Fe("fsauc",()=>new nt(2.2,20,10)),o);u.scale.set(1,.28,1),s.add(u);let d=new k(Fe("fdome",()=>new nt(.8,14,8)),a);d.position.y=.55,d.scale.set(1,.5,1),s.add(d)}if(t.arrow){let u=new k(Fe("farrow",()=>new jn(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,s.add(u)}if(t.droop&&s.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let d=new k(Fe("fpod",()=>new qt(.8,.8,2.6)),o);d.position.set(u*1.6,-.2,-.5),s.add(d);let m=new k(Fe("fpodl",()=>new qt(.1,.1,2)),a);m.position.set(u*1.6,.25,-.5),s.add(m)}}let c=new tt;return c.add(s),c.userData.inner=s,c}var gf=[];function yM(){for(let n=0;n<6;n++){let e=new ii(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=nf(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){ct.fromBufferAttribute(t,s).normalize();let a=kr(ct.x*1.6+r,ct.y*1.6,ct.z*1.6,4),o=Uo(ct.x*5+r,ct.y*5,ct.z*5),l=Math.max(0,.62-kr(ct.x*2.4-r,ct.y*2.4,ct.z*2.4,2))*.5,h=.78+.55*a-l*.5+o*.05;t.setXYZ(s,ct.x*h*(n%2?1.15:1),ct.y*h*.9,ct.z*h);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Vt(i,3)),e.computeVertexNormals(),gf.push(e)}}function xM(n){let e=new tt;e.add(new k(new Yt(n,.2,16,72),W.gold));let t=new k(new Yt(n-.28,.045,8,72),W.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new k(new qt(.5,.5,.5),W.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new k(new nt(.12,8,6),W.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=It(16767050,n*3.2,.25);return e.add(i),e}function vM(n){let e=YM[n||"shield"],t="pk_"+(n||"shield");W[t]=W[t]||new it({color:e,emissive:e,emissiveIntensity:.32,metalness:.3,roughness:.35}),W[t+"r"]=W[t+"r"]||new Xe({color:je(e,.85),toneMapped:!1});let i=new tt,r;if(n==="cred"){r=new k(Fe("pkcoin",()=>new yn(.8,.8,.2,24)),W[t]),r.rotation.x=Math.PI/2;let a=new k(Fe("pkcoin2",()=>new yn(.5,.5,.24,24)),W[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new k(Fe("pkbomb",()=>new nt(.7,16,12)),W[t]);let a=new k(Fe("pkfuse",()=>new yn(.08,.08,.5,6)),W[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new k(Fe("pkclock",()=>new Yt(.6,.12,8,24)),W[t]);let a=new k(Fe("pkhand",()=>new qt(.08,.5,.08)),W[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new tt;for(let a of[-.45,0,.45]){let o=new k(Fe("pkbolt",()=>new ss(.12,.8,4,8)),W[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else n==="star"?r=new k(Fe("pkstar",()=>{let a=new Ms;for(let l=0;l<10;l++){let h=l/10*Math.PI*2+Math.PI/2,f=l%2?.4:.95;l?a.lineTo(Math.cos(h)*f,Math.sin(h)*f):a.moveTo(Math.cos(h)*f,Math.sin(h)*f)}let o=new Ys(a,{depth:.25,bevelEnabled:!1});return o.center(),o}),W[t]):r=new k(new Gi(.75,0),W[t]);i.add(r);let s=new k(Fe("pkring",()=>new Yt(1.25,.05,8,48)),W[t+"r"]);return i.add(s),i.add(It(e,2,.16)),i.userData.spin=[r,s],i}function _M(n){let e=new tt,t=n.gap,i=-Z-4,r=Z+4,s=-xn-4,a=xn+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let m of l){let v=m[2]-m[0],g=m[3]-m[1];if(v<.1||g<.1)continue;let p=new k(new qt(v,g,o),W.gate);p.position.set((m[0]+m[2])/2,-(m[1]+m[3])/2,0),e.add(p)}let h=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[m,v,g,p]of[[h,.12,c,u+f/2],[h,.12,c,u-f/2],[.12,f,c-h/2,u],[.12,f,c+h/2,u]]){let _=new k(new qt(Math.min(m,60),Math.min(v,60),o+.1),W.orange);_.position.set(g,p,0),e.add(_)}let d=new k(new _s(Math.min(h,40),Math.min(f,40)),new Xe({color:je(3800968,.6),transparent:!0,opacity:.06,blending:$n,depthWrite:!1,toneMapped:!1}));return d.position.set(c,u,0),e.add(d),e}var si=null,qi=null,Fc=null;function Gm(){let n=new tt;qi=new ii(8.5,4),qi.deleteAttribute("uv"),qi.deleteAttribute("normal"),qi=nf(qi);let e=qi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)ct.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(ct.z,ct.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(ct.y)/Math.PI;qi.setAttribute("uv",new Vt(t,2)),Fc=Float32Array.from(e.array),qi.computeVertexNormals();let i=new k(qi,W.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new k(new nt(1.5,24,16),W.eye);l.position.set(o*3,2,7.2),n.add(l);let h=new k(new nt(.7,16,12),W.pupil);h.position.set(o*3,2,8.4),h.scale.set(1,1.5,.5),n.add(h)}n.userData.pupils=n.children.filter(o=>o.material===W.pupil);let r=new k(new Yt(2.2,.35,10,40,Math.PI),W.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new tt;Mt.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let h=0;h<18;h++){let f=new k(new nt(1.1-h*.048,16,12),W.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}var di={};function yf(n,e,t,i,r){let s=new O().subVectors(e,n),a=s.length(),o=new k(new yn(i,t,a,7),r);return o.position.copy(n).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new O(0,1,0),s.normalize()),o}function xf(n,e,t,i,r){let s=new Aa(n,e,t),a=new tt;a.add(new k(new mc(s,16,i,7,!1),r));let o=new k(new jn(i,i*4,7),r),l=s.getTangent(1);return o.position.copy(t).addScaledVector(l,i*2),o.quaternion.setFromUnitVectors(new O(0,1,0),l),a.add(o),a}function ah(n){return{chit:new Vi({color:n,roughness:.42,metalness:.3,clearcoat:.55,clearcoatRoughness:.35,flatShading:!0,envMapIntensity:.15,emissive:0,side:mn}),dark:new it({color:1183e3,roughness:.55,metalness:.35,flatShading:!0}),flesh:new it({color:4853018,emissive:2752520,emissiveIntensity:.4,roughness:.7,side:mn}),bone:new it({color:8220762,roughness:.6,metalness:.1,envMapIntensity:.2}),eye:new Xe({color:je(16720952,1.25),toneMapped:!1})}}function MM(n){let e=new tt,t=ah(n),i=new Xe({color:je(11553791,1.3),toneMapped:!1});e.scale.setScalar(1.15);let r=new k(new ii(6.4,1),t.chit);r.scale.set(1.15,.85,1.45),r.position.set(0,1.4,-9),e.add(r);for(let x=0;x<6;x++){let M=new k(new jn(.75,3.6-x*.3,5),t.dark);M.position.set(0,6.4-x*.5,-4-x*2.3),M.rotation.x=-.55,e.add(M);for(let L of[-1,1]){let R=M.clone();R.scale.setScalar(.6),R.position.x=L*2.6,R.position.y-=1.2,R.rotation.z=-L*.5,e.add(R)}}let s=[];for(let x of[-1,1])for(let M=0;M<4;M++){let L=new tt;L.position.set(x*4.2,-.5,1.5-M*3.2),L.userData.s=x;let R=new O(x*(6.5+M*.4),6-M*.6,1.5-M*1.2),D=new O(x*(11+M*.6),-6.5,3.5-M*2.6);L.add(yf(new O,R,.75,.5,t.chit),yf(R,D,.5,.12,t.dark));let V=new k(new nt(.7,8,6),t.dark);V.position.copy(R),L.add(V),e.add(L),s.push(L)}let a=x=>{let M=new tt;M.position.set(0,0,-3);let L=new k(new nt(5.4,18,10,0,Math.PI*2,x?0:Math.PI/2,Math.PI/2),t.chit);return L.position.z=3,L.scale.set(1.2,.82,1.3),M.add(L),e.add(M),[M,L]},[o,l]=a(!0),[h,f]=a(!1),c=new k(new nt(4.5,16,10),t.flesh);c.scale.set(1.1,.7,1.1),e.add(c);let u=[[0,.5],[-.42,.38],[.42,.38],[-.75,.2],[.75,.2],[-.22,.72],[.22,.72]];for(let[x,M]of u){let L=new O(x,M,.85).normalize().multiplyScalar(5.35),R=new k(new nt(M>.6?.45:.62,10,8),t.eye);R.position.copy(L),l.add(R)}for(let x of[-1,1]){l.add(xf(new O(x*2.4,3.6,1),new O(x*5.2,7.5,-1),new O(x*4.2,9.5,-5.5),.5,t.bone));let M=xf(new O(x*2,-2,3.8),new O(x*3.4,-3.4,7),new O(x*.7,-4.6,8.6),.42,t.bone);M.userData.s=x,h.add(M)}let d=h.children.filter(x=>x.userData.s),m=new tt,v=new k(new nt(2,18,12),t.dark);m.add(v);let g=new k(new Yt(1.25,.3,8,28),i);g.position.z=1.75,m.add(g);let p=new k(new nt(.75,12,8),i);p.position.z=1.6,m.add(p);for(let x=0;x<3;x++){let M=x/3*Math.PI*2,L=new k(new yn(.28,.4,3.2,8),t.dark);L.rotation.x=Math.PI/2,L.position.set(Math.cos(M)*1.5,Math.sin(M)*1.5,2.2),m.add(L)}let _=It(11553791,7,0);return m.add(_),e.add(m),e.userData={upd(x,M){let L=x.openA||0,R=x.phase===3;o.rotation.x=-L*.8-Math.sin(M*2)*.03,h.rotation.x=L*.5+Math.sin(M*2)*.03,m.position.set(0,0,-.5+L*4),m.scale.setScalar(.35+L*.75),_.material.opacity=L*(.55+Math.sin(M*18)*.2),g.rotation.z=M*4,p.scale.setScalar(1+(x.open===1?Math.sin(M*30)*.3:0)),s.forEach((D,V)=>{D.rotation.z=D.userData.s*Math.sin(M*(R?4.5:2.6)+V*1.7)*.16,D.rotation.x=Math.sin(M*2+V)*.12}),d.forEach(D=>{D.rotation.y=D.userData.s*(Math.sin(M*7)*.2+.1)}),t.chit.emissive.setHex(R?3801104:0),t.chit.emissiveIntensity=R?.6+Math.sin(M*8)*.3:0,t.eye.color=je(R?16738858:16720952,1.1+Math.sin(M*6)*.15)}},e}function EM(n){let e=new tt,t=ah(n),i=new Xe({color:je(16747050,1.3),toneMapped:!1});e.scale.setScalar(1.6);let r=new k(new nt(3.3,16,12),t.chit);r.scale.set(1.05,.78,1.7),e.add(r);let s=new tt;s.position.set(0,-1.2,-2);let a=new k(new nt(2.8,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2),t.chit);a.scale.set(1,.7,1.8),a.position.z=2.5,s.add(a),e.add(s);let o=new k(new nt(1.5,12,8),i);o.position.set(0,-.8,3.4),e.add(o);for(let c of[-1,1]){let u=new k(new nt(.7,10,8),new Xe({color:je(16769354,1.2),toneMapped:!1}));u.position.set(c*1.9,1.3,3.2),u.scale.set(1,.55,1),e.add(u);for(let d=0;d<3;d++)e.add(xf(new O(c*1.5,2,-1-d*1.4),new O(c*(3+d),4+d*.5,-2.5-d*1.6),new O(c*(2.4+d*.8),5.5+d*.3,-5.5-d*1.8),.32,t.bone));for(let d=0;d<2;d++){let m=new k(new jn(.22,1.3,6),t.bone);m.position.set(c*(.9+d*.7),-.9,5.2-d*.7),m.rotation.x=Math.PI,e.add(m)}}let l=new tt;Mt.add(l);let h=[];for(let c=0;c<18;c++){let u=3.6-c*.14,d=new k(new nt(u,12,9),c%2?t.chit:t.dark);d.scale.set(1,.85,1.1);let m=new k(new jn(u*.3,u*1.2,5),t.bone);m.position.y=u*.95,d.add(m),l.add(d),h.push(d)}let f=new k(new jn(.9,4,7),t.bone);return l.add(f),e.userData={body:l,upd(c,u){s.rotation.x=.15+(c.breath>0?.55:Math.sin(u*3)*.08),o.scale.setScalar(c.breath>0?1.3+Math.sin(u*30)*.2:.6),l.visible=e.visible;let d=c.trail||[];h.forEach((m,v)=>{let g=d[Math.min(d.length-1,(v+1)*4)]||[c.x,c.y,c.z],p=v+1;m.position.set(g[0]+Math.sin(u*1.6-v*.55)*p*.45,-g[1]-p*.3+Math.sin(u*2-v*.4)*.8,-(g[2]+5+p*2.7)),m.rotation.y=Math.sin(u*2-v*.4)*.3});{let m=d[Math.min(d.length-1,76)]||[c.x,c.y,c.z];f.position.set(m[0]+Math.sin(u*1.6-18*.55)*19*.45,-m[1]-19*.3,-(m[2]+5+19*2.7)),f.rotation.x=-Math.PI/2}t.chit.emissive.setHex(c.phase===3?4198400:0),t.chit.emissiveIntensity=c.phase===3?.5+Math.sin(u*8)*.25:0}},e}function SM(n){let e=new tt,t=ah(n),i=new it({color:n,emissive:n,emissiveIntensity:.12,transparent:!0,opacity:.78,roughness:.25,metalness:.1,side:mn}),r=new k(new nt(7,26,14,0,Math.PI*2,0,Math.PI*.56),i);r.position.y=1,e.add(r);let s=new Xe({color:je(8386303,1.2),toneMapped:!1}),a=new k(new ii(3,1),new it({color:16736208,emissive:12591242,emissiveIntensity:.45,roughness:.5,flatShading:!0}));a.position.y=2.6,e.add(a);let o=[];for(let f=0;f<16;f++){let c=f/16*Math.PI*2,u=new k(new nt(.38,8,6),s);u.position.set(Math.cos(c)*6.3,-1.2,Math.sin(c)*6.3),e.add(u),o.push(u)}let l=[],h=new it({color:n,emissive:6953610,emissiveIntensity:.35,roughness:.4,transparent:!0,opacity:.9});for(let f=0;f<12;f++){let c=f/12*Math.PI*2,u=[];for(let d=0;d<14;d++){let m=new k(Fe("medT"+(d>>2),()=>new nt(.42-(d>>2)*.07,7,5)),h);e.add(m),u.push(m)}l.push({a:c,r:5.8,ch:u,thick:0})}for(let f=0;f<4;f++){let c=f/4*Math.PI*2+.4,u=[];for(let d=0;d<10;d++){let m=new k(Fe("medA"+(d>>2),()=>new nt(1-(d>>2)*.2,9,7)),t.flesh);e.add(m),u.push(m)}l.push({a:c,r:1.6,ch:u,thick:1})}return e.userData={upd(f,c){let u=Math.sin(c*(f.phase===3?5:2.8));r.scale.set(1-u*.06,1+u*.1,1-u*.06),a.rotation.y=c*.6,i.emissiveIntensity=(f.zap>0?.5:.12)+(f.phase===3?.15:0),o.forEach((d,m)=>d.scale.setScalar(.8+.4*Math.sin(c*6+m)));for(let d of l)d.ch.forEach((m,v)=>{let g=Math.sin(c*2.2-v*.45+d.a*3)*v*(d.thick?.12:.2);m.position.set(Math.cos(d.a)*d.r*(1-u*.05)+Math.cos(d.a+1.57)*g,-1.6-v*(d.thick?1.3:1.05),Math.sin(d.a)*d.r+Math.sin(d.a+1.57)*g+(f.charging?v*.6:0))})}},e}function bM(n){let e=new tt,t=ah(n),i=new k(new ii(6.2,2),t.flesh);i.position.z=-3.5,i.scale.set(1.1,1,.9),e.add(i);let r=new it({color:15327954,roughness:.25,metalness:.05,emissive:2759184,emissiveIntensity:.2}),s=new k(new nt(5,28,18),r);e.add(s);let a=new Xe({color:je(n,1.15),toneMapped:!1}),o=new k(new Ra(2.4,32),a);o.position.z=5.02;let l=new k(new Ra(1.15,24),new Xe({color:0}));l.position.z=.02,o.add(l),e.add(o);let h=m=>{let v=new tt,g=new k(new nt(5.35,22,12,0,Math.PI*2,m?0:Math.PI/2,Math.PI/2),t.chit);return g.rotation.x=m?-Math.PI/2:Math.PI/2,v.add(g),e.add(v),v},f=h(!0),c=h(!1),u=new tt;e.add(u);let d=[];for(let m=0;m<8;m++){let v=m/8*Math.PI*2,g=new O(Math.cos(v)*10,Math.sin(v)*10,-1);u.add(yf(new O(Math.cos(v)*4.5,Math.sin(v)*4.5,-3),g,.6,.3,t.flesh));let p=new k(new nt(1.15,14,10),r);p.position.copy(g);let _=new k(new nt(.5,10,8),t.eye);_.position.z=1,_.scale.z=.4,p.add(_),u.add(p),d.push(p)}return e.userData={upd(m,v){let g=m.shut>0?1:0;m.lidA=(m.lidA||0)+(g-(m.lidA||0))*.15;let p=m.lidA;f.rotation.x=-1.35+p*1.35,c.rotation.x=1.35-p*1.35,u.rotation.z=v*.3,d.forEach((_,x)=>{_.rotation.y=Math.sin(v*2+x)*.3,_.scale.setScalar(1+Math.sin(v*4+x)*.08)}),o.position.x=Oe((N.x-m.x)*.06,-1.6,1.6),o.position.y=Oe((m.y-N.y)*.06,-1.4,1.4),o.scale.setScalar(m.sweep>0?.7:1),a.color=je(m.phase===3?16724804:n,1.1+(m.sweep>0?.5:0)),i.rotation.y=Math.sin(v*.7)*.1}},e}var Vm=[null,MM,EM,SM,bM];function TM(n,e){let t=n+":"+e;di[t]||(di[t]=Vm[n](e),Mt.add(di[t]));for(let i in di)i!==t&&(di[i].visible=!1,di[i].userData.body&&(di[i].userData.body.visible=!1));return di[t]}function ym(){for(let n in di)di[n].visible=!1,di[n].userData.body&&(di[n].userData.body.visible=!1)}function wM(){W.gbomb=W.gbomb||new it({color:2762288,roughness:.4,metalness:.7,flatShading:!0});let n=new tt,e=new k(Fe("gbomb",()=>new ii(1,1)),W.gbomb);n.add(e);for(let i=0;i<8;i++){let r=new k(Fe("gbombk",()=>new jn(.22,.8,6)),W.gbomb);ct.set(Math.cos(i*2.4),Math.sin(i*1.7),Math.sin(i*2.4)).normalize(),r.position.copy(ct).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new O(0,1,0),ct),n.add(r)}let t=It(16724804,3.2,.9);return n.add(t),n.userData.blink=t,n}function AM(){let n=new tt,e=W.raptorDark,t=new k(Fe("carh",()=>new qt(4,2.2,22)),e);n.add(t);let i=new k(Fe("card",()=>new qt(7,.5,14)),e);i.position.y=1.2,n.add(i);let r=new k(Fe("carb",()=>new qt(2,2.4,3)),e);r.position.set(0,2.6,-4),n.add(r);let s=new k(Fe("carn",()=>new jn(2,5,6)),e);s.rotation.x=Math.PI/2,s.position.z=13.5,n.add(s);for(let o of[-1.2,1.2]){let l=It(16742954,2.4,.45);l.position.set(o,0,-11.5),n.add(l)}let a=new k(Fe("carbay",()=>new qt(3,.3,6)),W.orange);return a.position.set(0,-1.15,2),n.add(a),n}function RM(){W.cargo=W.cargo||new it({color:9071146,roughness:.6,metalness:.5});let n=new tt,e=new k(Fe("cargo",()=>new qt(4,3,4)),W.cargo);n.add(e);for(let i of[-1.1,1.1]){let r=new k(Fe("cargob",()=>new qt(4.15,.3,4.15)),W.raptorDark);r.position.y=i,n.add(r)}let t=It(16765498,2,.3);return t.position.y=1.9,n.add(t),n}function CM(n){W.wreck=W.wreck||new it({color:10989762,emissive:3817552,emissiveIntensity:.45,roughness:.5,metalness:.55,flatShading:!0});let e=new tt,t=W.wreck,i=new k(Fe("wrk1",()=>new qt(1.6,.4,2.6)),t);e.add(i);let r=new k(Fe("wrk2",()=>new qt(2.2,.15,1)),t);r.position.set(.9,.2,.4),r.rotation.set(.3,.5,.4),e.add(r);let s=new k(Fe("wrk3",()=>new yn(.3,.4,1.6,7)),t);s.position.set(-.6,-.3,-.8),s.rotation.set(1.2,0,.5),e.add(s);let a=It(Pe()<.5?16734778:5953791,1.2,.5);return a.position.set(.7,.3,1.2),e.add(a),e.scale.setScalar(n*.75),e}function PM(){W.jelly=W.jelly||new it({color:13134847,emissive:5905034,emissiveIntensity:.35,transparent:!0,opacity:.8,roughness:.3});let n=new tt,e=new k(Fe("jbell",()=>new nt(1,14,8,0,Math.PI*2,0,Math.PI*.55)),W.jelly);n.add(e);for(let t=0;t<5;t++){let i=t/5*Math.PI*2,r=new k(Fe("jten",()=>new yn(.06,.02,1.6,5)),W.jelly);r.position.set(Math.cos(i)*.55,-.8,Math.sin(i)*.55),n.add(r)}return n}function IM(){let n=new tt,e=W.raptorDark,t=new k(Fe("sentr",()=>new Yt(4.2,.5,10,48)),e);n.add(t);let i=new k(Fe("sentr2",()=>new Yt(5.6,.16,6,64)),e);n.add(i);for(let l=0;l<6;l++){let h=l/6*Math.PI*2,f=new k(Fe("sents",()=>new qt(.35,1.6,.35)),e);f.position.set(Math.cos(h)*2.6,Math.sin(h)*2.6,0),f.rotation.z=h+Math.PI/2,n.add(f)}let r=new k(Fe("senth",()=>new nt(1.6,16,12)),e);n.add(r);let s=new k(Fe("sentb",()=>new yn(.55,.8,4.5,12)),e);s.rotation.x=Math.PI/2,s.position.z=2.6,n.add(s);let a=new k(Fe("sentc",()=>new nt(.7,12,10)),W.orange);a.position.z=4.9,n.add(a);let o=It(16742938,5,.2);return o.position.z=5,n.add(o),n.scale.setScalar(1.6),n.userData={ring:t,ring2:i,core:a,glow:o},n}function LM(){let n=new tt,e=new k(Fe("turret",()=>new dc(1.9,0)),W.raptorDark);n.add(e);let t=new k(Fe("turretr",()=>new Yt(2.4,.25,8,32)),W.raptorDark);n.add(t),n.userData.ring=t;for(let r=0;r<3;r++){let s=r/3*Math.PI*2,a=new k(Fe("turretb",()=>new yn(.22,.3,2.2,8)),W.raptorDark);a.rotation.x=Math.PI/2,a.position.set(Math.cos(s)*.8,Math.sin(s)*.8,1.9),n.add(a)}let i=new k(Fe("turrete",()=>new nt(.55,12,8)),W.red);return i.position.z=1.6,n.add(i),n}function DM(){let n=new tt,e=new Xe({color:je(16724804,1.6),transparent:!0,opacity:.3,toneMapped:!1,depthWrite:!1,blending:$n}),t=new k(Fe("lbeamc",()=>new yn(.5,.5,1,10,1,!0)),e);n.add(t);let i=It(16724804,2.5,.8);n.add(i);let r=new k(Fe("lbeamm",()=>new Es(.85,1.05,40)),new Xe({color:je(16724804,1.5),transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1,side:mn})),s=new k(Fe("lbeamx",()=>new _s(.12,1.6)),r.material);r.add(s);let a=s.clone();return a.rotation.z=Math.PI/2,r.add(a),n.add(r),n.userData={beam:t,emit:i,mark:r},n}var js=null;function NM(){let n=new tt,e=new k(new nt(1.5,20,14),new Xe({color:0}));n.add(e);let t=new k(new Yt(2.6,.45,10,48),new Xe({color:je(16747050,1.3),toneMapped:!1,transparent:!0,opacity:.85}));n.add(t);let i=new k(new Yt(3.8,.18,8,48),new Xe({color:je(11824127,1.2),toneMapped:!1,transparent:!0,opacity:.6}));return n.add(i),n.add(It(9063423,9,.35)),n.userData={disk:t,disk2:i},Mt.add(n),n}function Wo(){if(!Mt)return;Sn&&Mt.remove(Sn);let n=pe.p.shipSel,e=pe.p.ships[n],t=el(n);Sn=f0(n,t.tier,e.parts,Wa[pe.p.paint][1],Yo[pe.p.trail][1]),Mt.add(Sn)}var Nr,No,ir,tr,sr,Ii,rr,Sn,af,bs,nr,Wm=[],za,Jc,Nf=!1,vf=2500;function OM(){Pi=new Ta({canvas:qc,antialias:!0,powerPreference:"high-performance"}),Pi.toneMapping=Co,Pi.toneMappingExposure=1.05,Pi.outputColorSpace=pn,Mt=new Tr,Mt.fog=new nc(658210,70,Re+40),vn=new Ln(80,1,.1,3e3);let n=new ba(Pi);Mt.environment=n.fromScene(new Pc,.04).texture,zm=cM(),sf=hM(),dM(),yM(),sr=new k(new nt(1500,48,24),new Xe({map:(Zc[0]={sky:Bm(Go[0]),planet:Hm(Go[0])}).sky,side:Rn,fog:!1,toneMapped:!1})),Mt.add(sr);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){ct.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([ct.x,ct.y,ct.z],c*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],c*3)}let i=new Wt;i.setAttribute("position",new Vt(e,3)),i.setAttribute("color",new Vt(t,3)),Mt.add(new _o(i,new wa({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:sf,transparent:!0,depthWrite:!1,fog:!1,blending:$n}))),Ii=new tt;let r=pf=new k(new nt(260,64,32),new it({map:Zc[0].planet,roughness:.9,metalness:0,fog:!1}));Ii.add(r);let s=km=It(4892927,640,.55);s.material.fog=!1,Ii.add(s),Ii.position.set(-420,-320,-1050),Mt.add(Ii),rr=It(16769712,420,.9),rr.material.fog=!1,rr.position.set(700,520,-1300),Mt.add(rr),df=new Ro(9087231,1706786,.55),Mt.add(df);let a=new Zs(16773340,1.9);a.position.set(30,40,20),Mt.add(a);let o=new Zs(6258175,1.6);o.position.set(-30,10,-60),Mt.add(o),Uc=new Zs(16763024,1.1),Uc.position.set(700,520,-1300),Mt.add(Uc),za=new Cr(16752704,0,60,1.6),Mt.add(za),Jc=new Cr(16728016,3,10,2),Mt.add(Jc),Ji=new tt,Mt.add(Ji),Wo(),Nr=new k(new Ra(1.2,32),new Xe({color:0,transparent:!0,opacity:.45,depthWrite:!1})),Nr.rotation.x=-Math.PI/2,Mt.add(Nr),tr=new tt;{let c=new k(new Gi(.55,1),W.hullDark);c.scale.set(1,.6,1.4),tr.add(c);let u=new k(new nt(.18,10,8),W.cyan);u.position.z=-.6,tr.add(u),tr.add(It(2289919,1.6,.7))}Mt.add(tr),bs=new Wt,bs.setAttribute("position",new Vt(new Float32Array(vf*3),3).setUsage(Mc)),bs.setAttribute("color",new Vt(new Float32Array(vf*3),3).setUsage(Mc)),af=new _o(bs,new wa({size:.9,map:sf,vertexColors:!0,transparent:!0,depthWrite:!1,blending:$n,toneMapped:!1})),af.frustumCulled=!1,Mt.add(af);let l=new Float32Array(260*6),h=new Wt;h.setAttribute("position",new Vt(l,3).setUsage(Mc)),nr=new rc(h,new vo({color:je(10475775,1.2),transparent:!0,opacity:.35,blending:$n,depthWrite:!1,toneMapped:!1})),nr.frustumCulled=!1,nr.userData.p=[];for(let c=0;c<260;c++)nr.userData.p.push([w(-40,40),w(-40,40),w(0,Re)]);Mt.add(nr);let f=Is(256,256,(c,u)=>{c.fillStyle="#000",c.fillRect(0,0,u,u),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,u-2,u-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(u/2,0),c.lineTo(u/2,u),c.moveTo(0,u/2),c.lineTo(u,u/2),c.stroke()});f.wrapS=f.wrapT=br,f.repeat.set(15,40),No=new k(new _s(90,240),new it({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),No.rotation.x=-Math.PI/2,No.position.set(0,Oo-.02,-90),Mt.add(No),ir=new k(new _s(90,240),new Xe({map:f,color:je(4245759,.55),transparent:!0,opacity:.55,blending:$n,depthWrite:!1,toneMapped:!1})),ir.rotation.x=-Math.PI/2,ir.position.set(0,Oo,-90),Mt.add(ir);for(let c of[-1,1]){let u=new k(new _s(Re+60,30),W.wall);u.rotation.y=Math.PI/2,u.position.set(c*(Z+5),10,-Re/2+20),u.visible=!1,Mt.add(u),Wm.push(u)}Dr=new Ac(Pi),Dr.addPass(new Rc(Mt,vn)),Yc=new La(new he(256,256),.8,.45,.9),Dr.addPass(Yc),Dr.addPass(new Cc),fM(),Nf=!0,Vo=0,Of()}function Of(){if(!Pi)return;let n=parseFloat(qc.style.width),e=parseFloat(qc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*Do;Pi.setPixelRatio(t),Pi.setSize(n,e,!1),Dr.setPixelRatio(t),Dr.setSize(n,e),Yc.resolution.set(n*t/2,e*t/2);let i=n/e,r=Oe(9.5/21/i,Math.tan(Pr.degToRad(28)),Math.tan(Pr.degToRad(40)));vn.aspect=i,vn.fov=Pr.radToDeg(2*Math.atan(r)),vn.updateProjectionMatrix()}function Io(n,e,t){if(!vn||(ct.set(n,-e,-t).project(vn),ct.z>1||ct.z<-1))return null;let i=Math.max(1,t+Lr),r=ye/(2*Math.tan(Pr.degToRad(vn.fov/2))*i);return[(ct.x*.5+.5)*E,(-ct.y*.5+.5)*ye,r]}var zc=0,xm={};function Fe(n,e){return xm[n]||(xm[n]=e())}function UM(){let n=new tt;W.mineBody=W.mineBody||new it({color:3158845,metalness:.85,roughness:.3}),W.mineLight=W.mineLight||new Xe({color:je(16722490,2.4),toneMapped:!1}),n.add(new k(Fe("mineS",()=>new ii(.85,1)),W.mineBody));let e=Fe("mineP",()=>new jn(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new k(e,W.mineBody);ct.set(...r).normalize(),s.position.copy(ct).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new O(0,1,0),ct),n.add(s)}let t=new k(Fe("mineL",()=>new nt(.28,10,8)),W.mineLight);t.position.set(0,.7,.45),n.add(t);let i=It(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function FM(){let n=new tt;W.cellMat=W.cellMat||new it({color:3800968,emissive:1743440,emissiveIntensity:.5,roughness:.35,metalness:.2});let e=new k(Fe("cellO",()=>new Gi(.8,0)),W.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(It(3800968,2.2,.16)),n.userData.spin=e,n}function zM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"&&n.wreck)e=CM(n.r);else if(n.type==="mine"&&n.jelly)e=PM();else if(n.type==="rock"||n.type==="core"){let t=gf[Math.abs(Math.round(n.r*977+(n.x||0)*13))%gf.length];if(e=new k(t,n.type==="core"?W.core:n.comet?W.ice=W.ice||new it({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?W.lava:W.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=It(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=gM(n.elite,n.v|0),e.scale.setScalar(n.elite?1.5:n.bomber?2:n.drone?.8:1.15)):n.type==="ring"?e=xM(n.r):n.type==="pow"?(n.pk||(n.pk=Zm()),e=vM(n.pk)):n.type==="mine"?e=UM():n.type==="cell"?e=FM():n.type==="gate"?e=_M(n):n.type==="gbomb"?e=wM():n.type==="turret"?e=LM():n.type==="sentinel"?e=IM():n.type==="carrier"?e=AM():n.type==="cargo"?e=RM():n.type==="lbeam"&&(e=DM());if(e.userData.o=n,Ji.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"&&n.type!=="lbeam"&&n.type!=="sentinel"&&n.type!=="carrier"){let t=new k(Fe("ring",()=>new Es(.92,1,64)),W.ringFx.clone());t.material.color=je(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"||n.type==="gbomb"?16722490:n.type==="fighter"?16731498:16751150,1.4),Ji.add(t),n.ringM=t}return e}function vm(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new k(Fe("elaser",()=>new ss(.12,2.6,4,6)),W.orange),t.add(It(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new k(Fe("ebeam",()=>new ss(.1,3.6,4,6)),W.purpleGlow),t.add(It(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new tt;let i=new k(Fe("emis",()=>new yn(.16,.2,1.4,10)),W.raptorDark);t.add(i);let r=new k(Fe("emistip",()=>new jn(.17,.5,10)),W.red);r.position.y=.95,t.add(r);let s=It(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new k(Fe("eplasma",()=>new Yt(.55,.16,8,24)),W.green),t.add(It(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){W.spore=W.spore||new it({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new tt;let i=new k(Fe("spore",()=>new ii(.55,1)),W.spore);t.add(i);for(let r=0;r<6;r++){let s=new k(Fe("sporek",()=>new jn(.14,.5,5)),W.spore);ct.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(ct).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new O(0,1,0),ct),t.add(s)}t.userData.tumble=1}else if(e&&n.kind==="shard")W.shard=W.shard||new it({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new k(Fe("shard",()=>new Gi(.45,0)),W.shard),t.scale.set(1,3,1),t.userData.orient=1;else if(e&&n.kind==="shell")W.shell=W.shell||new Xe({color:je(16765066,1.6),toneMapped:!1}),t=new k(Fe("shell",()=>new ss(.32,1.8,4,10)),W.shell),t.add(It(16742938,3.2,.75)),t.userData.orient=1;else if(e&&n.kind==="ion"){W.ion=W.ion||new Xe({color:je(10124287,1.3),toneMapped:!1}),t=new k(Fe("ion",()=>new ii(1.1,2)),W.ion);let i=new k(Fe("ionr",()=>new Yt(1.5,.1,8,36)),W.cyan);t.add(i),t.add(It(8350719,5,.7)),t.userData.tumble=1}else if(e&&n.kind==="acid")W.acid=W.acid||new Xe({color:je(11992891,1.3),toneMapped:!1}),t=new k(Fe("acid",()=>new nt(.5,10,8)),W.acid),t.scale.set(1,1,1.8),t.add(It(10288938,2.2,.55)),t.userData.orient=1;else if(e&&n.kind==="fire")W.fireb=W.fireb||new Xe({color:je(16742938,1.5),toneMapped:!1}),t=new k(Fe("fireb",()=>new ii(.6,1)),W.fireb),t.add(It(16734746,3,.7)),t.userData.tumble=1;else if(e&&n.kind==="zap")W.zap=W.zap||new Xe({color:je(8386303,1.6),toneMapped:!1}),t=new k(Fe("zap",()=>new Gi(.5,0)),W.zap),t.add(It(6285567,2.6,.7)),t.userData.tumble=1;else if(e&&n.kind==="void"){W.voidb=W.voidb||new Xe({color:1310751}),t=new k(Fe("voidb",()=>new nt(1.1,16,12)),W.voidb);let i=new k(Fe("voidr",()=>new Yt(1.45,.14,8,32)),W.purpleGlow);t.add(i),t.add(It(11553791,4.5,.8)),t.userData.tumble=1}if(t){let i=new k(Fe("ring",()=>new Es(.92,1,64)),W.ringFx.clone());return i.material.color=je(16747050,1.4),Ji.add(i),n.ringM=i,Ji.add(t),n.mesh=t,t}if(e){W.orb=W.orb||new Xe({color:je(16724821,1.15),toneMapped:!1}),t=new k(Fe("eshot",()=>new nt(.55,14,10)),W.orb),t.add(It(16724821,1.9,.35));let i=new k(Fe("ring",()=>new Es(.92,1,64)),W.ringFx.clone());i.material.color=je(16724821,1.4),Ji.add(i),n.ringM=i}else n.target?(t=new k(Fe("missile",()=>new ss(.14,.9,4,8)),W.cyan),t.add(It(2289919,2.2,.9))):t=new k(Fe("bolt",()=>new ss(.07,1.6,4,6)),n.mult?W.yellow:W.cyan);return t.rotation.x=Math.PI/2,Ji.add(t),n.mesh=t,t}function Lo(n){n&&(n.userData.f=zc)}function BM(n){if(!Nf)return;zc++;let e=me===hr||me===Za||me===tl||me===Ja,t=me!==Gn&&!e;if(me===Gn||e)Qs+=(0-Qs)*.05,ff=0,vn.position.set(Qs,10.5,20),vn.lookAt(0,-2,-38);else{let c=-(N.y*.5+-1),u=-N.zs;vn.position.set(Qs,c+10,u+16),vn.lookAt(Qs*.9,c+8,u-30),zr||vn.rotateZ(ff)}or>0&&!zr&&(vn.position.x+=w(-.35,.35),vn.position.y+=w(-.35,.35)),gm(me===Gn||e?0:(ni&&C&&C.lv?Math.floor((C.lv-1)/5):on)%5),In.blackhole&&In.blackhole.visible&&(In.blackhole.userData.disk.rotation.z+=n*.15),In.station&&In.station.visible&&(In.station.rotation.z+=n*.03),sr.rotation.y+=n*.004,sr.rotation.x=.25,Ii.rotation.y+=n*.01,Ii.children[0].rotation.y+=n*.02;let i=me===Gn&&Ns==="3d"||me===jo||me===Lt||me===Un||me===qa&&Ai;if(Sn.visible=i&&!(Cs>0&&Math.floor(Cs*12)%2),me===Gn)Sn.position.set(0,12.6,5),Sn.rotation.set(.35,ie*.6,Math.sin(ie*.8)*.15),Sn.scale.setScalar(.9);else{let c=N.roll>0?(1-N.roll/.6)*Math.PI*2:0;Sn.scale.setScalar(.82),Sn.position.set(N.x,-N.y,-N.zs),Sn.rotation.set(-.05-(N.tz-N.zs)*.03,-N.bank*.25,-N.bank*2.2+c)}for(let c of Sn.userData.flames){let u=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(ie*50+c.id)*.1+(me===Lt?.12:0));c.scale.set(u,u,1)}{let c=Sn.userData.shield.material.uniforms;c.time.value=ie,c.opacity.value=N.roll>0?.8:Xo>0?.45+Math.sin(ie*6)*.1:Cs>0?.35*(1+Math.sin(ie*30)):0}oS(n),tr.visible=me!==Gn&&i&&ft(14)>0,tr.position.set(N.x+3.4,-N.y+1.4+Math.sin(ie*3)*.3,-N.zs+.5),tr.rotation.z=ie*2,Nr.visible=Sn.visible&&me!==Gn,Nr.position.set(N.x,Oo+.03,-N.zs);{let c=(Ne-N.y)/(Ne-be);Nr.scale.set(1.3-c*.5,1-c*.35,1),Nr.material.opacity=.5-c*.3}Jc.position.set(Sn.position.x,Sn.position.y,Sn.position.z+2.4),Jc.intensity=i?1.2:0,ir.material.map.offset.y=(ir.material.map.offset.y+n*(t?Xt:6)/6)%1,ir.material.color=je(C&&t?new Ge(C.col).getHex():4245759,.55),ir.position.x=No.position.x=Qs*.5;{let c=t&&C&&(C.kind==="nebula"||C.mix==="fog");if(Mt.fog.near=c?4:70,Mt.fog.far=c?46:Re+40,c){Mt.fog.color.set(460303),sr.material.color.setScalar(.18),Ii.visible=!1,rr.visible=!1;for(let u in In)In[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,sr.material.color.setScalar(1);let u=Vo;Vo=-1,gm(u)}}for(let c of Wm)c.visible=t&&C&&C.kind==="trench",c.material.map.offset.y=ie*Xt/18%1;for(let c of le){let u=zM(c);if(Lo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.type==="gate"?c.z>N.zs-1.5:c.z>N.zs-.8,c.type==="rock"||c.type==="core")u.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=ie*3),ct.set(N.x+(c.arrived?0:(c.x-N.x)*.5),-N.y,-N.zs),u.lookAt(ct),u.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")u.rotation.z=c.az||0;else if(c.type==="pow")u.userData.spin[0].rotation.y=ie*2,u.userData.spin[1].rotation.x=ie*1.5;else if(c.type==="carrier")u.rotation.set(0,c.vx>0?Math.PI/2:-Math.PI/2,Math.sin(ie*.5)*.04);else if(c.type==="cargo")u.rotation.set(c.ax||0,(c.ay||0)+ie*.3,0);else if(c.type==="mine"&&c.jelly){u.rotation.set(0,ie*.6+c.ph,0);let d=1+Math.sin(ie*4+c.ph)*.1;u.scale.set(1.1*(2-d),1.1*d,1.1*(2-d))}else if(c.type==="mine")u.rotation.set(ie*.7+c.ph,ie*.5,0),u.userData.blink.material.opacity=Math.sin(ie*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")u.userData.spin.rotation.y=ie*2.5;else if(c.type==="gate"&&c.slide){let d=(c.gap[0]+c.gap[2])/2;u.position.x=d-(c.gx0==null?c.gx0=d:c.gx0)}if(c.type==="gbomb")u.rotation.set(ie*1.3,ie,0),u.userData.blink.material.opacity=c.fuse!=null?Math.sin(ie*(8+(2.4-c.fuse)*14))>0?1:.1:.45;else if(c.type==="turret")ct.set(N.x,-N.y,-N.zs),u.lookAt(ct),u.userData.ring.rotation.z=ie*2;else if(c.type==="sentinel"){ct.set(N.x,-N.y,-N.zs),u.lookAt(ct);let d=u.userData,m=c.charge||0;d.ring.rotation.z=ie*(.6+m*4),d.ring2.rotation.z=-ie*.4,d.core.scale.setScalar(.6+m*.7),d.glow.material.opacity=.15+m*.85,d.glow.scale.setScalar(3+m*6)}else if(c.type==="lbeam"){let d=c.t>c.warn,m=u.userData,v=c.zt==null?N.zs:c.zt,g=(c.ez-(v-3))/Math.max(1,c.ez-v),p=new O(c.ex,-c.ey,-c.ez),_=new O(c.ex+(c.tx-c.ex)*g,-(c.ey+(c.ty-c.ey)*g),-(v-3)),x=_.clone().sub(p),M=x.length();u.position.set(0,0,0),u.rotation.set(0,0,0),u.visible=!0,m.beam.position.copy(p).addScaledVector(x,.5),m.beam.quaternion.setFromUnitVectors(new O(0,1,0),x.normalize());let L=d?.42:.07;m.beam.scale.set(L,M,L),m.beam.material.opacity=d?.95:Math.sin(ie*22)>0?.55:.15,m.emit.position.copy(p),m.emit.material.opacity=d?1:.5+.5*Math.sin(ie*20),m.emit.scale.setScalar(d?4:2.5),m.mark.position.set(c.tx,-c.ty,-v);let R=d?1:.85+.2*Math.sin(ie*14);m.mark.scale.set(R,R,R),m.mark.material.opacity=d?.9:.6}if(c.ringM){Lo(c.ringM);let d=Oe(1-c.z/70,0,1),m=c.type==="pow"||c.type==="cell",v=Math.hypot(c.x-N.x,c.y-N.y)<(c.r||1)+2.2,g=c.z-N.zs;c.ringM.visible=c.type!=="ring"&&g>-1&&g<30&&(m||v),c.ringM.position.set(c.x,Oo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let p=(c.r||1)*1.1;c.ringM.scale.set(p,p,1),c.ringM.material.opacity=m?.28:.5+.4*Math.sin(ie*14)}if(c.type==="ring"&&c.mesh){let d=Math.abs(c.x-N.x),m=d<c.r-.2&&c.z<40;c.mesh.children[1].material=m?W.green:W.yellow}}for(let c of Pn){let u=vm(c,!1);Lo(u),u.position.set(c.x,-c.y,-c.z),c.target&&(ct.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),u.quaternion.setFromUnitVectors(new O(0,1,0),ct))}for(let c of Li){let u=vm(c,!0);if(Lo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.z>N.zs-.8,u.userData.orient&&(ct.set(c.vx,-c.vy,-c.vz).normalize(),u.quaternion.setFromUnitVectors(new O(0,1,0),ct)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=ie*9),u.userData.tumble&&u.rotation.set(ie*3,ie*2,0),c.ringM){Lo(c.ringM);let d=Oe(1-c.z/60,0,1);c.ringM.visible=c.z>N.zs-1&&c.z<N.zs+30&&Math.hypot(c.x-N.x,c.y-N.y)<2.5,c.ringM.position.set(c.x,Oo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*d+.2}}if(Ee){si||(si=Gm(),Mt.add(si)),si.visible=!0,si.scale.setScalar(1.05),si.position.set(Ee.x,-Ee.y,-Ee.z),si.rotation.set(Math.sin(Ee.t*.7)*.12,Math.sin(Ee.t*.5)*.25,Math.sin(Ee.t*.4)*.08);let c=qi.attributes.position,u=Ee.t,d=Ee.phase===3?.16:.1,m=Ee.variant===1;for(let v=0;v<c.count;v++){let g=Fc[v*3],p=Fc[v*3+1],_=Fc[v*3+2],x=m?1+.32*Math.pow(Math.abs(Math.sin(g*1.1)*Math.sin(p*1.3)*Math.sin(_*.9+u*.6)),.6):1+d*Math.sin(g*.55+u*2.2)*Math.sin(p*.6+u*1.7)+.05*Math.sin(_*1.3+u*4);c.setXYZ(v,g*x,p*x*.9,_*x)}c.needsUpdate=!0,zc%3===0&&qi.computeVertexNormals(),W.blob.color.set(Ee.variant===1?Ee.phase===2?4080214:Ee.phase===3?10103910:4927390:Ee.phase===2?7307142:Ee.phase===3?14239546:3134315),W.blob.roughness=Ee.variant===1?.38:.5,W.blob.metalness=Ee.variant===1?.35:.05,W.blob.emissiveIntensity=(Ee.phase===3?.22+Math.sin(u*8)*.08:Ee.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(Ee.variant?.5:1),W.blob.envMapIntensity=Ee.variant?.12:.25,W.blob.clearcoat=Ee.variant?.3:.6,si.userData.tentG.visible=!Ee.variant,Ee.tent&&si.userData.tent.forEach((v,g)=>{let p=Ee.tent[g];v.forEach((_,x)=>{let M=p.pts[x];M&&_.position.set(M[0],-M[1],-M[2]),_.material=p.state===1||p.state===2?W.tentacleHot:W.tentacle})});for(let v of si.userData.pupils){let g=v.position.x>0?1:-1;v.position.set(g*3+Oe((N.x-Ee.x)*.05,-.6,.6),2+Oe((Ee.y-N.y)*.05,-.6,.6),8.4)}if(Ee.variant){si.visible=!1;let v=TM(Ee.variant,C.tint||3808586);v.visible=!0,v.position.set(Ee.x,-Ee.y,-Ee.z),v.rotation.set(Math.sin(Ee.t*.7)*.08,Math.sin(Ee.t*.5)*.18,Math.sin(Ee.t*.4)*.06),v.userData.upd(Ee,Ee.t)}else ym()}else si&&(si.visible=!1,si.userData.tentG.visible=!1),ym();t&&C&&(C.kind==="gravity"||C.holeOn)&&C.hole?(js=js||NM(),js.visible=!0,js.position.set(C.hole.x,-C.hole.y,-N.zs-6),js.userData.disk.rotation.set(1.1,0,ie*2),js.userData.disk2.rotation.set(1.2,.3,-ie*1.3)):js&&(js.visible=!1);let r=bs.attributes.position.array,s=bs.attributes.color.array,a=0,o=new Ge;for(let c of mi){if(a>=vf)break;let u=1-c.t/c.life;r[a*3]=c.x,r[a*3+1]=-c.y,r[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*u),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}bs.setDrawRange(0,a),bs.attributes.position.needsUpdate=!0,bs.attributes.color.needsUpdate=!0;let l=nr.geometry.attributes.position.array,h=t&&me!==Un?Xt*1.4:8,f=t?2+Xt*.12:.6;nr.userData.p.forEach((c,u)=>{me!==Un&&(c[2]-=h*n),c[2]<-Lr+1&&(c[2]+=Re+Lr,c[0]=w(-40,40),c[1]=w(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],u*6)}),nr.geometry.attributes.position.needsUpdate=!0,za.intensity=Math.max(0,za.intensity-n*160);for(let c=Ji.children.length-1;c>=0;c--){let u=Ji.children[c];u.userData.f!==zc&&Ji.remove(u)}Dr.render(n)}function HM(n,e,t,i){za.position.set(n,-e,-t),za.intensity=i?260:120}function q(n,e,t,i,r,s,a,o,l){if(I.globalAlpha=o==null?1:o,I.font=`${a||"bold"} ${i}px ${Xc}`,I.textAlign=s||"center",I.textBaseline="middle",l){let h=I.measureText(n).width;h>l&&(i=Math.max(i*.62,i*l/h),I.font=`${a||"bold"} ${i}px ${Xc}`)}I.lineJoin="round",I.strokeStyle="rgba(0,0,0,.75)",I.lineWidth=Math.max(1.5,i*.2),I.strokeText(n,e,t,l||void 0),I.fillStyle=r,I.fillText(n,e,t,l||void 0),I.globalAlpha=1}function Gr(n,e,t,i,r){I.save(),I.shadowColor=r,I.shadowBlur=i*.6,q(n,e,t,i,r),I.restore(),q(n,e,t,i,"#fff","center","bold",.85)}function Ls(n,e,t){I.font=`${t}px ${Xc}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;I.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var Zt=[];function Oa(n,e,t,i,r,s){let a=s||y*62,o=y*11.5;I.save(),I.strokeStyle=i,I.lineWidth=2.5*sn,I.shadowColor=i,I.shadowBlur=y*3,I.fillStyle="rgba(10,14,30,.75)",I.beginPath(),I.roundRect(e-a/2,t-o/2,a,o,o/2),I.fill(),I.stroke(),I.restore(),q(G(n),e,t+1,y*4.6,"#fff"),Zt.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var ar=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],of=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],kM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Xm=n=>{var e;return G(of[n%of.length])+((e=kM[Math.floor(n/of.length)])!=null?e:" +")};function Uf(n){if(n>=10)return cE(n);let e=Math.floor(n/5),t=n%5;if(e%2===1){let r=e-1>>1,s=90+6*r,a=28+2*r,o=7+r,l=150+6*r,h=e===1?"VORMULH":ar[(e+3)%ar.length];return t===0?{name:"Campo de minas",goal:()=>ue("Cruza el campo minado: {0} s",s),kind:"mines",time:s,col:U.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>ue("Recoge {0} celdas de energ\xEDa",a),kind:"cells",need:a,total:a+14,col:U.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>ue("Derriba {0} interceptores en {1} s",o,l),kind:"hunt",need:o,time:l,col:U.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>ue("Sobrevive a ciegas: {0} s",s),kind:"nebula",time:s,col:U.cyan,sec:e}:{name:ue("{0} colosal",h),boss:h,goal:()=>G("Derrota al Tit\xE1n ar\xE1cnido"),kind:"boss",variant:1,tint:3808586,col:U.pur,sec:e}}if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>ue("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:U.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>ue("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:U.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>ue("Derriba {0} cazas",r),kind:"squad",need:r,col:U.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>G("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:U.grn,sec:e}}let i=ar[e%ar.length];return{name:ue("{0} colosal",i),boss:i,goal:()=>G("Derrota al Tit\xE1n"),kind:"boss",col:U.grn,sec:e}}var ti=Wn.get("h3d",{stars:[],best:[]});Array.isArray(ti.stars)||(ti.stars=[]);Array.isArray(ti.best)||(ti.best=[]);var ls=!1,GM=10,Ba=100,$c=150,Ha="2,50 \u20AC",Vr=n=>Math.floor(n/10),oh=n=>ls?n<Ba:_f(n)&&(n===0||(ti.stars[n-1]|0)>0),_f=n=>n<GM||n<Ba&&(ls||pe.p.pass3||(pe.p.sec3||[]).includes(Vr(n)));function VM(n){return Qo({crys:$c})?(pe.p.sec3=(pe.p.sec3||[]).concat([n]),fn(),!0):!1}var qm=()=>{let n=0;for(;n<Ba&&ti.stars[n]>0;)n++;return n},Yi=Math.floor(qm()/5),As=0,Gn=0,jo=1,Lt=2,qa=3,Un=4,me=Gn,on=0,C=null,ie=0,Rt=0,gi=3,Cs=0,Ai=!1,Mf="",Ym=0,N={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},le=[],Pn=[],Li=[],mi=[],WM=[],Br=[],On=[],xi=!1,Fo=0,lf=0,jt=0,Xt=34,un=()=>null;var XM=()=>null,Zi={},Bc={atk:1,spd:1},_m=0,as=1,Vn=1,Kc=0,Wr=3,Xo=0,qo=!1,jc=0,Hc=0,kc=0,Gc=0,Di=0,Oi=0,zo=0,ka=0,Hr=0,Ke=0,Ni=0,At=0,Ee=null,qM=0,or=0,Ga=0,Qc=!1,ni=!1,Vc=Wn.get("h3dfree",0);function Ir(n){if(ni=n<0,!(!ni&&!oh(n))){ni&&(n=0),on=n,C=ni?xE():Uf(n),Oc=1234+n*977,As=0,Sn&&Wo(),me=jo,ie=0,Rt=0,window.__h3dRefresh(),Kc=fh.reduce((e,t)=>e+(t|0),0),as=Math.pow((1+.5*ft(6))/(1-.1*ft(0))*(1+.6*Math.min(1,ft(7))+.3*(ft(7)>=2))*(1+.3*ft(8))*(1+.25*ft(9)+.25*ft(14)),.6),Vn=1+Math.min(.9,Kc*.035);{let e=C.sec,t=el(pe.p.shipSel);as*=1+.15*e,Vn=Math.min(2.4,Vn*(1+.12*e)),Bc={atk:t.v[0]/1e3,spd:t.v[2]/300},Wr=3+ft(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),_m=Math.max(0,(t.v[1]-800)/120)}gi=Wr,Xo=[0,4,7,10][ft(1)]+_m,qo=ft(12)>0,jc=0,Hc=0,kc=2,Gc=0,Di=0,Cs=0,Ai=!1,N={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Ff=0,Na=0,Or="",Bf.q=[],Oi=ft(15)>0?1:0,zo=0,ka=0,Hr=0,le=[],Pn=[],Li=[],mi=[],Br=[],On=[],xi=!1,Ke=0,Ni=0,At=0,Ee=null,jt=.6,Xt=Math.min(58,34*(1+.05*C.sec)),or=0,C.kind==="boss"&&(Ee={variant:C.variant||0,x:0,y:-2,z:105,hp:Math.round((C.variant?640:560)*as),max:Math.round((C.variant?640:560)*as),phase:1,t:0,cores:[],fireT:2})}}var YM={star:16769354,shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function Zm(){let n=Pe()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function ZM(n){let e=n.pk;if(Rt+=150,Et(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*(C.sec|0);oi("cr",t),Di=Di|0,Ct(ue("+{0} cr\xE9ditos",t),n.x,n.y,0,U.yel)}else e==="bomb"?(Oi=Math.min(3,Oi+1),Ct(G("+1 BOMBA"),n.x,n.y,0,U.red)):e==="slow"?(ka=5,Ct(G("C\xC1MARA LENTA"),n.x,n.y,0,U.pur)):e==="star"?(Rt+=150,C.kind==="stars"&&Ke++,Ct("\u2605",n.x,n.y,0,U.yel)):e==="triple"&&(Hr=8,Ct(G("TRIPLE DISPARO"),n.x,n.y,0,U.cyan))}function Jm(){if(!(Oi<=0||me!==Lt)){Oi--,Ga=.5,or=.4,Hn(.35),Et(90,.6,"sawtooth",.08,40);for(let n of le)!n.dead&&n.z<Re&&n.z>N.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine"||n.type==="gbomb")&&(n.hp=0,zf(n,1,1));for(let n of Li)n.done=n.dead=!0;Li=[],Ee&&i0(Math.round(Ee.max*.08)),Ct(G("\xA1BOMBA!"),N.x,N.y-3,0,U.org)}}function Ct(n,e,t,i,r){Br.push({s:n,x:e,y:t,z:i,col:r,t:0})}function hn(n,e,t,i,r){HM(n,e,t,(r||22)>40);let s=Math.ceil((r||22)*.55);for(let a=0;a<s;a++)mi.push({x:n,y:e,z:t,vx:w(-15,15),vy:w(-15,15),vz:w(-20,14),t:0,life:w(.22,.45),col:i})}var cf="",Ff=0,Na=0,Or="";window.__h3dRecMsg=n=>{Or=String(n||"")};function Mm(n){if(Or="",n.score>0)try{Pt&&Pt.submitRec?Pt.submitRec(JSON.stringify(n)):Ya&&parent.postMessage(Object.assign({h3d:"rec"},n),"*")}catch{}}function Ur(n){if(!(Cs>0||N.roll>0||Xo>0)){if(n&&(cf=n),qo){qo=!1,jc=[0,40,30,20][ft(12)],Cs=.6,Ct(G("\xA1ABSORBIDO!"),N.x,N.y-2,0,U.cyan),Et(900,.2,"sine",.05,300);return}gi--,Ff++,Cs=1.3,or=.35,Ga=.25,Hn(.22),Et(140,.3,"sawtooth",.07,50),Ct(G("\xA1IMPACTO!"),N.x,N.y-2,0,U.red),gi<=0&&(hn(N.x,N.y,0,U.cyan,70),hn(N.x,N.y,0,U.org,50),kn(!1,G("\xA1Sin escudos!")+(cf?" \xB7 "+ue("te alcanz\xF3: {0}",G(cf)):"")))}}function kn(n,e){if(me!==Lt)return;if(Rt=Math.round(Rt),Ai=n,Mf=e||"",me=qa,Ym=0,ni){Ai=!1,Di=Math.round(Math.min(400,Rt/400)),Zi={},oi("cr",Di*10),Fr="",Xr(Math.min(200,Math.round(Rt/600))+As),fn(),Qc=Rt>Vc,Qc&&(Vc=Rt,Wn.set("h3dfree",Vc)),Mm({kind:"free",score:Math.round(Rt),level:C.lv||1,kills:Na});return}let t=Math.min(3,Math.max(1,gi)),i=!(ti.stars[on]>0);if(Di=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*C.sec)*1.2),Zi={},oi("cr",Di*10),n&&C.kind==="boss"?(oi("nuc",2+C.sec),oi("frag",1+Math.floor(C.sec/2)),Zi={nuc:2+C.sec,frag:1+Math.floor(C.sec/2)},i&&(oi("plan",1),Zi.lic=1),As+=80):n&&Math.random()<.35&&(oi("nuc",1),Zi={nuc:1}),Fr="",Xr((n?60+6*on+(i?30:0):8)+As),fn(),n){let r=t;Rt+=gi*500,ti.stars[on]=Math.max(ti.stars[on]||0,r),ti.best[on]=Math.max(ti.best[on]||0,Rt),Wn.set("h3d",ti),Mm({kind:"adv",n:on+1,score:Math.round(Rt),stars:r,time10:Math.max(1,Math.round(ie*10)),hits:Ff}),Et(523,.12,"square",.06),setTimeout(()=>Et(659,.12,"square",.06),120),setTimeout(()=>Et(784,.25,"square",.06),240)}}function JM(){if(!C)return 0;let n=C.kind;return n==="rocks"||n==="mines"||n==="nebula"||n==="meteor"||n==="lasers"||n==="storm"?ie/C.time:n==="stars"||n==="gravity"?At/(C.total||1):n==="bombers"||n==="turrets"||n==="swarm"?Ke/C.need:n==="rings"||n==="cells"||n==="trench"?At/(C.total||C.len||1):n==="squad"||n==="hunt"?Ke/C.need:n==="boss"&&Ee?1-Ee.hp/Ee.max:0}function $M(){if(!C||C.kind==="boss"||C.free)return!1;let n=Math.min(2,Math.floor(JM()*3));if(n>(C.wave||0)){C.wave=n,C.calm=ie+3,C.bannerT=ie+2.6,Et(660,.2,"square",.05,990);for(let e=0;e<2;e++)le.push({type:"pow",yset:1,x:w(-Z*.6,Z*.6),y:w(be+2,Ne-1),z:Re+e*25,r:1.2,ax:0,ay:0})}return ie<(C.calm||0)}function KM(n){var t;if(uE(n),ni&&me===Lt){ME(n);return}if(ni&&me===Lt){let i=Math.floor(ie/25);i!==C.phase&&(C=freePhase(i),Xt=Math.min(64,34*(1+.05*C.sec)),Vn=Math.min(2.6,Vn*1.05),as*=1.05,C.bannerT=ie+2.6,C.wave=-1,At=0,Ke=0,Ni=0,Et(660,.2,"square",.05,990))}if(jt-=n,jt>0)return;if($M()){jt=.3;return}let e=C.kind;if(Km.includes(e)){pE(e);return}if(e==="rocks"){let i=Pe()<.35,r=i?w(2.2,3):w(1,1.7),s=Pe()<.55,a=w(-Z,Z),o=w(be,Ne),l=Re/Xt,h=s?w(-14,14):0,f=s?-w(10,22):0;if(le.push({type:"rock",yset:1,x:a+h,y:o+f,z:Re,r,hp:i?3:1,big:i,hot:s&&Pe()<.5,m:un(r),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-h/l,vy:-f/l,curve:w(-1.5,1.5)}),Pe()<.2*Vn){let c=-w(8,16);le.push({type:"rock",yset:1,hot:!0,x:N.x+w(-1,1),y:N.y+c,z:Re,r:1.3,hp:1,m:un(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-c/l})}Pe()<.08*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.13,.3)*(1-Math.min(.45,ie/C.time*.5))*(C.sec===0?2.6:1.8)/Vn,ie>6&&ie-(C.lastF||0)>11&&!le.some(c=>c.type==="fighter")&&(C.lastF=ie,Ss(Kc>=18?4:3,0,30,50))}else if(e==="rings")if(At<C.total){let i=le.filter(c=>c.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=At*.7+(C.ringPh=(t=C.ringPh)!=null?t:w(0,6)),o=Pe()<.25,l=Oe((be+Ne)/2+Math.sin(a*.9)*(Ne-be)*.38+(o?w(-5,5):w(-2,2)),be+1.5,Ne-1),h=Oe(Math.cos(a*.6)*Z*.7+(o?w(-5,5):w(-1.5,1.5)),-Z*.85,Z*.85),f=At>4&&Pe()<.4;le.push({type:"ring",yset:1,x:h,y:l,z:Re,r:2.7,m:XM(2.7),az:0,vx:f?w(-2.2,2.2):0,vy:f?w(-1.8,1.8):0,orb:At>8&&Pe()<.3?w(1.5,2.5):0,cx0:h,cy0:l}),(At===2||At===9)&&!le.some(c=>c.elite)&&Em(),At%6===4&&le.filter(c=>c.type==="fighter").length<3&&Ss(3,At%2,30,52),At++,jt=1.45;for(let c=0;c<2;c++)le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re+w(10,40),r:1.2,hp:1,m:un(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else le.some(i=>i.type==="ring")?jt=.5:kn(Ni>=C.need,Ni>=C.need?"":ue("ANILLOS {0}/{1}",Ni,C.need)+" \xB7 "+ue("Te faltaron {0} anillos: pasa por el centro",C.need-Ni));else if(e==="squad"){if(le.filter(i=>i.type==="fighter").length<6&&At<C.need+20){let r=w(-4,4),s=w(-8,2),a=At%3;Ss(5,a),At+=5,jt=4.5}else jt=.5;Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(At<C.len){let i=At%6,r=w(-Z*.6,Z*.6),s=w(-xn*.6,xn*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],h=w(be+l,Ne+.4-l*.6);a=[r-o,h-l,r+o,h+l],le.push({type:"gate",x:0,y:0,z:Re,gap:a,slide:At>14&&i===5?w(-3,3):0,ph:w(0,6)}),At++,jt=Math.max(.75,1.25-At*.015),At%5===3&&!le.some(f=>f.type==="fighter")&&Ss(At>15?3:2,0,30,52),At%4===2&&le.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:Re+6,r:1.2,ax:0,ay:0})}else le.some(i=>i.type==="gate")?jt=.5:kn(!0);else if(e==="mines"){let i=Pe()<.3,r=i?3+Math.floor(Pe()*3):1,s=w(-Z,Z),a=w(be+1,Ne-.5),o=Pe()<.5;for(let l=0;l<r;l++)le.push({type:"mine",yset:1,x:Oe(s+(o?(l-(r-1)/2)*3:0),-Z,Z),y:Oe(a+(o?0:(l-(r-1)/2)*2.6),be,Ne),z:Re+l*(o?0:2),r:1.1,hp:1,ph:w(0,6),hunter:Pe()<.35});Pe()<.06*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.28,.5)*(1-Math.min(.35,ie/90))/Vn}else if(e==="cells"){At<C.total&&ie-(C.lastCell||0)>1.6&&(C.lastCell=ie,At++,le.push({type:"cell",yset:1,x:w(-Z*.85,Z*.85),y:w(be+1,Ne-.3),z:Re,r:1,ax:0,ay:0}));let i=Pe()<.5?1:-1,r=Re/Xt,s=i*w(16,24),a=-w(6,16),o=w(-Z,Z),l=w(be,Ne);ie>5&&ie-(C.lastF||0)>13&&!le.some(h=>h.type==="fighter")&&(C.lastF=ie,Ss(3,1,30,50)),le.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:Re,r:w(.9,1.5),hp:1,m:un(1.2),ax:w(0,6),ay:w(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),jt=w(.22,.4)/Vn,At>=C.total&&!le.some(h=>h.type==="cell")&&kn(Ke>=C.need,Ke>=C.need?"":ue("CELDAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} celdas de energ\xEDa",C.need-Ke))}else if(e==="hunt"){le.filter(i=>i.elite).length<(ie>30?2:1)&&Ke+le.filter(i=>i.elite).length<C.need+2&&Em();for(let i of le)i.elite&&!i.dead&&i.z<Re-10&&i.z>30&&Pe()<.025&&le.push({type:"mine",yset:1,x:i.x,y:Oe(i.y,be,Ne),z:i.z,r:1.1,hp:1,ph:w(0,6),hunter:!1});Pe()<.25&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.04*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.7,Z*.7),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.3,.6)}else if(e==="nebula"){let i=Pe();if(i<.62){let r=w(1,2);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r,hp:r>1.6?2:1,m:un(r),ax:w(0,6),ay:w(0,6),sx:w(-2,2),sy:w(-2,2),vx:w(-1.5,1.5),vy:0})}else if(i<.8)le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:!1});else if(i<.86&&ie-(C.lastGate||-9)>3){C.lastGate=ie;let r=4.2,s=4,a=w(-Z*.5,Z*.5),o=w(be+s,Ne+.4-s*.6);le.push({type:"gate",x:0,y:0,z:Re,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}Pe()<.05*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.7,Z*.7),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.25,.45)/Vn}else e==="boss"&&(Ee&&!le.some(i=>i.type==="fighter")&&ie>3&&ie-(Ee.lastAdd||0)>7&&(Ee.lastAdd=ie,Ss(Ee.phase===3?4:3,1,26,44)),Pe()<.35&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1.1,hp:1,m:un(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),Pe()<.05*(1+.5*ft(3))&&le.push({type:"pow",x:w(-Z*.7,Z*.7),y:w(-xn*.7,xn*.7),z:Re,r:1.2,ax:0,ay:0}),jt=w(.5,.9))}function Ss(n,e,t,i){let r=[...Array(n).keys()].sort(()=>Pe()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(Pe()*5))%5,h=(r[s]+.5)/n;le.push({type:"fighter",pat:l,x:o*(Z+6+w(0,6)),y:-w(2,7),z:Re+s*18+w(0,12)+(e===1?Math.abs(a)*6:0),bx:Oe(-Z+1+h*(2*Z-2)+w(-1,1),-Z+1,Z-1),by:w(be+1,Ne-1),r:2.4,hp:3,m:null,v:Math.floor(Pe()*10),hold:w(t||30,i||55)*1.5,t:0,fireT:w(.8,2.4),dive:0,ph:s*1.3+w(0,2),diveAt:w(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function jM(n,e){let t={t0:ie,ph:w(0,6),hold:w(34,46)},i=n>5?0:e==null?Math.floor(Pe()*3):e;for(let r=0;r<n;r++){let s=Math.ceil(r/2),a=r%2?1:-1,o=r-(n-1)/2,l=i===0?[a*s*4.4,s*.8,s*6]:i===1?[o*5,0,Math.abs(o)*1.5]:[o*4.6,Math.abs(o)*2,Math.abs(o)*3];le.push({type:"fighter",sq:t,off:l,pat:0,arrived:1,at:0,x:l[0],y:-6+l[1],z:Re+10+l[2],bx:0,by:0,r:2.4,hp:3,m:null,v:t.ph*10%10|0,hold:t.hold,t:0,fireT:w(1.5,3.5),dive:0,ph:r,diveAt:12+r*1.2,wa:0,wf:1,wz:0,ax:0,ay:0,az:0,spin:0,pitch:0})}}function Em(){le.push({type:"fighter",elite:!0,pat:5,x:w(-3,3),y:-12,z:Re+20,bx:0,by:-3,r:2.6,hp:C&&C.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:w(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var QM=["laser","laser","laser","missile","plasma"];function Nn(n,e,t,i,r,s,a){let o=Math.max(1,(t-N.zs)/s);a=a||"orb",Li.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"||a==="acid"?.6:a==="void"?1.1:a==="ion"?1.2:a==="shell"?.8:.7,hp:a==="missile"||a==="shell"?1:a==="ion"?3:0,t:0})}function eE(n){let e=n;me===Lt&&ka>0&&(ka-=n,n*=.5),me===Lt&&Hr>0&&(Hr-=e),me===Lt&&ft(15)>0&&Oi<1&&(zo+=e,zo>=[0,90,70,50][ft(15)]&&(zo=0,Oi=1,Ct(G("\xA1BOMBA LISTA!"),N.x,N.y-2,0,U.org))),ie+=n,qM+=n,me===jo&&ie>2.4&&(me=Lt,ie=0);for(let s of WM)s[2]-=n*(me===Lt?Xt*1.6:12),s[2]<-Lr+1&&(s[2]+=Re+Lr,s[0]=w(-60,60),s[1]=w(-80,80));let t=N.tx-N.x,i=N.ty-N.y,r=1-Math.exp(-e*14*(1+.12*ft(4))*Bc.spd);N.x+=t*r,N.y+=i*r,N.zs+=(N.tz-N.zs)*r,N.bank+=(-t*.12-N.bank)*r,N.x=Oe(N.x,-Z,Z),N.y=Oe(N.y,be,Ne),N.zs=Oe(N.zs,oM,lM);for(let s of le)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=Zm()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=be+1+(s.y+xn)/(2*xn)*(Ne-be-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*as)))),s.type==="fighter"?s.y=Oe(s.y,be-2,Ne):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=Oe(s.y,be,Ne));Qs+=(N.x*.9-Qs)*(1-Math.exp(-n*5)),mm+=(N.y*.3-4.5-mm)*(1-Math.exp(-n*5)),ff=zr?0:N.bank*.25,N.roll>0&&(N.roll-=n),N.rollCd>0&&(N.rollCd-=n),Cs>0&&(Cs-=n),or>0&&(or-=n),Ga>0&&(Ga-=n);for(let s of mi)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Xt*.5)*n;mi=mi.filter(s=>s.t<s.life);for(let s of Br)s.t+=n;if(Br=Br.filter(s=>s.t<1.1),me===Lt){if(KM(n),fE(n),dE(n),$m(Bf,n),Xo>0&&(Xo-=n),!qo&&ft(12)>0&&(jc-=n,jc<=0&&(qo=!0)),ft(11)>0&&gi<Wr&&(Hc+=n,Hc>=[0,60,45,30][ft(11)]&&(Hc=0,gi++,Ct(G("+1 ESCUDO"),N.x,N.y-2,0,U.grn))),lf-=e,lf<=0&&!xi){lf=.16*(1-.1*ft(0));let s=ft(8),a=N.x,o=N.y;Pn.push({x:a-.9,y:o,z:N.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:N.zs+1.5,vz:120,pierce:s}),ft(7)>=1&&Pn.push({x:a-2.3,y:o,z:N.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:N.zs+1,vz:120,vx:3,pierce:s}),ft(7)>=2&&Pn.push({x:a,y:o-.4,z:N.zs+2,vz:125,pierce:s}),Hr>0&&Pn.push({x:a,y:o,z:N.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:N.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:N.zs+2,vz:130,pierce:s+1,mult:1}),Et(880,.04,"square",.012,600)}if(ft(9)>0&&(kc-=e,kc<=0)){kc=[0,6,4.5,3][ft(9)];let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-N.x,o.y-N.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&Ee&&Ee.phase!==2&&(s=Ee),s&&(Pn.push({x:N.x,y:N.y,z:N.zs+1,vx:w(-12,12),vy:-14,vz:25,target:s,mult:1}),Et(420,.2,"sawtooth",.03,900))}if(ft(14)>0&&(Gc-=e,Gc<=0&&(Gc=.5/ft(14),Pn.push({x:N.x+3.4,y:N.y-1.4,z:N.zs+1,vz:115}))),ft(2)>0)for(let s of le)s.type==="pow"&&s.z<45&&(s.x+=(N.x-s.x)*n*.9*ft(2),s.y+=(N.y-s.y)*n*.9*ft(2));if(xi&&(Fo-=n,Fo<=0&&On.length<8)){Fo=.14;let s=null,a=1e9;for(let o of le)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret"||o.type==="bossbody")&&o.z>N.zs+4&&o.z<110&&!On.includes(o)){let l=Math.hypot(o.x-N.x,o.y-N.y)+o.z*.05;l<a&&(a=l,s=o)}Ee&&Ee.phase!==2&&!On.some(o=>o===Ee)&&Ee.z<110&&Math.hypot(Ee.x-N.x,Ee.y-N.y)+Ee.z*.05<a&&(s=Ee),s&&(On.push(s),Et(1200+On.length*90,.05,"sine",.04))}for(let s of Pn){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,h=a.z-s.z,f=Math.hypot(o,l,h)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,e*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(h/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*e,s.y+=(s.vy||0)*e,s.z+=s.vz*e}for(let s of le)if(s.type==="fighter"){s.t+=n,s.bomber&&s.z<Re-10&&s.z>N.zs+15&&(s.bt-=n,s.bt<=0&&(s.bt=w(2,3.2),jm(s.x,s.y+1.5,s.z-3)));let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=Xt*1.25*n;let u=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*u,s.y+=(s.by-s.y)*u,s.z<=N.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=w(4,9),s.wf=w(.9,1.7),s.wz=w(3,7))}else if(s.dive)s.z-=Xt*1.6*n,s.x+=(N.x-s.x)*n*(s.drone?.5:1.2),s.y+=(N.y-s.y)*Math.min(1,n*(s.drone?.9:2)),s.spin+=n*6;else{s.at+=n,s.bx+=(N.x-s.bx)*n*.08,s.bx=Oe(s.bx,-Z+1,Z-1);let u=s.at,d=N.zs+s.hold,m,v,g,p;switch(s.pat){case 1:p=u*2+s.ph,m=s.bx+Math.cos(p)*5.5,v=-5+Math.sin(p)*5,g=d+Math.sin(u*.6+s.ph)*4,s.spin=p;break;case 2:p=u*1.3+s.ph,m=s.bx+Math.sin(u*.7)*5,v=-5-Math.sin(p)*5.5,g=d+Math.cos(p)*10,s.pitch=p;break;case 3:p=u*1.1+s.ph,m=Oe(N.x+Math.cos(p)*Z*.85,-Z-1,Z+1),v=-5+Math.sin(u*1.4+s.ph)*5.5,g=d+Math.sin(p)*9;break;case 4:p=u*.9+s.ph,m=Math.sin(p)*(Z+.5),v=-5+Math.cos(u*1.8)*5.5,g=d+Math.cos(p)*8;break;default:m=Oe(s.bx+Math.sin(u*s.wf+s.ph)*s.wa,-Z-1,Z+1),v=-5+Math.sin(u*1.3+s.ph)*5,g=d+Math.sin(u*.8+s.ph*1.7)*s.wz*1.5;case 5:p=u*.45+s.ph,m=Oe(N.x*.4+Math.sin(u*1.7+s.ph)*(Z-1),-Z,Z),v=-5+Math.cos(u*1.3)*5.5,g=N.zs+30+(Math.sin(p)*.5+.5)*70,s.spin=Math.sin(u*2.5)*2.2;break}if(s.sq){let x=s.sq,M=ie-x.t0;m=Oe(Math.sin(M*.5+x.ph)*Z*.35+s.off[0],-Z-3,Z+3),v=Oe(-6+Math.sin(M*.8+x.ph)*3.5+s.off[1],be-1,Ne),g=Math.max(N.zs+x.hold,Re+10-M*Xt*1.1)+s.off[2],s.spin=Math.sin(M*.5+x.ph)*.5}if(!s.sq&&(!s.evT||s.evT<=0)){for(let x of Pn)if(!x.target&&x.z<s.z&&s.z-x.z<22&&Math.abs(x.x-s.x)<2.6&&Math.abs(x.y-s.y)<3){s.evx=(s.x>=x.x?1:-1)*w(5,8),s.evy=(s.y>=x.y?1:-1)*w(2,4),s.evT=w(.5,.9);break}}s.evT>0&&(s.evT-=n,m+=s.evx,v+=s.evy,s.spin+=n*5*Math.sign(s.evx));let _=Math.min(1,n*3.5);s.x+=(m-s.x)*_,s.y+=(Oe(v,be-1,Ne)-s.y)*_,s.z+=(g-s.z)*_,s.at>s.diveAt&&(s.dive=1,Nn(s.x,s.y,s.z,N.x,N.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>N.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=w(2,3.4)*(s.elite?.75:1),s.burst=Li.length>12?0:s.elite?3:2,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let u=s.elite?"beam":QM[on%5]||"laser";u==="missile"?s.burst===1&&Nn(s.x,s.y,s.z-1.5,N.x,N.y,20,"missile"):u==="beam"?(Nn(s.x-1.2,s.y,s.z-1.5,N.x-.6,N.y,44,"beam"),Nn(s.x+1.2,s.y,s.z-1.5,N.x+.6,N.y,44,"beam")):Nn(s.x,s.y,s.z-1.5,N.x+w(-.6,.6),N.y+w(-.5,.5),u==="laser"?46:30,u)}mi.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:U.red}),Et(330,.06,"triangle",.02,200)}let h=(s.x-a)/n,f=(s.y-o)/n,c=(s.z-l)/n;s.bank=(s.bank||0)+(Oe(-h*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(Oe(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(Oe(h*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Xt*n,s.slide){let a=Math.sin(ie*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else if(s.type==="core")s.a+=n*1.4,s.x=Ee.x+Math.cos(s.a)*7.5,s.y=Ee.y+Math.sin(s.a*1.3)*3,s.z=Ee.z-7+Math.sin(s.a)*5;else if(s.type==="lbeam")s.t+=n,!s.snd&&s.t>s.warn&&(s.snd=1,Et(1400,.25,"sawtooth",.04,300)),s.t>s.warn&&s.t<s.warn+s.on&&Math.hypot(N.x-s.tx,N.y-s.ty)<1.15&&Ur("un l\xE1ser"),s.t>s.warn+s.on&&(s.dead=!0);else if(s.type==="carrier"){if(s.t+=n,s.x+=s.vx*n,s.dT-=n,s.dT<=0&&Math.abs(s.x)<Z+6){s.dT=3.2;let a=le.length;Hf(2);for(let o=a;o<le.length;o++)le[o].x=s.x+w(-3,3),le[o].y=s.y+w(-1,2),le[o].z=s.z-4}Math.abs(s.x)>Z+42&&(s.dead=!0)}else if(s.type==="sentinel")s.t+=n,s.ax+=n*.4,s.t<5.2?s.z=Math.max(N.zs+105,s.z-Xt*.5*n):s.z+=Xt*.45*n,s.charge=s.t>2&&s.t<4.6?Math.min(1,(s.t-2)/1.2):Math.max(0,(s.charge||0)-n*2),s.t>3.2+s.shots*.45&&s.shots<3&&(s.shots++,Nn(s.x,s.y,s.z-5,N.x+w(-.8,.8),N.y+w(-.6,.6),30,"shell"),Et(90,.3,"square",.05,50),or=Math.max(or,.08)),s.z>Re+40&&(s.dead=!0);else if(s.type==="turret"){if(s.t+=n,s.t<22?s.z=Math.max(N.zs+s.hold,s.z-Xt*.8*n):s.z+=Xt*.6*n,s.x=Oe(s.x+Math.sin(ie*.9+s.ph)*n*3,-Z,Z),s.ax+=n*.5,s.z<Re-5&&s.t<22&&(s.fireT-=n,s.fireT<=0)){s.fireT=w(1.3,2);for(let a=-1;a<=1;a++)Nn(s.x,s.y,s.z-2,N.x+a*2.2,N.y,26);Et(260,.08,"square",.03,140)}s.z>Re+25&&(s.dead=!0)}else s.z-=Xt*(s.slow||1)*n,s.type==="gbomb"&&(s.fuse==null&&s.z<42&&(s.fuse=2.4),s.fuse!=null&&(s.fuse-=n,s.fuse<=0&&tE(s))),s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&Pe()<.7&&mi.push({x:s.x+w(-.4,.4)*s.r,y:s.y+w(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:w(.25,.5),col:s.comet?Pe()<.5?U.cyan:"#cfefff":Pe()<.5?U.org:U.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=Oe(s.cx0+Math.cos(s.oa)*s.orb*1.6,-Z,Z),s.y=Oe(s.cy0+Math.sin(s.oa)*s.orb,be+1,Ne-.5)),(s.x>Z||s.x<-Z)&&(s.vx=-s.vx),s.vy&&(s.y<be+1||s.y>Ne-.5)&&(s.vy=-s.vy));for(let s of le)if(s.type==="mine"&&!s.dead&&s.z>N.zs+2&&s.z<34&&(s.hunter||C.kind==="hunt")){let a=N.x-s.x,o=N.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}for(let s of le)if(s.jelly&&!s.dead&&s.z>N.zs+2&&s.z<80){let a=N.x-s.x,o=N.y-s.y,l=Math.hypot(a,o)||1;s.x+=a/l*n*2.4,s.y+=o/l*n*1.8}Ee&&EE(n);for(let s of Pn)if(!s.dead){for(let a of le)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"||a.type==="gbomb"||a.type==="turret"||a.type==="sentinel"||a.type==="carrier"||a.type==="cargo"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,zf(a,(s.target?3:1)*(1+.5*ft(6))*Bc.atk,s.mult||1),s.dead)break}!s.dead&&Ee&&Ee.phase!==2&&Math.abs(Ee.z-s.z)<7&&Math.hypot(Ee.x-s.x,Ee.y-s.y)<9.5&&(s.dead=!0,i0((s.target?6:1)*Bc.atk)),s.z>Re+10&&(s.dead=!0)}Pn=Pn.filter(s=>!s.dead);for(let s of le)if(!(s.dead||s.type==="core"||s.type==="lbeam"||s.type==="turret"||s.type==="sentinel"||s.type==="carrier")){if(s.z<=N.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-N.x,s.y-N.y);if(s.type==="ring")a<s.r-.5&&(Ni++,Rt+=300+Math.round((s.r-a)*120),Ct(G("\xA1ANILLO!"),s.x,s.y,0,U.yel),Et(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*ft(2)&&(Ke++,Rt+=200,Ct(G("+1 ENERG\xCDA"),s.x,s.y,0,U.grn),Et(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*ft(2)&&ZM(s);else if(s.type==="pow")a<s.r+1.3+1.5*ft(2)&&(gi<Wr&&gi++,Rt+=250,Ct("+1",s.x,s.y,0,U.grn),Et(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;N.x>o[0]+.9&&N.x<o[2]-.9&&N.y>o[1]+.6&&N.y<o[3]-.6?(Rt+=120,Et(520,.05,"triangle",.03)):Ur("una compuerta"),Ni++}else a<s.r+.65?N.roll>0?(s.dead=!0,hn(s.x,s.y,0,U.cyan,12)):Ur(s.type==="mine"?s.jelly?"una medusa":"una mina":s.type==="gbomb"?"una bomba gal\xE1ctica":s.type==="cargo"?"un contenedor":s.wreck?"unos restos de nave":s.r>4?"un cometa gigante":s.type==="fighter"?s.drone?"un dron kamikaze":"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(Rt+=40)}s.z<-Lr+2&&(s.dead=!0)}for(let s of Li){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>N.zs+4){let a=Math.max(1,(s.z-N.zs)/20);s.vx+=((N.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((N.y-s.y)/a-s.vy)*Math.min(1,n*2.2),Pe()<.8&&mi.push({x:s.x,y:s.y,z:s.z+.8,vx:w(-1,1),vy:w(-1,1),vz:6,t:0,life:w(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.kind==="shell"&&Pe()<.6&&mi.push({x:s.x,y:s.y,z:s.z+.9,vx:w(-1,1),vy:w(-1,1),vz:5,t:0,life:w(.2,.45),col:Pe()<.5?U.org:U.yel}),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=N.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-N.x,s.y-N.y)<s.r+.45&&(N.roll>0?(Ct(G("\xA1DESVIADO!"),N.x,N.y-2,0,U.cyan),Pn.push({x:s.x,y:s.y,z:N.zs+.5,vz:90,mult:2}),Et(1500,.06,"square",.03)):Ur({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"una p\xFAa del Tit\xE1n",acid:"el \xE1cido del Tit\xE1n",ion:"una esfera de iones",shell:"un proyectil de artiller\xEDa",fire:"el fuego del Tit\xE1n",zap:"una descarga el\xE9ctrica",void:"el ojo del vac\xEDo"}[s.kind]||"un disparo enemigo")))}for(let s of Li)if((s.kind==="missile"||s.kind==="ion"||s.kind==="shell")&&!s.dead){for(let a of Pn)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<(s.kind==="ion"?1.8:1.1)){a.dead=!0,--s.hp<=0&&(s.dead=!0,hn(s.x,s.y,s.z,s.kind==="ion"?U.pur:U.org,s.kind==="ion"?26:14),Rt+=s.kind==="ion"?120:60);break}}Li=Li.filter(s=>!s.dead&&s.z>-Lr+1),le=le.filter(s=>!s.dead),["rocks","mines","nebula","meteor","lasers","storm"].includes(C.kind)&&ie>=C.time&&kn(!0),(C.kind==="bombers"||C.kind==="turrets"||C.kind==="swarm")&&Ke>=C.need&&kn(!0),(C.kind==="bombers"||C.kind==="turrets")&&ie>=C.time&&Ke<C.need&&kn(!1,ue(C.kind==="bombers"?"BOMBARDEROS {0}/{1}":"TORRETAS {0}/{1}",Ke,C.need)+" \xB7 "+G("Se acab\xF3 el tiempo")),C.kind==="swarm"&&At>=C.need+25&&!le.some(s=>s.drone)&&Ke<C.need&&kn(!1,ue("DRONES {0}/{1}",Ke,C.need)+" \xB7 "+ue("Escaparon demasiados: te faltaron {0}",C.need-Ke)),C.kind==="hunt"&&Ke>=C.need&&kn(!0),C.kind==="hunt"&&ie>=C.time&&Ke<C.need&&kn(!1,ue("INTERCEPTORES {0}/{1}",Ke,C.need)+" \xB7 "+G("Se acab\xF3 el tiempo")),C.kind==="squad"&&Ke>=C.need&&kn(!0),C.kind==="squad"&&At>=C.need+20&&!le.some(s=>s.type==="fighter")&&Ke<C.need&&kn(!1,ue("CAZAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Escaparon demasiados: te faltaron {0}",C.need-Ke))}}function tE(n){n.dead=!0,hn(n.x,n.y,n.z,U.red,40),hn(n.x,n.y,n.z,U.yel,20),Hn(.15),Et(90,.4,"sawtooth",.06,40);for(let e=0;e<10;e++){let t=Math.PI*2*e/10;Nn(n.x,n.y,n.z,n.x+Math.cos(t)*9,n.y+Math.sin(t)*7,22,"orb")}Math.abs(n.z-N.zs)<8&&Math.hypot(n.x-N.x,n.y-N.y)<4&&Ur("una bomba gal\xE1ctica")}function zf(n,e,t){if(n.hp-=e,n.hp>0){Et(300,.04,"square",.02);return}if(n.dead=!0,On=On.filter(i=>i!==n),n.type==="rock"){if(n.wreck&&Pe()<.35&&le.push({type:"pow",pk:"cred",yset:1,x:n.x,y:n.y,z:n.z,r:1.2,ax:0,ay:0}),Rt+=(n.big?60:25)*t,hn(n.x,n.y,n.z,U.org,n.big?26:12),Hn(.07),n.big)for(let i=0;i<(n.mega?4:3);i++)le.push({type:"rock",yset:1,x:n.x+w(-1,1),y:n.y+w(-1,1),z:n.z,r:n.mega?1.6:1,hp:n.mega?2:1,big:!1,m:un(1),ax:0,ay:0,sx:2,sy:2,vx:w(-4,4),vy:w(-4,4)})}else if(n.type==="fighter")Na++,(!(C&&(C.kind==="bombers"||C.kind==="swarm"))||(C.kind==="bombers"?n.bomber:n.drone))&&Ke++,As+=3,n.bomber&&(Rt+=400*t),Rt+=(n.dive?300:150)*t,hn(n.x,n.y,n.z,U.mag,30),Hn(.1);else if(n.type==="carrier")Na++,As+=12,Rt+=1500*t,oi("cr",300),hn(n.x,n.y,n.z,U.org,90),hn(n.x,n.y,n.z,U.yel,50),Hn(.3),Ct(G("\xA1NAVE NODRIZA DESTRUIDA!")+" +300",n.x,n.y-6,0,U.yel);else if(n.type==="cargo"){Rt+=300*t,hn(n.x,n.y,n.z,U.yel,40),Hn(.12);for(let i=0,r=Pe()<.5?1:2;i<r;i++)le.push({type:"pow",yset:1,pk:["shield","bomb","slow","triple"][Math.floor(Pe()*4)],x:Oe(n.x+w(-3,3),-Z,Z),y:Oe(n.y+w(-2,2),be,Ne),z:n.z+i*3,r:1.2,ax:0,ay:0});Ct(G("\xA1PREMIOS!"),n.x,n.y-3,0,U.yel)}else if(n.type==="sentinel")Na++,As+=8,Rt+=800*t,hn(n.x,n.y,n.z,U.org,70),hn(n.x,n.y,n.z,U.yel,40),Hn(.25),Ct(G("\xA1CENTINELA DESTRUIDO!"),n.x,n.y-5,0,U.yel);else if(n.type==="gbomb")Rt+=100*t,hn(n.x,n.y,n.z,U.org,16),Hn(.06);else if(n.type==="turret")Na++,C.kind==="turrets"&&Ke++,As+=5,Rt+=400*t,hn(n.x,n.y,n.z,U.org,45),hn(n.x,n.y,n.z,U.yel,25),Hn(.16);else if(n.type==="core")Rt+=500,hn(n.x,n.y,n.z,U.yel,40),Hn(.15);else if(n.type==="mine"){Rt+=80*t,hn(n.x,n.y,n.z,U.red,28),Hn(.12);for(let i of le)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,zf(i,1,t))}}function Ds(n,e,t,i,r,s,a,o,l){(n.q=n.q||[]).push({d:e,a:[t,i,r,s,a,o,l]})}function $m(n,e){if(!(!n.q||!n.q.length)){for(let t of n.q)if(t.d-=e,t.d<=0){let i=t.a;Nn(i[0],i[1],i[2],i[3]==null?N.x:i[3],i[4]==null?N.y:i[4],i[5],i[6])}n.q=n.q.filter(t=>t.d>0)}}function eh(n,e,t,i,r,s,a){if(n=Oe(n,-Z,Z),e=Oe(e,be,Ne),r==null){let o=w(0,Math.PI*2),l=w(5,11);r=n+Math.cos(o)*l,s=e+Math.sin(o)*l*.6-2,a=N.zs+w(85,110)}Ds(Ee||Bf,Math.max(0,(t||1)-1),r,s,a,n,e,30,"shell")}var Bf={q:[]};function lh(n,e,t,i,r,s){let a=Math.floor(Pe()*e);for(let o=0;o<e;o++){if((o-a+e)%e<t)continue;let l=Math.PI*2*o/e;Nn(n.x,n.y,n.z-5,N.x+Math.cos(l)*(s||5),N.y+Math.sin(l)*(s||4),i,r)}}function nE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=1.9*e;for(let i=-2;i<=2;i++)Nn(n.x,n.y+2,n.z-6,N.x+i*2.6,N.y+w(-1,1),24,"acid")}else if(t===1)n.fireT=2.3*e,lh(n,14,2,w(18,26),"acid",6);else if(t===2){n.fireT=1.7*e;for(let i of[-1,1])for(let r=0;r<3;r++)Ds(n,r*.18,n.x+i*11,n.y+6,n.z-2-r*3,null,null,34,"beam")}else{n.fireT=2*e;for(let i=0;i<7;i++){let r=-Z+i*(2*Z/6);Nn(r,be-4,n.z-10,r+w(-1,1),Oe(N.y+w(-1,1),be,Ne),w(24,32),"acid")}}}function iE(n,e){if(!n.open)n.hwT=(n.hwT==null?7:n.hwT)-e,n.hwT<=0&&!n.charging&&n.phase!==2&&(n.open=1,n.ot=0,Ct(G("\xA1ARMA OCULTA!"),n.x,n.y-8,20,U.pur),Fm(1),n.roarT=ie);else if(n.ot+=e,n.open===1&&n.ot>1.3){n.open=2,n.ot=0;let t=Pe()<.5?1:-1,i=26,r=N.y;for(let s=0;s<i;s++){let a=s/(i-1),o=t*(-Z-2+(2*Z+4)*a);Ds(n,.25+s*.075,n.x,n.y,n.z-7,o,Oe(r+Math.sin(a*6)*2.5,be,Ne),42,"beam")}Ds(n,2.4,n.x,n.y,n.z-7,null,null,20,"void"),Ct(G("\xA1Dispara al ojo!"),n.x,n.y-8,20,U.yel)}else n.open===2&&n.ot>2.8?(n.open=3,n.ot=0):n.open===3&&n.ot>.8&&(n.open=0,n.hwT=n.phase===3?6:9.5);n.openA=(n.openA||0)+((n.open===1||n.open===2?1:0)-(n.openA||0))*Math.min(1,e*4)}function sE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2.4*e,n.breath=1.2;for(let i=0;i<11;i++)Ds(n,i*.09,n.x,n.y+1,n.z-6,null,null,30,"fire")}else if(t===1){n.fireT=1.8*e;let i=n.trail||[];for(let r=2;r<14;r+=2){let s=i[Math.min(i.length-1,r*5)]||[n.x,n.y,n.z];Ds(n,r*.05,s[0],s[1]-2,s[2]+4+r*2.6,N.x+w(-1.5,1.5),N.y+w(-1,1),26,"shard")}}else if(t===2)n.fireT=2.1*e,lh(n,12,2,w(20,28),"fire",6);else{n.fireT=1.6*e,n.chargeT=0;for(let i=-1;i<=1;i++)Nn(n.x,n.y,n.z-6,N.x+i*3,N.y,28,"fire")}}function rE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(n.zap=.6,t===0)n.fireT=2.2*e,lh(n,16,3,w(18,24),"zap",6.5);else if(t===1){n.fireT=2.4*e;for(let i=0;i<3;i++)eh(N.x+(i-1)*w(2.5,3.5),N.y+w(-1.5,1.5),.95+i*.25,.45,N.x+w(-6,6),be-14,N.zs+w(18,30));Ct(G("\xA1TORMENTA!"),N.x,N.y-3,0,U.cyan)}else if(t===2){n.fireT=2.6*e;for(let i=0;i<3;i++)le.push({type:"mine",yset:1,jelly:1,x:Oe(n.x+w(-6,6),-Z,Z),y:Oe(n.y+w(-2,4),be,Ne),z:n.z-6-i*4,r:1.1,hp:1,ph:w(0,6),hunter:!0})}else{n.fireT=1.7*e;for(let i=0;i<8;i++)Ds(n,i*.08,n.x+w(-5,5),n.y+6,n.z-4,N.x+w(-2,2),N.y+w(-1.5,1.5),30,"zap")}}function aE(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2*e;for(let i=0;i<8;i++){let r=i/8*Math.PI*2+n.t*.3;Ds(n,i*.13,n.x+Math.cos(r)*10,n.y-Math.sin(r)*10,n.z,null,null,40,"laser")}}else if(t===1){n.fireT=2.6*e,n.sweep=2;let i=20,r=Pe()<.5;for(let s=0;s<i;s++){let a=s/(i-1);Ds(n,.3+s*.08,n.x,n.y,n.z-5,Oe(N.x+(r?1:-1)*(a-.5)*12,-Z,Z),be+(Ne-be)*(r?a:1-a),40,"beam")}}else t===2?(n.fireT=2.2*e,eh(N.x,N.y,1,.55,n.x,n.y,n.z-5),eh(N.x+w(-4,4),N.y+w(-3,3),1.35,.5,n.x,n.y,n.z-5)):(n.fireT=2.4*e,n.shut=2.2,lh(n,12,2,22,"orb",5))}var Km=["meteor","lasers","bombers","stars","swarm","storm","gravity","turrets"],Sm=["rocks","squad","mines","cells","hunt","nebula","trench","rings"],oE=["lasers","bombs","wind","fog"],lE={lasers:"centinelas",bombs:"bombas",wind:"viento",fog:"niebla"},th=[5909130,2779722,9058858,2771594,8022570,9054826,3832458,6957610,4864634],Ef=n=>G(n.name)+(n.mix?" + "+G(lE[n.mix]):"");function cE(n){let e=Math.floor(n/10),t=n%10,i=e-1,r=Math.floor(n/5);if(t===4||t===9){let h=i*2+(t===9?1:0),f=ar[(h+2)%ar.length],c=[2,3,4,1,0][h%5];return{name:ue("{0} colosal",f),boss:f,goal:()=>G(["Derrota al Tit\xE1n","Derrota al Tit\xE1n ar\xE1cnido","Derrota a la serpiente colosal","Derrota a la medusa estelar","Derrota al ojo colosal"][c]),kind:"boss",variant:c,tint:th[h%th.length],col:U.mag,sec:r}}let s=t<4?t:t-1,a=(s+i)%8;if(a<6){let h=Km[(i*3+a)%8],f=80+5*i;if(h==="meteor")return{name:"Lluvia de meteoritos",goal:()=>ue("Sobrevive a la lluvia: {0} s",f),kind:h,time:f,col:U.org,sec:r};if(h==="lasers")return{name:"Centinelas estelares",goal:()=>ue("Esquiva la artiller\xEDa de los centinelas: {0} s",f),kind:h,time:f,col:U.red,sec:r};if(h==="bombers"){let u=6+i;return{name:"Bombarderos",goal:()=>ue("Derriba {0} bombarderos en {1} s",u,140+6*i),kind:h,need:u,time:140+6*i,col:U.yel,sec:r}}if(h==="stars"){let u=28+2*i;return{name:"Cosecha estelar",goal:()=>ue("Recoge {0} estrellas",u),kind:h,need:u,total:u+14,col:U.yel,sec:r}}if(h==="swarm"){let u=45+4*i;return{name:"Enjambre kamikaze",goal:()=>ue("Derriba {0} drones",u),kind:h,need:u,col:U.mag,sec:r}}if(h==="storm")return{name:"Tormenta magn\xE9tica",goal:()=>ue("Aguanta el viento: {0} s",f),kind:h,time:f,col:U.cyan,sec:r};if(h==="gravity"){let u=20+i;return{name:"Pozo gravitatorio",goal:()=>ue("Recoge {0} celdas junto al agujero negro",u),kind:h,need:u,total:u+10,col:U.pur,sec:r}}let c=8+i;return{name:"Estaci\xF3n artillera",goal:()=>ue("Destruye {0} torretas en {1} s",c,150+6*i),kind:"turrets",need:c,time:150+6*i,col:U.org,sec:r}}let o=Uf(Sm[(i*2+a)%8]==="rocks"?0:{rings:1,squad:2,trench:3,mines:5,cells:6,hunt:7,nebula:8}[Sm[(i*2+a)%8]]),l=1+.12*i;return Object.assign({},o,{sec:r,mix:oE[(i+a)%4],time:o.time?Math.round(o.time*l):o.time,need:o.need?Math.round(o.need*l):o.need,total:o.total?Math.round(o.total*l):o.total,len:o.len?Math.round(o.len*l):o.len})}function bm(n){let e=n?w(2.4,3.4):w(1,1.7),t=Re/Xt,i=w(-Z,Z),r=w(be,Ne),s=w(-5,5),a=-w(18,30);le.push({type:"rock",yset:1,x:i+s,y:r+a,z:Re,r:e,hp:n?4:1,big:n,hot:!0,m:un(e),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-s/t,vy:-a/t})}function jm(n,e,t){le.push({type:"gbomb",yset:1,x:Oe(n,-Z,Z),y:Oe(e,be,Ne),z:t,r:1.2,hp:2,slow:.55,fuse:null,ax:0,ay:0})}function Qm(){le.push({type:"fighter",bomber:1,pat:4,x:w(-1,1)*(Z+8),y:-w(4,8),z:Re+20,bx:w(-4,4),by:w(be+2,be+7),r:2.8,hp:10,m:null,v:7,hold:w(50,70),t:0,fireT:3,dive:0,ph:w(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0,bt:w(1.5,2.5)})}function Hf(n){for(let e=0;e<n;e++)le.push({type:"fighter",drone:1,dive:1,pat:0,x:w(-Z-4,Z+4),y:w(be-2,Ne),z:Re+e*6+w(0,10),bx:0,by:0,r:1.5,hp:1,m:null,v:Math.floor(Pe()*10),hold:40,t:0,fireT:99,ph:w(0,6),diveAt:0,ax:0,ay:0,az:0,spin:0,pitch:0})}function e0(){le.push({type:"turret",yset:1,x:w(-Z*.8,Z*.8),y:w(be+3,Ne-2),z:Re,r:2.3,hp:12,hold:w(38,60),t:0,fireT:w(1,2),ph:w(0,6),ax:0,ay:0})}function t0(){let e=w(-Z*.7,Z*.7),t=w(be+2,Ne-1),i=w(-1.4,1.4),r=w(-1,1);for(let s=0;s<5;s++)le.push({type:"pow",pk:"star",yset:1,x:Oe(e+i*s,-Z,Z),y:Oe(t+r*s+Math.sin(s)*.8,be+.5,Ne),z:Re+s*5,r:1.1,ax:0,ay:0});At+=5}function kf(){let n=Pe()<.5?-1:1;le.push({type:"sentinel",yset:1,x:n*w(4,Z-2),y:w(be-4,be+3),z:Re+25,r:4.2,hp:30,t:0,shots:0,ax:0,ay:0}),Ct(G("\xA1CENTINELA ESTELAR!"),0,be+2,60,U.org),Et(110,.5,"sawtooth",.05,70)}function hE(n){le.some(e=>e.type==="sentinel")||kf()}function uE(n){!C.mix||ie<3||(C.mixT=(C.mixT==null?3:C.mixT)-n,!(C.mixT>0)&&(C.mix==="lasers"?(C.mixT=w(14,20),hE(C.sec)):C.mix==="bombs"?(C.mixT=w(4,6),jm(w(-Z,Z),w(be+1,Ne),Re)):C.mixT=99))}function fE(n){if(!(C.kind==="storm"||C.mix==="wind")){C.windV=0;return}C.windT=(C.windT||0)-n,C.windT<=0&&(C.windT=w(4,6.5),C.windTo=(Pe()<.5?-1:1)*w(4,7+.4*(C.sec|0))),C.windV=(C.windV||0)+((C.windTo||0)-(C.windV||0))*Math.min(1,n*1.5),N.tx=Oe(N.tx+C.windV*n,-Z,Z),Pe()<.18&&mi.push({x:C.windV>0?-Z-6:Z+6,y:w(be-2,Ne+1),z:w(N.zs+2,N.zs+40),vx:C.windV*6,vy:0,vz:Xt*.5,t:0,life:1.2,col:"#9fd8ff"})}function dE(n){if(C.kind!=="gravity"&&!C.holeOn)return;let e=C.hole=C.hole||{x:0,y:(be+Ne)/2};e.x=Math.sin(ie*.25)*Z*.55,e.y=(be+Ne)/2+Math.sin(ie*.37)*(Ne-be)*.3;let t=e.x-N.x,i=e.y-N.y,r=Math.hypot(t,i)||1,s=(5+.5*(C.sec-4))/Math.max(.6,r/6);N.tx=Oe(N.tx+t/r*s*n,-Z,Z),N.ty=Oe(N.ty+i/r*s*n,be,Ne),r<1.9&&(Ur("el agujero negro"),N.tx=Oe(N.x-t/r*6,-Z,Z),N.ty=Oe(N.y-i/r*4,be,Ne));for(let a of le)if(a.type==="rock"&&a.z<70){let o=e.x-a.x,l=e.y-a.y,h=Math.hypot(o,l)||1;a.vx=(a.vx||0)+(o/h*6-l/h*4)*n,a.vy=(a.vy||0)+(l/h*6+o/h*4)*n}}function pE(n){let e=Math.max(0,(C.sec|0)-2)/2;if(n==="meteor"){if(bm(Pe()<.45),Pe()<.35&&bm(!1),ie-(C.megaT||0)>6){C.megaT=ie;let t=3.8,i=Re/Xt,r=Oe(N.x+w(-3,3),-Z,Z),s=-30;le.push({type:"rock",yset:1,mega:1,x:r,y:Oe(N.y,be,Ne)+s,z:Re,r:t,hp:8,big:!0,hot:!0,m:un(t),ax:0,ay:0,sx:1,sy:1,vx:0,vy:-s/i}),Ct(G("\xA1MEGAMETEORITO!"),r,be,40,U.org)}Pe()<.06*(1+.5*ft(3))&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.16,.3)/Vn}else if(n==="lasers")ie-(C.lasT||0)>Math.max(5,9-.3*e)&&le.filter(t=>t.type==="sentinel").length<2&&(C.lasT=ie,kf()),Pe()<.45&&le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:w(.9,1.4),hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.06&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.3,.5);else if(n==="bombers")le.filter(t=>t.bomber).length<(ie>40?3:2)&&ie-(C.bT||-9)>4&&(C.bT=ie,Qm()),ie>8&&ie-(C.lastF||0)>14&&le.filter(t=>t.type==="fighter"&&!t.bomber).length<3&&(C.lastF=ie,Ss(3,0,30,50)),Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.4,.7);else if(n==="stars"){At<C.total&&ie-(C.sT||-9)>3.2&&(C.sT=ie,t0());let t=Pe();if(t<.45){let i=w(1,2.2);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:i,hp:i>1.7?3:1,big:i>1.7,m:un(i),ax:w(0,6),ay:w(0,6),sx:1,sy:1,vx:w(-2,2),vy:w(-1,1)})}else t<.6&&le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:Pe()<.5});jt=w(.3,.5)/Vn,At>=C.total&&!le.some(i=>i.pk==="star")&&kn(Ke>=C.need,Ke>=C.need?"":ue("ESTRELLAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} estrellas",C.need-Ke))}else if(n==="swarm"){if(At<C.need+25&&le.filter(t=>t.drone).length<14){let t=4+Math.floor(Pe()*4);Hf(t),At+=t}Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(1.1,1.8)/Vn}else if(n==="storm"){let t=w(.9,1.6);if(le.push({type:"rock",yset:1,hot:Pe()<.3,x:w(-Z-6,Z+6),y:w(be,Ne),z:Re,r:t,hp:1,m:un(t),ax:w(0,6),ay:w(0,6),sx:2,sy:2,vx:(C.windV||0)*.8,vy:0}),ie-(C.zT||0)>5.5){C.zT=ie;let i=Pe()<.5?N.x:w(-Z,Z),r=Pe()<.5?N.y:w(be,Ne);eh(i,r,1,.4,i+w(-4,4),be-16,N.zs+w(25,45))}Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.2,.35)/Vn}else if(n==="gravity"){let t=C.hole||{x:0,y:-8};if(At<C.total&&ie-(C.lastCell||0)>1.9){C.lastCell=ie,At++;let r=w(0,6.28),s=w(3.2,6);le.push({type:"cell",yset:1,x:Oe(t.x+Math.cos(r)*s,-Z,Z),y:Oe(t.y+Math.sin(r)*s*.7,be+.5,Ne),z:Re,r:1,ax:0,ay:0})}let i=w(.9,1.5);le.push({type:"rock",yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:i,hp:1,m:un(i),ax:0,ay:0,sx:2,sy:2,vx:0,vy:0}),jt=w(.3,.5)/Vn,At>=C.total&&!le.some(r=>r.type==="cell")&&kn(Ke>=C.need,Ke>=C.need?"":ue("CELDAS {0}/{1}",Ke,C.need)+" \xB7 "+ue("Te faltaron {0} celdas de energ\xEDa",C.need-Ke))}else n==="turrets"&&(le.filter(t=>t.type==="turret").length<(ie>50?3:2)&&ie-(C.tT||-9)>5&&(C.tT=ie,e0()),ie>10&&ie-(C.lastF||0)>16&&!le.some(t=>t.type==="fighter")&&(C.lastF=ie,Ss(3,1,30,50)),Pe()<.3&&le.push({type:"rock",x:w(-Z,Z),y:w(-xn,xn),z:Re,r:1,hp:1,m:un(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Pe()<.05&&le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0}),jt=w(.4,.7))}var mE=["rocks","squad","comets","mines","graveyard","bombers","sentinel","drones","giantcomet","jellies","turrets","hole","carrier"],gE={rocks:1,squad:1,comets:2,mines:2,graveyard:2,bombers:3,sentinel:3,drones:4,giantcomet:4,jellies:5,turrets:6,hole:6,carrier:7},yE={rocks:"Asteroides",squad:"Escuadrones",comets:"Cometas",mines:"Minas cazadoras",graveyard:"Cementerio de naves",bombers:"Bombarderos",sentinel:"Centinela estelar",drones:"Drones kamikaze",giantcomet:"Cometa gigante",jellies:"Medusas",turrets:"Torretas",hole:"Agujero negro errante",carrier:"Nave nodriza",stars:"Lluvia de estrellas",cargo:"Contenedor de carga"};function xE(){return{free:!0,kind:"free",lv:1,lt:0,sec:0,name:"Modo libre",goal:()=>G("Aguanta todo lo que puedas"),time:1e9,col:U.grn,scene:["rocks","squad"],tm:{}}}function vE(n,e){if(n%4===3)return["cargo","rocks","squad"];let t=mE.filter(s=>gE[s]<=n),i=Math.min(t.length,Pe()<.5?3:4),r=null;for(let s=0;s<40;s++){let a=t.slice().sort(()=>Pe()-.5).slice(0,i),o=a.filter(l=>e.includes(l)).length;if(!(a.includes("hole")&&a.includes("giantcomet"))&&(r=a,o<=Math.max(0,i-2)))break}return r}function _E(n){let e=(n/5-1)%5,t=[0,1,2,3,4][e],i=ar[(n/5-1)%ar.length];C.tint=th[n/5%th.length],C.bossName=i,C.bossT=ie,C.titanLv=n;let r=Math.round(520*as);Ee={variant:t,x:0,y:-2,z:105,hp:r,max:r,phase:1,t:0,cores:[],fireT:2.5},C.bannerT=ie+3,C.sceneTxt=ue("\xA1TIT\xC1N {0}!",i),Et(80,.8,"sawtooth",.07,40)}var n0=.016;function ME(n){n0=n,Ee||(C.lt+=n);let e=1+Math.floor(C.lt/20);if(e!==C.lv){if(C.lv=e,C.sec=Math.floor(e/2),Xt=Math.min(60,34*(1+.03*e)),as*=1.04,C.bannerT=ie+2.6,C.tm={},C.holeOn=!1,C.hole=null,Et(660,.2,"square",.05,990),e%5===0&&C.titanLv!==e){_E(e);return}C.scene=vE(e,C.scene||[]),C.sceneTxt=C.scene.map(t=>G(yE[t])).join(" \xB7 ")}if(Ee){ie-C.bossT>90?(Ct(G("El Tit\xE1n se retira"),Ee.x,Ee.y-6,30,U.gry),Ee=null):Dn("rocks",w(2.2,3.2),()=>Sf());return}for(let t of C.scene)Tm[t]&&Tm[t]();Dn("pow",w(5,8),()=>le.push({type:"pow",yset:1,x:w(-Z*.8,Z*.8),y:w(be+1,Ne-.5),z:Re,r:1.2,ax:0,ay:0})),C.holeOn=C.scene.includes("hole")}function Dn(n,e,t){C.tm[n]=(C.tm[n]==null?.5:C.tm[n])-n0,C.tm[n]<=0&&(C.tm[n]=e,t())}var rs=n=>le.reduce((e,t)=>e+(!t.dead&&n(t)?1:0),0);function Sf(){let n=Pe()<.2,e=n?w(2,2.7):w(.9,1.5),t=Pe()<.5,i=Re/Xt,r=t?w(-12,12):0,s=t?-w(10,20):0;le.push({type:"rock",yset:1,x:w(-Z,Z)+r,y:w(be,Ne)+s,z:Re,r:e,hp:n?3:1,big:n,hot:t&&Pe()<.5,m:un(e),ax:w(0,6),ay:w(0,6),sx:w(-3,3),sy:w(-3,3),vx:-r/i,vy:-s/i})}var Tm={rocks:()=>Dn("rocks",w(.7,1.1),Sf),squad:()=>Dn("squad",9,()=>{rs(n=>n.sq)||jM(3+Math.min(2,C.lv>>3))}),comets:()=>Dn("comets",w(1.1,1.6),()=>{let n=Pe()<.5?1:-1,e=Re/Xt,t=n*w(16,24),i=-w(6,16);le.push({type:"rock",comet:!0,yset:1,hot:!0,x:w(-Z,Z)+t,y:w(be,Ne)+i,z:Re,r:w(.9,1.4),hp:1,m:un(1.2),ax:0,ay:0,sx:4,sy:3,vx:-t/e*1.1,vy:-i/e})}),mines:()=>Dn("mines",1.7,()=>{rs(n=>n.type==="mine")<5&&le.push({type:"mine",yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.1,hp:1,ph:w(0,6),hunter:!0})}),graveyard:()=>Dn("graveyard",w(.8,1.2),()=>{if(rs(n=>n.wreck)<8){let n=w(1.3,2.2);le.push({type:"rock",wreck:1,yset:1,x:w(-Z,Z),y:w(be,Ne),z:Re,r:n,hp:2,m:null,ax:w(0,6),ay:w(0,6),sx:w(-.8,.8),sy:w(-.8,.8),vx:w(-1,1),vy:w(-.5,.5)})}}),bombers:()=>Dn("bombers",10,()=>{rs(n=>n.bomber)||Qm()}),sentinel:()=>Dn("sentinel",13,()=>{rs(n=>n.type==="sentinel")||kf()}),drones:()=>Dn("drones",7,()=>{rs(n=>n.drone)<3&&Hf(4)}),giantcomet:()=>Dn("giantcomet",7,()=>{let n=Pe()<.5?1:-1,e=Re/Xt*1.3,t=n*w(20,26),i=-w(10,16),r=Oe(N.x+w(-3,3),-Z,Z);le.push({type:"rock",comet:!0,big:!0,yset:1,hot:!0,x:r+t,y:Oe(N.y,be,Ne)+i,z:Re,r:4.5,hp:12,slow:.75,m:un(4.5),ax:0,ay:0,sx:1.5,sy:1,vx:-t/e,vy:-i/e}),Ct(G("\xA1COMETA GIGANTE!"),r,be+3,60,U.cyan)}),jellies:()=>Dn("jellies",2,()=>{rs(n=>n.jelly)<5&&le.push({type:"mine",jelly:1,yset:1,x:w(-Z,Z),y:w(be+1,Ne-.5),z:Re,r:1.2,hp:2,ph:w(0,6),hunter:!0,slow:.55})}),turrets:()=>Dn("turrets",9,()=>{rs(n=>n.type==="turret")<2&&e0()}),hole:()=>{},carrier:()=>Dn("carrier",25,()=>{if(!rs(n=>n.type==="carrier")){let n=Pe()<.5?-1:1;le.push({type:"carrier",yset:1,x:n*(Z+30),y:be+1,z:95,vx:-n*3.2,r:7,hp:Math.round(60*as),t:0,dT:2,ax:0,ay:0}),Ct(G("\xA1NAVE NODRIZA!"),0,be+2,60,U.org)}}),stars:()=>{Dn("stars",2.4,()=>t0()),Dn("rocks",w(2,3),Sf)},cargo:()=>Dn("cargo",14,()=>{if(!rs(n=>n.type==="cargo")){let n=w(-Z*.6,Z*.6),e=w(be+3,Ne-2);le.push({type:"cargo",yset:1,x:n,y:e,z:Re,r:2.6,hp:15,slow:.45,ax:0,ay:0,sx:.3,sy:.2}),Ct(G("\xA1CONTENEDOR DE CARGA!"),n,e-4,60,U.yel),Ss(2,0,30,45)}})};function EE(n){let e=Ee;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let i=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,Et(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,i=e.ct<1.3?N.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(i-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}e.variant===2?(e.x=Math.sin(e.t*.75)*12,e.y=-7+Math.sin(e.t*1.1)*5.5):(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2),e.variant||SE(n),$m(e,n);for(let i of["breath","zap","shut","sweep"])e[i]>0&&(e[i]-=n);e.variant===2&&((e.trail=e.trail||[]).unshift([e.x,e.y,e.z]),e.trail.length>100&&(e.trail.length=100)),e.variant===1&&iE(e,n);let t=1/(1+.035*(C.sec|0))*(e.phase===3?.75:1);if(e.fireT-=n,e.fireT<=0&&!(e.variant===1&&e.open)){if(ie-(e.roarT==null?-9:e.roarT)>2.4&&(e.roarT=ie,Fm(e.variant)),e.phase===2){e.fireT=1.2;for(let i of le)i.type==="core"&&Nn(i.x,i.y,i.z,N.x,N.y,w(28,40),["spore","acid","fire","zap","beam"][e.variant])}else if(e.variant===1)nE(e,t);else if(e.variant===2)sE(e,t);else if(e.variant===3)rE(e,t);else if(e.variant===4)aE(e,t);else if(e.phase===1){e.fireT=1.8;let i=6,r=w(17,27);for(let s=0;s<i;s++){let a=Math.PI*2*s/i+e.t;Nn(e.x,e.y,e.z-4,N.x+Math.cos(a)*4,N.y+Math.sin(a)*2,r+s,"spore")}Nn(e.x,e.y,e.z-4,N.x,N.y,r+8,"spore")}else{e.fireT=.9;for(let i=0;i<7;i++){let r=Math.PI*2*i/7+e.t*2;Nn(e.x,e.y,e.z-4,N.x+Math.cos(r)*6,N.y+Math.sin(r)*2,w(20,32),"spore")}}Et(180,.2,"sawtooth",.04,90)}e.phase===2&&!le.some(i=>i.type==="core")&&(e.phase=3,Ct(G("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,U.yel),Et(400,.4,"square",.05,900))}function SE(n){let e=Ee;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+Pe()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,h=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-N.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=N.x,t.ty=N.y,t.tz=N.zs,Et(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),d=u*u*(3-2*u);h+=(t.tx-h)*d,f+=(t.ty-f)*d,c+=(t.tz-c)*d,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);h+=(t.tx-h)*u,f+=(t.ty-f)*u,c+=(t.tz-c)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+Pe()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let d=u/17,m=a+r*6,v=o+s*6+2,g=(l+c)/2+3,p=1-d;t.pts.push([p*p*a+2*p*d*m+d*d*h,p*p*o+2*p*d*v+d*d*f,p*p*l+2*p*d*g+d*d*c])}if(me===Lt)for(let u=11;u<18;u++){let d=t.pts[u];if(Math.abs(d[2]-N.zs)<1.8&&Math.hypot(d[0]-N.x,d[1]-N.y)<1.1+(1.1-u*.048)){Ur("un tent\xE1culo");break}}}}function i0(n){let e=Ee;if(e.phase!==2){if(e.variant===4&&e.shut>0){Pe()<.06&&Ct(G("\xA1BLINDADO!"),e.x,e.y-7,20,U.gry);return}if(e.variant===1&&e.open===2&&(n*=2.5,Pe()<.05&&Ct(G("\xA1PUNTO D\xC9BIL!"),e.x,e.y-7,20,U.yel)),e.hp-=n,Rt+=10*n,Pe()<.3&&hn(e.x+w(-4,4),e.y+w(-4,4),e.z-5,U.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,Ct(G("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,U.yel),Et(260,.4,"square",.05,700),On=On.filter(t=>t!==e);for(let t=0;t<3;t++)le.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:un(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(hn(e.x,e.y,e.z,U.grn,90),hn(e.x,e.y,e.z,U.yel,60),Hn(.3),Rt+=3e3,Ee=null,ni?(oi("cr",1500),As+=100,Ct(G("\xA1TIT\xC1N DERROTADO!")+" +1.500",0,-8,20,U.yel),C.bannerT=ie+2.5,C.sceneTxt=G("\xA1TIT\xC1N DERROTADO!")):kn(!0))}}function bE(){if(Oi>0||ft(15)>0){let t=y*8,i=ye-y*21,r=Oi>0;I.save(),I.globalAlpha=r?.95:.35,I.fillStyle="rgba(255,77,94,.25)",I.strokeStyle=U.red,I.lineWidth=2*sn,I.beginPath(),I.arc(t,i,y*4.6,0,7),I.fill(),I.stroke(),I.restore(),q("\u{1F4A3}",t,i,y*4.4,"#fff","center","bold",r?1:.4),(Oi>1||!r)&&q(r?"x"+Oi:Math.ceil([0,90,70,50][ft(15)]-zo)+"s",t+y*4.5,i-y*3.8,y*2.6,r?U.yel:U.gry)}{let t=y*15;ka>0&&(q(ue("C\xC1MARA LENTA {0} s",Math.ceil(ka)),y*3,t,y*2.8,U.pur,"left"),t+=y*4),Hr>0&&q(ue("TRIPLE DISPARO {0} s",Math.ceil(Hr)),y*3,t,y*2.8,U.cyan,"left")}if(C&&C.bannerT&&ie<C.bannerT&&me===Lt&&C.free)Gr(ue("NIVEL {0}",C.lv),E/2,ye*.3,y*8,U.yel),q(C.sceneTxt||"",E/2,ye*.3+y*8,y*3.2,Ee?U.mag:U.cyan,"center","bold",1,E*.92);else if(C&&C.bannerT&&ie<C.bannerT&&me===Lt){let t=Math.min(1,(C.bannerT-ie)*2);Gr(ue("OLEADA {0}/3",(C.wave||0)+1),E/2,ye*.3,y*8,U.yel),q(G("\xA1Respira! Premios a la vista"),E/2,ye*.3+y*8,y*3.4,U.grn,"center","bold",t)}for(let t=0;t<Wr;t++){I.strokeStyle=t<gi?U.cyan:"#334",I.fillStyle=t<gi?"rgba(34,240,255,.25)":"transparent",I.lineWidth=2*sn;let i=Math.min(y*5.6,y*26/Wr),r=y*5+t*i,s=y*7;I.beginPath(),I.moveTo(r,s-y*2.4),I.lineTo(r+y*2.2,s-y*1.4),I.lineTo(r+y*1.8,s+y*1.4),I.lineTo(r,s+y*2.6),I.lineTo(r-y*1.8,s+y*1.4),I.lineTo(r-y*2.2,s-y*1.4),I.closePath(),I.fill(),I.stroke()}q(ln(Math.round(Rt)),E-y*15,y*7,y*5,"#fff","right"),I.strokeStyle="#fff",I.lineWidth=2*sn,I.beginPath(),I.arc(E-y*7,y*7,y*4,0,7),I.stroke(),I.fillStyle="#fff",I.fillRect(E-y*8.4,y*5.2,y*.9,y*3.6),I.fillRect(E-y*6.5,y*5.2,y*.9,y*3.6);let n="",e=0;if(C.free&&Ee)n=ue("TIT\xC1N {0}",C.bossName),e=Ee.hp/Ee.max;else if(C.free)n=ue("LIBRE \xB7 NIVEL {0} \xB7 {1}",C.lv,Math.floor(ie)+" s"),e=C.lt%20/20;else if(C.kind==="meteor"||C.kind==="lasers"||C.kind==="storm")n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time;else if(C.kind==="stars")n=ue("ESTRELLAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="bombers")n=ue("BOMBARDEROS {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need;else if(C.kind==="turrets")n=ue("TORRETAS {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need;else if(C.kind==="swarm")n=ue("DRONES {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="gravity")n=ue("CELDAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="rocks")n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time;else if(C.kind==="rings")n=ue("ANILLOS {0}/{1}",Ni,C.need),e=Ni/C.need;else if(C.kind==="squad")n=ue("CAZAS {0}/{1}",Ke,C.need),e=Ke/C.need;else if(C.kind==="trench"){let t=Math.round(Ni/C.len*100);n=ue("TRINCHERA {0} %",t),e=Ni/C.len}else C.kind==="boss"?(n=C.boss,e=Ee?Ee.hp/Ee.max:0):C.kind==="mines"||C.kind==="nebula"?(n=ue("BALIZA {0} s",Math.max(0,Math.ceil(C.time-ie))),e=ie/C.time):C.kind==="cells"?(n=ue("CELDAS {0}/{1}",Ke,C.need),e=Ke/C.need):C.kind==="hunt"&&(n=ue("INTERCEPTORES {0}/{1} \xB7 {2} s",Ke,C.need,Math.max(0,Math.ceil(C.time-ie))),e=Ke/C.need);q(n,E/2,y*5,y*3.6,C.col,"center","bold",1,E*.36),Math.abs(C.windV||0)>1&&q(C.windV>0?G("VIENTO")+" \u25B6\u25B6":"\u25C0\u25C0 "+G("VIENTO"),E/2,y*12.5,y*3,"#9fd8ff","center","bold",.6+.4*Math.sin(ie*6)),I.fillStyle="rgba(255,255,255,.12)",I.fillRect(E*.3,y*8,E*.4,y*1.2),I.fillStyle=C.col,I.fillRect(E*.3,y*8,E*.4*Oe(e,0,1),y*1.2),I.globalAlpha=N.rollCd>0?.3:.9,I.strokeStyle=U.cyan,I.lineWidth=2*sn,I.beginPath(),I.arc(y*8,ye-y*9,y*4.2,0,7),I.stroke(),q("\u27F2",y*8,ye-y*9,y*5,U.cyan),I.globalAlpha=1}function TE(){I.save(),I.shadowColor=U.cyan,I.shadowBlur=y*4,q(G("HORIZONTE"),E/2,ye*.075,y*11,"#E9FDFF"),I.restore(),q("E S Q U I V A",E/2,ye*.075+y*9,y*3.6,U.yel),q(G("AVENTURA 3D"),E/2,ye*.075+y*15,y*3.4,U.mag),q(`\u25C6 ${ln($i("cr"))}`,y*5,y*6,y*3.4,"#FFD23A","left"),ls&&q(G("MODO ADMINISTRADOR \xB7 todos los niveles abiertos"),E/2,ye*.075+y*22,y*2.8,U.org,"center","bold",1,E*.9);let n=ye*.36,e=y*13.4,t=y*11.6;{let s=qm(),a=Ba/5-1;Yi=Oe(Yi,0,a);let o=Yi,l=Vr(o*5),h=!_f(o*5);q(ue("NIVELES {0}-{1} \xB7 {2}",o*5+1,o*5+5,Xm(Vr(o*5))),E/2,ye*.335,y*3.1,h?U.yel:U.gry,"center","bold",1,E*.7),Yi>0&&(q("\u25C0",y*6,ye*.335,y*5,"#fff"),Zt.push({id:"secprev",x:0,y:ye*.335-y*5,w:y*14,h:y*10})),Yi<a&&(q("\u25B6",E-y*6,ye*.335,y*5,"#fff"),Zt.push({id:"secnext",x:E-y*14,y:ye*.335-y*5,w:y*14,h:y*10}));for(let f=0;f<5;f++){let c=Yi*5+f,u=n+f*e,d=Uf(c),m=E*.08,v=E*.84,g=!oh(c),p=!(!g||!_f(c));I.save(),I.globalAlpha=g?.35:1,I.strokeStyle=d.col,I.lineWidth=2*sn,I.shadowColor=d.col,I.shadowBlur=y*1.5,I.fillStyle="rgba(6,10,26,.72)",I.beginPath(),I.roundRect(m,u,v,t,y*3),I.fill(),I.stroke(),I.restore(),q(String(c+1),m+y*6.5,u+t/2,y*(c+1>99?4:5.5),d.col,"center","bold",g?.4:1),q(g?"\u{1F512} "+Ef(d):Ef(d),m+y*13,u+t*.36,y*3.6,"#fff","left","bold",g?.5:1,v*.55),q(p?ue("Supera el nivel {0} para desbloquearlo",c):d.goal(),m+y*13,u+t*.7,y*2.6,p?U.yel:U.gry,"left","normal",g?.75:1,v*.62);let _=ti.stars[c]||0;for(let x=0;x<3;x++)q("\u2605",m+v-y*14+x*y*4.4,u+t*.36,y*3.8,x<_?U.yel:"#333");ti.best[c]&&q(ue("R\xC9CORD {0}",ln(ti.best[c])),m+v-y*3,u+t*.72,y*2.5,U.gry,"right","normal"),g||Zt.push({id:"lv"+c,x:m,y:u,w:v,h:t})}if(h){let f=E*.1,c=E*.8,u=n+e*1.1,d=e*2.9;I.save(),I.strokeStyle=U.yel,I.lineWidth=2.5*sn,I.shadowColor=U.yel,I.shadowBlur=y*3,I.fillStyle="rgba(8,10,24,.94)",I.beginPath(),I.roundRect(f,u,c,d,y*3),I.fill(),I.stroke(),I.restore(),q(ue("\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}",qf(l),l*10+1,l*10+10),E/2,u+y*6,y*3.4,U.yel,"center","bold",1,c*.92);let m=$i("crys")>=$c;Qt(ue("DESBLOQUEAR \xB7 {0} \u25C7",$c),E/2,u+y*15,c*.86,y*8.5,m?U.cyan:"#556","buysec"),q(ue("Tienes {0} cristales",ln($i("crys"))),E/2,u+y*22,y*2.6,m?U.grn:U.gry,"center","normal"),Qt(ue("PASE GAL\xC1CTICO \xB7 {0}",Ha),E/2,u+y*30,c*.86,y*8.5,U.mag,"pass3"),q(Jo>0?G("Disponible pr\xF3ximamente en Google Play"):G("Abre los 90 niveles de una vez"),E/2,u+y*37,y*2.6,Jo>0?U.yel:U.gry,"center","normal",1,c*.9)}}let i=n+5*e+y*2;q(ue("Comodidad (c\xE1mara fija): {0}",G(zr?"S\xCD":"NO")),E/2,i,y*3,U.gry,"center","normal"),Zt.push({id:"comfort",x:E*.1,y:i-y*3,w:E*.8,h:y*6}),i+=y*4.4,q(ue("Pilotas: {0} \xB7 nivel {1}",G(bn[pe.p.shipSel].name),pe.p.ships[pe.p.shipSel].lv),E/2,i,y*2.6,U.gry,"center","normal",.9);let r=Math.min(ye-y*9,i+y*11);Oa("TALLER",E*.28,r,U.org,"taller",E*.4),Oa("VOLVER",E*.72,r,U.pur,"back",E*.4)}function wE(){I.globalAlpha=.55,I.fillStyle="#000",I.fillRect(0,ye*.27,E,ye*.36),I.globalAlpha=1,ni?Gr(G("MODO LIBRE"),E/2,ye*.33,y*8,U.grn):(Gr(ue("NIVEL {0}",on+1),E/2,ye*.33,y*8,C.col),q(ue("SECTOR {0} \xB7 {1}",qf(Vr(on)),Xm(Vr(on))),E/2,ye*.295,y*2.8,U.gry)),q(Ef(C),E/2,ye*.4,y*4.6,"#fff","center","bold",1,E*.92),q(C.goal(),E/2,ye*.45,y*3.6,U.yel);let n=ye*.5;for(let e of Ls(G("Arrastra: lados y altura \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),E*.86,y*2.8))q(e,E/2,n,y*2.8,U.gry,"center","normal"),n+=y*3.8;for(let e of Ls(G("Ordenador: flechas (lados y altura) \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),E*.86,y*2.6))q(e,E/2,n,y*2.6,U.gry,"center","normal",.7),n+=y*3.6}function AE(){if(I.globalAlpha=.6,I.fillStyle="#000",I.fillRect(0,0,E,ye),I.globalAlpha=1,ni){Gr(G("PARTIDA TERMINADA"),E/2,ye*.22,y*7,U.cyan),q(ue("Nivel {0} \xB7 {1} s",C.lv,Math.floor(ie)),E/2,ye*.285,y*3.6,U.yel),q(`${ln(Math.round(Rt))} ${G("puntos")}`,E/2,ye*.35,y*5,"#fff"),q(Qc?G("\xA1NUEVO R\xC9CORD!"):ue("R\xE9cord: {0}",ln(Vc)),E/2,ye*.395,y*3.4,Qc?U.yel:U.gry);let t=ye*.435;Di&&(q(ue("+{0} cr\xE9ditos",ln(Di*10)),E/2,t,y*3.2,"#FFD23A"),t+=y*4.6),Fr&&(q(Fr,E/2,t,y*3.4,U.cyan,"center","bold",1,E*.9),t+=y*4.6),Or&&(q(Or,E/2,t,y*3.2,U.grn,"center","bold",1,E*.9),t+=y*4.6),wm(t,[["OTRA VEZ",U.cyan,"freeagain"],["TALLER",U.org,"taller"],["MEN\xDA",U.pur,"menu"]]);return}if(Gr(G(Ai?"NIVEL SUPERADO":"NIVEL FALLIDO"),E/2,ye*.22,y*7,Ai?U.grn:U.red),!Ai&&Mf){let t=Mf.split(" \xB7 ");q(t[0],E/2,ye*.285,y*3.8,U.yel,"center","bold",1,E*.9),t[1]&&q(t[1],E/2,ye*.325,y*3,"#fff","center","normal",1,E*.9)}if(Ai)for(let t=0;t<3;t++)q("\u2605",E/2+(t-1)*y*13,ye*.3,y*11,t<Math.max(1,gi)?U.yel:"#333");q(`${ln(Math.round(Rt))} ${G("puntos")}`,E/2,ye*.39,y*5,"#fff"),Di&&q(ue("+{0} cr\xE9ditos",ln(Di*10))+(Zi.nuc?ue(" \xB7 +{0} n\xFAcleos",Zi.nuc):"")+(Zi.frag?ue(" \xB7 +{0} fragmentos",Zi.frag):"")+(Zi.lic?ue(" \xB7 +{0} licencia de vuelo",Zi.lic):""),E/2,ye*.43,y*3.2,"#FFD23A","center","bold",1,E*.94);let n=Di?ye*.43+y*4.6:ye*.43;Fr&&(q(Fr,E/2,n,y*3.4,U.cyan,"center","bold",1,E*.9),n+=y*4.6),Or&&(q(Or,E/2,n,y*3.1,U.grn,"center","bold",1,E*.9),n+=y*4.6);let e=[];Ai&&on+1<Ba&&oh(on+1)?e.push(["SIGUIENTE",U.grn,"next"]):Ai&&on+1<Ba&&(n+=y*2,q(ue("Desbloquea el sector {0}",qf(Vr(on+1))),E/2,n,y*3.2,U.yel),n+=y*4.4,q(ue("{0} cristales o Pase Gal\xE1ctico ({1})",$c,Ha),E/2,n,y*2.6,U.gry,"center","normal"),n+=y*3.6,e.push(["VER SECTOR",U.yel,"gosector"])),Ai||e.push(["REINTENTAR",U.cyan,"retry"]),e.push(["TALLER",U.org,"taller"],["MEN\xDA",U.pur,"menu"]),wm(n,e)}function wm(n,e){let t=y*11.5,i=e.length,r=Math.max(ye*.52,n+t/2+y*2.5),s=y*15,a=ye-y*4-t/2-r;i>1&&(i-1)*s>a&&(s=Math.max(t+y*1.5,a/(i-1)));for(let[o,l,h]of e)Oa(o,E/2,r,l,h),r+=s}function RE(){I.globalAlpha=.6,I.fillStyle="#000",I.fillRect(0,0,E,ye),I.globalAlpha=1,Gr(G("PAUSA"),E/2,ye*.3,y*9,U.cyan),Oa("CONTINUAR",E/2,ye*.45,U.grn,"resume"),Oa("TALLER",E/2,ye*.45+y*15,U.org,"taller"),Oa("MEN\xDA",E/2,ye*.45+y*30,U.pur,"menu")}var Pt=window.EsquivaAndroid||null,Ya=window.parent!==window;if(Pt)try{yi=Pt.getLang()|0,document.documentElement.lang=["es","en","zh"][yi]}catch{}var Va=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Gf=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],bf=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],lr=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],bn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],s0=["Ataque","Escudo","Velocidad","Casco"],Tf=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],CE=[10,20,35,50],PE=[0,6,14,30],IE=[0,3e3,9e3,22e3],Vf=["MORRO","ALAS","MOTORES","CA\xD1ONES"],Rs=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],Wa=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],Yo=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],wf=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],LE=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y cr\xE9ditos","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],r0=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],DE=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],NE=[1,2,3.2],a0=(n,e)=>Math.round(DE[n]*NE[Math.min(2,e)]/5)*5,o0=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],ch=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],pe={p:null};function OE(){return bn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function UE(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==bn.length)&&(n.ships=OE());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=Oe(n.paint,0,Wa.length-1),n.trail=Oe(n.trail,0,Yo.length-1),n.shipSel=Oe(n.shipSel,0,bn.length-1),n.ships[n.shipSel].own||(n.shipSel=0);for(let e of n.ships)e.paint=Oe(e.paint==null?n.paint:+e.paint||0,0,Wa.length-1),e.trail=Oe(e.trail==null?n.trail:+e.trail||0,0,Yo.length-1);return n.paint=n.ships[n.shipSel].paint,n.trail=n.ships[n.shipSel].trail,n}function Wf(){try{ls=Pt&&Pt.isAdmin?!!Pt.isAdmin():!!Wn.get("admin_ok",!1)}catch{ls=!1}let n=null;if(Pt)try{n=JSON.parse(Pt.getProg())}catch{}return n||(n=Wn.get("prog",{})),pe.p=UE(n),pe.p}function fn(){let n=pe.p,e=el(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:Wa[n.paint][1]||0},n.hull=bn[n.shipSel].hull,Pt)try{Pt.setProg(JSON.stringify(n))}catch{}else{let t=Wn.get("prog",{});Wn.set("prog",Object.assign(t,n))}}var $i=n=>n==="cr"?pe.p.scrap*10:pe.p[n]|0;function oi(n,e){n==="cr"?pe.p.scrap=Math.max(0,pe.p.scrap+Math.round(e/10)):pe.p[n]=Math.max(0,(pe.p[n]|0)+e)}var Af=n=>Object.keys(n).every(e=>$i(e)>=n[e]);function Qo(n){if(!Af(n))return!1;for(let e in n)oi(e,-n[e]);return!0}var ln=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,yi===0?".":",");function FE(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${ln(n[e])} ${G(Va.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var hf=n=>Math.round(50+8*Math.pow(n,1.3));function Ps(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=hf(e);)t-=hf(e),e++;return{lv:e,into:t,need:e<100?hf(e):0,name:Gf[Math.min(10,Math.floor(e/10))]}}var Fr="";function Xr(n){let e=Ps(pe.p.xp).lv;pe.p.xp+=Math.max(0,Math.round(n));let t=Ps(pe.p.xp).lv;return t>e&&(pe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(pe.p.crys+=2,pe.p.plan+=1),Fr=ue("\xA1RANGO {0}! \xB7 {1}",t,G(Ps(pe.p.xp).name))),t>e}function el(n,e){let t=bn[n],i=pe.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,h)=>l+t.gr[h]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,h)=>{let f=(Rs[h][l]||{}).m;f&&f.forEach((c,u)=>o[u]+=c)}),{tier:s,lv:r,v:a.map((l,h)=>Math.round(l*o[h]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function Xf(n){let e=pe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=CE[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:IE[t],frag:PE[t]}}}return{evolve:!1,cost:{cr:Math.round((220+60*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/3)}}}function zE(n){let e=Xf(n);if(!e||!Qo(e.cost))return!1;let t=pe.p.ships[n];return e.evolve?(t.evo++,Xr(80)):(t.lv++,Xr(15)),fn(),!0}function BE(n){let e=bn[n],t=Ps(pe.p.xp).lv;return pe.p.ships[n].own||t<e.rank||!Qo({plan:e.plans})?!1:(pe.p.ships[n].own=1,fn(),!0)}function Rf(n,e){let t=Rs[n][e];return e===0||Ps(pe.p.xp).lv>=(t.rank||0)||(pe.p.partsOwned[n]||[]).includes(e)}var l0=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},HE=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},c0=()=>pe.p.lastChestDay!==l0(),Zo=()=>(c0()?1:0)+(pe.p.artPend|0);function nh(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var Am={cr:[150,300,600,1200,2500,5e3],nuc:[1,1,2,4,7,12],frag:[0,1,2,3,6,10],crys:[0,0,0,1,3,6],plan:[0,0,0,1,1,2],caps:[0,0,1,1,2,3]};function kE(){if(!Zo())return null;let n=pe.p.chestStreak;c0()?(pe.p.chestStreak=pe.p.lastChestDay===HE()?pe.p.chestStreak+1:1,n=pe.p.chestStreak,pe.p.lastChestDay=l0()):pe.p.artPend--;let e=nh(Ps(pe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in Am){let o=Am[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;oi(a,l),s[a]=l}}return typeof pe.p.cores=="number"&&(pe.p.cores=Math.min(9,pe.p.cores+1)),pe.p.artSeen=!0,Xr(20),fn(),{rar:r,got:s}}function GE(){let n=null,e=0;for(;Zo()&&e<50;){let t=kE();if(!t)break;e++,n||(n={rar:t.rar,got:{}}),n.rar=Math.max(n.rar,t.rar);for(let i in t.got)n.got[i]=(n.got[i]||0)+t.got[i]}return n&&(n.n=e),n}function VE(){if(!Qo({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(Rs.forEach((i,r)=>i.forEach((s,a)=>{Rf(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(pe.p.partsOwned[i]=pe.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);oi(t,i),e={k:t,n:i}}return Xr(5),fn(),e}var WE=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],Rm=[null,11824127,16756768,4181920,16726862],Cm=[null,2757712,9067038,2906746,3811886];function XE(n,e,t){t=t|0;let i=Object.assign({},WE[n]);Rm[t]&&(i.glow=Rm[t],i.body=new Ge(i.body).lerp(new Ge(Cm[t]),.55).getHex(),i.body2=new Ge(i.body2).lerp(new Ge(Cm[t]),.35).getHex());let r=e!=null?new Ge(e).lerp(new Ge(i.body),.35):new Ge(i.body);return{body:new it({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?W.hull.map:null}),body2:new it({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new Xe({color:je(i.glow,2.6),toneMapped:!1}),dark:new it({color:789776,roughness:.25,metalness:.3}),panel:new it({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:W.glass,glowHex:i.glow}}function h0(n,e,t){return new Ys(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function u0(n){let e=new Ms;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function Pm(n,e,t){let i=new k(h0(u0(n),e,0),t);return i.rotation.order="ZYX",i}function Xi(n,e,t,i){let r=new k(h0(u0(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Kt=(n,e,t,i)=>new k(new qt(n,e,t),i),wi=(n,e,t,i,r)=>new k(new yn(n,e,t,i),r);function f0(n,e,t,i,r){let s=bn[n],a=XE(e,i,n),o=new tt,l=new tt;o.add(l);let[h,f,c,u]=t||[0,0,0,0],d=[],m=[1,1.35,.85,1.5][h],v=[1,.8,1.35,.7][h],g=[1,.85,1,1.2][f],p=[1,1.5,1,1.25][f];if(e===0){let S=new k(new Gi(1,0),a.body);S.scale.set(2.3*g,.42,2.5*m),l.add(S);let T=new k(new Gi(1,0),a.body2);T.scale.set(.75*v,.6,1.9*m),T.position.y=.18,l.add(T);for(let Y of[1,-1]){let ee=wi(.52,.52,.14,8,a.body2);ee.position.set(Y*1.05*g,.28,.15),l.add(ee);let F=wi(.42,.42,.16,8,a.glow);F.position.set(Y*1.05*g,.29,.15),l.add(F);for(let $=-2;$<=2;$++){let se=Kt(.7,.02,.05,a.dark);se.position.set(Y*1.05*g,.38,.15+$*.14),l.add(se)}let X=Kt(.06,.04,.7,a.glow);X.position.set(Y*.5,.22,-1.2*m),X.rotation.y=Y*.35,l.add(X)}let B=Kt(.5,.05,.12,a.glow);B.position.set(0,.42,-.8*m),l.add(B)}else if(e===1){let S=Xi([0,2.6*m,.55*v,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*v,1.4],.42,a.body,.06);S.position.y=-.1,l.add(S);let T=Xi([0,1.9*m,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);T.position.y=.3,l.add(T);for(let B of[1,-1]){let Y=Kt(.42,.38,3.6,a.body2);Y.position.set(B*.95,0,-.1),l.add(Y);let ee=Xi([.2,.2,2.4*g,-.4*p,2.5*g,-1.6*p,.3,-1.2],.18,a.body,.04);ee.scale.x=B,ee.position.set(0,-.05,.3),l.add(ee);let F=Pm([0,0,1,0,.45,.6,.1,.65],.1,a.body);F.rotation.set(0,Math.PI/2,B*-.25),F.position.set(B*2.45*g,.12,.3+1.55*p),l.add(F);for(let $=0;$<3;$++){let se=Kt(.06,.05,.5,a.glow);se.position.set(B*(1.2+$*.38)*g,.16,-.4-$*.25),l.add(se)}let X=Kt(.05,.05,1.6,a.glow);X.position.set(B*.7,.24,.2),l.add(X)}}else if(e===2){let S=new k(new ss(.62*v,1.9*m,6,14),a.body);S.rotation.x=Math.PI/2,S.position.z=-1.5*m,l.add(S);let T=new k(new nt(.4,16,10),a.glass);T.scale.set(1,.7,1.6),T.position.set(0,.48,-2.2*m),l.add(T);let B=Kt(1.1,.7,3.2,a.body);B.position.set(0,.05,.6),l.add(B);let Y=Kt(.9,.3,1.6,a.panel);Y.position.set(0,.45,.3),l.add(Y);for(let F of[1,-1]){let X=Xi([.4,.8,2.9*g,1.6*p,3.1*g,1*p,.6,-1.2],.16,a.body,.05);X.scale.x=F,l.add(X);let $=Xi([.8,.55,2.4*g,1.25*p,2.45*g,.95*p,.9,-.5],.06,a.panel,0);$.scale.x=F,$.position.y=.12,l.add($);let se=[.5*F,-.8],ae=[2.95*F*g,-1.6*p],re=ae[0]-se[0],de=ae[1]-se[1],fe=Kt(Math.hypot(re,de),.05,.08,a.glow);fe.position.set((se[0]+ae[0])/2,.14,(se[1]+ae[1])/2),fe.rotation.y=-Math.atan2(de,re),l.add(fe);let Ce=wi(.34,.4,1.8,14,a.body2);Ce.rotation.x=Math.PI/2,Ce.position.set(F*1.25,-.3,.9),l.add(Ce);let ne=Pm([0,0,1.15,0,.4,.8,0,.85],.08,a.body);ne.rotation.set(0,Math.PI/2,F*-.18),ne.position.set(F*.3,.38,2.2),l.add(ne);let ge=Kt(.42,.06,.12,a.glow);ge.position.set(.2,.84,.04),ne.add(ge)}let ee=wi(.02,.02,1.6,5,a.body2);ee.rotation.x=Math.PI/2.4,ee.position.set(.6,.5,1.8),l.add(ee)}else{let S=Xi([0,2.8*m,.7*v,2.4*m,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*v,2.4*m],.5,a.body,.03);S.position.y=-.25,l.add(S);let T=Kt(1.9,.54,.32,a.body2);T.position.set(0,.02,-.9),T.rotation.y=.35,l.add(T);for(let B=0;B<4;B++){let Y=Kt(.32,.03,.5,a.dark);Y.position.set(B%2?.2:-.2,.27,.35+Math.floor(B/2)*.58),l.add(Y)}for(let B of[1,-1]){let Y=wi(.42,.42,1.6,6,a.body);Y.rotation.x=Math.PI/2,Y.rotation.y=Math.PI/6,Y.position.set(B*1.25,.25,.6),l.add(Y);let ee=wi(.44,.44,.22,6,a.body2);ee.rotation.x=Math.PI/2,ee.position.set(B*1.25,.25,.25),l.add(ee);let F=Xi([.4,-.2,2.3*g,-1*p,2.3*g,-2.1*p,.6,-1.7],.12,a.body,0);F.scale.x=B,F.position.y=-.15,l.add(F);let X=Kt(1.8*g,.05,.1,a.body2);X.position.set(B*1.4*g,-.17,-1.45*p+1.1),X.rotation.y=B*-.45,l.add(X);let $=Kt(.14,.14,1.4,a.body);$.position.set(B*2.15*g,-.08,-.2),l.add($)}}let _=u===2?a.glow:a.body2,x=[.06,.1,.045,.08][u],M=[1,1,1.5,.9][u];for(let S of[1,-1]){let T=S*[1.6,1.2,1.55,2.15][e]*g,B=e===0?-.9:e===3?-.95:-1,Y=wi(x,x*1.2,M,8,_);if(Y.rotation.x=Math.PI/2,Y.position.set(T,0,B),l.add(Y),u===3){let ee=new k(new nt(.16,10,8),a.glow);ee.position.set(T,0,B-M/2-.1),l.add(ee)}}let L=[2,3,4,2][c],R=r!=null?r:a.glowHex,D=c===3;for(let S=0;S<L;S++){let T=L===2?S?.55:-.55:L===3?(S-1)*.6:(S-1.5)*.45,B=[2.4,2.45,2.1,2.3][e],Y=wi(D?.3:.2,D?.3:.22,.3,12,a.body2);Y.rotation.x=Math.PI/2,Y.position.set(T,0,B),l.add(Y);let ee=wi(D?.24:.15,D?.24:.15,.05,12,new Xe({color:je(D?6737151:R,2),toneMapped:!1}));ee.rotation.x=Math.PI/2,ee.position.set(T,0,B+.16),l.add(ee);let F=It(D?6737151:R,D?1.2:.9,.4);F.position.set(T,0,B+.45),l.add(F),d.push(F)}if(n===1)for(let S of[1,-1]){let T=Kt(.2,.2,3,a.body2);T.position.set(S*1.75,.05,.7),l.add(T);let B=Xi([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);B.rotation.set(0,Math.PI/2,S*-.2),B.position.set(S*1.75,.2,2.2),l.add(B);let Y=Kt(.05,.5,.05,a.glow);Y.position.set(S*1.85,.7,1.9),l.add(Y);let ee=Xi([0,.5,.55,.1,.55,-.15,0,.15],.06,a.body2,0);ee.scale.x=S,ee.position.set(S*.45,-.1,-1.35),l.add(ee);let F=wi(.06,.07,2.4,8,a.body2);F.rotation.x=Math.PI/2,F.position.set(S*.9,-.15,-1.9),l.add(F);let X=Kt(.08,.08,.12,a.glow);X.position.set(S*.9,-.15,-3.15),l.add(X)}else if(n===2){let S=new k(new jn(.2,2.4,10),a.body2);S.rotation.x=-Math.PI/2,S.position.set(0,.1,-3.3),l.add(S);let T=Kt(.06,.06,.5,a.glow);T.position.set(0,.15,-2.6),l.add(T);for(let ee of[1,-1]){let F=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let $=0;$<3;$++){let se=F[$],ae=F[$+1],re=(ae[0]-se[0])*ee,de=ae[1]-se[1],fe=Kt(Math.hypot(re,de),.06,.09,a.glow);fe.position.set((se[0]+ae[0])/2*ee,.32,(se[1]+ae[1])/2),fe.rotation.y=-Math.atan2(de,re),l.add(fe)}let X=Xi([0,0,.9,-.8,.2,-.8],.08,a.body,0);X.scale.x=ee,X.position.set(ee*.35,.05,2),l.add(X)}let B=new k(new Yt(.62,.1,8,28),a.body2);B.position.set(0,.1,2.35),l.add(B);let Y=new k(new Yt(.62,.035,6,28),a.glow);Y.position.set(0,.1,2.42),l.add(Y)}else if(n===3){let S=new Xe({color:je(a.glowHex,.9),toneMapped:!1}),T=new k(new Yt(2.55,.09,8,48),a.body2);T.rotation.x=Math.PI/2,T.position.y=.05,l.add(T);let B=new k(new Yt(2.55,.025,6,48),S);B.rotation.x=Math.PI/2,B.position.y=.14,l.add(B);for(let Y=0;Y<4;Y++){let ee=Y*Math.PI/2+Math.PI/4,F=new k(new nt(.13,10,8),S);F.position.set(Math.cos(ee)*2.55,.1,Math.sin(ee)*2.55),l.add(F)}for(let Y of[1,-1]){let ee=Kt(.3,.55,2.2,a.body);ee.position.set(Y*1.85,.05,.1),l.add(ee);let F=Kt(.04,.04,1.6,S);F.position.set(Y*2.02,.2,.1),l.add(F)}}else if(n===4){let S=Kt(.8,.55,1.3,a.body2);S.position.set(0,.6,.8),l.add(S);let T=Kt(.62,.12,.05,a.glow);T.position.set(0,.72,.14),l.add(T);let B=Xi([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);B.rotation.set(0,Math.PI/2,0),B.position.set(-.04,.85,1.6),l.add(B);for(let Y of[1,-1]){let ee=wi(.28,.32,.25,12,a.body2);ee.position.set(Y*1.35,.42,-.3),l.add(ee);for(let X of[-.09,.09]){let $=wi(.045,.05,1.1,6,a.body);$.rotation.x=Math.PI/2,$.position.set(Y*1.35+X,.5,-.85),l.add($)}let F=Kt(.16,.16,3.4,a.body2);F.position.set(Y*.75,-.25,.2),l.add(F)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let V=new k(new nt(2.6,32,16),new gn({uniforms:{c:{value:new Ge(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:$n,depthWrite:!1}));return V.scale.set(.85,.5,.95),o.add(V),o.userData={flames:d,shield:V,body:l},o}var hr=5,Za=6,tl=7,Ns=new URLSearchParams(location.search).get("mode")||"3d",Ic=0,Jo=0,qf=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n+1),Ri=0,Ts=0,Ua=0,Cf=0,hh="",cr=0,ri=null,Im="",ai=null,ei=null,qr=0,$o=null,qE=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function Ci(n){hh=n,cr=2.4}var ws=!1,Xa=!1;function YE(){for(let n of[le,Pn,Li])for(let e of n)e.mesh=null,e.ringM=null;Sn&&Wo()}function Yf(){me=Un,YE(),fh=pe.p.up}function Zf(n){Wf(),Ua=0,$o=null,ei=null,(!(ws||Xa)||n==="3d")&&(ws=!1,Ko()),n==="hangar"?(me=hr,Ts=pe.p.shipSel):n==="artifact"?(me=Za,qr=0):n==="rank"?me=tl:n==="admin"?(me=Ja,st.tab=0,st.scroll=0,st.data=null,Ho()):n==="3dfree"?ws&&C&&ni?(ws=!1,Yf()):(ws=!1,Ko(),me=Gn,Ir(-1)):me=Gn}window.__openMode=n=>{Ns=n||"3d",Zf(Ns)};function nl(){if(Xa){Xa=!1,Yf();return}Ns!=="3d"?Wc(ws):me=Gn}function ZE(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=E/e.length;e.forEach((i,r)=>{let s=Va.find(o=>o[0]===i),a=t*r+t/2;q(s[3],a-y*4.2,n,y*3.4,s[2]),q(ln($i(i)),a+y*.8,n,y*2.9,"#fff","center")})}function uh(){I.strokeStyle="#fff",I.lineWidth=2.5*sn,I.beginPath(),I.moveTo(y*9,y*5),I.lineTo(y*5,y*9),I.lineTo(y*9,y*13),I.stroke(),Zt.push({id:"hback",x:0,y:0,w:y*16,h:y*18})}function vi(n,e,t,i,r,s){I.save(),I.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,I.strokeStyle=r||"rgba(120,160,255,.35)",I.lineWidth=1.5*sn,I.beginPath(),I.roundRect(n,e,t,i,y*2.5),I.fill(),I.stroke(),I.restore()}function Qt(n,e,t,i,r,s,a,o){I.save(),I.globalAlpha=o?.4:1,I.strokeStyle=s,I.lineWidth=2*sn,I.fillStyle="rgba(10,14,30,.85)",I.beginPath(),I.roundRect(e-i/2,t-r/2,i,r,r/2),I.fill(),I.stroke(),I.restore(),q(G(n),e,t+1,Math.min(y*3.6,r*.42),o?"#889":"#fff"),o||Zt.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var JE=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function $E(n){uh(),q(G("TALLER"),E/2,y*9,y*6,U.org),ZE(y*17),qE.forEach((t,i)=>{let r=E*(.18+i%3*.32),s=ye*.43+Math.floor(i/3)*y*9;Qt(t,r,s,E*.29,y*7.2,i===Ri?U.org:"rgba(150,170,220,.5)","tab"+i),i===Ri&&(I.fillStyle=U.org,I.fillRect(r-E*.1,s+y*3.4,E*.2,y*.5))});let e=ye*.43+y*19;if(Ri===0?KE(e):Ri===1?jE(e):Ri===2?QE(e):Ri===3?eS(e):Ri===4?tS(e):nS(e),Jo>0&&(Jo-=n),cr>0){cr-=n;let t=Math.min(1,cr*2);vi(E*.08,ye*.36-y*5,E*.84,y*9,U.yel,.9*t),q(hh,E/2,ye*.36,y*3.2,U.yel,"center","bold",t)}}function KE(n){let e=Ts,t=bn[e],i=pe.p.ships[e],r=el(e),s=Ps(pe.p.xp).lv;q("\u25C0",y*8,ye*.25,y*7,"#fff"),Zt.push({id:"sprev",x:0,y:ye*.16,w:y*16,h:ye*.18}),q("\u25B6",E-y*8,ye*.25,y*7,"#fff"),Zt.push({id:"snext",x:E-y*16,y:ye*.16,w:y*16,h:ye*.18}),q(G(t.name),E/2,y*24,y*5,"#fff"),q(ue("Nivel {0} / 50",i.lv)+"  "+JE(r.stars),E/2,y*29.5,y*3.4,U.yel),vi(E*.06,ye*.37-y*3,E*.88,y*6,null,.6),q(G("Forma")+": "+G(Tf[r.tier])+" \xB7 "+G(t.desc),E/2,ye*.37,y*2.7,"#fff","center","normal",1,E*.84);let a=[2600,2100,520,3800],o=n;if(vi(E*.04,o-y*4,E*.92,y*5.4*4+y*2.4,null,.72),s0.forEach((f,c)=>{q(G(f),E*.08,o,y*3,"#fff","left","bold",1,E*.25),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.34,o-y*1,E*.42,y*2),I.fillStyle=[U.red,U.cyan,U.grn,U.org][c],I.fillRect(E*.34,o-y*1,E*.42*Oe(r.v[c]/a[c],0,1),y*2),q(ln(r.v[c]),E*.92,o,y*3.2,"#fff","right"),o+=y*5.4}),o+=y*2,!i.own){let f=s>=t.rank;q(ue("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,G(Gf[Math.min(10,Math.floor(t.rank/10))]),t.plans),E/2,o,y*2.8,f?U.grn:U.red,"center","bold",1,E*.9),Qt("DESBLOQUEAR",E/2,o+y*9,E*.6,y*9,U.grn,"sunlock",!f||$i("plan")<t.plans);return}let l=Xf(e),h=o+(l&&l.evolve?y*11:y*9);l?(q(G("Coste de mejora")+": "+FE(l.cost),E/2,o,y*2.8,Af(l.cost)?"#fff":U.red,"center","bold",1,E*.9),Qt(l.evolve?"EVOLUCIONAR":"MEJORAR",E*.3,h,E*.4,y*9,l.evolve?U.pur:U.org,"sup",!Af(l.cost))):q(G("\xA1Nivel m\xE1ximo!"),E*.3,h,y*3.4,U.yel),l&&l.evolve&&q(ue("Evoluciona a {0}",G(Tf[i.evo+1])),E/2,o+y*4.2,y*2.6,U.pur,"center","normal"),Qt(pe.p.shipSel===e?"EN USO":"USAR",E*.73,h,E*.36,y*9,U.cyan,"suse",pe.p.shipSel===e)}function jE(n){let e=pe.p.shipSel,t=pe.p.ships[e];q(G(bn[e].name),E/2,y*24,y*5,"#fff"),q(G("Piezas de la nave que est\xE1s usando"),E/2,y*29.5,y*2.8,U.gry,"center","normal",1,E*.94);let i=n;Vf.forEach((r,s)=>{let a=t.parts[s],o=Rs[s][a];vi(E*.05,i-y*4.5,E*.9,y*11),q(G(r),E/2,i-y*2.2,y*2.5,U.cyan,"center","bold",1,E*.55),q(G(o.n),E/2,i+y*1.2,y*3.6,"#fff","center","bold",1,E*.55);let l=o.m?o.m.map((h,f)=>h?`+${Math.round(h*100)}% ${G(s0[f])}`:"").filter(Boolean).join(" \xB7 "):G("Sin bonificaci\xF3n");q(l,E/2,i+y*4.3,y*2.4,U.grn,"center","normal",1,E*.58),q("\u25C0",E*.12,i+y*1,y*5,"#fff"),Zt.push({id:"pp"+s,x:E*.05,y:i-y*4.5,w:E*.2,h:y*10.5}),q("\u25B6",E*.88,i+y*1,y*5,"#fff"),Zt.push({id:"pn"+s,x:E*.75,y:i-y*4.5,w:E*.2,h:y*10.5}),i+=y*12.5}),q(G("Las piezas se desbloquean con tu rango o en c\xE1psulas."),E/2,i,y*2.6,U.gry,"center","normal",1,E*.9)}function QE(n){q(G("TECNOLOG\xCDAS"),E/2,y*24,y*4.6,"#fff"),q(G("Mejoras generales para todas las naves"),E/2,y*29.5,y*2.8,U.gry,"center","normal",1,E*.94),I.save(),I.beginPath(),I.rect(0,n-y*5,E,ye-n+y*5),I.clip();let e=y*12.5,t=Math.max(0,wf.length*e-(ye-n));Ua=Oe(Ua,0,t),wf.forEach((i,r)=>{let s=n+r*e-Ua;if(s<n-e||s>ye+e)return;let a=pe.p.up[r]|0,o=r0[r];vi(E*.04,s-y*4.8,E*.92,y*11),q(G(i),E*.08,s-y*1.4,y*3.1,"#fff","left","bold",1,E*.48),q(G(LE[r]),E*.08,s+y*3,y*2.3,U.gry,"left","normal",1,E*.62);for(let l=0;l<o;l++)I.fillStyle=l<a?U.org:"rgba(255,255,255,.15)",I.fillRect(E*.58+l*y*3,s-y*2.8,y*2.3,y*1.4);if(a<o){let l=a0(r,a)*10;Qt(ln(l)+" \u25C6",E*.82,s+y*.5,E*.22,y*7,U.yel,"up"+r,$i("cr")<l)}else q(G("M\xC1X"),E*.82,s+y*.5,y*3,U.grn)}),I.restore()}function eS(n){q(G("PINTURA Y ESTELA"),E/2,y*24,y*4.6,"#fff"),q(ue("Gratis \xB7 cada nave guarda la suya: {0}",bn[pe.p.shipSel].name),E/2,y*29.5,y*2.8,U.gry,"center","normal",1,E*.94);let e=n;q(G("PINTURA"),E*.08,e,y*3,U.gry,"left","normal"),e+=y*7,Wa.forEach((t,i)=>{let r=E*(.12+i%5*.19),s=e+Math.floor(i/5)*y*13;I.beginPath(),I.arc(r,s,y*4.2,0,7),I.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),I.fill(),I.strokeStyle="rgba(255,255,255,.45)",I.lineWidth=1.5*sn,I.stroke(),pe.p.paint===i&&(I.strokeStyle=U.yel,I.lineWidth=3*sn,I.stroke()),q(G(t[0]),r,s+y*6.3,y*2.3,"#fff","center","normal",1,E*.18),Zt.push({id:"paint"+i,x:r-y*5,y:s-y*5,w:y*10,h:y*12})}),e+=y*30,q(G("ESTELA DE LOS MOTORES"),E*.08,e,y*3,U.gry,"left","normal"),e+=y*7,Yo.forEach((t,i)=>{let r=E*(.12+i*.19);I.beginPath(),I.arc(r,e,y*4.2,0,7),I.fillStyle="#"+t[1].toString(16).padStart(6,"0"),I.fill(),pe.p.trail===i&&(I.strokeStyle="#fff",I.lineWidth=3*sn,I.stroke()),q(G(t[0]),r,e+y*6.3,y*2.3,"#fff","center","normal",1,E*.18),Zt.push({id:"trail"+i,x:r-y*5,y:e-y*5,w:y*10,h:y*12})})}function tS(n){q(G("C\xC1PSULAS ESPACIALES"),E/2,y*24,y*4.6,"#fff"),q(ue("Tienes {0}",$i("caps")),E/2,y*29.5,y*3.2,U.org);let e=n,t=Ls(G("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),E*.84,y*2.8);vi(E*.05,e-y*3.5,E*.9,t.length*y*4.2+y*2.6,null,.72),t.forEach(i=>{q(i,E/2,e,y*2.8,"#fff","center","normal"),e+=y*4.2}),Qt("ABRIR C\xC1PSULA",E/2,e+y*8,E*.62,y*10,U.org,"capopen",$i("caps")<1),$o&&(e+=y*22,vi(E*.1,e-y*6,E*.8,y*12,U.yel),q($o,E/2,e,y*3.6,U.yel))}function nS(n){q(G("TIENDA DE CRISTALES"),E/2,y*24,y*4.6,"#fff"),q(G("Todo se puede ganar jugando: los cristales solo aceleran"),E/2,y*29.5,y*2.6,U.gry,"center","normal",1,E*.94);let e=n;o0.forEach((t,i)=>{let r=Va.find(s=>s[0]===t.give[0]);vi(E*.05,e-y*4.2,E*.9,y*8.4),q(`${r[3]} ${ln(t.give[1])} ${G(r[1])}`,E*.09,e,y*2.9,r[2],"left","bold",1,E*.6),Qt(`${t.c} \u25C7`,E*.82,e,E*.2,y*6.4,"#7FFFF0","shop"+i,$i("crys")<t.c),e+=y*9.6}),e+=y*3,q(G("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),E/2,e,y*2.6,U.yel,"center","bold",1,E*.9),e+=y*6,ch.forEach((t,i)=>{q(`\u25C7 ${t[1]} \xB7 ${G(t[0])}`,E*.09,e,y*2.7,"#7FFFF0","left","normal",1,E*.62),ls?Qt(t[2],E*.84,e,E*.2,y*4.6,U.grn,"pack"+i):q(G(t[2]),E*.91,e,y*2.7,U.gry,"right","normal"),e+=y*5.4}),q(pe.p.pass3?G("PASE GAL\xC1CTICO: activo"):`\u2605 ${G("Pase Gal\xE1ctico: niveles 3D 11-100")}`,E*.09,e,y*2.7,U.mag,"left","bold",1,E*.62),pe.p.pass3||(ls?Qt(Ha,E*.84,e,E*.2,y*4.6,U.grn,"passbuy"):q(Ha,E*.91,e,y*2.7,U.gry,"right","normal"))}function d0(n){let e=Ts;if(n==="hback")fn(),nl();else if(n.startsWith("tab"))Ri=+n.slice(3),Ua=0,$o=null;else if(n==="sprev")Ts=(Ts+bn.length-1)%bn.length;else if(n==="snext")Ts=(Ts+1)%bn.length;else if(n==="sup"){let t=Xf(e).evolve;zE(e)&&(Ci(t?ue("\xA1{0} evoluciona a {1}!",bn[e].name,G(Tf[pe.p.ships[e].evo])):ue("{0} sube al nivel {1}",bn[e].name,pe.p.ships[e].lv)),Hn(.1))}else if(n==="sunlock")BE(e)&&Ci(ue("\xA1{0} desbloqueada!",bn[e].name));else if(n==="suse")pe.p.shipSel=e,pe.p.paint=pe.p.ships[e].paint|0,pe.p.trail=pe.p.ships[e].trail|0,fn(),Ci(ue("Pilotas la {0}",bn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=pe.p.ships[pe.p.shipSel],r=Rs[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!Rf(t,s));o++);s===i.parts[t]?Ci(G("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,fn());let a=Rs[t].map((o,l)=>l).filter(o=>!Rf(t,o));if(a.length&&s===i.parts[t]){let o=Rs[t][a[0]];Ci(ue("Siguiente: {0} (rango {1})",G(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=a0(t,pe.p.up[t]|0);pe.p.scrap>=i&&pe.p.up[t]<r0[t]&&(pe.p.scrap-=i,pe.p.up[t]++,Xr(10),fn(),Ci(ue("{0} nivel {1}",G(wf[t]),pe.p.up[t])))}else if(n.startsWith("paint"))pe.p.paint=pe.p.ships[pe.p.shipSel].paint=+n.slice(5),fn();else if(n.startsWith("trail"))pe.p.trail=pe.p.ships[pe.p.shipSel].trail=+n.slice(5),fn();else if(n.startsWith("pack"))Ft={k:"pack",i:+n.slice(4),ph:0,t:0};else if(n==="passbuy")Ft={k:"pass",ph:0,t:0};else if(n==="capopen"){let t=VE();t&&($o=t.part?ue("\xA1Pieza nueva: {0} ({1})!",G(Rs[t.part[0]][t.part[1]].n),G(Vf[t.part[0]])):`+${ln(t.n)} ${G(Va.find(i=>i[0]===t.k)[1])}`,Hn(.08))}else if(n.startsWith("shop")){let t=o0[+n.slice(4)];Qo({crys:t.c})&&(oi(t.give[0],t.give[1]),fn(),Ci(`+${ln(t.give[1])} ${G(Va.find(i=>i[0]===t.give[0])[1])}`))}}function iS(n){qr+=n,uh(),q(G("ARTEFACTO ALIEN\xCDGENA"),E/2,y*10,y*5,"#C8F7FF");let e=Zo();if(ei){let t=lr[ei.rar];I.save(),I.shadowColor=t,I.shadowBlur=y*4,q(G(bf[ei.rar]),E/2,y*18,y*7,t),I.restore(),q(G("CALIDAD DEL PREMIO"),E/2,y*13.5,y*2.4,U.gry,"center","normal"),ei.n>1&&q(ue("{0} artefactos abiertos \xB7 mejor calidad",ei.n),E/2,y*25,y*2.8,U.gry,"center","normal");let i=ye*.6;for(let r in ei.got){let s=Va.find(a=>a[0]===r);q(`${s[3]} +${ln(ei.got[r])} ${G(s[1])}`,E/2,i,y*3.3,s[2]),i+=y*5.2}typeof pe.p.cores=="number"&&(q(ue("+{0} carga de energ\xEDa",ei.n||1),E/2,i,y*3,U.cyan),i+=y*5.2)}else{if(q(e?e>1?ue("\xD7{0} \xB7 se abren todos a la vez",e):G("Listo para abrir"):G("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),E/2,y*17,y*3,e?U.grn:U.gry,"center","normal"),e>1&&(I.save(),I.fillStyle=U.red,I.beginPath(),I.arc(E*.66,ye*.24,y*5,0,7),I.fill(),I.restore(),q("\xD7"+e,E*.66,ye*.24,y*4,"#fff")),e){let s=.6+.4*Math.sin(qr*5);q(G(e>1?"Toca el artefacto para abrirlos":"Toca el artefacto para abrirlo"),E/2,ye*.55,y*3.4,"#fff","center","bold",s),Zt.push({id:"artopen",x:E*.15,y:ye*.2,w:E*.7,h:ye*.4})}let t=nh(Ps(pe.p.xp).lv,pe.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=ye*.7;q(G("CALIDAD DEL PREMIO SEG\xDAN TU RANGO"),E/2,r,y*2.6,U.gry),r+=y*5,bf.forEach((s,a)=>{let o=E*(.1+a%3*.3)+E*.05,l=r+Math.floor(a/3)*y*6;q(`${G(s)} ${(t[a]/i*100).toFixed(1)}%`,o+E*.04,l,y*2.5,lr[a])})}Qt("VOLVER",E/2,ye-y*11,E*.6,y*10,U.pur,"hback")}function sS(n){if(n==="hback")nl();else if(n==="artopen"){let e=GE();if(e){ei=e,qr=0;for(let t=0;t<70;t++)mi.push({x:0,y:-10.8,z:-2,vx:w(-12,12),vy:w(-12,12),vz:w(-12,12),t:0,life:w(.6,1.4),col:lr[e.rar]});Hn(.2),Et(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(ei=null,qr=0)}function rS(){uh();let n=Ps(pe.p.xp);q(G("RANGO GAL\xC1CTICO"),E/2,y*10,y*6,U.yel),q(G(n.name),E/2,y*21,y*8,"#fff"),q(ue("Nivel {0}",n.lv),E/2,y*29,y*4.8,U.cyan),I.fillStyle="rgba(255,255,255,.12)",I.fillRect(E*.1,y*33.5,E*.8,y*2.6),I.fillStyle=U.cyan,I.fillRect(E*.1,y*33.5,E*.8*(n.need?n.into/n.need:1),y*2.6),q(n.need?ue("{0} / {1} EXP",ln(n.into),ln(n.need)):G("\xA1Rango m\xE1ximo!"),E/2,y*40,y*3.4,"#fff","center","normal");let e=y*50,t=ye-y*35,i=Oe((t-e-y*58)/11,y*3.8,y*6),r=Math.min(y*4,i*.7);vi(E*.05,e-i*.7-y*4.5,E*.9,i*11+i*.4+y*4.5,null,.55),q(G("RANGO"),E*.1,e-y*4,y*2.3,U.gry,"left"),q(G("NOMBRE"),E*.27,e-y*4,y*2.3,U.gry,"left"),q(G("PREMIO DEL ARTEFACTO"),E*.78,e-y*4,y*2.3,U.gry,"center","bold",1,E*.3);let s=e;Gf.forEach((o,l)=>{let h=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=h&&n.lv<=f;q(l===10?"100":`${h}-${f}`,E*.1,s,r,c?U.yel:U.gry,"left",c?"bold":"normal"),q(G(o),E*.27,s,r*1,c?U.yel:"#dde","left",c?"bold":"normal",1,E*.38);let u=nh(c?n.lv:h,0),d=u.reduce((x,M)=>x+M,0),m=E*.67,v=E*.17,g=i*.42,p=s-g/2,_=m;I.save(),I.globalAlpha=c?1:.75,u.forEach((x,M)=>{let L=v*x/d;I.fillStyle=lr[M],I.fillRect(_,p,L+.5,g),_+=L}),I.restore(),c&&(I.strokeStyle=U.yel,I.lineWidth=y*.35,I.strokeRect(m-y*.4,p-y*.4,v+y*.8,g+y*.8)),q(Math.round((u[3]+u[4]+u[5])/d*100)+"%",E*.91,s,r*.85,c?U.yel:lr[3],"right",c?"bold":"normal"),s+=i}),q(G("% = probabilidad de premio \xE9pico o mejor"),E/2,s+i*.05,y*2.3,U.gry,"center","normal");{let o=Math.min(6,pe.p.chestStreak|0),l=nh(n.lv,o),h=l.reduce((u,d)=>u+d,0),f=y*2.8,c=s+i*.05+y*6.5;q(o>1?ue("TU ARTEFACTO AHORA \xB7 RANGO {0} \xB7 RACHA {1} D\xCDAS",n.lv,o):ue("TU ARTEFACTO AHORA \xB7 RANGO {0}",n.lv),E/2,c,y*2.9,U.cyan,"center","bold",1,E*.9),c+=y*5.2,bf.forEach((u,d)=>{let m=E*(d%2?.54:.1),v=c+Math.floor(d/2)*y*5;I.fillStyle=lr[d],I.fillRect(m,v-f*.4,f*.8,f*.8),q(`${G(u)} ${(l[d]/h*100).toFixed(1).replace(".",yi?".":",")}%`,m+f*1.15,v,f*1.1,lr[d],"left","normal",1,E*.36)}),s=c+y*15}s+=y*3,q(G("PR\xD3XIMOS DESBLOQUEOS"),E/2,s,y*3.6,U.grn),s+=y*6;let a=[];bn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,ue("Nave {0}",G(o.name))])}),Rs.forEach((o,l)=>o.forEach(h=>{h.rank>n.lv&&a.push([h.rank,ue("{0}: {1}",G(Vf[l]),G(h.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,3).forEach(o=>{q(`${G("Rango")} ${o[0]} \xB7 ${o[1]}`,E/2,s,y*3.2,"#fff","center","normal",1,E*.9),s+=y*4.8}),Ls(G("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),E*.88,y*3).forEach((o,l)=>q(o,E/2,ye-y*31+l*y*4.2,y*3,U.gry,"center","normal")),Qt("VOLVER",E/2,ye-y*11,E*.6,y*10,U.pur,"hback")}function aS(){let n=new tt,e=new k(new ii(1.4,0),new Vi({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new k(new Gi(.8,0),new Xe({color:je(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new k(new Yt(2.1+a*.45,.05,8,80),new Xe({color:je(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=It(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new k(new pc(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function oS(n){if(me===hr&&Ri<=1){let t=Ri===1?pe.p.shipSel:Ts,i=pe.p.ships[t],r=el(t),s=[t,r.tier,i.parts.join(""),i.paint|0,i.trail|0].join("|");if(s!==Im){ri&&Mt.remove(ri),ri=f0(t,r.tier,i.parts,Wa[i.paint|0][1],Yo[i.trail|0][1]),Im=s,Mt.add(ri);let d=new ns().setFromObject(ri.userData.body),m=0;for(let v of[d.min.x,d.max.x])for(let g of[d.min.y,d.max.y])for(let p of[d.min.z,d.max.z])m=Math.max(m,Math.hypot(v,g,p));ri.userData.r=m||3}ri.visible=!0,Cf+=n*.5,ri.rotation.set(.45,Cf,0);let a=y*33,o=ye*.37-y*4.5,l=E/2,h=(a+o)/2,f=Math.min(E*.36,(o-a)/2/.62);vn.updateMatrixWorld();let c=24,u=new O(l/E*2-1,-(h/ye*2-1),.5).unproject(vn).sub(vn.position).normalize();ri.position.copy(vn.position).addScaledVector(u,c),ri.scale.setScalar(f*c*Math.tan(Pr.degToRad(vn.fov/2))/(ri.userData.r*ye/2)),i.own||ri.traverse(d=>{d.material&&d.material.color&&!d.userData.dim&&(d.userData.dim=1)})}else ri&&(ri.visible=!1);if(me===Za){ai||(ai=aS(),Mt.add(ai)),ai.visible=!ei||qr<.25;let t=ei?lr[ei.rar]:"#66aaff",i=new Ge(t);ai.position.set(0,10.8,2),ai.rotation.y+=n*(Zo()?.9:.3);let r=Zo()?1+Math.sin(ie*4)*.06:1;ai.scale.setScalar(r*(ei?1+qr*4:1)),ai.userData.core.material.emissive.copy(i),ai.userData.inner.material.color.copy(i).multiplyScalar(2.5),ai.userData.halo.material.color.copy(i).multiplyScalar(2),ai.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),ai.userData.shards.forEach((s,a)=>{let o=ie*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(ie*2,ie*3,0)})}else ai&&(ai.visible=!1)}var lS={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch(Ns==="3dfree"?"musica-3d-libre.mp3":"musica-3d-aventura.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function Wc(n){if(ko(),fn(),Pt)try{Pt.close()}catch{}else if(Ya)try{parent.postMessage({h3d:"close",keep:!!n},"*")}catch{}else location.href="index.html"}function cS(){fn(),me===Un&&(Xa=!0),Zf("hangar")}Wf();var fh=pe.p.up,ft=n=>fh[n]|0;window.__h3dState=()=>me;window.__h3dRefresh=()=>{Wf(),fh=pe.p.up,typeof Wo=="function"&&Wo()};window.__h3dKeep=()=>ws;window.__h3dBack=()=>me===Lt?(me=Un,!0):me===Un||me===qa||me===jo?Ns==="3dfree"?(me===Un&&(ws=!0),fn(),!1):(me=Gn,Ko(),!0):Ft?(Ft.ph!==1&&(Ft=null),!0):me===hr||me===Za||me===tl||me===Ja?(fn(),Xa?(Xa=!1,Yf(),!0):Ns!=="3d"?!1:(me=Gn,!0)):!1;var Ja=8,ih="https://script.google.com/macros/s/AKfycbzfh_TxZWCefIgPWmMGJVAtsGrjHIKasIQqOqbxrEaQVS0CgegLUZQJnL3Oa7wwz9goSg/exec",Lc={l2:"#22F0FF",a2:"#FF2BD6",l3:"#39FF88",a3:"#FFE14A",ot:"#5B6478"},Lm={l2:"2D libre",a2:"2D aventura",l3:"3D libre",a3:"3D aventura",ot:"Men\xFAs y taller"},st={tab:0,days:7,data:null,busy:!1,err:"",scroll:0,maxScroll:0,statsOn:null,setBusy:!1},Ft=null;function Jf(){try{if(Pt&&Pt.recUrl)return String(Pt.recUrl()||"")||ih}catch{}return String(Wn.get("lb_url","")||"").trim()||ih}function sh(){try{if(Pt&&Pt.adminKey)return String(Pt.adminKey()||"")}catch{}return String(Wn.get("admin_key","")||"")}var hS=0,Bo={};window.__recCb=(n,e)=>{let t=Bo[n];delete Bo[n],t&&t(e)};async function p0(n){if(Pt&&Pt.recGet)return new Promise((i,r)=>{let s=++hS;Bo[s]=a=>{if(!a)r(new Error("net"));else try{i(JSON.parse(a))}catch(o){r(o)}},Pt.recGet(s,n),setTimeout(()=>{Bo[s]&&(delete Bo[s],r(new Error("timeout")))},25e3)});let e=Jf(),t=await fetch(e+(e.includes("?")?"&":"?")+n,{cache:"no-store",redirect:"follow"});if(!t.ok)throw new Error("http "+t.status);return t.json()}async function Ho(){if(!st.busy){st.busy=!0,st.err="";try{let n=await p0("action=stats&days="+st.days+"&key="+encodeURIComponent(sh()));n&&typeof n.stats=="boolean"&&(st.statsOn=n.stats),n&&n.ok&&n.total?(st.data=n,st.statsOn=!!n.stats):n&&n.error==="clave incorrecta"?st.err=G("Clave de administrador incorrecta: sal del modo administrador y vuelve a entrar"):st.err=G("Actualiza el servidor (Code.gs v6)")}catch{st.err=G("Sin conexi\xF3n con el servidor")}st.busy=!1}}async function uS(n){if(!st.setBusy){st.setBusy=!0;try{let e=await p0("action=setstats&on="+(n?1:0)+"&key="+encodeURIComponent(sh()));e&&e.ok?(st.statsOn=!!e.stats,Ci(G(st.statsOn?"Estad\xEDsticas ACTIVADAS para todos los jugadores":"Estad\xEDsticas DESACTIVADAS"))):Ci(G(e&&e.error==="clave incorrecta"?"Clave incorrecta":"Actualiza el servidor (Code.gs v6)"))}catch{Ci(G("Sin conexi\xF3n con el servidor"))}st.setBusy=!1}}function fS(){try{Pt&&Pt.adminExit?Pt.adminExit():(Wn.set("admin_ok",!1),Wn.set("admin_key",""),Ya&&parent.postMessage({h3d:"adminexit"},"*"))}catch{}ls=!1,nl()}function dS(){if(document.getElementById("srvdlg"))return;let n=document.createElement("div");n.id="srvdlg",n.style.cssText="position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;font:15px system-ui,-apple-system,Roboto,sans-serif";let e="flex:1;padding:11px 6px;border-radius:22px;border:2px solid;background:#0a0e1e;color:#fff;font-weight:bold;font-size:13px";n.innerHTML='<div style="background:#0a1022;border:2px solid #22F0FF;border-radius:16px;padding:18px;width:88%;max-width:440px;color:#fff;box-sizing:border-box"><div style="font-weight:bold;font-size:18px;margin-bottom:6px">'+G("Servidor de r\xE9cords")+'</div><div style="font-size:13px;color:#C3CBDD;margin-bottom:10px">'+G("URL de la aplicaci\xF3n web de Google Apps Script (termina en /exec). Solo cambia en este dispositivo: los jugadores usan la que va dentro de la app.")+'</div><textarea id="srvu" rows="4" spellcheck="false" style="width:100%;box-sizing:border-box;font:13px monospace;background:#05081A;color:#fff;border:1px solid #567;border-radius:8px;padding:8px;resize:none"></textarea><div id="srvm" style="font-size:12px;color:#FF4D5E;min-height:16px;margin-top:6px"></div><div style="display:flex;gap:8px;margin-top:8px"><button id="srvc" style="'+e+';border-color:#8890a8">'+G("CANCELAR")+'</button><button id="srvd" style="'+e+';border-color:#FFE14A">'+G("POR DEFECTO")+'</button><button id="srvs" style="'+e+';border-color:#39FF88">'+G("GUARDAR")+"</button></div></div>",document.body.appendChild(n);let t=n.querySelector("#srvu"),i=n.querySelector("#srvm");t.value=Jf();let r=()=>n.remove();n.querySelector("#srvc").onclick=r,n.querySelector("#srvd").onclick=()=>{t.value=ih},n.querySelector("#srvs").onclick=()=>{let s=t.value.trim().replace(/\s+/g,"");if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(s)&&!/^http:\/\/(localhost|127\.0\.0\.1)[:\/]/.test(s)){i.textContent=G("La URL debe empezar por https://script.google.com/macros/s/ y terminar en /exec");return}let a=s===ih?"":s;try{Pt&&Pt.setRecUrl?Pt.setRecUrl(a):(Wn.set("lb_url",a),Ya&&parent.postMessage({h3d:"srvset"},"*"))}catch{}r(),Ci(G("Servidor guardado")),st.data=null,st.statsOn=null,Ho()},setTimeout(()=>t.focus(),50)}var Dm=n=>(n/60).toFixed(n<600?1:0).replace(".",yi?".":",");function pS(n){if(uh(),cr>0&&(cr-=n),q(G("ADMINISTRADOR"),E/2,y*10,y*5.4,U.org),!ls){q(G("Solo para el administrador"),E/2,ye/2,y*3.6,U.gry),Qt("VOLVER",E/2,ye-y*11,E*.6,y*10,U.pur,"hback");return}["ESTAD\xCDSTICAS","TIENDA","AJUSTES"].forEach((s,a)=>Qt(s,E*(.2+a*.3),y*19,E*.28,y*7,a===st.tab?U.org:"rgba(150,170,220,.5)","atab"+a));let e=y*25,t=ye-y*19;I.save(),I.beginPath(),I.rect(0,e,E,t-e),I.clip();let i=Zt.length,r=e+y*5-st.scroll;st.tab===0?r=mS(r):st.tab===1?r=gS(r):r=yS(r),I.restore();for(let s=Zt.length-1;s>=i;s--){let a=Zt[s];(a.y+a.h<e||a.y>t)&&Zt.splice(s,1)}if(st.maxScroll=Math.max(0,r+st.scroll-t+y*4),st.scroll=Oe(st.scroll,0,st.maxScroll),st.maxScroll>0){let s=t-e,a=Math.max(y*6,s*s/(s+st.maxScroll)),o=e+(s-a)*(st.scroll/st.maxScroll);I.fillStyle="rgba(255,255,255,.3)",I.fillRect(E-y*2.2,o,y*1.1,a)}cr>0&&q(hh,E/2,ye-y*22,y*3,U.yel,"center","bold",Math.min(1,cr*2),E*.92),Qt("VOLVER",E/2,ye-y*11,E*.6,y*10,U.pur,"hback")}function Dc(n,e,t,i,r,s,a){vi(n,e,t,i,null,.7),q(s,n+t/2,e+i*.42,y*5,a,"center","bold",1,t*.9),q(G(r),n+t/2,e+i*.78,y*2.3,U.gry,"center","normal",1,t*.92)}function mS(n){[7,30,90].forEach((u,d)=>Qt(ue("{0} D\xCDAS",u),E*(.2+d*.25),n,E*.22,y*6.4,u===st.days?U.cyan:"rgba(150,170,220,.45)","adays"+u)),Qt("\u21BB",E*.88,n,E*.12,y*6.4,U.grn,"areload"),n+=y*8;let e=st.data;if(st.busy&&!e)return q(G("Cargando\u2026"),E/2,n+y*10,y*3.6,U.cyan),n+y*20;if(st.err&&(Ls(st.err,E*.86,y*3.2).forEach((u,d)=>q(u,E/2,n+y*6+d*y*4.5,y*3.2,U.red,"center","normal")),n+=y*16,!e)||!e)return n;e.stats||(q(G("La recogida de estad\xEDsticas est\xE1 DESACTIVADA (AJUSTES)"),E/2,n,y*2.8,U.yel,"center","bold",1,E*.92),n+=y*6);let t=E*.43,i=y*15;Dc(E*.05,n,t,i,"jugadores distintos",ln(e.users),U.cyan),Dc(E*.52,n,t,i,"min al d\xEDa por jugador",Dm(e.perUserDay),U.grn),n+=i+y*2.5,Dc(E*.05,n,t,i,"horas en total",(e.total.tt/3600).toFixed(1).replace(".",yi?".":","),U.yel),Dc(E*.52,n,t,i,ue("valoraci\xF3n media \xB7 {0}",e.rate.n),e.rate.n?"\u2605 "+e.rate.avg.toFixed(1).replace(".",yi?".":","):"\u2014","#FFC83A"),n+=i+y*6,q(G("MINUTOS AL D\xCDA POR MODO"),E*.06,n,y*3,"#fff","left"),n+=y*4;let r=y*34,s=E*.12,a=E*.82,o=e.daily.length,l=Math.max(60,...e.daily.map(u=>u.tt))/60;vi(E*.04,n-y*1.5,E*.92,r+y*11,null,.6),I.strokeStyle="rgba(255,255,255,.12)",I.lineWidth=1;for(let u=0;u<=4;u++){let d=n+r-r*u/4;I.beginPath(),I.moveTo(s,d),I.lineTo(s+a,d),I.stroke(),q(String(Math.round(l*u/4)),s-y*1.2,d,y*2,U.gry,"right","normal")}let h=a/o;e.daily.forEach((u,d)=>{let m=n+r;[["l2",u.l2],["a2",u.a2],["l3",u.l3],["a3",u.a3],["ot",Math.max(0,u.tt-u.l2-u.a2-u.l3-u.a3)]].forEach(([g,p])=>{let _=r*(p/60)/l;_>0&&(I.fillStyle=Lc[g],I.fillRect(s+d*h+h*.15,m-_,Math.max(1,h*.7),_),m-=_)}),(o<=10||d%Math.ceil(o/7)===0||d===o-1)&&q(u.d.slice(8)+"/"+u.d.slice(5,7),s+d*h+h/2,n+r+y*2.6,y*1.9,U.gry,"center","normal")});{let u=E*.07,d=n+r+y*7;["l2","a2","l3","a3","ot"].forEach(m=>{I.fillStyle=Lc[m],I.fillRect(u,d-y*.9,y*1.8,y*1.8);let v=G(Lm[m]);q(v,u+y*2.4,d,y*2,"#dde","left","normal"),I.font=`normal ${y*2}px ${Xc}`,u+=I.measureText(v).width+y*5})}n+=r+y*15,q(G("REPARTO DEL TIEMPO DE JUEGO"),E*.06,n,y*3,"#fff","left"),n+=y*5,["l2","a2","l3","a3"].forEach(u=>{let d=e.modePct[u]||0;q(G(Lm[u]),E*.06,n,y*2.6,Lc[u],"left","bold",1,E*.26),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.32,n-y*1.4,E*.3,y*2.8),I.fillStyle=Lc[u],I.fillRect(E*.32,n-y*1.4,E*.3*d,y*2.8),q(Math.round(d*100)+"%",E*.64,n,y*2.5,"#fff","left"),q(ue("{0} min/d\xEDa",Dm(e.modeAvg[u]||0)),E*.95,n,y*2.2,U.gry,"right","normal"),n+=y*5.4}),q(ue("Media por jugador y d\xEDa \xB7 {0} sesiones en total",ln(e.total.ses)),E/2,n,y*2.2,U.gry,"center","normal",1,E*.9),n+=y*7,q(G("VALORACIONES"),E*.06,n,y*3,"#fff","left"),q(ue("siempre: \u2605 {0} \xB7 {1}",e.rateAll.n?e.rateAll.avg.toFixed(1):"\u2014",e.rateAll.n),E*.94,n,y*2.3,U.gry,"right","normal"),n+=y*5;let f=Math.max(1,...e.rate.dist);for(let u=5;u>=1;u--){let d=e.rate.dist[u-1];q("\u2605".repeat(u),E*.06,n,y*2.4,"#FFC83A","left","bold"),I.fillStyle="rgba(255,255,255,.1)",I.fillRect(E*.34,n-y*1.3,E*.48,y*2.6),I.fillStyle="#FFC83A",I.fillRect(E*.34,n-y*1.3,E*.48*d/f,y*2.6),q(String(d),E*.94,n,y*2.4,"#fff","right"),n+=y*4.6}let c=Object.keys(e.plat||{}).map(u=>`${u}: ${e.plat[u]}`).join(" \xB7 ");return c&&(n+=y*2,q(ue("Plataformas (jugador \xD7 d\xEDa) \xB7 {0}",c),E/2,n,y*2.2,U.gry,"center","normal",1,E*.92),n+=y*4),q(G("Tambi\xE9n en la hoja \xABResumen\xBB de tu Google Sheet"),E/2,n+y*2,y*2.2,U.gry,"center","normal"),n+y*6}function gS(n){return Ls(G("Compras SIMULADAS: as\xED ver\xE1 el jugador la compra cuando actives Google Play Billing. No se cobra nada y solo las ve el administrador."),E*.88,y*2.7).forEach((e,t)=>q(e,E/2,n+t*y*3.8,y*2.7,U.yel,"center","normal")),n+=y*13,q(ue("Tienes {0} cristales",ln($i("crys"))),E/2,n,y*3.2,"#7FFFF0"),n+=y*7,ch.forEach((e,t)=>{vi(E*.05,n-y*4.5,E*.9,y*9),q(`\u25C7 ${e[1]} \xB7 ${G(e[0])}`,E*.09,n,y*2.9,"#7FFFF0","left","bold",1,E*.55),Qt(e[2],E*.8,n,E*.24,y*6.4,U.grn,"pack"+t),n+=y*11}),vi(E*.05,n-y*4.5,E*.9,y*9),q(pe.p.pass3?G("PASE GAL\xC1CTICO: activo"):`\u2605 ${G("Pase Gal\xE1ctico: niveles 3D 11-100")}`,E*.09,n,y*2.7,U.mag,"left","bold",1,E*.55),pe.p.pass3||Qt(Ha,E*.8,n,E*.24,y*6.4,U.grn,"passbuy"),n+=y*13,Qt("QUITAR PASE Y SECTORES (PRUEBAS)",E/2,n,E*.8,y*7,U.red,"apassreset"),n+y*8}function yS(n){let e=st.statsOn;return q(G("ESTAD\xCDSTICAS DE USO"),E*.06,n,y*3,"#fff","left"),n+=y*5,Ls(G("Tiempo de juego an\xF3nimo por d\xEDa y modo, y la pantalla de valoraci\xF3n. Afecta a todos los jugadores."),E*.88,y*2.6).forEach((t,i)=>q(t,E*.06,n+i*y*3.6,y*2.6,U.gry,"left","normal")),n+=y*10,Qt(e==null?G("Cargando\u2026"):e?"ACTIVADAS \xB7 TOCA PARA DESACTIVAR":"DESACTIVADAS \xB7 TOCA PARA ACTIVAR",E/2,n,E*.86,y*8,e?U.grn:U.red,"astats",e==null||st.setBusy),n+=y*13,q(G("SERVIDOR DE R\xC9CORDS"),E*.06,n,y*3,"#fff","left"),n+=y*4.5,q(Jf().replace("https://","").slice(0,46)+"\u2026",E*.06,n,y*2.2,U.gry,"left","normal",1,E*.88),n+=y*6,Qt("CAMBIAR SERVIDOR",E/2,n,E*.6,y*7,U.cyan,"asrv"),n+=y*12,q(ue("Clave guardada en este dispositivo: {0}",G(sh()?"S\xCD":"NO")),E/2,n,y*2.5,sh()?U.grn:U.red,"center","normal"),n+=y*7,Qt("SALIR DEL MODO ADMINISTRADOR",E/2,n,E*.86,y*8,U.red,"aexit"),n+y*8}function xS(n){n==="hback"?(fn(),nl()):n.startsWith("atab")?(st.tab=+n.slice(4),st.scroll=0,st.tab!==1&&!st.data&&Ho()):n.startsWith("adays")?(st.days=+n.slice(5),st.data=null,Ho()):n==="areload"?Ho():n==="astats"?uS(!st.statsOn):n==="asrv"?dS():n==="aexit"?fS():n==="apassreset"?(pe.p.pass3=0,pe.p.sec3=[],fn(),Ci(G("Pase y sectores quitados"))):n.startsWith("pack")?Ft={k:"pack",i:+n.slice(4),ph:0,t:0}:n==="passbuy"&&(Ft={k:"pass",ph:0,t:0})}function vS(n){Ft.t+=n,Ft.ph===1&&Ft.t>1.4&&(Ft.ph=2,Ft.t=0,_S()),I.fillStyle="rgba(0,0,0,.6)",I.fillRect(0,0,E,ye),Zt.length=0;let e=y*62,t=ye-e;I.save(),I.fillStyle="#F4F6FA",I.beginPath(),I.roundRect(0,t,E,e+y*4,y*5),I.fill(),I.restore();let i=Ft.k==="pack"?ch[Ft.i]:null,r=i?`${i[1]} ${G("cristales c\xF3smicos")}`:G("Pase Gal\xE1ctico: niveles 3D 11-100"),s=i?i[2]:Ha,a="#1F2430",o="#5F6878";q("Google Play",E*.07,t+y*7,y*3,o,"left","normal"),q(G("COMPRA SIMULADA"),E*.93,t+y*7,y*2.4,"#D9480F","right","bold"),I.fillStyle="rgba(0,0,0,.1)",I.fillRect(E*.05,t+y*11,E*.9,1.5),q(r,E*.07,t+y*18,y*3.6,a,"left","bold",1,E*.6),q("Esquiva Arcade",E*.07,t+y*23,y*2.6,o,"left","normal"),q(s,E*.93,t+y*18,y*3.6,a,"right","bold"),Ft.ph===0?(Ls(G("Modo administrador: no se realizar\xE1 ning\xFAn cargo. As\xED es como lo ver\xE1 el jugador al comprar."),E*.86,y*2.5).forEach((l,h)=>q(l,E*.07,t+y*31+h*y*3.6,y*2.5,o,"left","normal")),I.save(),I.fillStyle="#01875F",I.beginPath(),I.roundRect(E*.07,t+y*42,E*.86,y*8.5,y*4.2),I.fill(),I.restore(),q(G("COMPRAR"),E/2,t+y*46.3,y*3.2,"#fff"),Zt.push({id:"bok",x:E*.07,y:t+y*42,w:E*.86,h:y*8.5}),q(G("CANCELAR"),E/2,t+y*56,y*3,"#01875F"),Zt.push({id:"bno",x:E*.2,y:t+y*52,w:E*.6,h:y*8})):Ft.ph===1?(I.save(),I.strokeStyle="#01875F",I.lineWidth=y*.9,I.beginPath(),I.arc(E/2,t+y*40,y*5,Ft.t*7,Ft.t*7+4.4),I.stroke(),I.restore(),q(G("Procesando el pago\u2026"),E/2,t+y*52,y*3,o,"center","normal")):(q("\u2713",E/2,t+y*36,y*9,"#01875F"),q(G("Compra completada"),E/2,t+y*44,y*3.4,a),q(i?`+${i[1]} \u25C7`:G("PASE GAL\xC1CTICO: activo"),E/2,t+y*49.5,y*3,"#0B7285"),I.save(),I.fillStyle="#01875F",I.beginPath(),I.roundRect(E*.25,t+y*53,E*.5,y*7,y*3.5),I.fill(),I.restore(),q(G("ACEPTAR"),E/2,t+y*56.5,y*3,"#fff"),Zt.push({id:"bdone",x:E*.25,y:t+y*53,w:E*.5,h:y*7}))}function _S(){Ft.k==="pack"?oi("crys",ch[Ft.i][1]):pe.p.pass3=1,fn(),Et(880,.2,"square",.06,1320)}function MS(n){n==="bok"&&Ft.ph===0?(Ft.ph=1,Ft.t=0):(n==="bno"&&Ft.ph===0||n==="bdone")&&(Ft=null)}var Fa=0,rh="a3";function ko(){if(Fa<1)return;let n=Math.round(Fa);Fa=0;try{Pt&&Pt.addPlay3d?Pt.addPlay3d(rh,n):Ya&&parent.postMessage({h3d:"play3d",k:rh,s:n},"*")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&ko()});window.__titanShot=(n,e,t,i)=>{let r=new Ta({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});r.setPixelRatio(1),r.setSize(t,t,!1),r.toneMapping=Pi.toneMapping,r.toneMappingExposure=Pi.toneMappingExposure*1.7,r.outputColorSpace=Pi.outputColorSpace,r.setClearColor(0,0);let s=new Tr;s.environment=Mt.environment,s.add(new Ro(9087231,1706786,1));let a=new Zs(16773340,2.4);a.position.set(30,40,45),s.add(a);let o=new Zs(8359423,1.6);o.position.set(-30,10,-60),s.add(o);let l=new tt;s.add(l);let h=n===0?Gm():Vm[n](i||3808586);l.add(h),h.visible=!0,n===0&&h.userData.tentG&&(h.userData.tentG.visible=!1),h.userData.body&&h.userData.body!==h&&h.userData.body.parent!==h&&(l.add(h.userData.body),h.userData.body.visible=!0);let f={variant:n,x:0,y:0,z:0,t:2,phase:1,hp:1,max:1,cores:[],trail:[]};for(let p=0;p<100;p++)f.trail.push([Math.sin(p*.07)*4.5,-Math.cos(p*.06)*2.5+2.5,p*.12]);h.userData.upd&&h.userData.upd(f,2);let c=new ns().setFromObject(l),u=c.getCenter(new O),d=c.getBoundingSphere(new vs).radius;l.children.forEach(p=>p.position.sub(u));let m=new Ln(30,1,.1,2e3),v=d/Math.sin(Pr.degToRad(15))*1.02;m.position.set(0,v*.28,v*.96),m.lookAt(0,0,0);let g=[];for(let p=0;p<e;p++){if(l.rotation.y=p/e*Math.PI*2,h.userData.upd){let _=l.children.map(x=>x.position.clone());h.userData.upd(f,2+p/e*4),l.children.forEach((x,M)=>x.position.copy(_[M]))}r.render(s,m),g.push(r.domElement.toDataURL("image/png"))}return r.dispose(),g};var os=document.getElementById("c"),I=os.getContext("2d"),E=0,ye=0,y=1,sn=1;function Pf(){sn=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[os,qc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",E=os.width=Math.round(i*sn),ye=os.height=Math.round(t*sn),y=E/100,Of()}window.addEventListener("resize",Pf);function ES(){for(let e of On){let t=Io(e.x,e.y,e.z);if(!t)continue;let i=Math.max(y*3.5,(e.r||8)*t[2]*1.15);I.strokeStyle=U.cyan,I.lineWidth=2.5*sn,I.save(),I.translate(t[0],t[1]),I.rotate(ie*3),I.beginPath();for(let r=0;r<4;r++)I.rotate(Math.PI/2),I.moveTo(i,i*.45),I.lineTo(i,i),I.lineTo(i*.45,i);I.stroke(),I.restore()}if(xi){let e=Io(N.x,N.y,N.zs+30);e&&(I.strokeStyle=U.cyan,I.globalAlpha=.7,I.lineWidth=1.5*sn,I.beginPath(),I.arc(e[0],e[1],y*(11+Math.sin(ie*10)*2),0,7),I.stroke(),I.globalAlpha=1,q(`${On.length}/8`,e[0],e[1]-y*15,y*3.6,U.cyan))}for(let e of Br){let t=Io(e.x,e.y-e.t*3,e.z);t&&(I.save(),I.shadowColor=e.col,I.shadowBlur=y*2,q(e.s,t[0],t[1],y*4.4,e.col,"center","bold",1-e.t/1.1),I.restore())}if(Ee&&Ee.phase===2){for(let e of le)if(e.type==="core"){let t=Io(e.x,e.y,e.z),i=Io(Ee.x,Ee.y,Ee.z);t&&i&&(I.strokeStyle=U.yel,I.globalAlpha=.45,I.lineWidth=2*sn,I.beginPath(),I.moveTo(t[0],t[1]),I.lineTo(i[0],i[1]),I.stroke(),I.globalAlpha=1)}}let n=I.createRadialGradient(E/2,ye/2,ye*.3,E/2,ye/2,ye*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),I.fillStyle=n,I.fillRect(0,0,E,ye),Ga>0&&(I.globalAlpha=Ga*1.4,I.fillStyle=U.red,I.fillRect(0,0,E,ye),I.globalAlpha=1)}function Ko(){le=[],Pn=[],Li=[],mi=[],Br=[],On=[],xi=!1,Ee=null}var If=performance.now(),uf=0,Nc=0;function SS(n){if(BM(n),I.clearRect(0,0,E,ye),Zt.length=0,me===Gn){TE();return}if(me===hr){$E(n);return}if(me===Za){iS(n);return}if(me===tl){rS();return}if(me===Ja){pS(n);return}ES(),(me===Lt||me===Un)&&bE(),me===jo&&wE(),me===qa&&AE(),me===Un&&RE()}function m0(n){let e=(n-If)/1e3,t=Math.min(.05,e);If=n,me===Lt&&(uf+=e,Nc++,Nc>=90&&(Nc/uf<38&&Do>.6&&(Do=Math.max(.6,Do-.2),Of(),Do<=.6&&(Yc.enabled=!1)),uf=0,Nc=0));try{me!==Un&&!window.__frz&&(me===qa&&(Ym+=t),eE(t)),SS(me===Un?0:t),Ft&&vS(t)}catch(i){console.error(i)}if(me===Lt){let i=ni?"l3":"a3";i!==rh&&(ko(),rh=i),Fa+=t,Fa>=20&&ko()}else Fa>0&&ko();requestAnimationFrame(m0)}function bS(){Pf(),I.fillStyle="#05081A",I.fillRect(0,0,E,ye),q(G("Cargando\u2026"),E/2,ye/2,y*4.5,U.cyan),setTimeout(()=>{try{OM()}catch(n){console.error(n),I.fillStyle="#05081A",I.fillRect(0,0,E,ye),Ls(G("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),E*.8,y*4).forEach((t,i)=>q(t,E/2,ye/2+i*y*6,y*4,U.red));return}Pf(),Zf(Ns),If=performance.now(),requestAnimationFrame(m0)},30)}bS();var Qn=null,Nm=0,Om=null,pi=null;var TS=()=>Z*2.6/E;function Lf(n){let e=os.getBoundingClientRect();return[(n.clientX-e.left)*sn,(n.clientY-e.top)*sn]}function wS(n,e){for(let t=Zt.length-1;t>=0;t--){let i=Zt[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function g0(n){if(Et(660,.06,"square",.04),Ft){MS(n);return}if(me===Ja){xS(n);return}if(me===hr){d0(n);return}if(me===Za){sS(n);return}if(me===tl){n==="hback"&&nl();return}if(n==="secprev"){Yi--;return}if(n==="secnext"){Yi++;return}if(n&&n.startsWith("lv"))Ir(+n.slice(2));else if(n==="back")Wc();else if(n==="taller")cS();else if(n==="comfort")zr=!zr,Wn.set("h3d_comfort",zr);else if(n==="next")oh(on+1)&&Ir(on+1);else if(n==="freeagain")Ir(-1);else if(n==="gosector")me=Gn,Ko(),Ic=0,Yi=Math.floor((on+1)/5);else if(n==="tabadv")Ic=0;else if(n==="tabfree")Ic=1;else if(n==="playfree")Ir(-1);else if(n==="buysec")VM(Vr(Yi*5))?(hh="",Et(880,.2,"square",.06,1320)):Et(140,.2,"sawtooth",.05);else if(n==="pass3")ls?Ft={k:"pass",ph:0,t:0}:Jo=3;else if(n==="retry")Ir(on);else if(n==="menu"){if(Ns==="3dfree"){me===Un?(ws=!0,Wc(!0)):Wc();return}me=Gn,Ko(),ni||(Yi=Math.floor(on/5)),Ic=ni?1:0}else n==="resume"&&(me=Lt)}function $f(){if(On.length){let n=On.length;n>=2&&Ct(ue("\xA1FIJADOS x{0}!",n),N.x,N.y-3,0,U.cyan);for(let e of On)Pn.push({x:N.x,y:N.y,z:N.zs+1,vx:w(-20,20),vy:w(-25,-5),vz:30,target:e,mult:n});Et(500,.25,"sawtooth",.05,1600)}On=[],xi=!1}function Df(){N.rollCd>0||me!==Lt||(N.roll=.6,N.rollCd=2.5*(1-.2*ft(5)),Ct(G("\xA1TONEL!"),N.x,N.y-2.5,0,U.wht),Et(400,.3,"sine",.05,1200))}os.addEventListener("pointerdown",n=>{Um(),!Pt&&!Ya&&lS.start();let[e,t]=Lf(n);if(os.setPointerCapture(n.pointerId),me===Lt&&Math.hypot(e-(E-y*7),t-y*7)<y*6){me=Un;return}if(me===Lt&&Math.hypot(e-y*8,t-(ye-y*9))<y*6){Df();return}if(me===Lt&&Oi>0&&Math.hypot(e-y*8,t-(ye-y*21))<y*6){Jm();return}if(me!==Lt){pi={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}let i=performance.now();i-Nm<280&&Df(),Nm=i,Qn={id:n.pointerId,x:e,y:t,sx:N.tx,sy:N.ty,still:0,lx:e,ly:t,t:i}});os.addEventListener("pointermove",n=>{if(pi&&n.pointerId===pi.id){let[r,s]=Lf(n),a=s-pi.ly,o=r-pi.lx;pi.moved+=Math.abs(o)+Math.abs(a),me===hr&&Ri===2&&(Ua-=a),me===Ja&&(st.scroll-=a),me===hr&&Ri<=1&&pi.y<ye*.38&&(Cf+=o*.01),pi.lx=r,pi.ly=s;return}if(!Qn||n.pointerId!==Qn.id||me!==Lt)return;let[e,t]=Lf(n),i=TS();N.tx=Oe(N.tx+(e-Qn.lx)*i,-Z,Z),N.ty=Oe(N.ty+(t-Qn.ly)*i*.9,be,Ne),Math.hypot(e-Qn.lx,t-Qn.ly)>3*sn&&(Qn.t=performance.now(),xi&&$f()),Qn.lx=e,Qn.ly=t});var y0=n=>{if(pi&&n.pointerId===pi.id){let e=pi;if(pi=null,e.moved<12*sn){let t=wS(e.x,e.y);t&&g0(t)}return}Om===n.pointerId&&(Om=null),Qn&&n.pointerId===Qn.id&&(Qn=null,xi&&$f())};os.addEventListener("pointerup",y0);os.addEventListener("pointercancel",y0);setInterval(()=>{Qn&&me===Lt&&!xi&&performance.now()-Qn.t>350&&(xi=!0,Fo=0,Et(900,.08,"sine",.04))},50);var er={};addEventListener("keydown",n=>{n.target&&/INPUT|TEXTAREA/.test(n.target.tagName)||(Um(),er[n.key.toLowerCase()]=!0,n.key==="Escape"&&(me===Lt?me=Un:me===Un&&(me=Lt)),n.key==="Shift"&&Df(),(n.key==="b"||n.key==="B")&&Jm(),n.key===" "&&me===Lt&&!xi&&(xi=!0,Fo=0,n.preventDefault()),n.key==="Enter"&&me===qa&&g0(Ai?"next":"retry"))});addEventListener("keyup",n=>{er[n.key.toLowerCase()]=!1,n.key===" "&&xi&&$f()});setInterval(()=>{if(me!==Lt)return;let n=.32;(er.arrowleft||er.a)&&(N.tx=Oe(N.tx-n,-Z,Z)),(er.arrowright||er.d)&&(N.tx=Oe(N.tx+n,-Z,Z)),er.arrowup&&(N.ty=Oe(N.ty-n*.8,be,Ne)),er.arrowdown&&(N.ty=Oe(N.ty+n*.8,be,Ne))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&me===Lt&&(me=Un)});window.__h3d={dbg:()=>({SUMUP:Kc,DENS:Vn,ARMOR:as,counter:Ke,t:ie}),prog:()=>pe.p,hact:(n,e)=>{e!=null&&(Ts=e),d0(n)},startLevel:Ir,get state(){return me},set t(n){ie=n},finish:(n,e)=>kn(n,e),objs:()=>le,setShip:(n,e)=>{N.tx=n,N.ty=e},god:()=>{gi=99,Wr=99},boss:()=>Ee,L:()=>C,freeze:n=>{window.__frz=n},tc:()=>di,setScore:n=>{Rt=n}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
