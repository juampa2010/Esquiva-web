(()=>{var bu="160";var Km=0,Bf=1,jm=2;var Ep=1,Qm=2,as=3,Ns=0,yn=1,sn=2;var Yi=0,aa=1,Gn=2,Hf=3,kf=4,e0=5,ar=100,t0=101,n0=102,Gf=103,Vf=104,i0=200,s0=201,r0=202,a0=203,Nh=204,Uh=205,o0=206,l0=207,c0=208,h0=209,u0=210,f0=211,d0=212,p0=213,m0=214,g0=0,y0=1,x0=2,Sl=3,v0=4,_0=5,M0=6,E0=7,Sp=0,S0=1,b0=2,Ls=0,Tu=1,wu=2,Au=3,po=4,T0=5,Ru=6;var bp=300,ca=301,ha=302,Oh=303,zh=304,ac=306,fr=1e3,Ci=1001,Fh=1002,kn=1003,Wf=1004;var jc=1005;var pi=1006,w0=1007;var Ka=1008;var Ds=1009,A0=1010,R0=1011,Cu=1012,Tp=1013,Ps=1014,Is=1015,Ii=1016,wp=1017,Ap=1018,cr=1020,C0=1021,Pi=1023,P0=1024,I0=1025,hr=1026,ua=1027,L0=1028,Rp=1029,D0=1030,Cp=1031,Pp=1033,Qc=33776,eh=33777,th=33778,nh=33779,Xf=35840,qf=35841,Yf=35842,Zf=35843,Ip=36196,Jf=37492,$f=37496,Kf=37808,jf=37809,Qf=37810,ed=37811,td=37812,nd=37813,id=37814,sd=37815,rd=37816,ad=37817,od=37818,ld=37819,cd=37820,hd=37821,ih=36492,ud=36494,fd=36495,N0=36283,dd=36284,pd=36285,md=36286;var bl=2300,Tl=2301,sh=2302,gd=2400,yd=2401,xd=2402;var Lp=3e3,ur=3001,U0=3200,O0=3201,Dp=0,z0=1,mi="",nn="srgb",cs="srgb-linear",Pu="display-p3",oc="display-p3-linear",wl="linear",Nt="srgb",Al="rec709",Rl="p3";var zr=7680;var vd=519,F0=512,B0=513,H0=514,Np=515,k0=516,G0=517,V0=518,W0=519,Bh=35044,lc=35048;var _d="300 es",Hh=1035,ls=2e3,Cl=2001,Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,Wa=Math.PI/180,ja=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function Iu(n,e){return(n%e+e)%e}function X0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function q0(n,e,t){return n!==e?(t-n)/(e-n):0}function Xa(n,e,t){return(1-t)*n+t*e}function Y0(n,e,t,i){return Xa(n,e,1-Math.exp(-t*i))}function Z0(n,e=1){return e-Math.abs(Iu(n,e*2)-e)}function J0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function K0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function j0(n,e){return n+Math.random()*(e-n)}function Q0(n){return n*(.5-Math.random())}function eg(n){n!==void 0&&(Md=n);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tg(n){return n*Wa}function ng(n){return n*ja}function kh(n){return(n&n-1)===0&&n!==0}function ig(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sg(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+i)/2),f=a((e+i)/2),c=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*c,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*c,o*h);break;case"ZXZ":n.set(l*c,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*m,l*d,o*h);break;case"YXY":n.set(l*d,o*f,l*m,o*h);break;case"ZYZ":n.set(l*m,l*d,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mo={DEG2RAD:Wa,RAD2DEG:ja,generateUUID:Zi,clamp:ln,euclideanModulo:Iu,mapLinear:X0,inverseLerp:q0,lerp:Xa,damp:Y0,pingpong:Z0,smoothstep:J0,smootherstep:$0,randInt:K0,randFloat:j0,randFloatSpread:Q0,seededRandom:eg,degToRad:tg,radToDeg:ng,isPowerOfTwo:kh,ceilPowerOfTwo:ig,floorPowerOfTwo:Pl,setQuaternionFromProperEuler:sg,normalize:Dt,denormalize:qi},ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class n{constructor(e,t,i,r,s,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],c=i[7],u=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],_=r[1],y=r[4],M=r[7],C=r[2],w=r[5],P=r[8];return s[0]=a*x+o*_+l*C,s[3]=a*g+o*y+l*w,s[6]=a*p+o*M+l*P,s[1]=h*x+f*_+c*C,s[4]=h*g+f*y+c*w,s[7]=h*p+f*M+c*P,s[2]=u*x+d*_+m*C,s[5]=u*g+d*y+m*w,s[8]=u*p+d*M+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=f*a-o*h,u=o*l-f*s,d=h*s-a*l,m=t*c+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=c*x,e[1]=(r*h-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rh.makeScale(e,t)),this}rotate(e){return this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new Et;function Up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Il(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rg(){let n=Il("canvas");return n.style.display="block",n}var Ed={};function qa(n){n in Ed||(Ed[n]=!0,console.warn(n))}var Sd=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bd=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xo={[cs]:{transfer:wl,primaries:Al,toReference:n=>n,fromReference:n=>n},[nn]:{transfer:Nt,primaries:Al,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[oc]:{transfer:wl,primaries:Rl,toReference:n=>n.applyMatrix3(bd),fromReference:n=>n.applyMatrix3(Sd)},[Pu]:{transfer:Nt,primaries:Rl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(bd),fromReference:n=>n.applyMatrix3(Sd).convertLinearToSRGB()}},ag=new Set([cs,oc]),Pt={enabled:!0,_workingColorSpace:cs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ag.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Xo[e].toReference,r=Xo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Xo[n].primaries},getTransfer:function(n){return n===mi?wl:Xo[n].transfer}};function oa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ah(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fr,Ll=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=Il("canvas")),Fr.width=e.width,Fr.height=e.height;let i=Fr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Il("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=oa(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(oa(t[i]/255)*255):t[i]=oa(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,Dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Zi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(oh(r[a].image)):s.push(oh(r[a]))}else s=oh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lg=0,gi=class n extends Us{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,r=Ci,s=pi,a=Ka,o=Pi,l=Ds,h=n.DEFAULT_ANISOTROPY,f=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Zi(),this.name="",this.source=new Dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===ur?nn:mi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nn?ur:Lp}set encoding(e){qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ur?nn:mi}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=bp;gi.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,M=(d+1)/2,C=(p+1)/2,w=(f+u)/4,P=(c+x)/4,k=(m+g)/4;return y>M&&y>C?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=P/i):M>C?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=k/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=P/s,r=k/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(c-x)/_,this.z=(u-f)/_,this.w=Math.acos((h+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gh=class extends Us{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(qa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ur?nn:mi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new gi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Nl=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vh=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],f=i[r+2],c=i[r+3],u=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(c!==x||l!==u||h!==d||f!==m){let g=1-o,p=l*u+h*d+f*m+c*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),w=Math.atan2(C,p*_);g=Math.sin(g*w)/C,o=Math.sin(o*w)/C}let M=o*_;if(l=l*g+u*M,h=h*g+d*M,f=f*g+m*M,c=c*g+x*M,g===1-o){let C=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=C,h*=C,f*=C,c*=C}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],f=i[r+3],c=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+f*c+l*d-h*u,e[t+1]=l*m+f*u+h*c-o*d,e[t+2]=h*m+f*d+o*u-l*c,e[t+3]=f*m-o*c-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(r/2),c=o(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"YXZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"ZXY":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"ZYX":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"YZX":this._x=u*f*c+h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c-u*d*m;break;case"XZY":this._x=u*f*c-h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],c=t[10],u=i+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-h)*d,this._z=(a-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(s-h)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-r)/d,this._x=(s+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*l,this._y=r*f+a*l+s*o-i*h,this._z=s*f+a*h+i*l-r*o,this._w=a*f-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-t)*f)/h,u=Math.sin(t*f)/h;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=s*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*f,this.y=i+l*f+o*h-s*c,this.z=r+l*c+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new D,Td=new Os,dr=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Yo.subVectors(this.max,Oa),Br.subVectors(e.a,Oa),Hr.subVectors(e.b,Oa),kr.subVectors(e.c,Oa),Ts.subVectors(Hr,Br),ws.subVectors(kr,Hr),tr.subVectors(Br,kr);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-tr.z,tr.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,tr.z,0,-tr.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-tr.y,tr.x,0];return!ch(t,Br,Hr,kr,Yo)||(t=[1,0,0,0,1,0,0,0,1],!ch(t,Br,Hr,kr,Yo))?!1:(Zo.crossVectors(Ts,ws),t=[Zo.x,Zo.y,Zo.z],ch(t,Br,Hr,kr,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ts=[new D,new D,new D,new D,new D,new D,new D,new D],wi=new D,qo=new dr,Br=new D,Hr=new D,kr=new D,Ts=new D,ws=new D,tr=new D,Oa=new D,Yo=new D,Zo=new D,nr=new D;function ch(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){nr.fromArray(n,s);let o=r.x*Math.abs(nr.x)+r.y*Math.abs(nr.y)+r.z*Math.abs(nr.z),l=e.dot(nr),h=t.dot(nr),f=i.dot(nr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var cg=new dr,za=new D,hh=new D,pr=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(hh)),this.expandByPoint(za.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ns=new D,uh=new D,Jo=new D,As=new D,fh=new D,$o=new D,dh=new D,Qa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){uh.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),As.copy(this.origin).sub(uh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),o=As.dot(this.direction),l=-As.dot(Jo),h=As.lengthSq(),f=Math.abs(1-a*a),c,u,d,m;if(f>0)if(c=a*l-o,u=a*o-l,m=s*f,c>=0)if(u>=-m)if(u<=m){let x=1/f;c*=x,u*=x,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-m?(c=Math.max(0,-(-a*s+o)),u=c>0?-s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h):u<=m?(c=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+h):(c=Math.max(0,-(a*s+o)),u=c>0?s:Math.min(Math.max(-s,-l),s),d=-c*c+u*(u+2*l)+h);else u=a>0?-s:s,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(uh).addScaledVector(Jo,u),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let i=ns.dot(this.direction),r=ns.dot(ns)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-u.z)*c,l=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,l=(e.min.z-u.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,i,r,s){fh.subVectors(t,e),$o.subVectors(i,e),dh.crossVectors(fh,$o);let a=this.direction.dot(dh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;As.subVectors(this.origin,e);let l=o*this.direction.dot($o.crossVectors(As,$o));if(l<0)return null;let h=o*this.direction.dot(fh.cross(As));if(h<0||l+h>a)return null;let f=-o*As.dot(dh);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g)}set(e,t,i,r,s,a,o,l,h,f,c,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=c,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),s=1/Gr.setFromMatrixColumn(e,1).length(),a=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let u=a*f,d=a*c,m=o*f,x=o*c;t[0]=l*f,t[4]=-l*c,t[8]=h,t[1]=d+m*h,t[5]=u-x*h,t[9]=-o*l,t[2]=x-u*h,t[6]=m+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*c,m=h*f,x=h*c;t[0]=u+x*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*c,m=h*f,x=h*c;t[0]=u-x*o,t[4]=-a*c,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*c,m=o*f,x=o*c;t[0]=l*f,t[4]=m*h-d,t[8]=u*h+x,t[1]=l*c,t[5]=x*h+u,t[9]=d*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,m=o*l,x=o*h;t[0]=l*f,t[4]=x-u*c,t[8]=m*c+d,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*c+m,t[10]=u-x*c}else if(e.order==="XZY"){let u=a*l,d=a*h,m=o*l,x=o*h;t[0]=l*f,t[4]=-c,t[8]=h*f,t[1]=u*c+x,t[5]=a*f,t[9]=d*c-m,t[2]=m*c-d,t[6]=o*f,t[10]=x*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,ug)}lookAt(e,t,i){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Rs.crossVectors(i,ti),Rs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Rs.crossVectors(i,ti)),Rs.normalize(),Ko.crossVectors(ti,Rs),r[0]=Rs.x,r[4]=Ko.x,r[8]=ti.x,r[1]=Rs.y,r[5]=Ko.y,r[9]=ti.y,r[2]=Rs.z,r[6]=Ko.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],c=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],M=i[11],C=i[15],w=r[0],P=r[4],k=r[8],E=r[12],b=r[1],B=r[5],W=r[9],j=r[13],O=r[2],V=r[6],Y=r[10],se=r[14],ae=r[3],re=r[7],ue=r[11],he=r[15];return s[0]=a*w+o*b+l*O+h*ae,s[4]=a*P+o*B+l*V+h*re,s[8]=a*k+o*W+l*Y+h*ue,s[12]=a*E+o*j+l*se+h*he,s[1]=f*w+c*b+u*O+d*ae,s[5]=f*P+c*B+u*V+d*re,s[9]=f*k+c*W+u*Y+d*ue,s[13]=f*E+c*j+u*se+d*he,s[2]=m*w+x*b+g*O+p*ae,s[6]=m*P+x*B+g*V+p*re,s[10]=m*k+x*W+g*Y+p*ue,s[14]=m*E+x*j+g*se+p*he,s[3]=_*w+y*b+M*O+C*ae,s[7]=_*P+y*B+M*V+C*re,s[11]=_*k+y*W+M*Y+C*ue,s[15]=_*E+y*j+M*se+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],c=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*c-r*h*c-s*o*u+i*h*u+r*o*d-i*l*d)+x*(+t*l*d-t*h*u+s*a*u-r*a*d+r*h*f-s*l*f)+g*(+t*h*c-t*o*d-s*a*c+i*a*d+s*o*f-i*h*f)+p*(-r*o*f-t*l*c+t*o*u+r*a*c-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=c*g*h-x*u*h+x*l*d-o*g*d-c*l*p+o*u*p,y=m*u*h-f*g*h-m*l*d+a*g*d+f*l*p-a*u*p,M=f*x*h-m*c*h+m*o*d-a*x*d-f*o*p+a*c*p,C=m*c*l-f*x*l-m*o*u+a*x*u+f*o*g-a*c*g,w=t*_+i*y+r*M+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=_*P,e[1]=(x*u*s-c*g*s-x*r*d+i*g*d+c*r*p-i*u*p)*P,e[2]=(o*g*s-x*l*s+x*r*h-i*g*h-o*r*p+i*l*p)*P,e[3]=(c*l*s-o*u*s-c*r*h+i*u*h+o*r*d-i*l*d)*P,e[4]=y*P,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*P,e[6]=(m*l*s-a*g*s-m*r*h+t*g*h+a*r*p-t*l*p)*P,e[7]=(a*u*s-f*l*s+f*r*h-t*u*h-a*r*d+t*l*d)*P,e[8]=M*P,e[9]=(m*c*s-f*x*s-m*i*d+t*x*d+f*i*p-t*c*p)*P,e[10]=(a*x*s-m*o*s+m*i*h-t*x*h-a*i*p+t*o*p)*P,e[11]=(f*o*s-a*c*s-f*i*h+t*c*h+a*i*d-t*o*d)*P,e[12]=C*P,e[13]=(f*x*r-m*c*r+m*i*u-t*x*u-f*i*g+t*c*g)*P,e[14]=(m*o*r-a*x*r-m*i*l+t*x*l+a*i*g-t*o*g)*P,e[15]=(a*c*r-f*o*r+f*i*l-t*c*l-a*i*u+t*o*u)*P,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,f*o+i,f*l-r*a,0,h*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,c=o+o,u=s*h,d=s*f,m=s*c,x=a*f,g=a*c,p=o*c,_=l*h,y=l*f,M=l*c,C=i.x,w=i.y,P=i.z;return r[0]=(1-(x+p))*C,r[1]=(d+M)*C,r[2]=(m-y)*C,r[3]=0,r[4]=(d-M)*w,r[5]=(1-(u+p))*w,r[6]=(g+_)*w,r[7]=0,r[8]=(m+y)*P,r[9]=(g-_)*P,r[10]=(1-(u+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Gr.set(r[0],r[1],r[2]).length(),a=Gr.set(r[4],r[5],r[6]).length(),o=Gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ai.copy(this);let h=1/s,f=1/a,c=1/o;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=f,Ai.elements[5]*=f,Ai.elements[6]*=f,Ai.elements[8]*=c,Ai.elements[9]*=c,Ai.elements[10]*=c,t.setFromRotationMatrix(Ai),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ls){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),u=(i+r)/(i-r),d,m;if(o===ls)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Cl)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ls){let l=this.elements,h=1/(t-e),f=1/(i-r),c=1/(a-s),u=(t+e)*h,d=(i+r)*f,m,x;if(o===ls)m=(a+s)*c,x=-2*c;else if(o===Cl)m=s*c,x=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new D,Ai=new $t,hg=new D(0,0,0),ug=new D(1,1,1),Rs=new D,Ko=new D,ti=new D,wd=new $t,Ad=new Os,Ul=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],f=r[9],c=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ul.DEFAULT_ORDER="XYZ";var Ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fg=0,Rd=new D,Vr=new Os,is=new $t,jo=new D,Fa=new D,dg=new D,pg=new Os,Cd=new D(1,0,0),Pd=new D(0,1,0),Id=new D(0,0,1),mg={type:"added"},gg={type:"removed"},xn=class n extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ul,i=new Os,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new Et}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Fa,jo,this.up):is.lookAt(jo,Fa,this.up),this.quaternion.setFromRotationMatrix(is),r&&(is.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(is),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(mg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};xn.DEFAULT_UP=new D(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new D,ss=new D,ph=new D,rs=new D,Wr=new D,Xr=new D,Ld=new D,mh=new D,gh=new D,yh=new D,Qo=!1,lr=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ri.subVectors(e,t),r.cross(Ri);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ri.subVectors(r,t),ss.subVectors(i,t),ph.subVectors(e,t);let a=Ri.dot(Ri),o=Ri.dot(ss),l=Ri.dot(ph),h=ss.dot(ss),f=ss.dot(ph),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;let u=1/c,d=(h*l-o*f)*u,m=(a*f-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getUV(e,t,i,r,s,a,o,l){return Qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qo=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static isFrontFacing(e,t,i,r){return Ri.subVectors(i,t),ss.subVectors(e,t),Ri.cross(ss).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ri.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Wr.subVectors(r,i),Xr.subVectors(s,i),mh.subVectors(e,i);let l=Wr.dot(mh),h=Xr.dot(mh);if(l<=0&&h<=0)return t.copy(i);gh.subVectors(e,r);let f=Wr.dot(gh),c=Xr.dot(gh);if(f>=0&&c<=f)return t.copy(r);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Wr,a);yh.subVectors(e,s);let d=Wr.dot(yh),m=Xr.dot(yh);if(m>=0&&d<=m)return t.copy(s);let x=d*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(Xr,o);let g=f*m-d*c;if(g<=0&&c-f>=0&&d-m>=0)return Ld.subVectors(s,r),o=(c-f)/(c-f+(d-m)),t.copy(r).addScaledVector(Ld,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(Wr,a).addScaledVector(Xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},el={h:0,s:0,l:0};function xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=Iu(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xh(a,s,e+1/3),this.g=xh(a,s,e),this.b=xh(a,s,e-1/3)}return Pt.toWorkingColorSpace(this,r),this}setStyle(e,t=nn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=Op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}copyLinearToSRGB(e){return this.r=ah(e.r),this.g=ah(e.g),this.b=ah(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Pt.fromWorkingColorSpace(Dn.copy(this),e),Math.round(ln(Dn.r*255,0,255))*65536+Math.round(ln(Dn.g*255,0,255))*256+Math.round(ln(Dn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(Dn.copy(this),t);let i=Dn.r,r=Dn.g,s=Dn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=nn){Pt.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,r=Dn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(el);let i=Xa(Cs.h,el.h,t),r=Xa(Cs.s,el.s,t),s=Xa(Cs.l,el.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new ke;ke.NAMES=Op;var yg=0,Ji=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=aa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==aa&&(i.blending=this.blending),this.side!==Ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nh&&(i.blendSrc=this.blendSrc),this.blendDst!==Uh&&(i.blendDst=this.blendDst),this.blendEquation!==ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new D,tl=new ce,Bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}};var zl=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fl=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var xg=0,di=new $t,vh=new xn,qr=new D,ni=new dr,Ba=new dr,gn=new D,Ht=class n extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?Fl:zl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(ni.min,Ba.min),ni.expandByPoint(gn),gn.addVectors(ni.max,Ba.max),ni.expandByPoint(gn)):(ni.expandByPoint(Ba.min),ni.expandByPoint(Ba.max))}ni.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)gn.fromBufferAttribute(o,h),l&&(qr.fromBufferAttribute(e,h),gn.add(qr)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let b=0;b<o;b++)h[b]=new D,f[b]=new D;let c=new D,u=new D,d=new D,m=new ce,x=new ce,g=new ce,p=new D,_=new D;function y(b,B,W){c.fromArray(r,b*3),u.fromArray(r,B*3),d.fromArray(r,W*3),m.fromArray(a,b*2),x.fromArray(a,B*2),g.fromArray(a,W*2),u.sub(c),d.sub(c),x.sub(m),g.sub(m);let j=1/(x.x*g.y-g.x*x.y);isFinite(j)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(j),_.copy(d).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(j),h[b].add(p),h[B].add(p),h[W].add(p),f[b].add(_),f[B].add(_),f[W].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let b=0,B=M.length;b<B;++b){let W=M[b],j=W.start,O=W.count;for(let V=j,Y=j+O;V<Y;V+=3)y(i[V+0],i[V+1],i[V+2])}let C=new D,w=new D,P=new D,k=new D;function E(b){P.fromArray(s,b*3),k.copy(P);let B=h[b];C.copy(B),C.sub(P.multiplyScalar(P.dot(B))).normalize(),w.crossVectors(k,B);let j=w.dot(f[b])<0?-1:1;l[b*4]=C.x,l[b*4+1]=C.y,l[b*4+2]=C.z,l[b*4+3]=j}for(let b=0,B=M.length;b<B;++b){let W=M[b],j=W.start,O=W.count;for(let V=j,Y=j+O;V<Y;V+=3)E(i[V+0]),E(i[V+1]),E(i[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new D,s=new D,a=new D,o=new D,l=new D,h=new D,f=new D,c=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(f),l.add(f),h.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let p=0;p<f;p++)u[m++]=h[d++]}return new Bt(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let d=h[c];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],c=s[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new $t,ir=new Qa,nl=new pr,Nd=new D,Yr=new D,Zr=new D,Jr=new D,_h=new D,il=new D,sl=new ce,rl=new ce,al=new ce,Ud=new D,Od=new D,zd=new D,ol=new D,ll=new D,G=class extends xn{constructor(e=new Ht,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){il.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let f=o[l],c=s[l];f!==0&&(_h.fromBufferAttribute(c,e),a?il.addScaledVector(_h,f):il.addScaledVector(_h.sub(t),f))}t.add(il)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),ir.copy(e.ray).recast(e.near),!(nl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(nl,Nd)===null||ir.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Dd.copy(s).invert(),ir.copy(e.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,C=y;M<C;M+=3){let w=o.getX(M),P=o.getX(M+1),k=o.getX(M+2);r=cl(this,p,e,i,h,f,c,w,P,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);r=cl(this,a,e,i,h,f,c,_,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,C=y;M<C;M+=3){let w=M,P=M+1,k=M+2;r=cl(this,p,e,i,h,f,c,w,P,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,M=g+2;r=cl(this,a,e,i,h,f,c,_,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function vg(n,e,t,i,r,s,a,o){let l;if(e.side===yn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ns,o),l===null)return null;ll.copy(o),ll.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ll);return h<t.near||h>t.far?null:{distance:h,point:ll.clone(),object:n}}function cl(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,Yr),n.getVertexPosition(l,Zr),n.getVertexPosition(h,Jr);let f=vg(n,e,t,i,Yr,Zr,Jr,ol);if(f){r&&(sl.fromBufferAttribute(r,o),rl.fromBufferAttribute(r,l),al.fromBufferAttribute(r,h),f.uv=lr.getInterpolation(ol,Yr,Zr,Jr,sl,rl,al,new ce)),s&&(sl.fromBufferAttribute(s,o),rl.fromBufferAttribute(s,l),al.fromBufferAttribute(s,h),f.uv1=lr.getInterpolation(ol,Yr,Zr,Jr,sl,rl,al,new ce),f.uv2=f.uv1),a&&(Ud.fromBufferAttribute(a,o),Od.fromBufferAttribute(a,l),zd.fromBufferAttribute(a,h),f.normal=lr.getInterpolation(ol,Yr,Zr,Jr,Ud,Od,zd,new D),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new D,materialIndex:0};lr.getNormal(Yr,Zr,Jr,c.normal),f.face=c}return f}var wn=class n extends Ht{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(c,2));function m(x,g,p,_,y,M,C,w,P,k,E){let b=M/P,B=C/k,W=M/2,j=C/2,O=w/2,V=P+1,Y=k+1,se=0,ae=0,re=new D;for(let ue=0;ue<Y;ue++){let he=ue*B-j;for(let Re=0;Re<V;Re++){let ee=Re*b-W;re[x]=ee*_,re[g]=he*y,re[p]=O,h.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=w>0?1:-1,f.push(re.x,re.y,re.z),c.push(Re/P),c.push(1-ue/k),se+=1}}for(let ue=0;ue<k;ue++)for(let he=0;he<P;he++){let Re=u+he+V*ue,ee=u+he+V*(ue+1),de=u+(he+1)+V*(ue+1),Ne=u+(he+1)+V*ue;l.push(Re,ee,Ne),l.push(ee,de,Ne),ae+=6}o.addGroup(d,ae,E),d+=ae,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=fa(n[t]);for(let r in i)e[r]=i[r]}return e}function _g(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zp(n){return n.getRenderTarget()===null?n.outputColorSpace:Pt.workingColorSpace}var Fs={clone:fa,merge:Hn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Bl=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ls}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=class extends Bl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Kr=1,Wh=class extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nn($r,Kr,e,t);r.layers=this.layers,this.add(r);let s=new Nn($r,Kr,e,t);s.layers=this.layers,this.add(s);let a=new Nn($r,Kr,e,t);a.layers=this.layers,this.add(a);let o=new Nn($r,Kr,e,t);o.layers=this.layers,this.add(o);let l=new Nn($r,Kr,e,t);l.layers=this.layers,this.add(l);let h=new Nn($r,Kr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===ls)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hl=class extends gi{constructor(e,t,i,r,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,i,r,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xh=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(qa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ur?nn:mi),this.texture=new Hl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Yi});s.uniforms.tEquirect.value=t;let a=new G(r,s),o=t.minFilter;return t.minFilter===Ka&&(t.minFilter=pi),new Wh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Mh=new D,Sg=new D,bg=new Et,os=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mh.subVectors(i,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bg.getNormalMatrix(e),r=this.coplanarPoint(Mh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new pr,hl=new D,eo=class{constructor(e=new os,t=new os,i=new os,r=new os,s=new os,a=new os){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ls){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],f=r[5],c=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],p=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-s,u-h,g-d,M-p).normalize(),i[1].setComponents(l+s,u+h,g+d,M+p).normalize(),i[2].setComponents(l+a,u+f,g+m,M+_).normalize(),i[3].setComponents(l-a,u-f,g-m,M-_).normalize(),i[4].setComponents(l-o,u-c,g-x,M-y).normalize(),t===ls)i[5].setComponents(l+o,u+c,g+x,M+y).normalize();else if(t===Cl)i[5].setComponents(o,c,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Tg(n,e){let t=e.isWebGL2,i=new WeakMap;function r(h,f){let c=h.array,u=h.usage,d=c.byteLength,m=n.createBuffer();n.bindBuffer(f,m),n.bufferData(f,c,u),h.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:d}}function s(h,f,c){let u=f.array,d=f._updateRange,m=f.updateRanges;if(n.bindBuffer(c,h),d.count===-1&&m.length===0&&n.bufferSubData(c,0,u),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];t?n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}f.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):n.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);f&&(n.deleteBuffer(f.buffer),i.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,r(h,f));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,h,f),c.version=h.version}}return{get:a,remove:o,update:l}}var hs=class n extends Ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,f=l+1,c=e/o,u=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let y=0;y<h;y++){let M=y*c-s;m.push(M,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+h*p,M=_+h*(p+1),C=_+1+h*(p+1),w=_+1+h*p;d.push(y,M,w),d.push(M,C,w)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`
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
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dy=`#ifdef USE_GRADIENTMAP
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
}`,py=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,Ty=`struct PhysicalMaterial {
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
}`,wy=`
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ly=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hy=`#ifdef USE_MORPHNORMALS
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
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Dx=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:wg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Og,beginnormal_vertex:zg,bsdfs:Fg,iridescence_fragment:Bg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:sy,envmap_common_pars_fragment:ry,envmap_pars_fragment:ay,envmap_pars_vertex:oy,envmap_physical_pars_fragment:vy,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:hy,fog_fragment:uy,fog_pars_fragment:fy,gradientmap_pars_fragment:dy,lightmap_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:yy,lights_pars_begin:xy,lights_toon_fragment:_y,lights_toon_pars_fragment:My,lights_phong_fragment:Ey,lights_phong_pars_fragment:Sy,lights_physical_fragment:by,lights_physical_pars_fragment:Ty,lights_fragment_begin:wy,lights_fragment_maps:Ay,lights_fragment_end:Ry,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Oy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Fy,morphcolor_vertex:By,morphnormal_vertex:Hy,morphtarget_pars_vertex:ky,morphtarget_vertex:Gy,normal_fragment_begin:Vy,normal_fragment_maps:Wy,normal_pars_fragment:Xy,normal_pars_vertex:qy,normal_vertex:Yy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:jy,opaque_fragment:Qy,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:yx,tonemapping_pars_fragment:xx,transmission_fragment:vx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:Ex,uv_vertex:Sx,worldpos_vertex:bx,background_vert:Tx,background_frag:wx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Ix,depth_frag:Lx,distanceRGBA_vert:Dx,distanceRGBA_frag:Nx,equirect_vert:Ux,equirect_frag:Ox,linedashed_vert:zx,linedashed_frag:Fx,meshbasic_vert:Bx,meshbasic_frag:Hx,meshlambert_vert:kx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:Xx,meshnormal_frag:qx,meshphong_vert:Yx,meshphong_frag:Zx,meshphysical_vert:Jx,meshphysical_frag:$x,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Qx,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},Ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Xi={basic:{uniforms:Hn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Hn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Hn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Hn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Hn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Hn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Hn([Ae.points,Ae.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Hn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Hn([Ae.common,Ae.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Hn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Hn([Ae.sprite,Ae.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Hn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Hn([Ae.lights,Ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Xi.physical={uniforms:Hn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var ul={r:0,b:0,g:0};function rv(n,e,t,i,r,s,a){let o=new ke(0),l=s===!0?0:1,h,f,c=null,u=0,d=null;function m(g,p){let _=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ac)?(f===void 0&&(f=new G(new wn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:fa(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Nt,(c!==y||u!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new G(new hs(2,2),new rn({name:"BackgroundMaterial",uniforms:fa(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,p){g.getRGB(ul,zp(n)),i.buffers.color.setClear(ul.r,ul.g,ul.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function av(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=g(null),h=l,f=!1;function c(O,V,Y,se,ae){let re=!1;if(a){let ue=x(se,Y,V);h!==ue&&(h=ue,d(h.object)),re=p(O,se,Y,ae),re&&_(O,se,Y,ae)}else{let ue=V.wireframe===!0;(h.geometry!==se.id||h.program!==Y.id||h.wireframe!==ue)&&(h.geometry=se.id,h.program=Y.id,h.wireframe=ue,re=!0)}ae!==null&&t.update(ae,n.ELEMENT_ARRAY_BUFFER),(re||f)&&(f=!1,k(O,V,Y,se),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ae).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(O){return i.isWebGL2?n.bindVertexArray(O):s.bindVertexArrayOES(O)}function m(O){return i.isWebGL2?n.deleteVertexArray(O):s.deleteVertexArrayOES(O)}function x(O,V,Y){let se=Y.wireframe===!0,ae=o[O.id];ae===void 0&&(ae={},o[O.id]=ae);let re=ae[V.id];re===void 0&&(re={},ae[V.id]=re);let ue=re[se];return ue===void 0&&(ue=g(u()),re[se]=ue),ue}function g(O){let V=[],Y=[],se=[];for(let ae=0;ae<r;ae++)V[ae]=0,Y[ae]=0,se[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:se,object:O,attributes:{},index:null}}function p(O,V,Y,se){let ae=h.attributes,re=V.attributes,ue=0,he=Y.getAttributes();for(let Re in he)if(he[Re].location>=0){let de=ae[Re],Ne=re[Re];if(Ne===void 0&&(Re==="instanceMatrix"&&O.instanceMatrix&&(Ne=O.instanceMatrix),Re==="instanceColor"&&O.instanceColor&&(Ne=O.instanceColor)),de===void 0||de.attribute!==Ne||Ne&&de.data!==Ne.data)return!0;ue++}return h.attributesNum!==ue||h.index!==se}function _(O,V,Y,se){let ae={},re=V.attributes,ue=0,he=Y.getAttributes();for(let Re in he)if(he[Re].location>=0){let de=re[Re];de===void 0&&(Re==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),Re==="instanceColor"&&O.instanceColor&&(de=O.instanceColor));let Ne={};Ne.attribute=de,de&&de.data&&(Ne.data=de.data),ae[Re]=Ne,ue++}h.attributes=ae,h.attributesNum=ue,h.index=se}function y(){let O=h.newAttributes;for(let V=0,Y=O.length;V<Y;V++)O[V]=0}function M(O){C(O,0)}function C(O,V){let Y=h.newAttributes,se=h.enabledAttributes,ae=h.attributeDivisors;Y[O]=1,se[O]===0&&(n.enableVertexAttribArray(O),se[O]=1),ae[O]!==V&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,V),ae[O]=V)}function w(){let O=h.newAttributes,V=h.enabledAttributes;for(let Y=0,se=V.length;Y<se;Y++)V[Y]!==O[Y]&&(n.disableVertexAttribArray(Y),V[Y]=0)}function P(O,V,Y,se,ae,re,ue){ue===!0?n.vertexAttribIPointer(O,V,Y,ae,re):n.vertexAttribPointer(O,V,Y,se,ae,re)}function k(O,V,Y,se){if(i.isWebGL2===!1&&(O.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ae=se.attributes,re=Y.getAttributes(),ue=V.defaultAttributeValues;for(let he in re){let Re=re[he];if(Re.location>=0){let ee=ae[he];if(ee===void 0&&(he==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),he==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor)),ee!==void 0){let de=ee.normalized,Ne=ee.itemSize,Xe=t.get(ee);if(Xe===void 0)continue;let Be=Xe.buffer,it=Xe.type,ft=Xe.bytesPerElement,qe=i.isWebGL2===!0&&(it===n.INT||it===n.UNSIGNED_INT||ee.gpuType===Tp);if(ee.isInterleavedBufferAttribute){let ht=ee.data,z=ht.stride,be=ee.offset;if(ht.isInstancedInterleavedBuffer){for(let le=0;le<Re.locationSize;le++)C(Re.location+le,ht.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let le=0;le<Re.locationSize;le++)M(Re.location+le);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let le=0;le<Re.locationSize;le++)P(Re.location+le,Ne/Re.locationSize,it,de,z*ft,(be+Ne/Re.locationSize*le)*ft,qe)}else{if(ee.isInstancedBufferAttribute){for(let ht=0;ht<Re.locationSize;ht++)C(Re.location+ht,ee.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ht=0;ht<Re.locationSize;ht++)M(Re.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ht=0;ht<Re.locationSize;ht++)P(Re.location+ht,Ne/Re.locationSize,it,de,Ne*ft,Ne/Re.locationSize*ht*ft,qe)}}else if(ue!==void 0){let de=ue[he];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Re.location,de);break;case 3:n.vertexAttrib3fv(Re.location,de);break;case 4:n.vertexAttrib4fv(Re.location,de);break;default:n.vertexAttrib1fv(Re.location,de)}}}}w()}function E(){W();for(let O in o){let V=o[O];for(let Y in V){let se=V[Y];for(let ae in se)m(se[ae].object),delete se[ae];delete V[Y]}delete o[O]}}function b(O){if(o[O.id]===void 0)return;let V=o[O.id];for(let Y in V){let se=V[Y];for(let ae in se)m(se[ae].object),delete se[ae];delete V[Y]}delete o[O.id]}function B(O){for(let V in o){let Y=o[V];if(Y[O.id]===void 0)continue;let se=Y[O.id];for(let ae in se)m(se[ae].object),delete se[ae];delete Y[O.id]}}function W(){j(),f=!0,h!==l&&(h=l,d(h.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:W,resetDefaultState:j,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:M,disableUnusedAttributes:w}}function ov(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,c){n.drawArrays(s,f,c),t.update(c,s,1)}function l(f,c,u){if(u===0)return;let d,m;if(r)d=n,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,f,c,u),t.update(c,s,u)}function h(f,c,u){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u;m++)this.render(f[m],c[m]);else{d.multiDrawArraysWEBGL(s,f,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];t.update(m,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function lv(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,M=a||e.has("OES_texture_float"),C=y&&M,w=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:w}}function cv(n){let e=this,t=null,i=0,r=!1,s=!1,a=new os,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||r;return r=u,i=c.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,d){let m=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,p=n.get(c);if(!r||m===null||m.length===0||s&&!g)s?f(null):h();else{let _=s?0:i,y=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,y,d);for(let C=0;C!==y;++C)M[C]=t[C];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,u,d,m){let x=c!==null?c.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(c[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function hv(n){let e=new WeakMap;function t(a,o){return o===Oh?a.mapping=ca:o===zh&&(a.mapping=ha),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oh||o===zh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Xh(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var da=class extends Bl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ia=4,Fd=[.125,.215,.35,.446,.526,.582],or=20,Eh=new da,Bd=new ke,Sh=null,bh=0,Th=0,rr=(1+Math.sqrt(5))/2,jr=1/rr,Hd=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,rr,jr),new D(0,rr,-jr),new D(jr,0,rr),new D(-jr,0,rr),new D(rr,jr,0),new D(-rr,jr,0)],pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,bh,Th),e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Ii,format:Pi,colorSpace:cs,depthBuffer:!1},r=kd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(s)),this._blurMaterial=fv(s,e,t)}return r}_compileMaterial(e){let t=new G(this._lodPlanes[0],e);this._renderer.compile(t,Eh)}_sceneToCubeUV(e,t,i,r){let o=new Nn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(Bd),f.toneMapping=Ls,f.autoClear=!1;let d=new Ye({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new G(new wn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Bd),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let y=this._cubeSize;fl(r,_*y,p>2?y:0,y,y),f.setRenderTarget(r),x&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ca||e.mapping===ha;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new G(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;fl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Eh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(r-1)%Hd.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new G(this._lodPlanes[r],h),u=h.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=s/m,g=isFinite(s)?1+Math.floor(f*x):or;g>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let p=[],_=0;for(let P=0;P<or;++P){let k=P/x,E=Math.exp(-k*k/2);p.push(E),P===0?_+=E:P<g&&(_+=2*E)}for(let P=0;P<p.length;P++)p[P]=p[P]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let M=this._sizeLods[r],C=3*M*(r>y-ia?r-y+ia:0),w=4*(this._cubeSize-M);fl(t,C,w,3*M,2*M),l.setRenderTarget(t),l.render(c,Eh)}};function uv(n){let e=[],t=[],i=[],r=n,s=n-ia+1+Fd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ia?l=Fd[a-n+ia-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let w=0;w<d;w++){let P=w%3*2/3-1,k=w>2?0:-1,E=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];_.set(E,x*m*w),y.set(u,g*m*w);let b=[w,w,w,w,w,w];M.set(b,p*m*w)}let C=new Ht;C.setAttribute("position",new Bt(_,x)),C.setAttribute("uv",new Bt(y,g)),C.setAttribute("faceIndex",new Bt(M,p)),e.push(C),r>ia&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kd(n,e,t){let i=new Vn(n,e,t);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fv(n,e,t){let i=new Float32Array(or),r=new D(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Gd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Vd(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function dv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Oh||l===zh,f=l===ca||l===ha;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new pa(n)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||f&&c&&r(c)){t===null&&(t=new pa(n));let u=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function r(o){let l=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function pv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mv(n,e,t,i){let r={},s=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(c){let u=c.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],n.ARRAY_BUFFER)}}function h(c){let u=[],d=c.index,m=c.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,M=_.length;y<M;y+=3){let C=_[y+0],w=_[y+1],P=_[y+2];u.push(C,w,w,P,P,C)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let C=y+0,w=y+1,P=y+2;u.push(C,w,w,P,P,C)}}else return;let g=new(Up(u)?Fl:zl)(u,1);g.version=x;let p=s.get(c);p&&e.remove(p),s.set(c,g)}function f(c){let u=s.get(c);if(u){let d=c.index;d!==null&&u.version<d.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function gv(n,e,t,i){let r=i.isWebGL2,s;function a(d){s=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function f(d,m){n.drawElements(s,m,o,d*l),t.update(m,s,1)}function c(d,m,x){if(x===0)return;let g,p;if(r)g=n,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](s,m,o,d*l,x),t.update(m,s,x)}function u(d,m,x){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(s,m,0,o,d,0,x);let p=0;for(let _=0;_<x;_++)p+=m[_];t.update(p,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=c,this.renderMultiDraw=u}function yv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function xv(n,e){return n[0]-e[0]}function vv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function _v(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new Wt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,f,c){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let d=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=d!==void 0?d.length:0,x=s.get(f);if(x===void 0||x.count!==m){let O=function(){W.dispose(),s.delete(f),f.removeEventListener("dispose",O)};x!==void 0&&x.texture.dispose();let _=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,C=f.morphAttributes.position||[],w=f.morphAttributes.normal||[],P=f.morphAttributes.color||[],k=0;_===!0&&(k=1),y===!0&&(k=2),M===!0&&(k=3);let E=f.attributes.position.count*k,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let B=new Float32Array(E*b*4*m),W=new Nl(B,E,b,m);W.type=Is,W.needsUpdate=!0;let j=k*4;for(let V=0;V<m;V++){let Y=C[V],se=w[V],ae=P[V],re=E*b*4*V;for(let ue=0;ue<Y.count;ue++){let he=ue*j;_===!0&&(a.fromBufferAttribute(Y,ue),B[re+he+0]=a.x,B[re+he+1]=a.y,B[re+he+2]=a.z,B[re+he+3]=0),y===!0&&(a.fromBufferAttribute(se,ue),B[re+he+4]=a.x,B[re+he+5]=a.y,B[re+he+6]=a.z,B[re+he+7]=0),M===!0&&(a.fromBufferAttribute(ae,ue),B[re+he+8]=a.x,B[re+he+9]=a.y,B[re+he+10]=a.z,B[re+he+11]=ae.itemSize===4?a.w:1)}}x={count:m,texture:W,size:new ce(E,b)},s.set(f,x),f.addEventListener("dispose",O)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];let p=f.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",u),c.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let d=u===void 0?0:u.length,m=i[f.id];if(m===void 0||m.length!==d){m=[];for(let y=0;y<d;y++)m[y]=[y,0];i[f.id]=m}for(let y=0;y<d;y++){let M=m[y];M[0]=y,M[1]=u[y]}m.sort(vv);for(let y=0;y<8;y++)y<d&&m[y][1]?(o[y][0]=m[y][0],o[y][1]=m[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(xv);let x=f.morphAttributes.position,g=f.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=o[y],C=M[0],w=M[1];C!==Number.MAX_SAFE_INTEGER&&w?(x&&f.getAttribute("morphTarget"+y)!==x[C]&&f.setAttribute("morphTarget"+y,x[C]),g&&f.getAttribute("morphNormal"+y)!==g[C]&&f.setAttribute("morphNormal"+y,g[C]),r[y]=w,p+=w):(x&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),g&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),r[y]=0)}let _=f.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Mv(n,e,t,i){let r=new WeakMap;function s(l){let h=i.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return c}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var kl=class extends gi{constructor(e,t,i,r,s,a,o,l,h,f){if(f=f!==void 0?f:hr,f!==hr&&f!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===hr&&(i=Ps),i===void 0&&f===ua&&(i=cr),super(null,r,s,a,o,l,f,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bp=new gi,Hp=new kl(1,1);Hp.compareFunction=Np;var kp=new Nl,Gp=new Vh,Vp=new Hl,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Wd[r];if(s===void 0&&(s=new Float32Array(r),Wd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cc(n,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),hn(t,i)}}function Av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Yd.set(i),n.uniformMatrix3fv(this.addr,!1,Yd),hn(t,i)}}function Rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;qd.set(i),n.uniformMatrix4fv(this.addr,!1,qd),hn(t,i)}}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function zv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Hp:Bp;t.setTexture2D(e||s,r)}function Fv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Gp,r)}function Bv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vp,r)}function Hv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||kp,r)}function kv(n){switch(n){case 5126:return Ev;case 35664:return Sv;case 35665:return bv;case 35666:return Tv;case 35674:return wv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Gv(n,e){n.uniform1fv(this.addr,e)}function Vv(n,e){let t=Ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Wv(n,e){let t=Ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Xv(n,e){let t=Ea(e,this.size,4);n.uniform4fv(this.addr,t)}function qv(n,e){let t=Ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yv(n,e){let t=Ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zv(n,e){let t=Ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jv(n,e){n.uniform1iv(this.addr,e)}function $v(n,e){n.uniform2iv(this.addr,e)}function Kv(n,e){n.uniform3iv(this.addr,e)}function jv(n,e){n.uniform4iv(this.addr,e)}function Qv(n,e){n.uniform1uiv(this.addr,e)}function e_(n,e){n.uniform2uiv(this.addr,e)}function t_(n,e){n.uniform3uiv(this.addr,e)}function n_(n,e){n.uniform4uiv(this.addr,e)}function i_(n,e,t){let i=this.cache,r=e.length,s=cc(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Bp,s[a])}function s_(n,e,t){let i=this.cache,r=e.length,s=cc(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Gp,s[a])}function r_(n,e,t){let i=this.cache,r=e.length,s=cc(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Vp,s[a])}function a_(n,e,t){let i=this.cache,r=e.length,s=cc(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||kp,s[a])}function o_(n){switch(n){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Zv;case 5124:case 35670:return Jv;case 35667:case 35671:return $v;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Jd(n,e){n.seq.push(e),n.map[e.id]=e}function l_(n,e,t){let i=n.name,r=i.length;for(wh.lastIndex=0;;){let s=wh.exec(i),a=wh.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Jd(t,h===void 0?new qh(o,n,e):new Yh(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new Zh(o),Jd(t,c)),t=c}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);l_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function $d(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var c_=37297,h_=0;function u_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function f_(n){let e=Pt.getPrimaries(Pt.workingColorSpace),t=Pt.getPrimaries(n),i;switch(e===t?i="":e===Rl&&t===Al?i="LinearDisplayP3ToLinearSRGB":e===Al&&t===Rl&&(i="LinearSRGBToLinearDisplayP3"),n){case cs:case oc:return[i,"LinearTransferOETF"];case nn:case Pu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+u_(n.getShaderSource(e),a)}else return r}function d_(n,e){let t=f_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function p_(n,e){let t;switch(e){case Tu:t="Linear";break;case wu:t="Reinhard";break;case Au:t="OptimizedCineon";break;case po:t="ACESFilmic";break;case Ru:t="AgX";break;case T0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function m_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(sa).join(`
`)}function g_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(sa).join(`
`)}function y_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function sa(n){return n!==""}function jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(v_,M_)}var __=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function M_(n,e){let t=xt[e];if(t===void 0){let i=__.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(E_,S_)}function S_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tp(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ep?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function T_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ca:case ha:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ha:e="ENVMAP_MODE_REFRACTION";break}return e}function A_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sp:e="ENVMAP_BLENDING_MULTIPLY";break;case S0:e="ENVMAP_BLENDING_MIX";break;case b0:e="ENVMAP_BLENDING_ADD";break}return e}function R_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function C_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=b_(t),h=T_(t),f=w_(t),c=A_(t),u=R_(t),d=t.isWebGL2?"":m_(t),m=g_(t),x=y_(s),g=r.createProgram(),p,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sa).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sa).join(`
`),_.length>0&&(_+=`
`)):(p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),_=[d,tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Jh(a),a=jd(a,t),a=Qd(a,t),o=Jh(o),o=jd(o,t),o=Qd(o,t),a=ep(a),o=ep(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+p+a,C=y+_+o,w=$d(r,r.VERTEX_SHADER,M),P=$d(r,r.FRAGMENT_SHADER,C);r.attachShader(g,w),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function k(W){if(n.debug.checkShaderErrors){let j=r.getProgramInfoLog(g).trim(),O=r.getShaderInfoLog(w).trim(),V=r.getShaderInfoLog(P).trim(),Y=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,w,P);else{let ae=Kd(r,w,"vertex"),re=Kd(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+ae+`
`+re)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(O===""||V==="")&&(se=!1);se&&(W.diagnostics={runnable:Y,programLog:j,vertexShader:{log:O,prefix:p},fragmentShader:{log:V,prefix:_}})}r.deleteShader(w),r.deleteShader(P),E=new la(r,g),b=x_(r,g)}let E;this.getUniforms=function(){return E===void 0&&k(this),E};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,c_)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=P,this}var P_=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kh(e),t.set(e,i)),i}},Kh=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(n,e,t,i,r,s,a){let o=new Ol,l=new $h,h=[],f=r.isWebGL2,c=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function g(E,b,B,W,j){let O=W.fog,V=j.geometry,Y=E.isMeshStandardMaterial?W.environment:null,se=(E.isMeshStandardMaterial?t:e).get(E.envMap||Y),ae=se&&se.mapping===ac?se.image.height:null,re=m[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=ue!==void 0?ue.length:0,Re=0;V.morphAttributes.position!==void 0&&(Re=1),V.morphAttributes.normal!==void 0&&(Re=2),V.morphAttributes.color!==void 0&&(Re=3);let ee,de,Ne,Xe;if(re){let zn=Xi[re];ee=zn.vertexShader,de=zn.fragmentShader}else ee=E.vertexShader,de=E.fragmentShader,l.update(E),Ne=l.getVertexShaderID(E),Xe=l.getFragmentShaderID(E);let Be=n.getRenderTarget(),it=j.isInstancedMesh===!0,ft=j.isBatchedMesh===!0,qe=!!E.map,ht=!!E.matcap,z=!!se,be=!!E.aoMap,le=!!E.lightMap,Ee=!!E.bumpMap,oe=!!E.normalMap,Je=!!E.displacementMap,Oe=!!E.emissiveMap,T=!!E.metalnessMap,S=!!E.roughnessMap,Z=E.anisotropy>0,ve=E.clearcoat>0,ge=E.iridescence>0,pe=E.sheen>0,Ve=E.transmission>0,Ce=Z&&!!E.anisotropyMap,He=ve&&!!E.clearcoatMap,Qe=ve&&!!E.clearcoatNormalMap,pt=ve&&!!E.clearcoatRoughnessMap,ye=ge&&!!E.iridescenceMap,Ct=ge&&!!E.iridescenceThicknessMap,Tt=pe&&!!E.sheenColorMap,ut=pe&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Ge=!!E.specularColorMap,yt=!!E.specularIntensityMap,It=Ve&&!!E.transmissionMap,Kt=Ve&&!!E.thicknessMap,_t=!!E.gradientMap,we=!!E.alphaMap,H=E.alphaTest>0,Pe=!!E.alphaHash,Ie=!!E.extensions,st=!!V.attributes.uv1,et=!!V.attributes.uv2,Ot=!!V.attributes.uv3,zt=Ls;return E.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(zt=n.toneMapping),{isWebGL2:f,shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:de,defines:E.defines,customVertexShaderID:Ne,customFragmentShaderID:Xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ft,instancing:it,instancingColor:it&&j.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:cs,map:qe,matcap:ht,envMap:z,envMapMode:z&&se.mapping,envMapCubeUVHeight:ae,aoMap:be,lightMap:le,bumpMap:Ee,normalMap:oe,displacementMap:u&&Je,emissiveMap:Oe,normalMapObjectSpace:oe&&E.normalMapType===z0,normalMapTangentSpace:oe&&E.normalMapType===Dp,metalnessMap:T,roughnessMap:S,anisotropy:Z,anisotropyMap:Ce,clearcoat:ve,clearcoatMap:He,clearcoatNormalMap:Qe,clearcoatRoughnessMap:pt,iridescence:ge,iridescenceMap:ye,iridescenceThicknessMap:Ct,sheen:pe,sheenColorMap:Tt,sheenRoughnessMap:ut,specularMap:$e,specularColorMap:Ge,specularIntensityMap:yt,transmission:Ve,transmissionMap:It,thicknessMap:Kt,gradientMap:_t,opaque:E.transparent===!1&&E.blending===aa,alphaMap:we,alphaTest:H,alphaHash:Pe,combine:E.combine,mapUv:qe&&x(E.map.channel),aoMapUv:be&&x(E.aoMap.channel),lightMapUv:le&&x(E.lightMap.channel),bumpMapUv:Ee&&x(E.bumpMap.channel),normalMapUv:oe&&x(E.normalMap.channel),displacementMapUv:Je&&x(E.displacementMap.channel),emissiveMapUv:Oe&&x(E.emissiveMap.channel),metalnessMapUv:T&&x(E.metalnessMap.channel),roughnessMapUv:S&&x(E.roughnessMap.channel),anisotropyMapUv:Ce&&x(E.anisotropyMap.channel),clearcoatMapUv:He&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(E.sheenRoughnessMap.channel),specularMapUv:$e&&x(E.specularMap.channel),specularColorMapUv:Ge&&x(E.specularColorMap.channel),specularIntensityMapUv:yt&&x(E.specularIntensityMap.channel),transmissionMapUv:It&&x(E.transmissionMap.channel),thicknessMapUv:Kt&&x(E.thicknessMap.channel),alphaMapUv:we&&x(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(oe||Z),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:st,vertexUv2s:et,vertexUv3s:Ot,pointsUvs:j.isPoints===!0&&!!V.attributes.uv&&(qe||we),fog:!!O,useFog:E.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:j.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:qe&&E.map.isVideoTexture===!0&&Pt.getTransfer(E.map.colorSpace)===Nt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===sn,flipSided:E.side===yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Ie&&E.extensions.derivatives===!0,extensionFragDepth:Ie&&E.extensions.fragDepth===!0,extensionDrawBuffers:Ie&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ie&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)b.push(B),b.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(_(b,E),y(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function M(E){let b=m[E.type],B;if(b){let W=Xi[b];B=Fs.clone(W.uniforms)}else B=E.uniforms;return B}function C(E,b){let B;for(let W=0,j=h.length;W<j;W++){let O=h[W];if(O.cacheKey===b){B=O,++B.usedTimes;break}}return B===void 0&&(B=new C_(n,b,E,s),h.push(B)),B}function w(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function P(E){l.remove(E)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:k}}function L_(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function D_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c,u,d,m,x,g){let p=n[e];return p===void 0?(p={id:c.id,object:c,geometry:u,material:d,groupOrder:m,renderOrder:c.renderOrder,z:x,group:g},n[e]=p):(p.id=c.id,p.object=c,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=x,p.group=g),e++,p}function o(c,u,d,m,x,g){let p=a(c,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(c,u,d,m,x,g){let p=a(c,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function h(c,u){t.length>1&&t.sort(c||D_),i.length>1&&i.sort(u||np),r.length>1&&r.sort(u||np)}function f(){for(let c=e,u=n.length;c<u;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:h}}function N_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new ip,n.set(i,[a])):r>=s.length?(a=new ip,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function U_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function O_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var z_=0;function F_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B_(n,e){let t=new U_,i=O_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new D);let s=new D,a=new $t,o=new $t;function l(f,c){let u=0,d=0,m=0;for(let W=0;W<9;W++)r.probe[W].set(0,0,0);let x=0,g=0,p=0,_=0,y=0,M=0,C=0,w=0,P=0,k=0,E=0;f.sort(F_);let b=c===!0?Math.PI:1;for(let W=0,j=f.length;W<j;W++){let O=f[W],V=O.color,Y=O.intensity,se=O.distance,ae=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=V.r*Y*b,d+=V.g*Y*b,m+=V.b*Y*b;else if(O.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(O.sh.coefficients[re],Y);E++}else if(O.isDirectionalLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity*b),O.castShadow){let ue=O.shadow,he=i.get(O);he.shadowBias=ue.bias,he.shadowNormalBias=ue.normalBias,he.shadowRadius=ue.radius,he.shadowMapSize=ue.mapSize,r.directionalShadow[x]=he,r.directionalShadowMap[x]=ae,r.directionalShadowMatrix[x]=O.shadow.matrix,M++}r.directional[x]=re,x++}else if(O.isSpotLight){let re=t.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(V).multiplyScalar(Y*b),re.distance=se,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,r.spot[p]=re;let ue=O.shadow;if(O.map&&(r.spotLightMap[P]=O.map,P++,ue.updateMatrices(O),O.castShadow&&k++),r.spotLightMatrix[p]=ue.matrix,O.castShadow){let he=i.get(O);he.shadowBias=ue.bias,he.shadowNormalBias=ue.normalBias,he.shadowRadius=ue.radius,he.shadowMapSize=ue.mapSize,r.spotShadow[p]=he,r.spotShadowMap[p]=ae,w++}p++}else if(O.isRectAreaLight){let re=t.get(O);re.color.copy(V).multiplyScalar(Y),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),r.rectArea[_]=re,_++}else if(O.isPointLight){let re=t.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity*b),re.distance=O.distance,re.decay=O.decay,O.castShadow){let ue=O.shadow,he=i.get(O);he.shadowBias=ue.bias,he.shadowNormalBias=ue.normalBias,he.shadowRadius=ue.radius,he.shadowMapSize=ue.mapSize,he.shadowCameraNear=ue.camera.near,he.shadowCameraFar=ue.camera.far,r.pointShadow[g]=he,r.pointShadowMap[g]=ae,r.pointShadowMatrix[g]=O.shadow.matrix,C++}r.point[g]=re,g++}else if(O.isHemisphereLight){let re=t.get(O);re.skyColor.copy(O.color).multiplyScalar(Y*b),re.groundColor.copy(O.groundColor).multiplyScalar(Y*b),r.hemi[y]=re,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=m;let B=r.hash;(B.directionalLength!==x||B.pointLength!==g||B.spotLength!==p||B.rectAreaLength!==_||B.hemiLength!==y||B.numDirectionalShadows!==M||B.numPointShadows!==C||B.numSpotShadows!==w||B.numSpotMaps!==P||B.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=p,r.rectArea.length=_,r.point.length=g,r.hemi.length=y,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+P-k,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=E,B.directionalLength=x,B.pointLength=g,B.spotLength=p,B.rectAreaLength=_,B.hemiLength=y,B.numDirectionalShadows=M,B.numPointShadows=C,B.numSpotShadows=w,B.numSpotMaps=P,B.numLightProbes=E,r.version=z_++)}function h(f,c){let u=0,d=0,m=0,x=0,g=0,p=c.matrixWorldInverse;for(let _=0,y=f.length;_<y;_++){let M=f[_];if(M.isDirectionalLight){let C=r.directional[u];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(M.isSpotLight){let C=r.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let C=r.rectArea[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let C=r.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let C=r.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:l,setupView:h,state:r}}function sp(n,e){let t=new B_(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(c){i.push(c)}function o(c){r.push(c)}function l(c){t.setup(i,c)}function h(c){t.setupView(i,c)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function H_(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new sp(n,e),t.set(s,[l])):a>=o.length?(l=new sp(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var jh=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qh=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
}`;function V_(n,e,t){let i=new eo,r=new ce,s=new ce,a=new Wt,o=new jh({depthPacking:O0}),l=new Qh,h={},f=t.maxTextureSize,c={[Ns]:yn,[yn]:Ns,[sn]:sn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:k_,fragmentShader:G_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new G(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ep;let p=this.type;this.render=function(w,P,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Yi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let j=p!==as&&this.type===as,O=p===as&&this.type!==as;for(let V=0,Y=w.length;V<Y;V++){let se=w[V],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let re=ae.getFrameExtents();if(r.multiply(re),s.copy(ae.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,ae.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,ae.mapSize.y=s.y)),ae.map===null||j===!0||O===!0){let he=this.type!==as?{minFilter:kn,magFilter:kn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new Vn(r.x,r.y,he),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let ue=ae.getViewportCount();for(let he=0;he<ue;he++){let Re=ae.getViewport(he);a.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),W.viewport(a),ae.updateMatrices(se,he),i=ae.getFrustum(),M(P,k,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===as&&_(ae,k),ae.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,b,B)};function _(w,P){let k=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(r.x,r.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,k,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,k,d,x,null)}function y(w,P,k,E){let b=null,B=k.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)b=B;else if(b=k.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let W=b.uuid,j=P.uuid,O=h[W];O===void 0&&(O={},h[W]=O);let V=O[j];V===void 0&&(V=b.clone(),O[j]=V,P.addEventListener("dispose",C)),b=V}if(b.visible=P.visible,b.wireframe=P.wireframe,E===as?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:c[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=n.properties.get(b);W.light=k}return b}function M(w,P,k,E,b){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===as)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld);let j=e.update(w),O=w.material;if(Array.isArray(O)){let V=j.groups;for(let Y=0,se=V.length;Y<se;Y++){let ae=V[Y],re=O[ae.materialIndex];if(re&&re.visible){let ue=y(w,re,E,b);w.onBeforeShadow(n,w,P,k,j,ue,ae),n.renderBufferDirect(k,null,j,ue,w,ae),w.onAfterShadow(n,w,P,k,j,ue,ae)}}}else if(O.visible){let V=y(w,O,E,b);w.onBeforeShadow(n,w,P,k,j,V,null),n.renderBufferDirect(k,null,j,V,w,null),w.onAfterShadow(n,w,P,k,j,V,null)}}let W=w.children;for(let j=0,O=W.length;j<O;j++)M(W[j],P,k,E,b)}function C(w){w.target.removeEventListener("dispose",C);for(let k in h){let E=h[k],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function W_(n,e,t){let i=t.isWebGL2;function r(){let H=!1,Pe=new Wt,Ie=null,st=new Wt(0,0,0,0);return{setMask:function(et){Ie!==et&&!H&&(n.colorMask(et,et,et,et),Ie=et)},setLocked:function(et){H=et},setClear:function(et,Ot,zt,pn,zn){zn===!0&&(et*=pn,Ot*=pn,zt*=pn),Pe.set(et,Ot,zt,pn),st.equals(Pe)===!1&&(n.clearColor(et,Ot,zt,pn),st.copy(Pe))},reset:function(){H=!1,Ie=null,st.set(-1,0,0,0)}}}function s(){let H=!1,Pe=null,Ie=null,st=null;return{setTest:function(et){et?ft(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(et){Pe!==et&&!H&&(n.depthMask(et),Pe=et)},setFunc:function(et){if(Ie!==et){switch(et){case g0:n.depthFunc(n.NEVER);break;case y0:n.depthFunc(n.ALWAYS);break;case x0:n.depthFunc(n.LESS);break;case Sl:n.depthFunc(n.LEQUAL);break;case v0:n.depthFunc(n.EQUAL);break;case _0:n.depthFunc(n.GEQUAL);break;case M0:n.depthFunc(n.GREATER);break;case E0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=et}},setLocked:function(et){H=et},setClear:function(et){st!==et&&(n.clearDepth(et),st=et)},reset:function(){H=!1,Pe=null,Ie=null,st=null}}}function a(){let H=!1,Pe=null,Ie=null,st=null,et=null,Ot=null,zt=null,pn=null,zn=null;return{setTest:function(Ft){H||(Ft?ft(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ft){Pe!==Ft&&!H&&(n.stencilMask(Ft),Pe=Ft)},setFunc:function(Ft,Fn,Wi){(Ie!==Ft||st!==Fn||et!==Wi)&&(n.stencilFunc(Ft,Fn,Wi),Ie=Ft,st=Fn,et=Wi)},setOp:function(Ft,Fn,Wi){(Ot!==Ft||zt!==Fn||pn!==Wi)&&(n.stencilOp(Ft,Fn,Wi),Ot=Ft,zt=Fn,pn=Wi)},setLocked:function(Ft){H=Ft},setClear:function(Ft){zn!==Ft&&(n.clearStencil(Ft),zn=Ft)},reset:function(){H=!1,Pe=null,Ie=null,st=null,et=null,Ot=null,zt=null,pn=null,zn=null}}}let o=new r,l=new s,h=new a,f=new WeakMap,c=new WeakMap,u={},d={},m=new WeakMap,x=[],g=null,p=!1,_=null,y=null,M=null,C=null,w=null,P=null,k=null,E=new ke(0,0,0),b=0,B=!1,W=null,j=null,O=null,V=null,Y=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,re=0,ue=n.getParameter(n.VERSION);ue.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(ue)[1]),ae=re>=1):ue.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),ae=re>=2);let he=null,Re={},ee=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),Ne=new Wt().fromArray(ee),Xe=new Wt().fromArray(de);function Be(H,Pe,Ie,st){let et=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(H,Ot),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Ie;zt++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Pe,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(Pe+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Ot}let it={};it[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(it[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ft(n.DEPTH_TEST),l.setFunc(Sl),Oe(!1),T(Bf),ft(n.CULL_FACE),oe(Yi);function ft(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function qe(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ht(H,Pe){return d[H]!==Pe?(n.bindFramebuffer(H,Pe),d[H]=Pe,i&&(H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Pe),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Pe)),!0):!1}function z(H,Pe){let Ie=x,st=!1;if(H)if(Ie=m.get(Pe),Ie===void 0&&(Ie=[],m.set(Pe,Ie)),H.isWebGLMultipleRenderTargets){let et=H.texture;if(Ie.length!==et.length||Ie[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,zt=et.length;Ot<zt;Ot++)Ie[Ot]=n.COLOR_ATTACHMENT0+Ot;Ie.length=et.length,st=!0}}else Ie[0]!==n.COLOR_ATTACHMENT0&&(Ie[0]=n.COLOR_ATTACHMENT0,st=!0);else Ie[0]!==n.BACK&&(Ie[0]=n.BACK,st=!0);st&&(t.isWebGL2?n.drawBuffers(Ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ie))}function be(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let le={[ar]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};if(i)le[Gf]=n.MIN,le[Vf]=n.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(le[Gf]=H.MIN_EXT,le[Vf]=H.MAX_EXT)}let Ee={[i0]:n.ZERO,[s0]:n.ONE,[r0]:n.SRC_COLOR,[Nh]:n.SRC_ALPHA,[u0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[o0]:n.DST_ALPHA,[a0]:n.ONE_MINUS_SRC_COLOR,[Uh]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[f0]:n.CONSTANT_COLOR,[d0]:n.ONE_MINUS_CONSTANT_COLOR,[p0]:n.CONSTANT_ALPHA,[m0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(H,Pe,Ie,st,et,Ot,zt,pn,zn,Ft){if(H===Yi){p===!0&&(qe(n.BLEND),p=!1);return}if(p===!1&&(ft(n.BLEND),p=!0),H!==e0){if(H!==_||Ft!==B){if((y!==ar||w!==ar)&&(n.blendEquation(n.FUNC_ADD),y=ar,w=ar),Ft)switch(H){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case Hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,C=null,P=null,k=null,E.set(0,0,0),b=0,_=H,B=Ft}return}et=et||Pe,Ot=Ot||Ie,zt=zt||st,(Pe!==y||et!==w)&&(n.blendEquationSeparate(le[Pe],le[et]),y=Pe,w=et),(Ie!==M||st!==C||Ot!==P||zt!==k)&&(n.blendFuncSeparate(Ee[Ie],Ee[st],Ee[Ot],Ee[zt]),M=Ie,C=st,P=Ot,k=zt),(pn.equals(E)===!1||zn!==b)&&(n.blendColor(pn.r,pn.g,pn.b,zn),E.copy(pn),b=zn),_=H,B=!1}function Je(H,Pe){H.side===sn?qe(n.CULL_FACE):ft(n.CULL_FACE);let Ie=H.side===yn;Pe&&(Ie=!Ie),Oe(Ie),H.blending===aa&&H.transparent===!1?oe(Yi):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),o.setMask(H.colorWrite);let st=H.stencilWrite;h.setTest(st),st&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(H){W!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),W=H)}function T(H){H!==Km?(ft(n.CULL_FACE),H!==j&&(H===Bf?n.cullFace(n.BACK):H===jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),j=H}function S(H){H!==O&&(ae&&n.lineWidth(H),O=H)}function Z(H,Pe,Ie){H?(ft(n.POLYGON_OFFSET_FILL),(V!==Pe||Y!==Ie)&&(n.polygonOffset(Pe,Ie),V=Pe,Y=Ie)):qe(n.POLYGON_OFFSET_FILL)}function ve(H){H?ft(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function ge(H){H===void 0&&(H=n.TEXTURE0+se-1),he!==H&&(n.activeTexture(H),he=H)}function pe(H,Pe,Ie){Ie===void 0&&(he===null?Ie=n.TEXTURE0+se-1:Ie=he);let st=Re[Ie];st===void 0&&(st={type:void 0,texture:void 0},Re[Ie]=st),(st.type!==H||st.texture!==Pe)&&(he!==Ie&&(n.activeTexture(Ie),he=Ie),n.bindTexture(H,Pe||it[H]),st.type=H,st.texture=Pe)}function Ve(){let H=Re[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){Ne.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ne.copy(H))}function It(H){Xe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Xe.copy(H))}function Kt(H,Pe){let Ie=c.get(Pe);Ie===void 0&&(Ie=new WeakMap,c.set(Pe,Ie));let st=Ie.get(H);st===void 0&&(st=n.getUniformBlockIndex(Pe,H.name),Ie.set(H,st))}function _t(H,Pe){let st=c.get(Pe).get(H);f.get(Pe)!==st&&(n.uniformBlockBinding(Pe,st,H.__bindingPointIndex),f.set(Pe,st))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,Re={},d={},m=new WeakMap,x=[],g=null,p=!1,_=null,y=null,M=null,C=null,w=null,P=null,k=null,E=new ke(0,0,0),b=0,B=!1,W=null,j=null,O=null,V=null,Y=null,Ne.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:ft,disable:qe,bindFramebuffer:ht,drawBuffers:z,useProgram:be,setBlending:oe,setMaterial:Je,setFlipSided:Oe,setCullFace:T,setLineWidth:S,setPolygonOffset:Z,setScissorTest:ve,activeTexture:ge,bindTexture:pe,unbindTexture:Ve,compressedTexImage2D:Ce,compressedTexImage3D:He,texImage2D:$e,texImage3D:Ge,updateUBOMapping:Kt,uniformBlockBinding:_t,texStorage2D:Tt,texStorage3D:ut,texSubImage2D:Qe,texSubImage3D:pt,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ct,scissor:yt,viewport:It,reset:we}}function X_(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return d?new OffscreenCanvas(T,S):Il("canvas")}function x(T,S,Z,ve){let ge=1;if((T.width>ve||T.height>ve)&&(ge=ve/Math.max(T.width,T.height)),ge<1||S===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let pe=S?Pl:Math.floor,Ve=pe(ge*T.width),Ce=pe(ge*T.height);c===void 0&&(c=m(Ve,Ce));let He=Z?m(Ve,Ce):c;return He.width=Ve,He.height=Ce,He.getContext("2d").drawImage(T,0,0,Ve,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ve+"x"+Ce+")."),He}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return kh(T.width)&&kh(T.height)}function p(T){return o?!1:T.wrapS!==Ci||T.wrapT!==Ci||T.minFilter!==kn&&T.minFilter!==pi}function _(T,S){return T.generateMipmaps&&S&&T.minFilter!==kn&&T.minFilter!==pi}function y(T){n.generateMipmap(T)}function M(T,S,Z,ve,ge=!1){if(o===!1)return S;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe=S;if(S===n.RED&&(Z===n.FLOAT&&(pe=n.R32F),Z===n.HALF_FLOAT&&(pe=n.R16F),Z===n.UNSIGNED_BYTE&&(pe=n.R8)),S===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(pe=n.R8UI),Z===n.UNSIGNED_SHORT&&(pe=n.R16UI),Z===n.UNSIGNED_INT&&(pe=n.R32UI),Z===n.BYTE&&(pe=n.R8I),Z===n.SHORT&&(pe=n.R16I),Z===n.INT&&(pe=n.R32I)),S===n.RG&&(Z===n.FLOAT&&(pe=n.RG32F),Z===n.HALF_FLOAT&&(pe=n.RG16F),Z===n.UNSIGNED_BYTE&&(pe=n.RG8)),S===n.RGBA){let Ve=ge?wl:Pt.getTransfer(ve);Z===n.FLOAT&&(pe=n.RGBA32F),Z===n.HALF_FLOAT&&(pe=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(pe=Ve===Nt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function C(T,S,Z){return _(T,Z)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==pi?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){return T===kn||T===Wf||T===jc?n.NEAREST:n.LINEAR}function P(T){let S=T.target;S.removeEventListener("dispose",P),E(S),S.isVideoTexture&&f.delete(S)}function k(T){let S=T.target;S.removeEventListener("dispose",k),B(S)}function E(T){let S=i.get(T);if(S.__webglInit===void 0)return;let Z=T.source,ve=u.get(Z);if(ve){let ge=ve[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(T),Object.keys(ve).length===0&&u.delete(Z)}i.remove(T)}function b(T){let S=i.get(T);n.deleteTexture(S.__webglTexture);let Z=T.source,ve=u.get(Z);delete ve[S.__cacheKey],a.memory.textures--}function B(T){let S=T.texture,Z=i.get(T),ve=i.get(S);if(ve.__webglTexture!==void 0&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(Z.__webglFramebuffer[ge]))for(let pe=0;pe<Z.__webglFramebuffer[ge].length;pe++)n.deleteFramebuffer(Z.__webglFramebuffer[ge][pe]);else n.deleteFramebuffer(Z.__webglFramebuffer[ge]);Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer[ge])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ge=0;ge<Z.__webglFramebuffer.length;ge++)n.deleteFramebuffer(Z.__webglFramebuffer[ge]);else n.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ge=0;ge<Z.__webglColorRenderbuffer.length;ge++)Z.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(Z.__webglColorRenderbuffer[ge]);Z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ge=0,pe=S.length;ge<pe;ge++){let Ve=i.get(S[ge]);Ve.__webglTexture&&(n.deleteTexture(Ve.__webglTexture),a.memory.textures--),i.remove(S[ge])}i.remove(S),i.remove(T)}let W=0;function j(){W=0}function O(){let T=W;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),W+=1,T}function V(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Y(T,S){let Z=i.get(T);if(T.isVideoTexture&&Je(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){let ve=T.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Z,T,S);return}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+S)}function se(T,S){let Z=i.get(T);if(T.version>0&&Z.__version!==T.version){Ne(Z,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+S)}function ae(T,S){let Z=i.get(T);if(T.version>0&&Z.__version!==T.version){Ne(Z,T,S);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+S)}function re(T,S){let Z=i.get(T);if(T.version>0&&Z.__version!==T.version){Xe(Z,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+S)}let ue={[fr]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Fh]:n.MIRRORED_REPEAT},he={[kn]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[jc]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[w0]:n.LINEAR_MIPMAP_NEAREST,[Ka]:n.LINEAR_MIPMAP_LINEAR},Re={[F0]:n.NEVER,[W0]:n.ALWAYS,[B0]:n.LESS,[Np]:n.LEQUAL,[H0]:n.EQUAL,[V0]:n.GEQUAL,[k0]:n.GREATER,[G0]:n.NOTEQUAL};function ee(T,S,Z){if(Z?(n.texParameteri(T,n.TEXTURE_WRAP_S,ue[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ue[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ue[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[S.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==Ci||S.wrapT!==Ci)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,w(S.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==kn&&S.minFilter!==pi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ve=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===kn||S.minFilter!==jc&&S.minFilter!==Ka||S.type===Is&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Ii&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(T,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function de(T,S){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",P));let ve=S.source,ge=u.get(ve);ge===void 0&&(ge={},u.set(ve,ge));let pe=V(S);if(pe!==T.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ge[pe].usedTimes++;let Ve=ge[T.__cacheKey];Ve!==void 0&&(ge[T.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(S)),T.__cacheKey=pe,T.__webglTexture=ge[pe].texture}return Z}function Ne(T,S,Z){let ve=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ve=n.TEXTURE_3D);let ge=de(T,S),pe=S.source;t.bindTexture(ve,T.__webglTexture,n.TEXTURE0+Z);let Ve=i.get(pe);if(pe.version!==Ve.__version||ge===!0){t.activeTexture(n.TEXTURE0+Z);let Ce=Pt.getPrimaries(Pt.workingColorSpace),He=S.colorSpace===mi?null:Pt.getPrimaries(S.colorSpace),Qe=S.colorSpace===mi||Ce===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let pt=p(S)&&g(S.image)===!1,ye=x(S.image,pt,!1,r.maxTextureSize);ye=Oe(S,ye);let Ct=g(ye)||o,Tt=s.convert(S.format,S.colorSpace),ut=s.convert(S.type),$e=M(S.internalFormat,Tt,ut,S.colorSpace,S.isVideoTexture);ee(ve,S,Ct);let Ge,yt=S.mipmaps,It=o&&S.isVideoTexture!==!0&&$e!==Ip,Kt=Ve.__version===void 0||ge===!0,_t=C(S,ye,Ct);if(S.isDepthTexture)$e=n.DEPTH_COMPONENT,o?S.type===Is?$e=n.DEPTH_COMPONENT32F:S.type===Ps?$e=n.DEPTH_COMPONENT24:S.type===cr?$e=n.DEPTH24_STENCIL8:$e=n.DEPTH_COMPONENT16:S.type===Is&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===hr&&$e===n.DEPTH_COMPONENT&&S.type!==Cu&&S.type!==Ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ps,ut=s.convert(S.type)),S.format===ua&&$e===n.DEPTH_COMPONENT&&($e=n.DEPTH_STENCIL,S.type!==cr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=cr,ut=s.convert(S.type))),Kt&&(It?t.texStorage2D(n.TEXTURE_2D,1,$e,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Tt,ut,null));else if(S.isDataTexture)if(yt.length>0&&Ct){It&&Kt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ge=yt[we],It?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,Tt,ut,Ge.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ge.width,Ge.height,0,Tt,ut,Ge.data);S.generateMipmaps=!1}else It?(Kt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Tt,ut,ye.data)):t.texImage2D(n.TEXTURE_2D,0,$e,ye.width,ye.height,0,Tt,ut,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){It&&Kt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,$e,yt[0].width,yt[0].height,ye.depth);for(let we=0,H=yt.length;we<H;we++)Ge=yt[we],S.format!==Pi?Tt!==null?It?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ge.width,Ge.height,ye.depth,Tt,Ge.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ge.width,Ge.height,ye.depth,0,Ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ge.width,Ge.height,ye.depth,Tt,ut,Ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,$e,Ge.width,Ge.height,ye.depth,0,Tt,ut,Ge.data)}else{It&&Kt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ge=yt[we],S.format!==Pi?Tt!==null?It?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,Tt,Ge.data):t.compressedTexImage2D(n.TEXTURE_2D,we,$e,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ge.width,Ge.height,Tt,ut,Ge.data):t.texImage2D(n.TEXTURE_2D,we,$e,Ge.width,Ge.height,0,Tt,ut,Ge.data)}else if(S.isDataArrayTexture)It?(Kt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,$e,ye.width,ye.height,ye.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Tt,ut,ye.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,ye.width,ye.height,ye.depth,0,Tt,ut,ye.data);else if(S.isData3DTexture)It?(Kt&&t.texStorage3D(n.TEXTURE_3D,_t,$e,ye.width,ye.height,ye.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Tt,ut,ye.data)):t.texImage3D(n.TEXTURE_3D,0,$e,ye.width,ye.height,ye.depth,0,Tt,ut,ye.data);else if(S.isFramebufferTexture){if(Kt)if(It)t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height);else{let we=ye.width,H=ye.height;for(let Pe=0;Pe<_t;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,$e,we,H,0,Tt,ut,null),we>>=1,H>>=1}}else if(yt.length>0&&Ct){It&&Kt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,yt[0].width,yt[0].height);for(let we=0,H=yt.length;we<H;we++)Ge=yt[we],It?t.texSubImage2D(n.TEXTURE_2D,we,0,0,Tt,ut,Ge):t.texImage2D(n.TEXTURE_2D,we,$e,Tt,ut,Ge);S.generateMipmaps=!1}else It?(Kt&&t.texStorage2D(n.TEXTURE_2D,_t,$e,ye.width,ye.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,ut,ye)):t.texImage2D(n.TEXTURE_2D,0,$e,Tt,ut,ye);_(S,Ct)&&y(ve),Ve.__version=pe.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Xe(T,S,Z){if(S.image.length!==6)return;let ve=de(T,S),ge=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+Z);let pe=i.get(ge);if(ge.version!==pe.__version||ve===!0){t.activeTexture(n.TEXTURE0+Z);let Ve=Pt.getPrimaries(Pt.workingColorSpace),Ce=S.colorSpace===mi?null:Pt.getPrimaries(S.colorSpace),He=S.colorSpace===mi||Ve===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let we=0;we<6;we++)!Qe&&!pt?ye[we]=x(S.image[we],!1,!0,r.maxCubemapSize):ye[we]=pt?S.image[we].image:S.image[we],ye[we]=Oe(S,ye[we]);let Ct=ye[0],Tt=g(Ct)||o,ut=s.convert(S.format,S.colorSpace),$e=s.convert(S.type),Ge=M(S.internalFormat,ut,$e,S.colorSpace),yt=o&&S.isVideoTexture!==!0,It=pe.__version===void 0||ve===!0,Kt=C(S,Ct,Tt);ee(n.TEXTURE_CUBE_MAP,S,Tt);let _t;if(Qe){yt&&It&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Ge,Ct.width,Ct.height);for(let we=0;we<6;we++){_t=ye[we].mipmaps;for(let H=0;H<_t.length;H++){let Pe=_t[H];S.format!==Pi?ut!==null?yt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Pe.width,Pe.height,ut,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ge,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,0,0,Pe.width,Pe.height,ut,$e,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H,Ge,Pe.width,Pe.height,0,ut,$e,Pe.data)}}}else{_t=S.mipmaps,yt&&It&&(_t.length>0&&Kt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Ge,ye[0].width,ye[0].height));for(let we=0;we<6;we++)if(pt){yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ye[we].width,ye[we].height,ut,$e,ye[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ge,ye[we].width,ye[we].height,0,ut,$e,ye[we].data);for(let H=0;H<_t.length;H++){let Ie=_t[H].image[we].image;yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,Ie.width,Ie.height,ut,$e,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ge,Ie.width,Ie.height,0,ut,$e,Ie.data)}}else{yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ut,$e,ye[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ge,ut,$e,ye[we]);for(let H=0;H<_t.length;H++){let Pe=_t[H];yt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,0,0,ut,$e,Pe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,H+1,Ge,ut,$e,Pe.image[we])}}}_(S,Tt)&&y(n.TEXTURE_CUBE_MAP),pe.__version=ge.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Be(T,S,Z,ve,ge,pe){let Ve=s.convert(Z.format,Z.colorSpace),Ce=s.convert(Z.type),He=M(Z.internalFormat,Ve,Ce,Z.colorSpace);if(!i.get(S).__hasExternalTextures){let pt=Math.max(1,S.width>>pe),ye=Math.max(1,S.height>>pe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,He,pt,ye,S.depth,0,Ve,Ce,null):t.texImage2D(ge,pe,He,pt,ye,0,Ve,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ge,i.get(Z).__webglTexture,0,Ee(S)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,ge,i.get(Z).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(T,S,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let ve=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Z||oe(S)){let ge=S.depthTexture;ge&&ge.isDepthTexture&&(ge.type===Is?ve=n.DEPTH_COMPONENT32F:ge.type===Ps&&(ve=n.DEPTH_COMPONENT24));let pe=Ee(S);oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ve,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ve,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,ve,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let ve=Ee(S);Z&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,n.DEPTH24_STENCIL8,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let ve=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ge=0;ge<ve.length;ge++){let pe=ve[ge],Ve=s.convert(pe.format,pe.colorSpace),Ce=s.convert(pe.type),He=M(pe.internalFormat,Ve,Ce,pe.colorSpace),Qe=Ee(S);Z&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,He,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,He,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,He,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);let ve=i.get(S.depthTexture).__webglTexture,ge=Ee(S);if(S.depthTexture.format===hr)oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(S.depthTexture.format===ua)oe(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function qe(T){let S=i.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ft(S.__webglFramebuffer,T)}else if(Z){S.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ve]),S.__webglDepthbuffer[ve]=n.createRenderbuffer(),it(S.__webglDepthbuffer[ve],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),it(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(T,S,Z){let ve=i.get(T);S!==void 0&&Be(ve.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&qe(T)}function z(T){let S=T.texture,Z=i.get(T),ve=i.get(S);T.addEventListener("dispose",k),T.isWebGLMultipleRenderTargets!==!0&&(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=S.version,a.memory.textures++);let ge=T.isWebGLCubeRenderTarget===!0,pe=T.isWebGLMultipleRenderTargets===!0,Ve=g(T)||o;if(ge){Z.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(o&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[Ce]=[];for(let He=0;He<S.mipmaps.length;He++)Z.__webglFramebuffer[Ce][He]=n.createFramebuffer()}else Z.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)Z.__webglFramebuffer[Ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(pe)if(r.drawBuffers){let Ce=T.texture;for(let He=0,Qe=Ce.length;He<Qe;He++){let pt=i.get(Ce[He]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&oe(T)===!1){let Ce=pe?S:[S];Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let He=0;He<Ce.length;He++){let Qe=Ce[He];Z.__webglColorRenderbuffer[He]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[He]);let pt=s.convert(Qe.format,Qe.colorSpace),ye=s.convert(Qe.type),Ct=M(Qe.internalFormat,pt,ye,Qe.colorSpace,T.isXRRenderTarget===!0),Tt=Ee(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,Ct,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,Z.__webglColorRenderbuffer[He])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),it(Z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),ee(n.TEXTURE_CUBE_MAP,S,Ve);for(let Ce=0;Ce<6;Ce++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let He=0;He<S.mipmaps.length;He++)Be(Z.__webglFramebuffer[Ce][He],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,He);else Be(Z.__webglFramebuffer[Ce],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);_(S,Ve)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){let Ce=T.texture;for(let He=0,Qe=Ce.length;He<Qe;He++){let pt=Ce[He],ye=i.get(pt);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),ee(n.TEXTURE_2D,pt,Ve),Be(Z.__webglFramebuffer,T,pt,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,0),_(pt,Ve)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Ce=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ce,ve.__webglTexture),ee(Ce,S,Ve),o&&S.mipmaps&&S.mipmaps.length>0)for(let He=0;He<S.mipmaps.length;He++)Be(Z.__webglFramebuffer[He],T,S,n.COLOR_ATTACHMENT0,Ce,He);else Be(Z.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,Ce,0);_(S,Ve)&&y(Ce),t.unbindTexture()}T.depthBuffer&&qe(T)}function be(T){let S=g(T)||o,Z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ve=0,ge=Z.length;ve<ge;ve++){let pe=Z[ve];if(_(pe,S)){let Ve=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ce=i.get(pe).__webglTexture;t.bindTexture(Ve,Ce),y(Ve),t.unbindTexture()}}}function le(T){if(o&&T.samples>0&&oe(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],Z=T.width,ve=T.height,ge=n.COLOR_BUFFER_BIT,pe=[],Ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(T),He=T.isWebGLMultipleRenderTargets===!0;if(He)for(let Qe=0;Qe<S.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Qe=0;Qe<S.length;Qe++){pe.push(n.COLOR_ATTACHMENT0+Qe),T.depthBuffer&&pe.push(Ve);let pt=Ce.__ignoreDepthValues!==void 0?Ce.__ignoreDepthValues:!1;if(pt===!1&&(T.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),He&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Qe]),pt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ve])),He){let ye=i.get(S[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,Z,ve,0,0,Z,ve,ge,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),He)for(let Qe=0;Qe<S.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Qe]);let pt=i.get(S[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}}function Ee(T){return Math.min(r.maxSamples,T.samples)}function oe(T){let S=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(T){let S=a.render.frame;f.get(T)!==S&&(f.set(T,S),T.update())}function Oe(T,S){let Z=T.colorSpace,ve=T.format,ge=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Hh||Z!==cs&&Z!==mi&&(Pt.getTransfer(Z)===Nt?o===!1?e.has("EXT_sRGB")===!0&&ve===Pi?(T.format=Hh,T.minFilter=pi,T.generateMipmaps=!1):S=Ll.sRGBToLinear(S):(ve!==Pi||ge!==Ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}this.allocateTextureUnit=O,this.resetTextureUnits=j,this.setTexture2D=Y,this.setTexture2DArray=se,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=oe}function q_(n,e,t){let i=t.isWebGL2;function r(s,a=mi){let o,l=Pt.getTransfer(a);if(s===Ds)return n.UNSIGNED_BYTE;if(s===wp)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Ap)return n.UNSIGNED_SHORT_5_5_5_1;if(s===A0)return n.BYTE;if(s===R0)return n.SHORT;if(s===Cu)return n.UNSIGNED_SHORT;if(s===Tp)return n.INT;if(s===Ps)return n.UNSIGNED_INT;if(s===Is)return n.FLOAT;if(s===Ii)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===C0)return n.ALPHA;if(s===Pi)return n.RGBA;if(s===P0)return n.LUMINANCE;if(s===I0)return n.LUMINANCE_ALPHA;if(s===hr)return n.DEPTH_COMPONENT;if(s===ua)return n.DEPTH_STENCIL;if(s===Hh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===L0)return n.RED;if(s===Rp)return n.RED_INTEGER;if(s===D0)return n.RG;if(s===Cp)return n.RG_INTEGER;if(s===Pp)return n.RGBA_INTEGER;if(s===Qc||s===eh||s===th||s===nh)if(l===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Qc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===eh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===th)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===nh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Qc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===eh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===th)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===nh)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xf||s===qf||s===Yf||s===Zf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Xf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ip)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Jf||s===$f)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Jf)return l===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===$f)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kf||s===jf||s===Qf||s===ed||s===td||s===nd||s===id||s===sd||s===rd||s===ad||s===od||s===ld||s===cd||s===hd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Kf)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===jf)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Qf)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ed)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===td)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===nd)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===id)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sd)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rd)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ad)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===od)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ld)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cd)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hd)return l===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ih||s===ud||s===fd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===ih)return l===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ud)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===N0||s===dd||s===pd||s===md)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===ih)return o.COMPRESSED_RED_RGTC1_EXT;if(s===dd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===md)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===cr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var eu=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lt=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y_={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tu=class extends Us{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,m=null,x=t.getContextAttributes(),g=null,p=null,_=[],y=[],M=new ce,C=null,w=new Nn;w.layers.enable(1),w.viewport=new Wt;let P=new Nn;P.layers.enable(2),P.viewport=new Wt;let k=[w,P],E=new eu;E.layers.enable(1),E.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=_[ee];return de===void 0&&(de=new Ya,_[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=_[ee];return de===void 0&&(de=new Ya,_[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=_[ee];return de===void 0&&(de=new Ya,_[ee]=de),de.getHandSpace()};function W(ee){let de=y.indexOf(ee.inputSource);if(de===-1)return;let Ne=_[de];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,h||a),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function j(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",O);for(let ee=0;ee<_.length;ee++){let de=y[ee];de!==null&&(y[ee]=null,_[ee].disconnect(de))}b=null,B=null,e.setRenderTarget(g),d=null,u=null,c=null,r=null,p=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",j),r.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let de={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Vn(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:Ds,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let de=null,Ne=null,Xe=null;x.depth&&(Xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?ua:hr,Ne=x.stencil?cr:Ps);let Be={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:s};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(Be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Vn(u.textureWidth,u.textureHeight,{format:Pi,type:Ds,depthTexture:new kl(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let it=e.properties.get(p);it.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function O(ee){for(let de=0;de<ee.removed.length;de++){let Ne=ee.removed[de],Xe=y.indexOf(Ne);Xe>=0&&(y[Xe]=null,_[Xe].disconnect(Ne))}for(let de=0;de<ee.added.length;de++){let Ne=ee.added[de],Xe=y.indexOf(Ne);if(Xe===-1){for(let it=0;it<_.length;it++)if(it>=y.length){y.push(Ne),Xe=it;break}else if(y[it]===null){y[it]=Ne,Xe=it;break}if(Xe===-1)break}let Be=_[Xe];Be&&Be.connect(Ne)}}let V=new D,Y=new D;function se(ee,de,Ne){V.setFromMatrixPosition(de.matrixWorld),Y.setFromMatrixPosition(Ne.matrixWorld);let Xe=V.distanceTo(Y),Be=de.projectionMatrix.elements,it=Ne.projectionMatrix.elements,ft=Be[14]/(Be[10]-1),qe=Be[14]/(Be[10]+1),ht=(Be[9]+1)/Be[5],z=(Be[9]-1)/Be[5],be=(Be[8]-1)/Be[0],le=(it[8]+1)/it[0],Ee=ft*be,oe=ft*le,Je=Xe/(-be+le),Oe=Je*-be;de.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Oe),ee.translateZ(Je),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert();let T=ft+Je,S=qe+Je,Z=Ee-Oe,ve=oe+(Xe-Oe),ge=ht*qe/S*T,pe=z*qe/S*T;ee.projectionMatrix.makePerspective(Z,ve,ge,pe,T,S),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}function ae(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;E.near=P.near=w.near=ee.near,E.far=P.far=w.far=ee.far,(b!==E.near||B!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),b=E.near,B=E.far);let de=ee.parent,Ne=E.cameras;ae(E,de);for(let Xe=0;Xe<Ne.length;Xe++)ae(Ne[Xe],de);Ne.length===2?se(E,w,P):E.projectionMatrix.copy(w.projectionMatrix),re(ee,E,de)};function re(ee,de,Ne){Ne===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ja*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)};let ue=null;function he(ee,de){if(f=de.getViewerPose(h||a),m=de,f!==null){let Ne=f.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let Xe=!1;Ne.length!==E.cameras.length&&(E.cameras.length=0,Xe=!0);for(let Be=0;Be<Ne.length;Be++){let it=Ne[Be],ft=null;if(d!==null)ft=d.getViewport(it);else{let ht=c.getViewSubImage(u,it);ft=ht.viewport,Be===0&&(e.setRenderTargetTextures(p,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(p))}let qe=k[Be];qe===void 0&&(qe=new Nn,qe.layers.enable(Be),qe.viewport=new Wt,k[Be]=qe),qe.matrix.fromArray(it.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(it.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(ft.x,ft.y,ft.width,ft.height),Be===0&&(E.matrix.copy(qe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Xe===!0&&E.cameras.push(qe)}}for(let Ne=0;Ne<_.length;Ne++){let Xe=y[Ne],Be=_[Ne];Xe!==null&&Be!==void 0&&Be.update(Xe,de,h||a)}ue&&ue(ee,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}let Re=new Fp;Re.setAnimationLoop(he),this.setAnimationLoop=function(ee){ue=ee},this.dispose=function(){}}};function Z_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,zp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),c(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function J_(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let M=y.program;i.uniformBlockBinding(_,M)}function h(_,y){let M=r[_.id];M===void 0&&(m(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",g));let C=y.program;i.updateUBOMapping(_,C);let w=e.render.frame;s[_.id]!==w&&(u(_),s[_.id]=w)}function f(_){let y=c();_.__bindingPointIndex=y;let M=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=r[_.id],M=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,P=M.length;w<P;w++){let k=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,b=k.length;E<b;E++){let B=k[E];if(d(B,w,E,C)===!0){let W=B.__offset,j=Array.isArray(B.value)?B.value:[B.value],O=0;for(let V=0;V<j.length;V++){let Y=j[V],se=x(Y);typeof Y=="number"||typeof Y=="boolean"?(B.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,W+O,B.__data)):Y.isMatrix3?(B.__data[0]=Y.elements[0],B.__data[1]=Y.elements[1],B.__data[2]=Y.elements[2],B.__data[3]=0,B.__data[4]=Y.elements[3],B.__data[5]=Y.elements[4],B.__data[6]=Y.elements[5],B.__data[7]=0,B.__data[8]=Y.elements[6],B.__data[9]=Y.elements[7],B.__data[10]=Y.elements[8],B.__data[11]=0):(Y.toArray(B.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,M,C){let w=_.value,P=y+"_"+M;if(C[P]===void 0)return typeof w=="number"||typeof w=="boolean"?C[P]=w:C[P]=w.clone(),!0;{let k=C[P];if(typeof w=="number"||typeof w=="boolean"){if(k!==w)return C[P]=w,!0}else if(k.equals(w)===!1)return k.copy(w),!0}return!1}function m(_){let y=_.uniforms,M=0,C=16;for(let P=0,k=y.length;P<k;P++){let E=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,B=E.length;b<B;b++){let W=E[b],j=Array.isArray(W.value)?W.value:[W.value];for(let O=0,V=j.length;O<V;O++){let Y=j[O],se=x(Y),ae=M%C;ae!==0&&C-ae<se.boundary&&(M+=C-ae),W.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=se.storage}}}let w=M%C;return w>0&&(M+=C-w),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:h,dispose:p}}var to=class{constructor(e={}){let{canvas:t=rg(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this._useLegacyLights=!1,this.toneMapping=Ls,this.toneMappingExposure=1;let y=this,M=!1,C=0,w=0,P=null,k=-1,E=null,b=new Wt,B=new Wt,W=null,j=new ke(0),O=0,V=t.width,Y=t.height,se=1,ae=null,re=null,ue=new Wt(0,0,V,Y),he=new Wt(0,0,V,Y),Re=!1,ee=new eo,de=!1,Ne=!1,Xe=null,Be=new $t,it=new ce,ft=new D,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return P===null?se:1}let z=i;function be(A,q){for(let K=0;K<A.length;K++){let Q=A[K],$=t.getContext(Q,q);if($!==null)return $}return null}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bu}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),z===null){let q=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&q.shift(),z=be(q,A),z===null)throw be(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let le,Ee,oe,Je,Oe,T,S,Z,ve,ge,pe,Ve,Ce,He,Qe,pt,ye,Ct,Tt,ut,$e,Ge,yt,It;function Kt(){le=new pv(z),Ee=new lv(z,le,e),le.init(Ee),Ge=new q_(z,le,Ee),oe=new W_(z,le,Ee),Je=new yv(z),Oe=new L_,T=new X_(z,le,oe,Oe,Ee,Ge,Je),S=new hv(y),Z=new dv(y),ve=new Tg(z,Ee),yt=new av(z,le,ve,Ee),ge=new mv(z,ve,Je,yt),pe=new Mv(z,ge,ve,Je),Tt=new _v(z,Ee,T),pt=new cv(Oe),Ve=new I_(y,S,Z,le,Ee,yt,pt),Ce=new Z_(y,Oe),He=new N_,Qe=new H_(le,Ee),Ct=new rv(y,S,Z,oe,pe,u,l),ye=new V_(y,pe,Ee),It=new J_(z,Je,Ee,oe),ut=new ov(z,le,Je,Ee),$e=new gv(z,le,Je,Ee),Je.programs=Ve.programs,y.capabilities=Ee,y.extensions=le,y.properties=Oe,y.renderLists=He,y.shadowMap=ye,y.state=oe,y.info=Je}Kt();let _t=new tu(y,z);this.xr=_t,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(V,Y,!1))},this.getSize=function(A){return A.set(V,Y)},this.setSize=function(A,q,K=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Y=q,t.width=Math.floor(A*se),t.height=Math.floor(q*se),K===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(V*se,Y*se).floor()},this.setDrawingBufferSize=function(A,q,K){V=A,Y=q,se=K,t.width=Math.floor(A*K),t.height=Math.floor(q*K),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,q,K,Q){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,q,K,Q),oe.viewport(b.copy(ue).multiplyScalar(se).floor())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,q,K,Q){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,q,K,Q),oe.scissor(B.copy(he).multiplyScalar(se).floor())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){oe.setScissorTest(Re=A)},this.setOpaqueSort=function(A){ae=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(A=!0,q=!0,K=!0){let Q=0;if(A){let $=!1;if(P!==null){let Fe=P.texture.format;$=Fe===Pp||Fe===Cp||Fe===Rp}if($){let Fe=P.texture.type,Ze=Fe===Ds||Fe===Ps||Fe===Cu||Fe===cr||Fe===wp||Fe===Ap,tt=Ct.getClearColor(),at=Ct.getClearAlpha(),vt=tt.r,dt=tt.g,mt=tt.b;Ze?(d[0]=vt,d[1]=dt,d[2]=mt,d[3]=at,z.clearBufferuiv(z.COLOR,0,d)):(m[0]=vt,m[1]=dt,m[2]=mt,m[3]=at,z.clearBufferiv(z.COLOR,0,m))}else Q|=z.COLOR_BUFFER_BIT}q&&(Q|=z.DEPTH_BUFFER_BIT),K&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),He.dispose(),Qe.dispose(),Oe.dispose(),S.dispose(),Z.dispose(),pe.dispose(),yt.dispose(),It.dispose(),Ve.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",zn),_t.removeEventListener("sessionend",Ft),Xe&&(Xe.dispose(),Xe=null),Fn.stop()};function we(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=Je.autoReset,q=ye.enabled,K=ye.autoUpdate,Q=ye.needsUpdate,$=ye.type;Kt(),Je.autoReset=A,ye.enabled=q,ye.autoUpdate=K,ye.needsUpdate=Q,ye.type=$}function Pe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ie(A){let q=A.target;q.removeEventListener("dispose",Ie),st(q)}function st(A){et(A),Oe.remove(A)}function et(A){let q=Oe.get(A).programs;q!==void 0&&(q.forEach(function(K){Ve.releaseProgram(K)}),A.isShaderMaterial&&Ve.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,K,Q,$,Fe){q===null&&(q=qe);let Ze=$.isMesh&&$.matrixWorld.determinant()<0,tt=Ym(A,q,K,Q,$);oe.setMaterial(Q,Ze);let at=K.index,vt=1;if(Q.wireframe===!0){if(at=ge.getWireframeAttribute(K),at===void 0)return;vt=2}let dt=K.drawRange,mt=K.attributes.position,en=dt.start*vt,ei=(dt.start+dt.count)*vt;Fe!==null&&(en=Math.max(en,Fe.start*vt),ei=Math.min(ei,(Fe.start+Fe.count)*vt)),at!==null?(en=Math.max(en,0),ei=Math.min(ei,at.count)):mt!=null&&(en=Math.max(en,0),ei=Math.min(ei,mt.count));let mn=ei-en;if(mn<0||mn===1/0)return;yt.setup($,Q,tt,K,at);let es,Zt=ut;if(at!==null&&(es=ve.get(at),Zt=$e,Zt.setIndex(es)),$.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*ht()),Zt.setMode(z.LINES)):Zt.setMode(z.TRIANGLES);else if($.isLine){let Mt=Q.linewidth;Mt===void 0&&(Mt=1),oe.setLineWidth(Mt*ht()),$.isLineSegments?Zt.setMode(z.LINES):$.isLineLoop?Zt.setMode(z.LINE_LOOP):Zt.setMode(z.LINE_STRIP)}else $.isPoints?Zt.setMode(z.POINTS):$.isSprite&&Zt.setMode(z.TRIANGLES);if($.isBatchedMesh)Zt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)Zt.renderInstances(en,mn,$.count);else if(K.isInstancedBufferGeometry){let Mt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Zc=Math.min(K.instanceCount,Mt);Zt.renderInstances(en,mn,Zc)}else Zt.render(en,mn)};function Ot(A,q,K){A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,Wo(A,q,K),A.side=Ns,A.needsUpdate=!0,Wo(A,q,K),A.side=sn):Wo(A,q,K)}this.compile=function(A,q,K=null){K===null&&(K=A),g=Qe.get(K),g.init(),_.push(g),K.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),A!==K&&A.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights(y._useLegacyLights);let Q=new Set;return A.traverse(function($){let Fe=$.material;if(Fe)if(Array.isArray(Fe))for(let Ze=0;Ze<Fe.length;Ze++){let tt=Fe[Ze];Ot(tt,K,$),Q.add(tt)}else Ot(Fe,K,$),Q.add(Fe)}),_.pop(),g=null,Q},this.compileAsync=function(A,q,K=null){let Q=this.compile(A,q,K);return new Promise($=>{function Fe(){if(Q.forEach(function(Ze){Oe.get(Ze).currentProgram.isReady()&&Q.delete(Ze)}),Q.size===0){$(A);return}setTimeout(Fe,10)}le.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let zt=null;function pn(A){zt&&zt(A)}function zn(){Fn.stop()}function Ft(){Fn.start()}let Fn=new Fp;Fn.setAnimationLoop(pn),typeof self!="undefined"&&Fn.setContext(self),this.setAnimationLoop=function(A){zt=A,_t.setAnimationLoop(A),A===null?Fn.stop():Fn.start()},_t.addEventListener("sessionstart",zn),_t.addEventListener("sessionend",Ft),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(q),q=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,q,P),g=Qe.get(A,_.length),g.init(),_.push(g),Be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ee.setFromProjectionMatrix(Be),Ne=this.localClippingEnabled,de=pt.init(this.clippingPlanes,Ne),x=He.get(A,p.length),x.init(),p.push(x),Wi(A,q,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ae,re),this.info.render.frame++,de===!0&&pt.beginShadows();let K=g.state.shadowsArray;if(ye.render(K,A,q),de===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ct.render(x,A),g.setupLights(y._useLegacyLights),q.isArrayCamera){let Q=q.cameras;for(let $=0,Fe=Q.length;$<Fe;$++){let Ze=Q[$];Df(x,A,Ze,Ze.viewport)}}else Df(x,A,q);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(y,A,q),yt.resetDefaultState(),k=-1,E=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Wi(A,q,K,Q){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){Q&&ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Be);let Ze=pe.update(A),tt=A.material;tt.visible&&x.push(A,Ze,tt,K,ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){let Ze=pe.update(A),tt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ft.copy(A.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),ft.copy(Ze.boundingSphere.center)),ft.applyMatrix4(A.matrixWorld).applyMatrix4(Be)),Array.isArray(tt)){let at=Ze.groups;for(let vt=0,dt=at.length;vt<dt;vt++){let mt=at[vt],en=tt[mt.materialIndex];en&&en.visible&&x.push(A,Ze,en,K,ft.z,mt)}}else tt.visible&&x.push(A,Ze,tt,K,ft.z,null)}}let Fe=A.children;for(let Ze=0,tt=Fe.length;Ze<tt;Ze++)Wi(Fe[Ze],q,K,Q)}function Df(A,q,K,Q){let $=A.opaque,Fe=A.transmissive,Ze=A.transparent;g.setupLightsView(K),de===!0&&pt.setGlobalState(y.clippingPlanes,K),Fe.length>0&&qm($,Fe,q,K),Q&&oe.viewport(b.copy(Q)),$.length>0&&Vo($,q,K),Fe.length>0&&Vo(Fe,q,K),Ze.length>0&&Vo(Ze,q,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function qm(A,q,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let Fe=Ee.isWebGL2;Xe===null&&(Xe=new Vn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?Ii:Ds,minFilter:Ka,samples:Fe?4:0})),y.getDrawingBufferSize(it),Fe?Xe.setSize(it.x,it.y):Xe.setSize(Pl(it.x),Pl(it.y));let Ze=y.getRenderTarget();y.setRenderTarget(Xe),y.getClearColor(j),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear();let tt=y.toneMapping;y.toneMapping=Ls,Vo(A,K,Q),T.updateMultisampleRenderTarget(Xe),T.updateRenderTargetMipmap(Xe);let at=!1;for(let vt=0,dt=q.length;vt<dt;vt++){let mt=q[vt],en=mt.object,ei=mt.geometry,mn=mt.material,es=mt.group;if(mn.side===sn&&en.layers.test(Q.layers)){let Zt=mn.side;mn.side=yn,mn.needsUpdate=!0,Nf(en,K,Q,ei,mn,es),mn.side=Zt,mn.needsUpdate=!0,at=!0}}at===!0&&(T.updateMultisampleRenderTarget(Xe),T.updateRenderTargetMipmap(Xe)),y.setRenderTarget(Ze),y.setClearColor(j,O),y.toneMapping=tt}function Vo(A,q,K){let Q=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Fe=A.length;$<Fe;$++){let Ze=A[$],tt=Ze.object,at=Ze.geometry,vt=Q===null?Ze.material:Q,dt=Ze.group;tt.layers.test(K.layers)&&Nf(tt,q,K,at,vt,dt)}}function Nf(A,q,K,Q,$,Fe){A.onBeforeRender(y,q,K,Q,$,Fe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(y,q,K,Q,A,Fe),$.transparent===!0&&$.side===sn&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,y.renderBufferDirect(K,q,Q,$,A,Fe),$.side=Ns,$.needsUpdate=!0,y.renderBufferDirect(K,q,Q,$,A,Fe),$.side=sn):y.renderBufferDirect(K,q,Q,$,A,Fe),A.onAfterRender(y,q,K,Q,$,Fe)}function Wo(A,q,K){q.isScene!==!0&&(q=qe);let Q=Oe.get(A),$=g.state.lights,Fe=g.state.shadowsArray,Ze=$.state.version,tt=Ve.getParameters(A,$.state,Fe,q,K),at=Ve.getProgramCacheKey(tt),vt=Q.programs;Q.environment=A.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(A.isMeshStandardMaterial?Z:S).get(A.envMap||Q.environment),vt===void 0&&(A.addEventListener("dispose",Ie),vt=new Map,Q.programs=vt);let dt=vt.get(at);if(dt!==void 0){if(Q.currentProgram===dt&&Q.lightsStateVersion===Ze)return Of(A,tt),dt}else tt.uniforms=Ve.getUniforms(A),A.onBuild(K,tt,y),A.onBeforeCompile(tt,y),dt=Ve.acquireProgram(tt,at),vt.set(at,dt),Q.uniforms=tt.uniforms;let mt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(mt.clippingPlanes=pt.uniform),Of(A,tt),Q.needsLights=Jm(A),Q.lightsStateVersion=Ze,Q.needsLights&&(mt.ambientLightColor.value=$.state.ambient,mt.lightProbe.value=$.state.probe,mt.directionalLights.value=$.state.directional,mt.directionalLightShadows.value=$.state.directionalShadow,mt.spotLights.value=$.state.spot,mt.spotLightShadows.value=$.state.spotShadow,mt.rectAreaLights.value=$.state.rectArea,mt.ltc_1.value=$.state.rectAreaLTC1,mt.ltc_2.value=$.state.rectAreaLTC2,mt.pointLights.value=$.state.point,mt.pointLightShadows.value=$.state.pointShadow,mt.hemisphereLights.value=$.state.hemi,mt.directionalShadowMap.value=$.state.directionalShadowMap,mt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,mt.spotShadowMap.value=$.state.spotShadowMap,mt.spotLightMatrix.value=$.state.spotLightMatrix,mt.spotLightMap.value=$.state.spotLightMap,mt.pointShadowMap.value=$.state.pointShadowMap,mt.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.currentProgram=dt,Q.uniformsList=null,dt}function Uf(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=la.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Of(A,q){let K=Oe.get(A);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}function Ym(A,q,K,Q,$){q.isScene!==!0&&(q=qe),T.resetTextureUnits();let Fe=q.fog,Ze=Q.isMeshStandardMaterial?q.environment:null,tt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cs,at=(Q.isMeshStandardMaterial?Z:S).get(Q.envMap||Ze),vt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,dt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),mt=!!K.morphAttributes.position,en=!!K.morphAttributes.normal,ei=!!K.morphAttributes.color,mn=Ls;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mn=y.toneMapping);let es=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Zt=es!==void 0?es.length:0,Mt=Oe.get(Q),Zc=g.state.lights;if(de===!0&&(Ne===!0||A!==E)){let fi=A===E&&Q.id===k;pt.setState(Q,A,fi)}let jt=!1;Q.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Zc.state.version||Mt.outputColorSpace!==tt||$.isBatchedMesh&&Mt.batching===!1||!$.isBatchedMesh&&Mt.batching===!0||$.isInstancedMesh&&Mt.instancing===!1||!$.isInstancedMesh&&Mt.instancing===!0||$.isSkinnedMesh&&Mt.skinning===!1||!$.isSkinnedMesh&&Mt.skinning===!0||$.isInstancedMesh&&Mt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Mt.instancingColor===!1&&$.instanceColor!==null||Mt.envMap!==at||Q.fog===!0&&Mt.fog!==Fe||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==pt.numPlanes||Mt.numIntersection!==pt.numIntersection)||Mt.vertexAlphas!==vt||Mt.vertexTangents!==dt||Mt.morphTargets!==mt||Mt.morphNormals!==en||Mt.morphColors!==ei||Mt.toneMapping!==mn||Ee.isWebGL2===!0&&Mt.morphTargetsCount!==Zt)&&(jt=!0):(jt=!0,Mt.__version=Q.version);let Qs=Mt.currentProgram;jt===!0&&(Qs=Wo(Q,q,$));let zf=!1,Ua=!1,Jc=!1,In=Qs.getUniforms(),er=Mt.uniforms;if(oe.useProgram(Qs.program)&&(zf=!0,Ua=!0,Jc=!0),Q.id!==k&&(k=Q.id,Ua=!0),zf||E!==A){In.setValue(z,"projectionMatrix",A.projectionMatrix),In.setValue(z,"viewMatrix",A.matrixWorldInverse);let fi=In.map.cameraPosition;fi!==void 0&&fi.setValue(z,ft.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&In.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&In.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Ua=!0,Jc=!0)}if($.isSkinnedMesh){In.setOptional(z,$,"bindMatrix"),In.setOptional(z,$,"bindMatrixInverse");let fi=$.skeleton;fi&&(Ee.floatVertexTextures?(fi.boneTexture===null&&fi.computeBoneTexture(),In.setValue(z,"boneTexture",fi.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(In.setOptional(z,$,"batchingTexture"),In.setValue(z,"batchingTexture",$._matricesTexture,T));let $c=K.morphAttributes;if(($c.position!==void 0||$c.normal!==void 0||$c.color!==void 0&&Ee.isWebGL2===!0)&&Tt.update($,K,Qs),(Ua||Mt.receiveShadow!==$.receiveShadow)&&(Mt.receiveShadow=$.receiveShadow,In.setValue(z,"receiveShadow",$.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(er.envMap.value=at,er.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Ua&&(In.setValue(z,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&Zm(er,Jc),Fe&&Q.fog===!0&&Ce.refreshFogUniforms(er,Fe),Ce.refreshMaterialUniforms(er,Q,se,Y,Xe),la.upload(z,Uf(Mt),er,T)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(la.upload(z,Uf(Mt),er,T),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&In.setValue(z,"center",$.center),In.setValue(z,"modelViewMatrix",$.modelViewMatrix),In.setValue(z,"normalMatrix",$.normalMatrix),In.setValue(z,"modelMatrix",$.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let fi=Q.uniformsGroups;for(let Kc=0,$m=fi.length;Kc<$m;Kc++)if(Ee.isWebGL2){let Ff=fi[Kc];It.update(Ff,Qs),It.bind(Ff,Qs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qs}function Zm(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Jm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,q,K){Oe.get(A.texture).__webglTexture=q,Oe.get(A.depthTexture).__webglTexture=K;let Q=Oe.get(A);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,q){let K=Oe.get(A);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,K=0){P=A,C=q,w=K;let Q=!0,$=null,Fe=!1,Ze=!1;if(A){let at=Oe.get(A);at.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1):at.__webglFramebuffer===void 0?T.setupRenderTarget(A):at.__hasExternalTextures&&T.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);let vt=A.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(Ze=!0);let dt=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(dt[q])?$=dt[q][K]:$=dt[q],Fe=!0):Ee.isWebGL2&&A.samples>0&&T.useMultisampledRTT(A)===!1?$=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(dt)?$=dt[K]:$=dt,b.copy(A.viewport),B.copy(A.scissor),W=A.scissorTest}else b.copy(ue).multiplyScalar(se).floor(),B.copy(he).multiplyScalar(se).floor(),W=Re;if(oe.bindFramebuffer(z.FRAMEBUFFER,$)&&Ee.drawBuffers&&Q&&oe.drawBuffers(A,$),oe.viewport(b),oe.scissor(B),oe.setScissorTest(W),Fe){let at=Oe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,at.__webglTexture,K)}else if(Ze){let at=Oe.get(A.texture),vt=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,K||0,vt)}k=-1},this.readRenderTargetPixels=function(A,q,K,Q,$,Fe,Ze){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){oe.bindFramebuffer(z.FRAMEBUFFER,tt);try{let at=A.texture,vt=at.format,dt=at.type;if(vt!==Pi&&Ge.convert(vt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let mt=dt===Ii&&(le.has("EXT_color_buffer_half_float")||Ee.isWebGL2&&le.has("EXT_color_buffer_float"));if(dt!==Ds&&Ge.convert(dt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(dt===Is&&(Ee.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-Q&&K>=0&&K<=A.height-$&&z.readPixels(q,K,Q,$,Ge.convert(vt),Ge.convert(dt),Fe)}finally{let at=P!==null?Oe.get(P).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,at)}}},this.copyFramebufferToTexture=function(A,q,K=0){let Q=Math.pow(2,-K),$=Math.floor(q.image.width*Q),Fe=Math.floor(q.image.height*Q);T.setTexture2D(q,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,A.x,A.y,$,Fe),oe.unbindTexture()},this.copyTextureToTexture=function(A,q,K,Q=0){let $=q.image.width,Fe=q.image.height,Ze=Ge.convert(K.format),tt=Ge.convert(K.type);T.setTexture2D(K,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment),q.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Q,A.x,A.y,$,Fe,Ze,tt,q.image.data):q.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Q,A.x,A.y,q.mipmaps[0].width,q.mipmaps[0].height,Ze,q.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Q,A.x,A.y,Ze,tt,q.image),Q===0&&K.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(A,q,K,Q,$=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Fe=A.max.x-A.min.x+1,Ze=A.max.y-A.min.y+1,tt=A.max.z-A.min.z+1,at=Ge.convert(Q.format),vt=Ge.convert(Q.type),dt;if(Q.isData3DTexture)T.setTexture3D(Q,0),dt=z.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)T.setTexture2DArray(Q,0),dt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);let mt=z.getParameter(z.UNPACK_ROW_LENGTH),en=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=z.getParameter(z.UNPACK_SKIP_PIXELS),mn=z.getParameter(z.UNPACK_SKIP_ROWS),es=z.getParameter(z.UNPACK_SKIP_IMAGES),Zt=K.isCompressedTexture?K.mipmaps[$]:K.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Zt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,A.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,A.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,A.min.z),K.isDataTexture||K.isData3DTexture?z.texSubImage3D(dt,$,q.x,q.y,q.z,Fe,Ze,tt,at,vt,Zt.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(dt,$,q.x,q.y,q.z,Fe,Ze,tt,at,Zt.data)):z.texSubImage3D(dt,$,q.x,q.y,q.z,Fe,Ze,tt,at,vt,Zt),z.pixelStorei(z.UNPACK_ROW_LENGTH,mt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,en),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),z.pixelStorei(z.UNPACK_SKIP_ROWS,mn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,es),$===0&&Q.generateMipmaps&&z.generateMipmap(dt),oe.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){C=0,w=0,P=null,oe.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Pu?"display-p3":"srgb",t.unpackColorSpace=Pt.workingColorSpace===oc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nn?ur:Lp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ur?nn:cs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},nu=class extends to{};nu.prototype.isWebGL1Renderer=!0;var Gl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ma=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Vl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new D,no=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},io=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,Ha=new D,ea=new D,ta=new D,na=new ce,ka=new ce,Wp=new $t,dl=new D,Ga=new D,pl=new D,rp=new ce,Ah=new ce,ap=new ce,Wl=class extends xn{constructor(e=new io){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vl(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new no(i,3,0,!1)),Qr.setAttribute("uv",new no(i,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;ml(dl.set(-.5,-.5,0),ta,a,ea,r,s),ml(Ga.set(.5,-.5,0),ta,a,ea,r,s),ml(pl.set(.5,.5,0),ta,a,ea,r,s),rp.set(0,0),Ah.set(1,0),ap.set(1,1);let o=e.ray.intersectTriangle(dl,Ga,pl,!1,Ha);if(o===null&&(ml(Ga.set(-.5,.5,0),ta,a,ea,r,s),Ah.set(0,1),o=e.ray.intersectTriangle(dl,pl,Ga,!1,Ha),o===null))return;let l=e.ray.origin.distanceTo(Ha);l<e.near||l>e.far||t.push({distance:l,point:Ha.clone(),uv:lr.getInterpolation(Ha,dl,Ga,pl,rp,Ah,ap,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ml(n,e,t,i,r,s){na.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ka.x=s*na.x-r*na.y,ka.y=r*na.x+s*na.y):ka.copy(na),n.copy(e),n.x+=ka.x,n.y+=ka.y,n.applyMatrix4(Wp)}var so=class extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},op=new D,lp=new D,cp=new $t,Rh=new Qa,gl=new pr,iu=class extends xn{constructor(e=new Ht,t=new so){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)op.fromBufferAttribute(t,r-1),lp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=op.distanceTo(lp);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),gl.radius+=s,e.ray.intersectsSphere(gl)===!1)return;cp.copy(r).invert(),Rh.copy(e.ray).applyMatrix4(cp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new D,f=new D,c=new D,u=new D,d=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){let p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=d){let C=m.getX(y),w=m.getX(y+1);if(h.fromBufferAttribute(g,C),f.fromBufferAttribute(g,w),Rh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(u);k<e.near||k>e.far||t.push({distance:k,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=d){if(h.fromBufferAttribute(g,y),f.fromBufferAttribute(g,y+1),Rh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(u);w<e.near||w>e.far||t.push({distance:w,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},hp=new D,up=new D,Xl=class extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)hp.fromBufferAttribute(t,r),up.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hp.distanceTo(up);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ga=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new $t,su=new Qa,yl=new pr,xl=new D,ro=class extends xn{constructor(e=new Ht,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),yl.radius+=s,e.ray.intersectsSphere(yl)===!1)return;fp.copy(r).invert(),su.copy(e.ray).applyMatrix4(fp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,x=d;m<x;m++){let g=h.getX(m);xl.fromBufferAttribute(c,g),dp(xl,g,l,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,x=d;m<x;m++)xl.fromBufferAttribute(c,m),dp(xl,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function dp(n,e,t,i,r,s,a){let o=su.distanceSqToPoint(n);if(o<t){let l=new D;su.closestPointToPoint(n,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ql=class extends gi{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],u=i[r+1]-f,d=(a-f)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ce:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],s=[],a=[],o=new D,l=new $t;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new D)}s[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ln(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ln(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends yi{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ce,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ru=class extends ao{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,c){let u=(a-s)/h-(o-s)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var vl=new D,Ch=new Du,Ph=new Du,Ih=new Du,au=class extends yi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=r[(o-1)%s]:(vl.subVectors(r[0],r[1]).add(r[0]),h=vl);let c=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(vl.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(c),d),x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ch.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,m,x,g),Ph.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,m,x,g),Ih.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),Ph.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),Ih.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return i.set(Ch.calc(l),Ph.calc(l),Ih.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pp(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function $_(n,e){let t=1-n;return t*t*e}function K_(n,e){return 2*(1-n)*n*e}function j_(n,e){return n*n*e}function Za(n,e,t,i){return $_(n,e)+K_(n,t)+j_(n,i)}function Q_(n,e){let t=1-n;return t*t*t*e}function e1(n,e){let t=1-n;return 3*t*t*n*e}function t1(n,e){return 3*(1-n)*n*n*e}function n1(n,e){return n*n*n*e}function Ja(n,e,t,i,r){return Q_(n,e)+e1(n,t)+t1(n,i)+n1(n,r)}var Yl=class extends yi{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ja(e,r.x,s.x,a.x,o.x),Ja(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends yi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ja(e,r.x,s.x,a.x,o.x),Ja(e,r.y,s.y,a.y,o.y),Ja(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends yi{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends yi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends yi{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Za(e,r.x,s.x,a.x),Za(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends yi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Za(e,r.x,s.x,a.x),Za(e,r.y,s.y,a.y),Za(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set(pp(o,l.x,h.x,f.x,c.x),pp(o,l.y,h.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:au,CubicBezierCurve:Yl,CubicBezierCurve3:ou,EllipseCurve:ao,LineCurve:Zl,LineCurve3:lu,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:ya,SplineCurve:$l}),cu=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Kl[r.type]().fromJSON(r))}return this}},oo=class extends cu{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zl(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Jl(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Yl(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $l(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let h=new ao(e,t,i,r,s,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jl=class n extends Ht{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],h=[],f=1/t,c=new D,u=new ce,d=new D,m=new D,x=new D,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){let y=i+_*f*r,M=Math.sin(y),C=Math.cos(y);for(let w=0;w<=e.length-1;w++){c.x=e[w].x*M,c.y=e[w].y,c.z=e[w].x*C,a.push(c.x,c.y,c.z),u.x=_/t,u.y=w/(e.length-1),o.push(u.x,u.y);let P=l[3*w+0]*M,k=l[3*w+1],E=l[3*w+0]*C;h.push(P,k,E)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,C=M,w=M+e.length,P=M+e.length+1,k=M+1;s.push(C,w,k),s.push(P,k,w)}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},$i=class n extends jl{constructor(e=1,t=1,i=4,r=8){let s=new oo;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},xa=class n extends Ht{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new D,f=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){let d=i+c/t*r;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vn=class n extends Ht{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],c=[],u=[],d=[],m=0,x=[],g=i/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function _(){let M=new D,C=new D,w=0,P=(t-e)/i;for(let k=0;k<=s;k++){let E=[],b=k/s,B=b*(t-e)+e;for(let W=0;W<=r;W++){let j=W/r,O=j*l+o,V=Math.sin(O),Y=Math.cos(O);C.x=B*V,C.y=-b*i+g,C.z=B*Y,c.push(C.x,C.y,C.z),M.set(V,P,Y).normalize(),u.push(M.x,M.y,M.z),d.push(j,1-b),E.push(m++)}x.push(E)}for(let k=0;k<r;k++)for(let E=0;E<s;E++){let b=x[E][k],B=x[E+1][k],W=x[E+1][k+1],j=x[E][k+1];f.push(b,B,j),f.push(B,W,j),w+=6}h.addGroup(p,w,0),p+=w}function y(M){let C=m,w=new ce,P=new D,k=0,E=M===!0?e:t,b=M===!0?1:-1;for(let W=1;W<=r;W++)c.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let B=m;for(let W=0;W<=r;W++){let O=W/r*l+o,V=Math.cos(O),Y=Math.sin(O);P.x=E*Y,P.y=g*b,P.z=E*V,c.push(P.x,P.y,P.z),u.push(0,b,0),w.x=V*.5+.5,w.y=Y*.5*b+.5,d.push(w.x,w.y),m++}for(let W=0;W<r;W++){let j=C+W,O=B+W;M===!0?f.push(O,O+1,j):f.push(O+1,O,j),k+=3}h.addGroup(p,k,M===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jn=class n extends vn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class n extends Ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),h(i),f(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,M=new D,C=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],C),l(y,M,C,_)}function l(_,y,M,C){let w=C+1,P=[];for(let k=0;k<=w;k++){P[k]=[];let E=_.clone().lerp(M,k/w),b=y.clone().lerp(M,k/w),B=w-k;for(let W=0;W<=B;W++)W===0&&k===w?P[k][W]=E:P[k][W]=E.clone().lerp(b,W/B)}for(let k=0;k<w;k++)for(let E=0;E<2*(w-k)-1;E++){let b=Math.floor(E/2);E%2===0?(u(P[k][b+1]),u(P[k+1][b]),u(P[k][b])):(u(P[k][b+1]),u(P[k+1][b+1]),u(P[k+1][b]))}}function h(_){let y=new D;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(_),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function f(){let _=new D;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let M=g(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;a.push(M,1-C)}m(),c()}function c(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],C=a[_+4],w=Math.max(y,M,C),P=Math.min(y,M,C);w>.9&&P<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){let _=new D,y=new D,M=new D,C=new D,w=new ce,P=new ce,k=new ce;for(let E=0,b=0;E<s.length;E+=9,b+=6){_.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),w.set(a[b+0],a[b+1]),P.set(a[b+2],a[b+3]),k.set(a[b+4],a[b+5]),C.copy(_).add(y).add(M).divideScalar(3);let B=g(C);x(w,b+0,_,B),x(P,b+2,y,B),x(k,b+4,M,B)}}function x(_,y,M,C){C<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=C/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ql=class n extends va{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var us=class extends oo{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new oo().fromJSON(r))}return this}},i1={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Xp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,c,u,d;if(i&&(s=l1(n,e,s,t)),n.length>80*t){o=h=n[0],l=f=n[1];for(let m=t;m<r;m+=t)c=n[m],u=n[m+1],c<o&&(o=c),u<l&&(l=u),c>h&&(h=c),u>f&&(f=u);d=Math.max(h-o,f-l),d=d!==0?32767/d:0}return lo(s,a,t,o,l,d,0),a}};function Xp(n,e,t,i,r){let s,a;if(r===v1(n,e,t,i)>0)for(s=e;s<t;s+=i)a=mp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=mp(s,n[s],n[s+1],a);return a&&hc(a,a.next)&&(ho(a),a=a.next),a}function mr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(hc(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function lo(n,e,t,i,r,s,a){if(!n)return;!a&&s&&d1(n,i,r,s);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,s?r1(n,i,r,s):s1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),ho(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=a1(mr(n),e,t),lo(n,e,t,i,r,s,2)):a===2&&o1(n,e,t,i,r,s):lo(mr(n),e,t,i,r,s,1);break}}}function s1(n){let e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=r<s?r<a?r:a:s<a?s:a,c=o<l?o<h?o:h:l<h?l:h,u=r>s?r>a?r:a:s>a?s:a,d=o>l?o>h?o:h:l>h?l:h,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=c&&m.y<=d&&ra(r,o,s,l,a,h,m.x,m.y)&&Jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function r1(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Jt(r,s,a)>=0)return!1;let o=r.x,l=s.x,h=a.x,f=r.y,c=s.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=f<c?f<u?f:u:c<u?c:u,x=o>l?o>h?o:h:l>h?l:h,g=f>c?f>u?f:u:c>u?c:u,p=hu(d,m,e,t,i),_=hu(x,g,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ra(o,f,l,c,h,u,y.x,y.y)&&Jt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ra(o,f,l,c,h,u,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ra(o,f,l,c,h,u,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ra(o,f,l,c,h,u,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function a1(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!hc(r,s)&&qp(r,i,i.next,s)&&co(r,s)&&co(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ho(i),ho(i.next),i=n=s),i=i.next}while(i!==n);return mr(i)}function o1(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g1(a,o)){let l=Yp(a,o);a=mr(a,a.next),l=mr(l,l.next),lo(a,e,t,i,r,s,0),lo(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function l1(n,e,t,i){let r=[],s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,h=Xp(n,o,l,i,!1),h===h.next&&(h.steiner=!0),r.push(m1(h));for(r.sort(c1),s=0;s<r.length;s++)t=h1(r[s],t);return t}function c1(n,e){return n.x-e.x}function h1(n,e){let t=u1(n,e);if(!t)return e;let i=Yp(t,n);return mr(i,i.next),mr(t,t.next)}function u1(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0,c;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ra(a<h?s:i,a,l,h,a<h?i:s,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(s-t.x),co(t,n)&&(c<f||c===f&&(t.x>r.x||t.x===r.x&&f1(r,t)))&&(r=t,f=c)),t=t.next;while(t!==o);return r}function f1(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function d1(n,e,t,i){let r=n;do r.z===0&&(r.z=hu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,p1(r)}function p1(n){let e,t,i,r,s,a,o,l,h=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,h*=2}while(a>1);return n}function hu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function m1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ra(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function g1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!y1(n,e)&&(co(n,e)&&co(e,n)&&x1(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||hc(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function hc(n,e){return n.x===e.x&&n.y===e.y}function qp(n,e,t,i){let r=Ml(Jt(n,e,t)),s=Ml(Jt(n,e,i)),a=Ml(Jt(t,i,n)),o=Ml(Jt(t,i,e));return!!(r!==s&&a!==o||r===0&&_l(n,t,e)||s===0&&_l(n,i,e)||a===0&&_l(t,n,i)||o===0&&_l(t,e,i))}function _l(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ml(n){return n>0?1:n<0?-1:0}function y1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function co(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function x1(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Yp(n,e){let t=new uu(n.i,n.x,n.y),i=new uu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mp(n,e,t,i){let r=new uu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function v1(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var $a=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];gp(e),yp(i,e);let a=e.length;t.forEach(gp);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,yp(i,t[l]);let o=i1.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zs=class n extends Ht{constructor(e=new us([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:_1,y,M=!1,C,w,P,k;p&&(y=p.getSpacedPoints(f),M=!0,u=!1,C=p.computeFrenetFrames(f,!1),w=new D,P=new D,k=new D),u||(g=0,d=0,m=0,x=0);let E=o.extractPoints(h),b=E.shape,B=E.holes;if(!$a.isClockWise(b)){b=b.reverse();for(let z=0,be=B.length;z<be;z++){let le=B[z];$a.isClockWise(le)&&(B[z]=le.reverse())}}let j=$a.triangulateShape(b,B),O=b;for(let z=0,be=B.length;z<be;z++){let le=B[z];b=b.concat(le)}function V(z,be,le){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(be,le)}let Y=b.length,se=j.length;function ae(z,be,le){let Ee,oe,Je,Oe=z.x-be.x,T=z.y-be.y,S=le.x-z.x,Z=le.y-z.y,ve=Oe*Oe+T*T,ge=Oe*Z-T*S;if(Math.abs(ge)>Number.EPSILON){let pe=Math.sqrt(ve),Ve=Math.sqrt(S*S+Z*Z),Ce=be.x-T/pe,He=be.y+Oe/pe,Qe=le.x-Z/Ve,pt=le.y+S/Ve,ye=((Qe-Ce)*Z-(pt-He)*S)/(Oe*Z-T*S);Ee=Ce+Oe*ye-z.x,oe=He+T*ye-z.y;let Ct=Ee*Ee+oe*oe;if(Ct<=2)return new ce(Ee,oe);Je=Math.sqrt(Ct/2)}else{let pe=!1;Oe>Number.EPSILON?S>Number.EPSILON&&(pe=!0):Oe<-Number.EPSILON?S<-Number.EPSILON&&(pe=!0):Math.sign(T)===Math.sign(Z)&&(pe=!0),pe?(Ee=-T,oe=Oe,Je=Math.sqrt(ve)):(Ee=Oe,oe=T,Je=Math.sqrt(ve/2))}return new ce(Ee/Je,oe/Je)}let re=[];for(let z=0,be=O.length,le=be-1,Ee=z+1;z<be;z++,le++,Ee++)le===be&&(le=0),Ee===be&&(Ee=0),re[z]=ae(O[z],O[le],O[Ee]);let ue=[],he,Re=re.concat();for(let z=0,be=B.length;z<be;z++){let le=B[z];he=[];for(let Ee=0,oe=le.length,Je=oe-1,Oe=Ee+1;Ee<oe;Ee++,Je++,Oe++)Je===oe&&(Je=0),Oe===oe&&(Oe=0),he[Ee]=ae(le[Ee],le[Je],le[Oe]);ue.push(he),Re=Re.concat(he)}for(let z=0;z<g;z++){let be=z/g,le=d*Math.cos(be*Math.PI/2),Ee=m*Math.sin(be*Math.PI/2)+x;for(let oe=0,Je=O.length;oe<Je;oe++){let Oe=V(O[oe],re[oe],Ee);Be(Oe.x,Oe.y,-le)}for(let oe=0,Je=B.length;oe<Je;oe++){let Oe=B[oe];he=ue[oe];for(let T=0,S=Oe.length;T<S;T++){let Z=V(Oe[T],he[T],Ee);Be(Z.x,Z.y,-le)}}}let ee=m+x;for(let z=0;z<Y;z++){let be=u?V(b[z],Re[z],ee):b[z];M?(P.copy(C.normals[0]).multiplyScalar(be.x),w.copy(C.binormals[0]).multiplyScalar(be.y),k.copy(y[0]).add(P).add(w),Be(k.x,k.y,k.z)):Be(be.x,be.y,0)}for(let z=1;z<=f;z++)for(let be=0;be<Y;be++){let le=u?V(b[be],Re[be],ee):b[be];M?(P.copy(C.normals[z]).multiplyScalar(le.x),w.copy(C.binormals[z]).multiplyScalar(le.y),k.copy(y[z]).add(P).add(w),Be(k.x,k.y,k.z)):Be(le.x,le.y,c/f*z)}for(let z=g-1;z>=0;z--){let be=z/g,le=d*Math.cos(be*Math.PI/2),Ee=m*Math.sin(be*Math.PI/2)+x;for(let oe=0,Je=O.length;oe<Je;oe++){let Oe=V(O[oe],re[oe],Ee);Be(Oe.x,Oe.y,c+le)}for(let oe=0,Je=B.length;oe<Je;oe++){let Oe=B[oe];he=ue[oe];for(let T=0,S=Oe.length;T<S;T++){let Z=V(Oe[T],he[T],Ee);M?Be(Z.x,Z.y+y[f-1].y,y[f-1].x+le):Be(Z.x,Z.y,c+le)}}}de(),Ne();function de(){let z=r.length/3;if(u){let be=0,le=Y*be;for(let Ee=0;Ee<se;Ee++){let oe=j[Ee];it(oe[2]+le,oe[1]+le,oe[0]+le)}be=f+g*2,le=Y*be;for(let Ee=0;Ee<se;Ee++){let oe=j[Ee];it(oe[0]+le,oe[1]+le,oe[2]+le)}}else{for(let be=0;be<se;be++){let le=j[be];it(le[2],le[1],le[0])}for(let be=0;be<se;be++){let le=j[be];it(le[0]+Y*f,le[1]+Y*f,le[2]+Y*f)}}i.addGroup(z,r.length/3-z,0)}function Ne(){let z=r.length/3,be=0;Xe(O,be),be+=O.length;for(let le=0,Ee=B.length;le<Ee;le++){let oe=B[le];Xe(oe,be),be+=oe.length}i.addGroup(z,r.length/3-z,1)}function Xe(z,be){let le=z.length;for(;--le>=0;){let Ee=le,oe=le-1;oe<0&&(oe=z.length-1);for(let Je=0,Oe=f+g*2;Je<Oe;Je++){let T=Y*Je,S=Y*(Je+1),Z=be+Ee+T,ve=be+oe+T,ge=be+oe+S,pe=be+Ee+S;ft(Z,ve,ge,pe)}}}function Be(z,be,le){l.push(z),l.push(be),l.push(le)}function it(z,be,le){qe(z),qe(be),qe(le);let Ee=r.length/3,oe=_.generateTopUV(i,r,Ee-3,Ee-2,Ee-1);ht(oe[0]),ht(oe[1]),ht(oe[2])}function ft(z,be,le,Ee){qe(z),qe(be),qe(Ee),qe(be),qe(le),qe(Ee);let oe=r.length/3,Je=_.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);ht(Je[0]),ht(Je[1]),ht(Je[3]),ht(Je[1]),ht(Je[2]),ht(Je[3])}function qe(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function ht(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M1(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Kl[r.type]().fromJSON(r)),new n(i,e.options)}},_1={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[r*3],f=e[r*3+1];return[new ce(s,a),new ce(o,l),new ce(h,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],c=e[i*3+2],u=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new ce(a,1-l),new ce(h,1-c),new ce(u,1-m),new ce(x,1-p)]:[new ce(o,1-l),new ce(f,1-c),new ce(d,1-m),new ce(g,1-p)]}};function M1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $n=class n extends va{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Li=class n extends va{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fs=class n extends Ht{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],h=[],f=[],c=e,u=(t-e)/r,d=new D,m=new ce;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*a;d.x=c*Math.cos(p),d.y=c*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}c+=u}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,M=_+i+1,C=_+i+2,w=_+1;o.push(y,M,w),o.push(M,C,w)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nt=class n extends Ht{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new D,u=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let w=C/t;c.x=-e*Math.cos(r+w*s)*Math.sin(a+y*o),c.y=e*Math.cos(a+y*o),c.z=e*Math.sin(r+w*s)*Math.sin(a+y*o),m.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),g.push(w+M,1-y),_.push(h++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=f[p][_+1],M=f[p][_],C=f[p+1][_],w=f[p+1][_+1];(p!==0||a>0)&&d.push(y,M,w),(p!==i-1||l<Math.PI)&&d.push(M,C,w)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ec=class n extends va{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gt=class n extends Ht{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],h=[],f=new D,c=new D,u=new D;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let x=m/r*s,g=d/i*Math.PI*2;c.x=(e+t*Math.cos(g))*Math.cos(x),c.y=(e+t*Math.cos(g))*Math.sin(x),c.z=t*Math.sin(g),o.push(c.x,c.y,c.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(m/r),h.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(x,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tc=class n extends Ht{constructor(e=new ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,h=new ce,f=new D,c=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),_(),p()}function g(y){f=e.getPointAt(y/t,f);let M=a.normals[y],C=a.binormals[y];for(let w=0;w<=r;w++){let P=w/r*Math.PI*2,k=Math.sin(P),E=-Math.cos(P);l.x=E*M.x+k*C.x,l.y=E*M.y+k*C.y,l.z=E*M.z+k*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=r;M++){let C=(r+1)*(y-1)+(M-1),w=(r+1)*y+(M-1),P=(r+1)*y+M,k=(r+1)*(y-1)+M;m.push(C,w,k),m.push(w,P,k)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=r;M++)h.x=y/t,h.y=M/r,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nc=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Di=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function El(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function E1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _a=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends _a{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:s=e,o=2*t-i;break;case xd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,l=2*i-t;break;case xd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let C=0;C!==o;++C)s[C]=p*a[f+C]+_*a[h+C]+y*a[l+C]+M*a[c+C];return s}},du=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(r-t),c=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*c+a[l+u]*f;return s}},pu=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=El(t,this.TimeBufferType),this.values=El(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:El(e.times,Array),values:El(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bl:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case sh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&E1(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===sh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let x=t[c+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Tl;var gr=class extends Ni{};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=bl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends Ni{};mu.prototype.ValueTypeName="color";var gu=class extends Ni{};gu.prototype.ValueTypeName="number";var yu=class extends _a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)Os.slerpFlat(s,0,a,h-o,a,h,l);return s}},uo=class extends Ni{InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.DefaultInterpolation=Tl;uo.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Ni{};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=bl;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends Ni{};xu.prototype.ValueTypeName="vector";var vu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let d=h[c],m=h[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},S1=new vu,_u=class{constructor(e){this.manager=e!==void 0?e:S1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ic=class extends fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new $t,xp=new D,vp=new D,sc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _p=new $t,Va=new D,Dh=new D,Mu=class extends sc{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Va.setFromMatrixPosition(e.matrixWorld),i.position.copy(Va),Dh.copy(i.position),Dh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dh),i.updateMatrixWorld(),r.makeTranslation(-Va.x,-Va.y,-Va.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p)}},xr=class extends fo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Eu=class extends sc{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Mp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Mp(){return(typeof performance=="undefined"?Date:performance).now()}var Nu="\\[\\]\\.:\\/",b1=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",T1="[^"+Nu.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",Uu),A1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),P1=new RegExp("^"+w1+A1+R1+C1+"$"),I1=["material","materials","bones","map"],Su=class{constructor(e,t,i){let r=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(e){let t=P1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);I1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Su;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BE=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);var uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},D1=new da(-1,1,1,-1,0,1),Ou=class extends Ht{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},N1=new Ou,Bs=class{constructor(e){this._mesh=new G(N1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,D1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fc=class extends ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fs.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var go=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},dc=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fc(uc),this.copyPass.material.blending=Yi,this.clock=new rc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(a instanceof go?i=!0:a instanceof dc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mc=class extends ii{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Zp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sa=class n extends ii{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(s,a,{type:Ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Vn(s,a,{type:Ii});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Vn(s,a,{type:Ii});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=Zp;this.highPassUniforms=Fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=uc;this.copyUniforms=Fs.clone(f.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ke,this.oldClearAlpha=1,this.basic=new Ye,this.fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sa.BlurDirectionX=new ce(1,0);Sa.BlurDirectionY=new ce(0,1);var Jp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gc=class extends ii{constructor(){super();let e=Jp;this.uniforms=Fs.clone(e.uniforms),this.material=new nc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ru&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yc=class extends ma{constructor(e=null){super();let t=new wn;t.deleteAttribute("uv");let i=new rt({side:yn}),r=new rt,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new xr(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new G(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new G(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new G(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let f=new G(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new G(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new G(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new G(t,r);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new G(t,ba(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let x=new G(t,ba(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let g=new G(t,ba(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new G(t,ba(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let _=new G(t,ba(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new G(t,ba(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ba(n){let e=new Ye;return e.color.setScalar(n),e}function zu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},h={},f=[],c=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let _=0,y=o.length;_<y;_++){let M=o[_],C=n.attributes[M];l[M]=new Bt(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let w=n.morphAttributes[M];w&&(h[M]=new Bt(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let _=0;_<s;_++){let y=i?i.getX(_):_,M="";for(let C=0,w=o.length;C<w;C++){let P=o[C],k=n.getAttribute(P),E=k.itemSize;for(let b=0;b<E;b++)M+=`${~~(k[c[b]](y)*x+g)},`}if(M in t)f.push(t[M]);else{for(let C=0,w=o.length;C<w;C++){let P=o[C],k=n.getAttribute(P),E=n.morphAttributes[P],b=k.itemSize,B=l[P],W=h[P];for(let j=0;j<b;j++){let O=c[j],V=u[j];if(B[V](a,k[O](y)),E)for(let Y=0,se=E.length;Y<se;Y++)W[Y][V](a,E[Y][O](y))}}t[M]=a,f.push(a),a++}}let p=n.clone();for(let _ in n.attributes){let y=l[_];if(p.setAttribute(_,new Bt(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),_ in h)for(let M=0;M<h[_].length;M++){let C=h[_][M];p.morphAttributes[_][M]=new Bt(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(f),p}var Vi={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},xs=Vi.get("lang",0);xs>=0&&xs<=2||(xs=0);document.documentElement.lang=["es","en","zh"][xs];var $p={"\xA1CENTINELA ESTELAR!":["STAR SENTINEL!","\u661F\u9645\u54E8\u5175\uFF01"],"\xA1CENTINELA DESTRUIDO!":["SENTINEL DESTROYED!","\u54E8\u5175\u5DF2\u6467\u6BC1\uFF01"],"un proyectil de artiller\xEDa":["an artillery shell","\u70AE\u5F39"],"Centinelas estelares":["Star Sentinels","\u661F\u9645\u54E8\u5175"],"Esquiva la artiller\xEDa de los centinelas: {0} s":["Dodge the sentinels' artillery: {0} s","\u8EB2\u907F\u54E8\u5175\u7684\u70AE\u51FB {0} \u79D2"],centinelas:["sentinels","\u54E8\u5175"],"\xA1TORMENTA!":["STORM!","\u98CE\u66B4\uFF01"],iones:["ions","\u79BB\u5B50"],"Ca\xF1ones de iones":["Ion Cannons","\u79BB\u5B50\u70AE"],"Esquiva las esferas de iones: {0} s":["Dodge the ion spheres: {0} s","\u8EB2\u907F\u79BB\u5B50\u7403 {0} \u79D2"],"una esfera de iones":["an ion sphere","\u79BB\u5B50\u7403"],"Supera el nivel {0} para desbloquearlo":["Beat level {0} to unlock it","\u901A\u8FC7\u7B2C {0} \u5173\u540E\u89E3\u9501"],"\xA1ARMA OCULTA!":["HIDDEN WEAPON!","\u9690\u85CF\u6B66\u5668\uFF01"],"\xA1Dispara al ojo!":["Shoot the eye!","\u5C04\u51FB\u90A3\u53EA\u773C\u775B\uFF01"],"\xA1RAYOS!":["LIGHTNING!","\u95EA\u7535\uFF01"],"\xA1BLINDADO!":["ARMORED!","\u5DF2\u95ED\u5408\uFF01"],"\xA1PUNTO D\xC9BIL!":["WEAK SPOT!","\u5F31\u70B9\uFF01"],"\xA1MEGAMETEORITO!":["MEGA METEOR!","\u5DE8\u578B\u9668\u77F3\uFF01"],"\xA1ESCUADR\xD3N ALIEN\xCDGENA!":["ALIEN SQUADRON!","\u5916\u661F\u4E2D\u961F\uFF01"],"Sube la dificultad":["Difficulty rises","\u96BE\u5EA6\u63D0\u5347"],"LIBRE \xB7 NIVEL {0} \xB7 {1}":["ENDLESS \xB7 LEVEL {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u7EA7 \xB7 {1}"],"Nivel {0} \xB7 {1} s":["Level {0} \xB7 {1} s","\u7B2C {0} \u7EA7 \xB7 {1} \u79D2"],VIENTO:["WIND","\u98CE"],"BOMBARDEROS {0}/{1} \xB7 {2} s":["BOMBERS {0}/{1} \xB7 {2} s","\u8F70\u70B8\u673A {0}/{1} \xB7 {2} \u79D2"],"TORRETAS {0}/{1} \xB7 {2} s":["TURRETS {0}/{1} \xB7 {2} s","\u70AE\u5854 {0}/{1} \xB7 {2} \u79D2"],"BOMBARDEROS {0}/{1}":["BOMBERS {0}/{1}","\u8F70\u70B8\u673A {0}/{1}"],"TORRETAS {0}/{1}":["TURRETS {0}/{1}","\u70AE\u5854 {0}/{1}"],"DRONES {0}/{1}":["DRONES {0}/{1}","\u65E0\u4EBA\u673A {0}/{1}"],"ESTRELLAS {0}/{1}":["STARS {0}/{1}","\u661F\u661F {0}/{1}"],"Te faltaron {0} estrellas":["You were {0} stars short","\u8FD8\u5DEE {0} \u9897\u661F\u661F"],"MODO ADMINISTRADOR \xB7 todos los niveles abiertos":["ADMIN MODE \xB7 all levels unlocked","\u7BA1\u7406\u5458\u6A21\u5F0F \xB7 \u6240\u6709\u5173\u5361\u5DF2\u5F00\u653E"],"AVENTURA 3D":["3D ADVENTURE","3D \u5192\u9669"],"Lluvia de meteoritos":["Meteor Shower","\u6D41\u661F\u96E8"],"Red de l\xE1seres":["Laser Grid","\u6FC0\u5149\u7F51"],Bombarderos:["Bombers","\u8F70\u70B8\u673A"],"Cosecha estelar":["Star Harvest","\u661F\u8FB0\u6536\u96C6"],"Enjambre kamikaze":["Kamikaze Swarm","\u81EA\u6740\u5F0F\u8702\u7FA4"],"Tormenta magn\xE9tica":["Magnetic Storm","\u78C1\u66B4"],"Pozo gravitatorio":["Gravity Well","\u5F15\u529B\u4E95"],"Estaci\xF3n artillera":["Gun Station","\u70AE\u53F0\u7AD9"],"Sobrevive a la lluvia: {0} s":["Survive the shower: {0} s","\u5728\u6D41\u661F\u96E8\u4E2D\u575A\u6301 {0} \u79D2"],"Esquiva los l\xE1seres: {0} s":["Dodge the lasers: {0} s","\u8EB2\u907F\u6FC0\u5149 {0} \u79D2"],"Derriba {0} bombarderos en {1} s":["Shoot down {0} bombers in {1} s","{1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u8F70\u70B8\u673A"],"Recoge {0} estrellas":["Collect {0} stars","\u6536\u96C6 {0} \u9897\u661F\u661F"],"Derriba {0} drones":["Shoot down {0} drones","\u51FB\u843D {0} \u67B6\u65E0\u4EBA\u673A"],"Aguanta el viento: {0} s":["Hold out against the wind: {0} s","\u9876\u4F4F\u72C2\u98CE {0} \u79D2"],"Recoge {0} celdas junto al agujero negro":["Collect {0} cells next to the black hole","\u5728\u9ED1\u6D1E\u65C1\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u5757"],"Destruye {0} torretas en {1} s":["Destroy {0} turrets in {1} s","{1} \u79D2\u5185\u6467\u6BC1 {0} \u5EA7\u70AE\u5854"],"Derrota al Tit\xE1n ar\xE1cnido":["Defeat the arachnid Titan","\u51FB\u8D25\u86DB\u5F62\u6CF0\u5766"],"Derrota a la serpiente colosal":["Defeat the colossal serpent","\u51FB\u8D25\u5DE8\u86C7"],"Derrota a la medusa estelar":["Defeat the star jellyfish","\u51FB\u8D25\u661F\u9645\u6C34\u6BCD"],"Derrota al ojo colosal":["Defeat the colossal eye","\u51FB\u8D25\u5DE8\u773C"],l\u00E1seres:["lasers","\u6FC0\u5149"],bombas:["bombs","\u70B8\u5F39"],viento:["wind","\u98CE"],niebla:["fog","\u8FF7\u96FE"],"una bomba gal\xE1ctica":["a galactic bomb","\u94F6\u6CB3\u70B8\u5F39"],"un dron kamikaze":["a kamikaze drone","\u81EA\u6740\u5F0F\u65E0\u4EBA\u673A"],"el agujero negro":["the black hole","\u9ED1\u6D1E"],"una cr\xEDa de medusa":["a baby jellyfish","\u5C0F\u6C34\u6BCD"],"una p\xFAa del Tit\xE1n":["the Titan's spike","\u6CF0\u5766\u7684\u5C16\u523A"],"el \xE1cido del Tit\xE1n":["the Titan's acid","\u6CF0\u5766\u7684\u9178\u6DB2"],"el fuego del Tit\xE1n":["the Titan's fire","\u6CF0\u5766\u7684\u706B\u7130"],"una descarga el\xE9ctrica":["an electric discharge","\u7535\u51FB"],"el ojo del vac\xEDo":["the void eye","\u865A\u7A7A\u4E4B\u773C"],"un disparo enemigo":["an enemy shot","\u654C\u4EBA\u7684\u5B50\u5F39"],AVENTURA:["ADVENTURE","\u5192\u9669"],LIBRE:["ENDLESS","\u65E0\u5C3D"],"MODO LIBRE 3D":["3D ENDLESS MODE","3D \u65E0\u5C3D\u6A21\u5F0F"],"MODO LIBRE":["ENDLESS MODE","\u65E0\u5C3D\u6A21\u5F0F"],"Partida sin fin y gratis":["Endless and free","\u65E0\u5C3D\u4E14\u514D\u8D39"],"Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026":["Every 25 s the challenge changes: asteroids, rings, mines, fighters, comets, nebula\u2026","\u6BCF 25 \u79D2\u66F4\u6362\u6311\u6218\uFF1A\u5C0F\u884C\u661F\u3001\u5706\u73AF\u3001\u5730\u96F7\u3001\u6218\u673A\u3001\u5F57\u661F\u3001\u661F\u4E91\u2026\u2026"],"La dificultad sube en cada fase":["Difficulty rises each phase","\u6BCF\u4E2A\u9636\u6BB5\u96BE\u5EA6\u63D0\u5347"],"Cr\xE9ditos y experiencia seg\xFAn tus puntos":["Credits and experience based on your score","\u6309\u5F97\u5206\u83B7\u5F97\u4FE1\u7528\u70B9\u548C\u7ECF\u9A8C"],"R\xE9cord: {0}":["Best: {0}","\u7EAA\u5F55\uFF1A{0}"],JUGAR:["PLAY","\u5F00\u59CB"],"NIVELES {0}-{1} \xB7 {2}":["LEVELS {0}-{1} \xB7 {2}","\u7B2C {0}-{1} \u5173 \xB7 {2}"],"\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}":["\u{1F512} SECTOR {0} \xB7 LEVELS {1}-{2}","\u{1F512} \u7B2C {0} \u533A \xB7 \u7B2C {1}-{2} \u5173"],"DESBLOQUEAR \xB7 {0} \u25C7":["UNLOCK \xB7 {0} \u25C7","\u89E3\u9501 \xB7 {0} \u25C7"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"PASE GAL\xC1CTICO \xB7 {0}":["GALACTIC PASS \xB7 {0}","\u94F6\u6CB3\u901A\u884C\u8BC1 \xB7 {0}"],"Disponible pr\xF3ximamente en Google Play":["Coming soon on Google Play","\u5373\u5C06\u767B\u9646 Google Play"],"Abre los 90 niveles de una vez":["Unlocks all 90 levels at once","\u4E00\u6B21\u89E3\u9501\u5168\u90E8 90 \u5173"],"Desbloquea el sector {0}":["Unlock sector {0}","\u89E3\u9501\u7B2C {0} \u533A"],"{0} cristales o Pase Gal\xE1ctico ({1})":["{0} crystals or Galactic Pass ({1})","{0} \u9897\u6C34\u6676\u6216\u94F6\u6CB3\u901A\u884C\u8BC1\uFF08{1}\uFF09"],"VER SECTOR":["SEE SECTOR","\u67E5\u770B\u661F\u533A"],"PARTIDA TERMINADA":["GAME OVER","\u6E38\u620F\u7ED3\u675F"],"Fase {0} \xB7 {1} s":["Phase {0} \xB7 {1} s","\u7B2C {0} \u9636\u6BB5 \xB7 {1} \u79D2"],"\xA1NUEVO R\xC9CORD!":["NEW RECORD!","\u65B0\u7EAA\u5F55\uFF01"],"OTRA VEZ":["AGAIN","\u518D\u6765"],"FASE {0}":["PHASE {0}","\u7B2C {0} \u9636\u6BB5"],"LIBRE \xB7 FASE {0} \xB7 {1}":["ENDLESS \xB7 PHASE {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u9636\u6BB5 \xB7 {1}"],"Aguanta todo lo que puedas":["Last as long as you can","\u5C3D\u91CF\u575A\u6301"],"PASE GAL\xC1CTICO: activo":["GALACTIC PASS: active","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A\u5DF2\u6FC0\u6D3B"],"Pase Gal\xE1ctico: niveles 3D 11-100":["Galactic Pass: 3D levels 11-100","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A3D \u7B2C 11-100 \u5173"],"\xD7{0} \xB7 se abren todos a la vez":["\xD7{0} \xB7 all open at once","\xD7{0} \xB7 \u4E00\u6B21\u5168\u90E8\u6253\u5F00"],"Listo para abrir":["Ready to open","\u53EF\u4EE5\u6253\u5F00"],"Toca el artefacto para abrirlos":["Tap the artifact to open them","\u70B9\u51FB\u795E\u5668\u5168\u90E8\u6253\u5F00"],"{0} artefactos abiertos \xB7 mejor rareza":["{0} artifacts opened \xB7 best rarity","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"+{0} carga de energ\xEDa":["+{0} energy charge","+{0} \u80FD\u91CF"],"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y cr\xE9ditos":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y Titanes distintos":["New scenery, enemies and Titans","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u6CF0\u5766"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},te=n=>xs&&$p[n]?$p[n][xs-1]:n,_e=(n,...e)=>te(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),qu="ui-monospace,Menlo,Consolas,monospace",En=null;function mm(){if(!En)try{En=new(window.AudioContext||window.webkitAudioContext)}catch{}En&&En.state==="suspended"&&En.resume()}function bt(n,e,t,i,r){if(!En)return;let s=En.currentTime,a=En.createOscillator(),o=En.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(En.destination),a.start(s),a.stop(s+e)}function Qn(n){if(!En)return;let e=En.currentTime,t=En.sampleRate*.35|0,i=En.createBuffer(1,t,En.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=En.createBufferSource(),a=En.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(En.destination),s.start(e)}var _c=1,Ue=()=>(_c=_c*16807%2147483647,(_c-1)/2147483646),R=(n,e)=>n+(e-n)*Ue(),ze=(n,e,t)=>n<e?e:n>t?t:n,F={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},J=11,an=12,Mr=22,Le=150,Pr=-3,wo=40,Mo=-2.6,Te=-19,De=2.1,Gs=0,Kp=0,Yu=0,wr=Vi.get("h3d_comfort",!1),vo=1,Lc=document.getElementById("g"),ds,St,qn,Er,Dc,Hi,gm,Fu,ot=new D;function Hs(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Eo(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,h=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),u=(d,m,x)=>d+(m-d)*x;return u(u(u(Hs(i,r,s),Hs(i+1,r,s),h),u(Hs(i,r+1,s),Hs(i+1,r+1,s),h),f),u(u(Hs(i,r,s+1),Hs(i+1,r,s+1),h),u(Hs(i,r+1,s+1),Hs(i+1,r+1,s+1),h),f),c)}function Ir(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*Eo(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function Ms(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new ql(r);return i!==!1&&(s.colorSpace=nn),s.anisotropy=4,s}function U1(){return Ms(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function O1(){return Ms(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function ym(n){let e=n||Ao[0],t=e.seed||0;return Ms(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let h=l/s*Math.PI,f=Math.cos(h),c=Math.sin(h);for(let u=0;u<r;u++){let d=u/r*Math.PI*2,m=c*Math.cos(d)*2.2,x=c*Math.sin(d)*2.2,g=f*2.2,p=Ir(m+3+t,g,x,4),_=Ir(m*1.7-5,g*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(f*2.4+(p-.5)*1.6,2)),M=Math.max(0,p-.42)*2.4*(.35+y),C=Math.max(0,_-.5)*2*y,w=(l*r+u)*4;for(let P=0;P<3;P++)o[w+P]=Math.min(255,e.bg[P]+e.ca[P]*M+e.cb[P]*C+e.bg[P]*y*1.5);o[w+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let h=Math.random()*r,f=Math.random()*s,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(h,f,c,0,7),i.fill()}})}function Bu(n,e){return Ms(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function xm(n){let e=n||Ao[0],t=e.p0,i=e.p1;return Ms(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let h=0;h<a;h++)for(let f=0;f<s;f++){let c=f/s*8,u=h/a*4,d=Ir(c,u*3.2+Ir(c*.5,u,1,3)*2.5,1.7,5),m=(h*s+f)*4;for(let x=0;x<3;x++)l[m+x]=t[x]+(i[x]-t[x])*Math.min(1,d*1.25);l[m+3]=255}r.putImageData(o,0,0)})}function z1(){return Ms(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=Ir(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),h=(s*e+a)*4;r[h]=30+200*l,r[h+1]=120+135*l,r[h+2]=40+80*l,r[h+3]=255}n.putImageData(i,0,0)})}var Ao=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],Nc={},Ro=-1,Zu,Mc,Ju,vm,Sn={};function F1(){let n=Ms(512,8,(m,x,g)=>{for(let p=0;p<x;p++){let _=Eo(p/9,1,1)*.7+Eo(p/40,2,2)*.5,y=p<30||p>x-20?0:_*.85;m.fillStyle=`rgba(255,${200+_*40|0},${150+_*60|0},${y})`,m.fillRect(p,0,1,g)}}),e=new fs(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let m=0;m<t.count;m++){let x=Math.hypot(i.getX(m),i.getY(m));t.setXY(m,(x-330)/290,.5)}let r=new G(e,new Ye({map:n,transparent:!0,side:sn,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),Sn.rings=r;let s=new lt,a=new rt({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new G(new Gt(120,14,16,64),a));for(let m=0;m<4;m++){let x=new G(new vn(5,5,240,10),a);x.rotation.z=m*Math.PI/4,s.add(x)}s.add(new G(new nt(34,32,16),a));for(let m=0;m<24;m++){let x=m/24*Math.PI*2,g=new G(new nt(3.5,8,6),new Ye({color:je(m%3?10479871:16765562,3),toneMapped:!1,fog:!1}));g.position.set(Math.cos(x)*134,Math.sin(x)*134,0),s.add(g)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),Sn.station=s;let o=new lt;o.add(new G(new nt(110,48,24),new Ye({color:0,fog:!1})));let l=Ms(512,8,(m,x,g)=>{for(let p=0;p<x;p++){let _=p/x,y=.6+.4*Eo(p/7,3,3),M=Math.pow(1-_,1.6)*y*(_<.03?_/.03:1);m.fillStyle=`rgba(255,${170+85*(1-_)|0},${90+140*(1-_)|0},${M})`,m.fillRect(p,0,1,g)}}),h=new fs(125,420,160,1),f=h.attributes.uv,c=h.attributes.position;for(let m=0;m<f.count;m++){let x=Math.hypot(c.getX(m),c.getY(m));f.setXY(m,(x-125)/295,.5)}let u=new G(h,new Ye({map:l,color:je(16777215,1.6),transparent:!0,side:sn,blending:Gn,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let d=Lt(16756848,700,.35);d.material.fog=!1,o.add(d),o.position.set(-260,210,-1150),Sn.blackhole=o;for(let m in Sn)Sn[m].visible=!1,St.add(Sn[m])}function jp(n){if(!df||n===Ro)return;Ro=n;let e=Ao[n],t=Nc[n]||(Nc[n]={sky:ym(e),planet:e.planetR?xm(e):null});Zs.material.map=t.sky,Zs.material.needsUpdate=!0,St.fog.color.set(e.fog),Zu.color.set(e.hemi),Mc.color.set(e.sun),Js.visible=e.sunSize>0,Js.material.color=je(e.sun,2),Js.scale.set(e.sunSize,e.sunSize,1),Mi.visible=e.planetR>0,e.planetR&&(Ju.material.map=t.planet,Ju.material.needsUpdate=!0,Mi.scale.setScalar(e.planetR),Mi.position.set(...e.planetPos),vm.material.color=je(e.atm,2));for(let i in Sn)Sn[i].visible=e.extra===i;e.extra==="rings"&&(Sn.rings.position.copy(Mi.position),Sn.rings.scale.setScalar(e.planetR))}var X={},je=(n,e)=>new ke(n).multiplyScalar(e);function B1(){let n=Bu("#c9d2de","rgba(40,50,70,.55)"),e=Bu("#3a4152","rgba(0,0,0,.6)"),t=Bu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=fr,X.hull=new rt({color:16777215,map:n,metalness:.78,roughness:.3}),X.hullDark=new rt({color:16777215,map:e,metalness:.85,roughness:.38}),X.wing=new rt({color:15265526,map:n,metalness:.75,roughness:.32,side:sn}),X.glass=new Di({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),X.enemy=new rt({color:16777215,map:t,metalness:.8,roughness:.35}),X.elite=new rt({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),X.raptor=new rt({color:13818084,map:n,metalness:.75,roughness:.3}),X.raptorDark=new rt({color:5923444,map:e,metalness:.85,roughness:.35}),X.raptorRed=new rt({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),X.redGlass=new Di({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),X.eliteGlass=new Di({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),X.purpleGlow=new Ye({color:je(11824127,3),toneMapped:!1}),X.engineGlow=new Ye({color:je(16747066,2),toneMapped:!1}),X.enemyWing=new rt({color:9081510,map:e,metalness:.85,roughness:.4,side:sn}),X.cyan=new Ye({color:je(2289919,3),toneMapped:!1}),X.mag=new Ye({color:je(16722902,3),toneMapped:!1}),X.nozzle=new Ye({color:je(16734936,1.1),toneMapped:!1}),X.red=new Ye({color:je(16724804,4),toneMapped:!1}),X.orange=new Ye({color:je(16747050,3.5),toneMapped:!1}),X.green=new Ye({color:je(3800968,3),toneMapped:!1}),X.yellow=new Ye({color:je(16769354,3),toneMapped:!1}),X.white=new Ye({color:je(16777215,3),toneMapped:!1}),X.gold=new rt({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),X.rock=new rt({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),X.lava=new rt({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),X.gate=new rt({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),X.wall=new rt({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:sn}),X.wall.map.wrapS=X.wall.map.wrapT=fr,X.wall.map.repeat.set(1,18),X.wall.map.needsUpdate=!0,X.blob=new Di({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:z1(),emissiveIntensity:.55,sheen:.5,sheenColor:new ke(10158020)}),X.tentacle=new Di({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),X.tentacleHot=new Di({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),X.eye=new rt({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),X.pupil=new rt({color:328965,roughness:.1,metalness:.3}),X.core=new rt({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),X.ringFx=new Ye({color:je(16777215,1.5),transparent:!0,opacity:.5,blending:Gn,depthWrite:!1,toneMapped:!1,side:sn})}function Lt(n,e,t){let i=new Wl(new io({map:gm,color:je(n,2),transparent:!0,opacity:t==null?1:t,blending:Gn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var ri={};function H1(){if(ri.hull)return ri;let n=new us;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),ri.hull=new zs(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new us;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),ri.spine=new zs(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new us;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),ri.fin=new zs(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),ri.canopy=new nt(.3,20,12),ri.engine=new vn(.22,.27,1.1,16),ri.nozzle=new vn(.19,.19,.05,16),ri.gun=new vn(.05,.06,1,8),ri.edge=new wn(1,.035,.06),ri.halo=new Gt(2.1,.06,8,64),ri}var $u=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function k1(n){let e="fm"+n;if(X[e])return X[e];let t=$u[n];return X[e]={hull:t.hull?new rt({color:t.hull,roughness:.45,metalness:.7}):X.raptor,acc:new Ye({color:je(t.hull?t.acc:16724804,.95),toneMapped:!1})}}function G1(n,e){e=n?0:(e|0)%$u.length;let t=$u[e],i=k1(e);X.eliteAcc=X.eliteAcc||new Ye({color:je(11824127,1),toneMapped:!1});let r=H1(),s=new lt,a=n?X.eliteAcc:i.acc,o=n?X.elite:i.hull,l=new G(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let h=new G(r.spine,n?X.raptorDark:X.raptorRed);h.rotation.x=Math.PI/2,h.position.y=.38,s.add(h);let f=new G(r.canopy,n?X.eliteGlass:X.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let u of[1,-1]){let d=[.5*u,.7],m=[2.75*u,-.65],x=m[0]-d[0],g=m[1]-d[1],p=Math.hypot(x,g),_=new G(r.edge,a);_.scale.x=p,_.position.set((d[0]+m[0])/2,.14,(d[1]+m[1])/2),_.rotation.y=-Math.atan2(g,x),s.add(_);let y=new G(r.fin,X.raptorDark);y.rotation.set(0,Math.PI/2,u*.38),y.position.set(.62*u,.3,-.6),s.add(y);let M=new G(r.engine,X.raptorDark);M.rotation.x=Math.PI/2,M.position.set(.55*u,.05,-1.45),s.add(M);let C=new G(r.nozzle,X.engineGlow);C.rotation.x=Math.PI/2,C.position.set(.55*u,.05,-2.01),s.add(C);let w=Lt(n?11824127:16742954,.9,.35);w.position.set(.55*u,.05,-2.3),s.add(w);let P=new G(r.gun,X.raptorDark);P.rotation.x=Math.PI/2,P.position.set(2.78*u,.1,-.55),s.add(P);let k=new G(ri.canopy,a);k.scale.setScalar(.22),k.position.set(2.78*u,.1,-.03),s.add(k)}if(n){X.haloDim=X.haloDim||new Ye({color:je(11824127,.8),toneMapped:!1,transparent:!0,opacity:.55});let u=new G(r.halo,X.haloDim);u.rotation.x=Math.PI/2,s.add(u),s.userData.halo=u}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=s.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),s.add(u)}if(t.ring){let u=new G(We("fring",()=>new Gt(2.4,.1,8,40)),i.hull||X.raptorDark);u.position.z=-.3,s.add(u)}if(t.fwd&&s.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=s.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let d=u.clone();d.position.x=-2.2,s.add(u,d)}if(t.saucer){let u=new G(We("fsauc",()=>new nt(2.2,20,10)),o);u.scale.set(1,.28,1),s.add(u);let d=new G(We("fdome",()=>new nt(.8,14,8)),a);d.position.y=.55,d.scale.set(1,.5,1),s.add(d)}if(t.arrow){let u=new G(We("farrow",()=>new Jn(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,s.add(u)}if(t.droop&&s.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let d=new G(We("fpod",()=>new wn(.8,.8,2.6)),o);d.position.set(u*1.6,-.2,-.5),s.add(d);let m=new G(We("fpodl",()=>new wn(.1,.1,2)),a);m.position.set(u*1.6,.25,-.5),s.add(m)}}let c=new lt;return c.add(s),c.userData.inner=s,c}var Ku=[];function V1(){for(let n=0;n<6;n++){let e=new $n(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=zu(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){ot.fromBufferAttribute(t,s).normalize();let a=Ir(ot.x*1.6+r,ot.y*1.6,ot.z*1.6,4),o=Eo(ot.x*5+r,ot.y*5,ot.z*5),l=Math.max(0,.62-Ir(ot.x*2.4-r,ot.y*2.4,ot.z*2.4,2))*.5,h=.78+.55*a-l*.5+o*.05;t.setXYZ(s,ot.x*h*(n%2?1.15:1),ot.y*h*.9,ot.z*h);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Bt(i,3)),e.computeVertexNormals(),Ku.push(e)}}function W1(n){let e=new lt;e.add(new G(new Gt(n,.2,16,72),X.gold));let t=new G(new Gt(n-.28,.045,8,72),X.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new G(new wn(.5,.5,.5),X.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new G(new nt(.12,8,6),X.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=Lt(16767050,n*3.2,.25);return e.add(i),e}function X1(n){let e=yM[n||"shield"],t="pk_"+(n||"shield");X[t]=X[t]||new rt({color:e,emissive:e,emissiveIntensity:.32,metalness:.3,roughness:.35}),X[t+"r"]=X[t+"r"]||new Ye({color:je(e,.85),toneMapped:!1});let i=new lt,r;if(n==="cred"){r=new G(We("pkcoin",()=>new vn(.8,.8,.2,24)),X[t]),r.rotation.x=Math.PI/2;let a=new G(We("pkcoin2",()=>new vn(.5,.5,.24,24)),X[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new G(We("pkbomb",()=>new nt(.7,16,12)),X[t]);let a=new G(We("pkfuse",()=>new vn(.08,.08,.5,6)),X[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new G(We("pkclock",()=>new Gt(.6,.12,8,24)),X[t]);let a=new G(We("pkhand",()=>new wn(.08,.5,.08)),X[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new lt;for(let a of[-.45,0,.45]){let o=new G(We("pkbolt",()=>new $i(.12,.8,4,8)),X[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else n==="star"?r=new G(We("pkstar",()=>{let a=new us;for(let l=0;l<10;l++){let h=l/10*Math.PI*2+Math.PI/2,f=l%2?.4:.95;l?a.lineTo(Math.cos(h)*f,Math.sin(h)*f):a.moveTo(Math.cos(h)*f,Math.sin(h)*f)}let o=new zs(a,{depth:.25,bevelEnabled:!1});return o.center(),o}),X[t]):r=new G(new Li(.75,0),X[t]);i.add(r);let s=new G(We("pkring",()=>new Gt(1.25,.05,8,48)),X[t+"r"]);return i.add(s),i.add(Lt(e,2,.16)),i.userData.spin=[r,s],i}function q1(n){let e=new lt,t=n.gap,i=-J-4,r=J+4,s=-an-4,a=an+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let m of l){let x=m[2]-m[0],g=m[3]-m[1];if(x<.1||g<.1)continue;let p=new G(new wn(x,g,o),X.gate);p.position.set((m[0]+m[2])/2,-(m[1]+m[3])/2,0),e.add(p)}let h=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[m,x,g,p]of[[h,.12,c,u+f/2],[h,.12,c,u-f/2],[.12,f,c-h/2,u],[.12,f,c+h/2,u]]){let _=new G(new wn(Math.min(m,60),Math.min(x,60),o+.1),X.orange);_.position.set(g,p,0),e.add(_)}let d=new G(new hs(Math.min(h,40),Math.min(f,40)),new Ye({color:je(3800968,.6),transparent:!0,opacity:.06,blending:Gn,depthWrite:!1,toneMapped:!1}));return d.position.set(c,u,0),e.add(d),e}var Kn=null,Oi=null,Ec=null;function Y1(){let n=new lt;Oi=new $n(8.5,4),Oi.deleteAttribute("uv"),Oi.deleteAttribute("normal"),Oi=zu(Oi);let e=Oi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)ot.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(ot.z,ot.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(ot.y)/Math.PI;Oi.setAttribute("uv",new Bt(t,2)),Ec=Float32Array.from(e.array),Oi.computeVertexNormals();let i=new G(Oi,X.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new G(new nt(1.5,24,16),X.eye);l.position.set(o*3,2,7.2),n.add(l);let h=new G(new nt(.7,16,12),X.pupil);h.position.set(o*3,2,8.4),h.scale.set(1,1.5,.5),n.add(h)}n.userData.pupils=n.children.filter(o=>o.material===X.pupil);let r=new G(new Gt(2.2,.35,10,40,Math.PI),X.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new lt;St.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let h=0;h<18;h++){let f=new G(new nt(1.1-h*.048,16,12),X.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}var ai={};function ju(n,e,t,i,r){let s=new D().subVectors(e,n),a=s.length(),o=new G(new vn(i,t,a,7),r);return o.position.copy(n).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new D(0,1,0),s.normalize()),o}function Qu(n,e,t,i,r){let s=new ya(n,e,t),a=new lt;a.add(new G(new tc(s,16,i,7,!1),r));let o=new G(new Jn(i,i*4,7),r),l=s.getTangent(1);return o.position.copy(t).addScaledVector(l,i*2),o.quaternion.setFromUnitVectors(new D(0,1,0),l),a.add(o),a}function Vc(n){return{chit:new Di({color:n,roughness:.42,metalness:.3,clearcoat:.55,clearcoatRoughness:.35,flatShading:!0,envMapIntensity:.15,emissive:0,side:sn}),dark:new rt({color:1183e3,roughness:.55,metalness:.35,flatShading:!0}),flesh:new rt({color:4853018,emissive:2752520,emissiveIntensity:.4,roughness:.7,side:sn}),bone:new rt({color:8220762,roughness:.6,metalness:.1,envMapIntensity:.2}),eye:new Ye({color:je(16720952,1.25),toneMapped:!1})}}function Z1(n){let e=new lt,t=Vc(n),i=new Ye({color:je(11553791,1.3),toneMapped:!1});e.scale.setScalar(1.15);let r=new G(new $n(6.4,1),t.chit);r.scale.set(1.15,.85,1.45),r.position.set(0,1.4,-9),e.add(r);for(let y=0;y<6;y++){let M=new G(new Jn(.75,3.6-y*.3,5),t.dark);M.position.set(0,6.4-y*.5,-4-y*2.3),M.rotation.x=-.55,e.add(M);for(let C of[-1,1]){let w=M.clone();w.scale.setScalar(.6),w.position.x=C*2.6,w.position.y-=1.2,w.rotation.z=-C*.5,e.add(w)}}let s=[];for(let y of[-1,1])for(let M=0;M<4;M++){let C=new lt;C.position.set(y*4.2,-.5,1.5-M*3.2),C.userData.s=y;let w=new D(y*(6.5+M*.4),6-M*.6,1.5-M*1.2),P=new D(y*(11+M*.6),-6.5,3.5-M*2.6);C.add(ju(new D,w,.75,.5,t.chit),ju(w,P,.5,.12,t.dark));let k=new G(new nt(.7,8,6),t.dark);k.position.copy(w),C.add(k),e.add(C),s.push(C)}let a=y=>{let M=new lt;M.position.set(0,0,-3);let C=new G(new nt(5.4,18,10,0,Math.PI*2,y?0:Math.PI/2,Math.PI/2),t.chit);return C.position.z=3,C.scale.set(1.2,.82,1.3),M.add(C),e.add(M),[M,C]},[o,l]=a(!0),[h,f]=a(!1),c=new G(new nt(4.5,16,10),t.flesh);c.scale.set(1.1,.7,1.1),e.add(c);let u=[[0,.5],[-.42,.38],[.42,.38],[-.75,.2],[.75,.2],[-.22,.72],[.22,.72]];for(let[y,M]of u){let C=new D(y,M,.85).normalize().multiplyScalar(5.35),w=new G(new nt(M>.6?.45:.62,10,8),t.eye);w.position.copy(C),l.add(w)}for(let y of[-1,1]){l.add(Qu(new D(y*2.4,3.6,1),new D(y*5.2,7.5,-1),new D(y*4.2,9.5,-5.5),.5,t.bone));let M=Qu(new D(y*2,-2,3.8),new D(y*3.4,-3.4,7),new D(y*.7,-4.6,8.6),.42,t.bone);M.userData.s=y,h.add(M)}let d=h.children.filter(y=>y.userData.s),m=new lt,x=new G(new nt(2,18,12),t.dark);m.add(x);let g=new G(new Gt(1.25,.3,8,28),i);g.position.z=1.75,m.add(g);let p=new G(new nt(.75,12,8),i);p.position.z=1.6,m.add(p);for(let y=0;y<3;y++){let M=y/3*Math.PI*2,C=new G(new vn(.28,.4,3.2,8),t.dark);C.rotation.x=Math.PI/2,C.position.set(Math.cos(M)*1.5,Math.sin(M)*1.5,2.2),m.add(C)}let _=Lt(11553791,7,0);return m.add(_),e.add(m),e.userData={upd(y,M){let C=y.openA||0,w=y.phase===3;o.rotation.x=-C*.8-Math.sin(M*2)*.03,h.rotation.x=C*.5+Math.sin(M*2)*.03,m.position.set(0,0,-.5+C*4),m.scale.setScalar(.35+C*.75),_.material.opacity=C*(.55+Math.sin(M*18)*.2),g.rotation.z=M*4,p.scale.setScalar(1+(y.open===1?Math.sin(M*30)*.3:0)),s.forEach((P,k)=>{P.rotation.z=P.userData.s*Math.sin(M*(w?4.5:2.6)+k*1.7)*.16,P.rotation.x=Math.sin(M*2+k)*.12}),d.forEach(P=>{P.rotation.y=P.userData.s*(Math.sin(M*7)*.2+.1)}),t.chit.emissive.setHex(w?3801104:0),t.chit.emissiveIntensity=w?.6+Math.sin(M*8)*.3:0,t.eye.color=je(w?16738858:16720952,1.1+Math.sin(M*6)*.15)}},e}function J1(n){let e=new lt,t=Vc(n),i=new Ye({color:je(16747050,1.3),toneMapped:!1});e.scale.setScalar(1.6);let r=new G(new nt(3.3,16,12),t.chit);r.scale.set(1.05,.78,1.7),e.add(r);let s=new lt;s.position.set(0,-1.2,-2);let a=new G(new nt(2.8,14,10,0,Math.PI*2,Math.PI/2,Math.PI/2),t.chit);a.scale.set(1,.7,1.8),a.position.z=2.5,s.add(a),e.add(s);let o=new G(new nt(1.5,12,8),i);o.position.set(0,-.8,3.4),e.add(o);for(let c of[-1,1]){let u=new G(new nt(.7,10,8),new Ye({color:je(16769354,1.2),toneMapped:!1}));u.position.set(c*1.9,1.3,3.2),u.scale.set(1,.55,1),e.add(u);for(let d=0;d<3;d++)e.add(Qu(new D(c*1.5,2,-1-d*1.4),new D(c*(3+d),4+d*.5,-2.5-d*1.6),new D(c*(2.4+d*.8),5.5+d*.3,-5.5-d*1.8),.32,t.bone));for(let d=0;d<2;d++){let m=new G(new Jn(.22,1.3,6),t.bone);m.position.set(c*(.9+d*.7),-.9,5.2-d*.7),m.rotation.x=Math.PI,e.add(m)}}let l=new lt;St.add(l);let h=[];for(let c=0;c<18;c++){let u=3.6-c*.14,d=new G(new nt(u,12,9),c%2?t.chit:t.dark);d.scale.set(1,.85,1.1);let m=new G(new Jn(u*.3,u*1.2,5),t.bone);m.position.y=u*.95,d.add(m),l.add(d),h.push(d)}let f=new G(new Jn(.9,4,7),t.bone);return l.add(f),e.userData={body:l,upd(c,u){s.rotation.x=.15+(c.breath>0?.55:Math.sin(u*3)*.08),o.scale.setScalar(c.breath>0?1.3+Math.sin(u*30)*.2:.6),l.visible=e.visible;let d=c.trail||[];h.forEach((m,x)=>{let g=d[Math.min(d.length-1,(x+1)*4)]||[c.x,c.y,c.z],p=x+1;m.position.set(g[0]+Math.sin(u*1.6-x*.55)*p*.45,-g[1]-p*.3+Math.sin(u*2-x*.4)*.8,-(g[2]+5+p*2.7)),m.rotation.y=Math.sin(u*2-x*.4)*.3});{let m=d[Math.min(d.length-1,76)]||[c.x,c.y,c.z];f.position.set(m[0]+Math.sin(u*1.6-18*.55)*19*.45,-m[1]-19*.3,-(m[2]+5+19*2.7)),f.rotation.x=-Math.PI/2}t.chit.emissive.setHex(c.phase===3?4198400:0),t.chit.emissiveIntensity=c.phase===3?.5+Math.sin(u*8)*.25:0}},e}function $1(n){let e=new lt,t=Vc(n),i=new rt({color:n,emissive:n,emissiveIntensity:.12,transparent:!0,opacity:.78,roughness:.25,metalness:.1,side:sn}),r=new G(new nt(7,26,14,0,Math.PI*2,0,Math.PI*.56),i);r.position.y=1,e.add(r);let s=new Ye({color:je(8386303,1.2),toneMapped:!1}),a=new G(new $n(3,1),new rt({color:16736208,emissive:12591242,emissiveIntensity:.45,roughness:.5,flatShading:!0}));a.position.y=2.6,e.add(a);let o=[];for(let f=0;f<16;f++){let c=f/16*Math.PI*2,u=new G(new nt(.38,8,6),s);u.position.set(Math.cos(c)*6.3,-1.2,Math.sin(c)*6.3),e.add(u),o.push(u)}let l=[],h=new rt({color:n,emissive:6953610,emissiveIntensity:.35,roughness:.4,transparent:!0,opacity:.9});for(let f=0;f<12;f++){let c=f/12*Math.PI*2,u=[];for(let d=0;d<14;d++){let m=new G(We("medT"+(d>>2),()=>new nt(.42-(d>>2)*.07,7,5)),h);e.add(m),u.push(m)}l.push({a:c,r:5.8,ch:u,thick:0})}for(let f=0;f<4;f++){let c=f/4*Math.PI*2+.4,u=[];for(let d=0;d<10;d++){let m=new G(We("medA"+(d>>2),()=>new nt(1-(d>>2)*.2,9,7)),t.flesh);e.add(m),u.push(m)}l.push({a:c,r:1.6,ch:u,thick:1})}return e.userData={upd(f,c){let u=Math.sin(c*(f.phase===3?5:2.8));r.scale.set(1-u*.06,1+u*.1,1-u*.06),a.rotation.y=c*.6,i.emissiveIntensity=(f.zap>0?.5:.12)+(f.phase===3?.15:0),o.forEach((d,m)=>d.scale.setScalar(.8+.4*Math.sin(c*6+m)));for(let d of l)d.ch.forEach((m,x)=>{let g=Math.sin(c*2.2-x*.45+d.a*3)*x*(d.thick?.12:.2);m.position.set(Math.cos(d.a)*d.r*(1-u*.05)+Math.cos(d.a+1.57)*g,-1.6-x*(d.thick?1.3:1.05),Math.sin(d.a)*d.r+Math.sin(d.a+1.57)*g+(f.charging?x*.6:0))})}},e}function K1(n){let e=new lt,t=Vc(n),i=new G(new $n(6.2,2),t.flesh);i.position.z=-3.5,i.scale.set(1.1,1,.9),e.add(i);let r=new rt({color:15327954,roughness:.25,metalness:.05,emissive:2759184,emissiveIntensity:.2}),s=new G(new nt(5,28,18),r);e.add(s);let a=new Ye({color:je(n,1.15),toneMapped:!1}),o=new G(new xa(2.4,32),a);o.position.z=5.02;let l=new G(new xa(1.15,24),new Ye({color:0}));l.position.z=.02,o.add(l),e.add(o);let h=m=>{let x=new lt,g=new G(new nt(5.35,22,12,0,Math.PI*2,m?0:Math.PI/2,Math.PI/2),t.chit);return g.rotation.x=m?-Math.PI/2:Math.PI/2,x.add(g),e.add(x),x},f=h(!0),c=h(!1),u=new lt;e.add(u);let d=[];for(let m=0;m<8;m++){let x=m/8*Math.PI*2,g=new D(Math.cos(x)*10,Math.sin(x)*10,-1);u.add(ju(new D(Math.cos(x)*4.5,Math.sin(x)*4.5,-3),g,.6,.3,t.flesh));let p=new G(new nt(1.15,14,10),r);p.position.copy(g);let _=new G(new nt(.5,10,8),t.eye);_.position.z=1,_.scale.z=.4,p.add(_),u.add(p),d.push(p)}return e.userData={upd(m,x){let g=m.shut>0?1:0;m.lidA=(m.lidA||0)+(g-(m.lidA||0))*.15;let p=m.lidA;f.rotation.x=-1.35+p*1.35,c.rotation.x=1.35-p*1.35,u.rotation.z=x*.3,d.forEach((_,y)=>{_.rotation.y=Math.sin(x*2+y)*.3,_.scale.setScalar(1+Math.sin(x*4+y)*.08)}),o.position.x=ze((I.x-m.x)*.06,-1.6,1.6),o.position.y=ze((m.y-I.y)*.06,-1.4,1.4),o.scale.setScalar(m.sweep>0?.7:1),a.color=je(m.phase===3?16724804:n,1.1+(m.sweep>0?.5:0)),i.rotation.y=Math.sin(x*.7)*.1}},e}var j1=[null,Z1,J1,$1,K1];function Q1(n,e){let t=n+":"+e;ai[t]||(ai[t]=j1[n](e),St.add(ai[t]));for(let i in ai)i!==t&&(ai[i].visible=!1,ai[i].userData.body&&(ai[i].userData.body.visible=!1));return ai[t]}function Qp(){for(let n in ai)ai[n].visible=!1,ai[n].userData.body&&(ai[n].userData.body.visible=!1)}function eM(){X.gbomb=X.gbomb||new rt({color:2762288,roughness:.4,metalness:.7,flatShading:!0});let n=new lt,e=new G(We("gbomb",()=>new $n(1,1)),X.gbomb);n.add(e);for(let i=0;i<8;i++){let r=new G(We("gbombk",()=>new Jn(.22,.8,6)),X.gbomb);ot.set(Math.cos(i*2.4),Math.sin(i*1.7),Math.sin(i*2.4)).normalize(),r.position.copy(ot).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new D(0,1,0),ot),n.add(r)}let t=Lt(16724804,3.2,.9);return n.add(t),n.userData.blink=t,n}function tM(){let n=new lt,e=X.raptorDark,t=new G(We("sentr",()=>new Gt(4.2,.5,10,48)),e);n.add(t);let i=new G(We("sentr2",()=>new Gt(5.6,.16,6,64)),e);n.add(i);for(let l=0;l<6;l++){let h=l/6*Math.PI*2,f=new G(We("sents",()=>new wn(.35,1.6,.35)),e);f.position.set(Math.cos(h)*2.6,Math.sin(h)*2.6,0),f.rotation.z=h+Math.PI/2,n.add(f)}let r=new G(We("senth",()=>new nt(1.6,16,12)),e);n.add(r);let s=new G(We("sentb",()=>new vn(.55,.8,4.5,12)),e);s.rotation.x=Math.PI/2,s.position.z=2.6,n.add(s);let a=new G(We("sentc",()=>new nt(.7,12,10)),X.orange);a.position.z=4.9,n.add(a);let o=Lt(16742938,5,.2);return o.position.z=5,n.add(o),n.scale.setScalar(1.6),n.userData={ring:t,ring2:i,core:a,glow:o},n}function nM(){let n=new lt,e=new G(We("turret",()=>new Ql(1.9,0)),X.raptorDark);n.add(e);let t=new G(We("turretr",()=>new Gt(2.4,.25,8,32)),X.raptorDark);n.add(t),n.userData.ring=t;for(let r=0;r<3;r++){let s=r/3*Math.PI*2,a=new G(We("turretb",()=>new vn(.22,.3,2.2,8)),X.raptorDark);a.rotation.x=Math.PI/2,a.position.set(Math.cos(s)*.8,Math.sin(s)*.8,1.9),n.add(a)}let i=new G(We("turrete",()=>new nt(.55,12,8)),X.red);return i.position.z=1.6,n.add(i),n}function iM(){let n=new lt,e=new Ye({color:je(16724804,1.6),transparent:!0,opacity:.3,toneMapped:!1,depthWrite:!1,blending:Gn}),t=new G(We("lbeamc",()=>new vn(.5,.5,1,10,1,!0)),e);n.add(t);let i=Lt(16724804,2.5,.8);n.add(i);let r=new G(We("lbeamm",()=>new fs(.85,1.05,40)),new Ye({color:je(16724804,1.5),transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1,side:sn})),s=new G(We("lbeamx",()=>new hs(.12,1.6)),r.material);r.add(s);let a=s.clone();return a.rotation.z=Math.PI/2,r.add(a),n.add(r),n.userData={beam:t,emit:i,mark:r},n}var ks=null;function sM(){let n=new lt,e=new G(new nt(1.5,20,14),new Ye({color:0}));n.add(e);let t=new G(new Gt(2.6,.45,10,48),new Ye({color:je(16747050,1.3),toneMapped:!1,transparent:!0,opacity:.85}));n.add(t);let i=new G(new Gt(3.8,.18,8,48),new Ye({color:je(11824127,1.2),toneMapped:!1,transparent:!0,opacity:.6}));return n.add(i),n.add(Lt(9063423,9,.35)),n.userData={disk:t,disk2:i},St.add(n),n}function Co(){if(!St)return;un&&St.remove(un);let n=Me.p.shipSel,e=Me.p.ships[n],t=ko(n);un=km(n,t.tier,e.parts,Bo[Me.p.paint][1],qc[Me.p.trail][1]),St.add(un)}var Sr,_o,Ys,Ws,Zs,Mi,Js,un,Hu,ms,Xs,_m=[],Aa,Uc,df=!1,ef=2500;function rM(){ds=new to({canvas:Lc,antialias:!0,powerPreference:"high-performance"}),ds.toneMapping=po,ds.toneMappingExposure=1.05,ds.outputColorSpace=nn,St=new ma,St.fog=new Gl(658210,70,Le+40),qn=new Nn(80,1,.1,3e3);let n=new pa(ds);St.environment=n.fromScene(new yc,.04).texture,gm=U1(),Fu=O1(),B1(),V1(),Zs=new G(new nt(1500,48,24),new Ye({map:(Nc[0]={sky:ym(Ao[0]),planet:xm(Ao[0])}).sky,side:yn,fog:!1,toneMapped:!1})),St.add(Zs);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){ot.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([ot.x,ot.y,ot.z],c*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],c*3)}let i=new Ht;i.setAttribute("position",new Bt(e,3)),i.setAttribute("color",new Bt(t,3)),St.add(new ro(i,new ga({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:Fu,transparent:!0,depthWrite:!1,fog:!1,blending:Gn}))),Mi=new lt;let r=Ju=new G(new nt(260,64,32),new rt({map:Nc[0].planet,roughness:.9,metalness:0,fog:!1}));Mi.add(r);let s=vm=Lt(4892927,640,.55);s.material.fog=!1,Mi.add(s),Mi.position.set(-420,-320,-1050),St.add(Mi),Js=Lt(16769712,420,.9),Js.material.fog=!1,Js.position.set(700,520,-1300),St.add(Js),Zu=new ic(9087231,1706786,.55),St.add(Zu);let a=new Ma(16773340,1.9);a.position.set(30,40,20),St.add(a);let o=new Ma(6258175,1.6);o.position.set(-30,10,-60),St.add(o),Mc=new Ma(16763024,1.1),Mc.position.set(700,520,-1300),St.add(Mc),Aa=new xr(16752704,0,60,1.6),St.add(Aa),Uc=new xr(16728016,3,10,2),St.add(Uc),Hi=new lt,St.add(Hi),Co(),Sr=new G(new xa(1.2,32),new Ye({color:0,transparent:!0,opacity:.45,depthWrite:!1})),Sr.rotation.x=-Math.PI/2,St.add(Sr),Ws=new lt;{let c=new G(new Li(.55,1),X.hullDark);c.scale.set(1,.6,1.4),Ws.add(c);let u=new G(new nt(.18,10,8),X.cyan);u.position.z=-.6,Ws.add(u),Ws.add(Lt(2289919,1.6,.7))}St.add(Ws),ms=new Ht,ms.setAttribute("position",new Bt(new Float32Array(ef*3),3).setUsage(lc)),ms.setAttribute("color",new Bt(new Float32Array(ef*3),3).setUsage(lc)),Hu=new ro(ms,new ga({size:.9,map:Fu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn,toneMapped:!1})),Hu.frustumCulled=!1,St.add(Hu);let l=new Float32Array(260*6),h=new Ht;h.setAttribute("position",new Bt(l,3).setUsage(lc)),Xs=new Xl(h,new so({color:je(10475775,1.2),transparent:!0,opacity:.35,blending:Gn,depthWrite:!1,toneMapped:!1})),Xs.frustumCulled=!1,Xs.userData.p=[];for(let c=0;c<260;c++)Xs.userData.p.push([R(-40,40),R(-40,40),R(0,Le)]);St.add(Xs);let f=Ms(256,256,(c,u)=>{c.fillStyle="#000",c.fillRect(0,0,u,u),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,u-2,u-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(u/2,0),c.lineTo(u/2,u),c.moveTo(0,u/2),c.lineTo(u,u/2),c.stroke()});f.wrapS=f.wrapT=fr,f.repeat.set(15,40),_o=new G(new hs(90,240),new rt({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),_o.rotation.x=-Math.PI/2,_o.position.set(0,Mo-.02,-90),St.add(_o),Ys=new G(new hs(90,240),new Ye({map:f,color:je(4245759,.55),transparent:!0,opacity:.55,blending:Gn,depthWrite:!1,toneMapped:!1})),Ys.rotation.x=-Math.PI/2,Ys.position.set(0,Mo,-90),St.add(Ys);for(let c of[-1,1]){let u=new G(new hs(Le+60,30),X.wall);u.rotation.y=Math.PI/2,u.position.set(c*(J+5),10,-Le/2+20),u.visible=!1,St.add(u),_m.push(u)}Er=new pc(ds),Er.addPass(new mc(St,qn)),Dc=new Sa(new ce(256,256),.8,.45,.9),Er.addPass(Dc),Er.addPass(new gc),F1(),df=!0,Ro=0,pf()}function pf(){if(!ds)return;let n=parseFloat(Lc.style.width),e=parseFloat(Lc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*vo;ds.setPixelRatio(t),ds.setSize(n,e,!1),Er.setPixelRatio(t),Er.setSize(n,e),Dc.resolution.set(n*t/2,e*t/2);let i=n/e,r=ze(9.5/21/i,Math.tan(mo.degToRad(28)),Math.tan(mo.degToRad(40)));qn.aspect=i,qn.fov=mo.radToDeg(2*Math.atan(r)),qn.updateProjectionMatrix()}function yo(n,e,t){if(!qn||(ot.set(n,-e,-t).project(qn),ot.z>1||ot.z<-1))return null;let i=Math.max(1,t+Mr),r=me/(2*Math.tan(mo.degToRad(qn.fov/2))*i);return[(ot.x*.5+.5)*N,(-ot.y*.5+.5)*me,r]}var Sc=0,em={};function We(n,e){return em[n]||(em[n]=e())}function aM(){let n=new lt;X.mineBody=X.mineBody||new rt({color:3158845,metalness:.85,roughness:.3}),X.mineLight=X.mineLight||new Ye({color:je(16722490,2.4),toneMapped:!1}),n.add(new G(We("mineS",()=>new $n(.85,1)),X.mineBody));let e=We("mineP",()=>new Jn(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new G(e,X.mineBody);ot.set(...r).normalize(),s.position.copy(ot).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new D(0,1,0),ot),n.add(s)}let t=new G(We("mineL",()=>new nt(.28,10,8)),X.mineLight);t.position.set(0,.7,.45),n.add(t);let i=Lt(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function oM(){let n=new lt;X.cellMat=X.cellMat||new rt({color:3800968,emissive:1743440,emissiveIntensity:.5,roughness:.35,metalness:.2});let e=new G(We("cellO",()=>new Li(.8,0)),X.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(Lt(3800968,2.2,.16)),n.userData.spin=e,n}function lM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"||n.type==="core"){let t=Ku[Math.abs(Math.round(n.r*977+(n.x||0)*13))%Ku.length];if(e=new G(t,n.type==="core"?X.core:n.comet?X.ice=X.ice||new rt({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?X.lava:X.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=Lt(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=G1(n.elite,n.v|0),e.scale.setScalar(n.elite?1.5:n.bomber?2:n.drone?.8:1.15)):n.type==="ring"?e=W1(n.r):n.type==="pow"?(n.pk||(n.pk=bm()),e=X1(n.pk)):n.type==="mine"?e=aM():n.type==="cell"?e=oM():n.type==="gate"?e=q1(n):n.type==="gbomb"?e=eM():n.type==="turret"?e=nM():n.type==="sentinel"?e=tM():n.type==="lbeam"&&(e=iM());if(e.userData.o=n,Hi.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"&&n.type!=="lbeam"&&n.type!=="sentinel"){let t=new G(We("ring",()=>new fs(.92,1,64)),X.ringFx.clone());t.material.color=je(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"||n.type==="gbomb"?16722490:n.type==="fighter"?16731498:16751150,1.4),Hi.add(t),n.ringM=t}return e}function tm(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new G(We("elaser",()=>new $i(.12,2.6,4,6)),X.orange),t.add(Lt(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new G(We("ebeam",()=>new $i(.1,3.6,4,6)),X.purpleGlow),t.add(Lt(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new lt;let i=new G(We("emis",()=>new vn(.16,.2,1.4,10)),X.raptorDark);t.add(i);let r=new G(We("emistip",()=>new Jn(.17,.5,10)),X.red);r.position.y=.95,t.add(r);let s=Lt(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new G(We("eplasma",()=>new Gt(.55,.16,8,24)),X.green),t.add(Lt(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){X.spore=X.spore||new rt({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new lt;let i=new G(We("spore",()=>new $n(.55,1)),X.spore);t.add(i);for(let r=0;r<6;r++){let s=new G(We("sporek",()=>new Jn(.14,.5,5)),X.spore);ot.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(ot).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new D(0,1,0),ot),t.add(s)}t.userData.tumble=1}else if(e&&n.kind==="shard")X.shard=X.shard||new rt({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new G(We("shard",()=>new Li(.45,0)),X.shard),t.scale.set(1,3,1),t.userData.orient=1;else if(e&&n.kind==="shell")X.shell=X.shell||new Ye({color:je(16765066,1.6),toneMapped:!1}),t=new G(We("shell",()=>new $i(.32,1.8,4,10)),X.shell),t.add(Lt(16742938,3.2,.75)),t.userData.orient=1;else if(e&&n.kind==="ion"){X.ion=X.ion||new Ye({color:je(10124287,1.3),toneMapped:!1}),t=new G(We("ion",()=>new $n(1.1,2)),X.ion);let i=new G(We("ionr",()=>new Gt(1.5,.1,8,36)),X.cyan);t.add(i),t.add(Lt(8350719,5,.7)),t.userData.tumble=1}else if(e&&n.kind==="acid")X.acid=X.acid||new Ye({color:je(11992891,1.3),toneMapped:!1}),t=new G(We("acid",()=>new nt(.5,10,8)),X.acid),t.scale.set(1,1,1.8),t.add(Lt(10288938,2.2,.55)),t.userData.orient=1;else if(e&&n.kind==="fire")X.fireb=X.fireb||new Ye({color:je(16742938,1.5),toneMapped:!1}),t=new G(We("fireb",()=>new $n(.6,1)),X.fireb),t.add(Lt(16734746,3,.7)),t.userData.tumble=1;else if(e&&n.kind==="zap")X.zap=X.zap||new Ye({color:je(8386303,1.6),toneMapped:!1}),t=new G(We("zap",()=>new Li(.5,0)),X.zap),t.add(Lt(6285567,2.6,.7)),t.userData.tumble=1;else if(e&&n.kind==="void"){X.voidb=X.voidb||new Ye({color:1310751}),t=new G(We("voidb",()=>new nt(1.1,16,12)),X.voidb);let i=new G(We("voidr",()=>new Gt(1.45,.14,8,32)),X.purpleGlow);t.add(i),t.add(Lt(11553791,4.5,.8)),t.userData.tumble=1}if(t){let i=new G(We("ring",()=>new fs(.92,1,64)),X.ringFx.clone());return i.material.color=je(16747050,1.4),Hi.add(i),n.ringM=i,Hi.add(t),n.mesh=t,t}if(e){X.orb=X.orb||new Ye({color:je(16724821,1.15),toneMapped:!1}),t=new G(We("eshot",()=>new nt(.55,14,10)),X.orb),t.add(Lt(16724821,1.9,.35));let i=new G(We("ring",()=>new fs(.92,1,64)),X.ringFx.clone());i.material.color=je(16724821,1.4),Hi.add(i),n.ringM=i}else n.target?(t=new G(We("missile",()=>new $i(.14,.9,4,8)),X.cyan),t.add(Lt(2289919,2.2,.9))):t=new G(We("bolt",()=>new $i(.07,1.6,4,6)),n.mult?X.yellow:X.cyan);return t.rotation.x=Math.PI/2,Hi.add(t),n.mesh=t,t}function xo(n){n&&(n.userData.f=Sc)}function cM(n){if(!df)return;Sc++;let e=xe===js||xe===Na||xe===Go,t=xe!==On&&!e;if(xe===On||e)Gs+=(0-Gs)*.05,Yu=0,qn.position.set(Gs,10.5,20),qn.lookAt(0,-2,-38);else{let c=-(I.y*.5+-1),u=-I.zs;qn.position.set(Gs,c+10,u+16),qn.lookAt(Gs*.9,c+8,u-30),wr||qn.rotateZ(Yu)}Ks>0&&!wr&&(qn.position.x+=R(-.35,.35),qn.position.y+=R(-.35,.35)),jp(xe===On||e?0:Qt%5),Sn.blackhole&&Sn.blackhole.visible&&(Sn.blackhole.userData.disk.rotation.z+=n*.15),Sn.station&&Sn.station.visible&&(Sn.station.rotation.z+=n*.03),Zs.rotation.y+=n*.004,Zs.rotation.x=.25,Mi.rotation.y+=n*.01,Mi.children[0].rotation.y+=n*.02;let i=xe===On&&Ss==="3d"||xe===Fo||xe===Rt||xe===Pn||xe===Da&&vi;if(un.visible=i&&!(vs>0&&Math.floor(vs*12)%2),xe===On)un.position.set(0,12.6,5),un.rotation.set(.35,ne*.6,Math.sin(ne*.8)*.15),un.scale.setScalar(.9);else{let c=I.roll>0?(1-I.roll/.6)*Math.PI*2:0;un.scale.setScalar(.82),un.position.set(I.x,-I.y,-I.zs),un.rotation.set(-.05-(I.tz-I.zs)*.03,-I.bank*.25,-I.bank*2.2+c)}for(let c of un.userData.flames){let u=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(ne*50+c.id)*.1+(xe===Rt?.12:0));c.scale.set(u,u,1)}{let c=un.userData.shield.material.uniforms;c.time.value=ne,c.opacity.value=I.roll>0?.8:Lo>0?.45+Math.sin(ne*6)*.1:vs>0?.35*(1+Math.sin(ne*30)):0}PE(n),Ws.visible=xe!==On&&i&&ct(14)>0,Ws.position.set(I.x+3.4,-I.y+1.4+Math.sin(ne*3)*.3,-I.zs+.5),Ws.rotation.z=ne*2,Sr.visible=un.visible&&xe!==On,Sr.position.set(I.x,Mo+.03,-I.zs);{let c=(De-I.y)/(De-Te);Sr.scale.set(1.3-c*.5,1-c*.35,1),Sr.material.opacity=.5-c*.3}Uc.position.set(un.position.x,un.position.y,un.position.z+2.4),Uc.intensity=i?1.2:0,Ys.material.map.offset.y=(Ys.material.map.offset.y+n*(t?qt:6)/6)%1,Ys.material.color=je(L&&t?new ke(L.col).getHex():4245759,.55),Ys.position.x=_o.position.x=Gs*.5;{let c=t&&L&&(L.kind==="nebula"||L.mix==="fog");if(St.fog.near=c?4:70,St.fog.far=c?46:Le+40,c){St.fog.color.set(460303),Zs.material.color.setScalar(.18),Mi.visible=!1,Js.visible=!1;for(let u in Sn)Sn[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,Zs.material.color.setScalar(1);let u=Ro;Ro=-1,jp(u)}}for(let c of _m)c.visible=t&&L&&L.kind==="trench",c.material.map.offset.y=ne*qt/18%1;for(let c of fe){let u=lM(c);if(xo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.type==="gate"?c.z>I.zs-1.5:c.z>I.zs-.8,c.type==="rock"||c.type==="core")u.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=ne*3),ot.set(I.x+(c.arrived?0:(c.x-I.x)*.5),-I.y,-I.zs),u.lookAt(ot),u.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")u.rotation.z=c.az||0;else if(c.type==="pow")u.userData.spin[0].rotation.y=ne*2,u.userData.spin[1].rotation.x=ne*1.5;else if(c.type==="mine")u.rotation.set(ne*.7+c.ph,ne*.5,0),u.userData.blink.material.opacity=Math.sin(ne*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")u.userData.spin.rotation.y=ne*2.5;else if(c.type==="gate"&&c.slide){let d=(c.gap[0]+c.gap[2])/2;u.position.x=d-(c.gx0==null?c.gx0=d:c.gx0)}if(c.type==="gbomb")u.rotation.set(ne*1.3,ne,0),u.userData.blink.material.opacity=c.fuse!=null?Math.sin(ne*(8+(2.4-c.fuse)*14))>0?1:.1:.45;else if(c.type==="turret")ot.set(I.x,-I.y,-I.zs),u.lookAt(ot),u.userData.ring.rotation.z=ne*2;else if(c.type==="sentinel"){ot.set(I.x,-I.y,-I.zs),u.lookAt(ot);let d=u.userData,m=c.charge||0;d.ring.rotation.z=ne*(.6+m*4),d.ring2.rotation.z=-ne*.4,d.core.scale.setScalar(.6+m*.7),d.glow.material.opacity=.15+m*.85,d.glow.scale.setScalar(3+m*6)}else if(c.type==="lbeam"){let d=c.t>c.warn,m=u.userData,x=c.zt==null?I.zs:c.zt,g=(c.ez-(x-3))/Math.max(1,c.ez-x),p=new D(c.ex,-c.ey,-c.ez),_=new D(c.ex+(c.tx-c.ex)*g,-(c.ey+(c.ty-c.ey)*g),-(x-3)),y=_.clone().sub(p),M=y.length();u.position.set(0,0,0),u.rotation.set(0,0,0),u.visible=!0,m.beam.position.copy(p).addScaledVector(y,.5),m.beam.quaternion.setFromUnitVectors(new D(0,1,0),y.normalize());let C=d?.42:.07;m.beam.scale.set(C,M,C),m.beam.material.opacity=d?.95:Math.sin(ne*22)>0?.55:.15,m.emit.position.copy(p),m.emit.material.opacity=d?1:.5+.5*Math.sin(ne*20),m.emit.scale.setScalar(d?4:2.5),m.mark.position.set(c.tx,-c.ty,-x);let w=d?1:.85+.2*Math.sin(ne*14);m.mark.scale.set(w,w,w),m.mark.material.opacity=d?.9:.6}if(c.ringM){xo(c.ringM);let d=ze(1-c.z/70,0,1),m=c.type==="pow"||c.type==="cell",x=Math.hypot(c.x-I.x,c.y-I.y)<(c.r||1)+2.2,g=c.z-I.zs;c.ringM.visible=c.type!=="ring"&&g>-1&&g<30&&(m||x),c.ringM.position.set(c.x,Mo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let p=(c.r||1)*1.1;c.ringM.scale.set(p,p,1),c.ringM.material.opacity=m?.28:.5+.4*Math.sin(ne*14)}if(c.type==="ring"&&c.mesh){let d=Math.abs(c.x-I.x),m=d<c.r-.2&&c.z<40;c.mesh.children[1].material=m?X.green:X.yellow}}for(let c of _n){let u=tm(c,!1);xo(u),u.position.set(c.x,-c.y,-c.z),c.target&&(ot.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),u.quaternion.setFromUnitVectors(new D(0,1,0),ot))}for(let c of Ei){let u=tm(c,!0);if(xo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.z>I.zs-.8,u.userData.orient&&(ot.set(c.vx,-c.vy,-c.vz).normalize(),u.quaternion.setFromUnitVectors(new D(0,1,0),ot)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=ne*9),u.userData.tumble&&u.rotation.set(ne*3,ne*2,0),c.ringM){xo(c.ringM);let d=ze(1-c.z/60,0,1);c.ringM.visible=c.z>I.zs-1&&c.z<I.zs+30&&Math.hypot(c.x-I.x,c.y-I.y)<2.5,c.ringM.position.set(c.x,Mo+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*d+.2}}if(Se){Kn||(Kn=Y1(),St.add(Kn)),Kn.visible=!0,Kn.scale.setScalar(1.05),Kn.position.set(Se.x,-Se.y,-Se.z),Kn.rotation.set(Math.sin(Se.t*.7)*.12,Math.sin(Se.t*.5)*.25,Math.sin(Se.t*.4)*.08);let c=Oi.attributes.position,u=Se.t,d=Se.phase===3?.16:.1,m=Se.variant===1;for(let x=0;x<c.count;x++){let g=Ec[x*3],p=Ec[x*3+1],_=Ec[x*3+2],y=m?1+.32*Math.pow(Math.abs(Math.sin(g*1.1)*Math.sin(p*1.3)*Math.sin(_*.9+u*.6)),.6):1+d*Math.sin(g*.55+u*2.2)*Math.sin(p*.6+u*1.7)+.05*Math.sin(_*1.3+u*4);c.setXYZ(x,g*y,p*y*.9,_*y)}c.needsUpdate=!0,Sc%3===0&&Oi.computeVertexNormals(),X.blob.color.set(Se.variant===1?Se.phase===2?4080214:Se.phase===3?10103910:4927390:Se.phase===2?7307142:Se.phase===3?14239546:3134315),X.blob.roughness=Se.variant===1?.38:.5,X.blob.metalness=Se.variant===1?.35:.05,X.blob.emissiveIntensity=(Se.phase===3?.22+Math.sin(u*8)*.08:Se.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(Se.variant?.5:1),X.blob.envMapIntensity=Se.variant?.12:.25,X.blob.clearcoat=Se.variant?.3:.6,Kn.userData.tentG.visible=!Se.variant,Se.tent&&Kn.userData.tent.forEach((x,g)=>{let p=Se.tent[g];x.forEach((_,y)=>{let M=p.pts[y];M&&_.position.set(M[0],-M[1],-M[2]),_.material=p.state===1||p.state===2?X.tentacleHot:X.tentacle})});for(let x of Kn.userData.pupils){let g=x.position.x>0?1:-1;x.position.set(g*3+ze((I.x-Se.x)*.05,-.6,.6),2+ze((Se.y-I.y)*.05,-.6,.6),8.4)}if(Se.variant){Kn.visible=!1;let x=Q1(Se.variant,L.tint||3808586);x.visible=!0,x.position.set(Se.x,-Se.y,-Se.z),x.rotation.set(Math.sin(Se.t*.7)*.08,Math.sin(Se.t*.5)*.18,Math.sin(Se.t*.4)*.06),x.userData.upd(Se,Se.t)}else Qp()}else Kn&&(Kn.visible=!1,Kn.userData.tentG.visible=!1),Qp();t&&L&&L.kind==="gravity"&&L.hole?(ks=ks||sM(),ks.visible=!0,ks.position.set(L.hole.x,-L.hole.y,-I.zs-6),ks.userData.disk.rotation.set(1.1,0,ne*2),ks.userData.disk2.rotation.set(1.2,.3,-ne*1.3)):ks&&(ks.visible=!1);let r=ms.attributes.position.array,s=ms.attributes.color.array,a=0,o=new ke;for(let c of ci){if(a>=ef)break;let u=1-c.t/c.life;r[a*3]=c.x,r[a*3+1]=-c.y,r[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*u),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}ms.setDrawRange(0,a),ms.attributes.position.needsUpdate=!0,ms.attributes.color.needsUpdate=!0;let l=Xs.geometry.attributes.position.array,h=t&&xe!==Pn?qt*1.4:8,f=t?2+qt*.12:.6;Xs.userData.p.forEach((c,u)=>{xe!==Pn&&(c[2]-=h*n),c[2]<-Mr+1&&(c[2]+=Le+Mr,c[0]=R(-40,40),c[1]=R(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],u*6)}),Xs.geometry.attributes.position.needsUpdate=!0,Aa.intensity=Math.max(0,Aa.intensity-n*160);for(let c=Hi.children.length-1;c>=0;c--){let u=Hi.children[c];u.userData.f!==Sc&&Hi.remove(u)}Er.render(n)}function hM(n,e,t,i){Aa.position.set(n,-e,-t),Aa.intensity=i?260:120}function ie(n,e,t,i,r,s,a,o,l){if(U.globalAlpha=o==null?1:o,U.font=`${a||"bold"} ${i}px ${qu}`,U.textAlign=s||"center",U.textBaseline="middle",l){let h=U.measureText(n).width;h>l&&(i=Math.max(i*.62,i*l/h),U.font=`${a||"bold"} ${i}px ${qu}`)}U.lineJoin="round",U.strokeStyle="rgba(0,0,0,.75)",U.lineWidth=Math.max(1.5,i*.2),U.strokeText(n,e,t,l||void 0),U.fillStyle=r,U.fillText(n,e,t,l||void 0),U.globalAlpha=1}function Lr(n,e,t,i,r){U.save(),U.shadowColor=r,U.shadowBlur=i*.6,ie(n,e,t,i,r),U.restore(),ie(n,e,t,i,"#fff","center","bold",.85)}function Po(n,e,t){U.font=`${t}px ${qu}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;U.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var Cn=[];function oi(n,e,t,i,r,s){let a=s||v*62,o=v*11.5;U.save(),U.strokeStyle=i,U.lineWidth=2.5*Yt,U.shadowColor=i,U.shadowBlur=v*3,U.fillStyle="rgba(10,14,30,.75)",U.beginPath(),U.roundRect(e-a/2,t-o/2,a,o,o/2),U.fill(),U.stroke(),U.restore(),ie(te(n),e,t+1,v*4.6,"#fff"),Cn.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var Ta=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],ku=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],uM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Mm=n=>{var e;return te(ku[n%ku.length])+((e=uM[Math.floor(n/ku.length)])!=null?e:" +")};function mf(n){if(n>=10)return LM(n);let e=Math.floor(n/5),t=n%5;if(e%2===1){let r=e-1>>1,s=90+6*r,a=28+2*r,o=7+r,l=150+6*r,h=e===1?"VORMULH":Ta[(e+3)%Ta.length];return t===0?{name:"Campo de minas",goal:()=>_e("Cruza el campo minado: {0} s",s),kind:"mines",time:s,col:F.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>_e("Recoge {0} celdas de energ\xEDa",a),kind:"cells",need:a,total:a+14,col:F.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>_e("Derriba {0} interceptores en {1} s",o,l),kind:"hunt",need:o,time:l,col:F.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>_e("Sobrevive a ciegas: {0} s",s),kind:"nebula",time:s,col:F.cyan,sec:e}:{name:_e("{0} colosal",h),boss:h,goal:()=>te("Derrota al Tit\xE1n ar\xE1cnido"),kind:"boss",variant:1,tint:3808586,col:F.pur,sec:e}}if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>_e("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:F.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>_e("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:F.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>_e("Derriba {0} cazas",r),kind:"squad",need:r,col:F.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>te("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:F.grn,sec:e}}let i=Ta[e%Ta.length];return{name:_e("{0} colosal",i),boss:i,goal:()=>te("Derrota al Tit\xE1n"),kind:"boss",col:F.grn,sec:e}}var Yn=Vi.get("h3d",{stars:[],best:[]});Array.isArray(Yn.stars)||(Yn.stars=[]);Array.isArray(Yn.best)||(Yn.best=[]);var Io=!1,fM=10,Ra=100,Oc=150,gf="2,50 \u20AC",Dr=n=>Math.floor(n/10),Wc=n=>Io?n<Ra:tf(n)&&(n===0||(Yn.stars[n-1]|0)>0),tf=n=>n<fM||n<Ra&&(Io||Me.p.pass3||(Me.p.sec3||[]).includes(Dr(n)));function dM(n){return Ho({crys:Oc})?(Me.p.sec3=(Me.p.sec3||[]).concat([n]),Tn(),!0):!1}var Em=()=>{let n=0;for(;n<Ra&&Yn.stars[n]>0;)n++;return n},zi=Math.floor(Em()/5),Ar=0,On=0,Fo=1,Rt=2,Da=3,Pn=4,xe=On,Qt=0,L=null,ne=0,At=0,hi=3,vs=0,vi=!1,nf="",Sm=0,I={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},fe=[],_n=[],Ei=[],ci=[],pM=[],Rr=[],Rn=[],ui=!1,So=0,Gu=0,Ut=0,qt=34,on=()=>null;var mM=()=>null,Fi={},bc={atk:1,spd:1},nm=0,$s=1,fn=1,zc=0,Nr=3,Lo=0,Do=!1,Fc=0,Tc=0,wc=0,Ac=0,ki=0,bi=0,bo=0,Ca=0,Cr=0,Ke=0,Si=0,wt=0,Se=null,gM=0,Ks=0,Pa=0,Bc=!1,Ti=!1,Rc=Vi.get("h3dfree",0);function _r(n){if(Ti=n<0,!(!Ti&&!Wc(n))){Ti&&(n=0),Qt=n,L=Ti?BM():mf(n),_c=1234+n*977,Ar=0,un&&Co(),xe=Fo,ne=0,At=0,window.__h3dRefresh(),zc=Yc.reduce((e,t)=>e+(t|0),0),$s=Math.pow((1+.5*ct(6))/(1-.1*ct(0))*(1+.6*Math.min(1,ct(7))+.3*(ct(7)>=2))*(1+.3*ct(8))*(1+.25*ct(9)+.25*ct(14)),.6),fn=1+Math.min(.9,zc*.035);{let e=L.sec,t=ko(Me.p.shipSel);$s*=1+.15*e,fn=Math.min(2.4,fn*(1+.12*e)),bc={atk:t.v[0]/1e3,spd:t.v[2]/300},Nr=3+ct(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),nm=Math.max(0,(t.v[1]-800)/120)}hi=Nr,Lo=[0,4,7,10][ct(1)]+nm,Do=ct(12)>0,Fc=0,Tc=0,wc=2,Ac=0,ki=0,vs=0,vi=!1,I={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},yf=0,To=0,br="",vf.q=[],bi=ct(15)>0?1:0,bo=0,Ca=0,Cr=0,fe=[],_n=[],Ei=[],ci=[],Rr=[],Rn=[],ui=!1,Ke=0,Si=0,wt=0,Se=null,Ut=.6,qt=Math.min(58,34*(1+.05*L.sec)),Ks=0,L.kind==="boss"&&(Se={variant:L.variant||0,x:0,y:-2,z:105,hp:Math.round((L.variant?640:560)*$s),max:Math.round((L.variant?640:560)*$s),phase:1,t:0,cores:[],fireT:2})}}var yM={star:16769354,shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function bm(){let n=Ue()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function xM(n){let e=n.pk;if(At+=150,bt(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*(L.sec|0);Bi("cr",t),ki=ki|0,kt(_e("+{0} cr\xE9ditos",t),n.x,n.y,0,F.yel)}else e==="bomb"?(bi=Math.min(3,bi+1),kt(te("+1 BOMBA"),n.x,n.y,0,F.red)):e==="slow"?(Ca=5,kt(te("C\xC1MARA LENTA"),n.x,n.y,0,F.pur)):e==="star"?(At+=150,L.kind==="stars"&&Ke++,kt("\u2605",n.x,n.y,0,F.yel)):e==="triple"&&(Cr=8,kt(te("TRIPLE DISPARO"),n.x,n.y,0,F.cyan))}function Tm(){if(!(bi<=0||xe!==Rt)){bi--,Pa=.5,Ks=.4,Qn(.35),bt(90,.6,"sawtooth",.08,40);for(let n of fe)!n.dead&&n.z<Le&&n.z>I.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine"||n.type==="gbomb")&&(n.hp=0,xf(n,1,1));for(let n of Ei)n.done=n.dead=!0;Ei=[],Se&&Dm(Math.round(Se.max*.08)),kt(te("\xA1BOMBA!"),I.x,I.y-3,0,F.org)}}function kt(n,e,t,i,r){Rr.push({s:n,x:e,y:t,z:i,col:r,t:0})}function Mn(n,e,t,i,r){hM(n,e,t,(r||22)>40);for(let s=0;s<(r||22);s++)ci.push({x:n,y:e,z:t,vx:R(-9,9),vy:R(-9,9),vz:R(-14,10),t:0,life:R(.5,1.1),col:i})}var Vu="",yf=0,To=0,br="";window.__h3dRecMsg=n=>{br=String(n||"")};function im(n){if(br="",n.score>0)try{Zn&&Zn.submitRec?Zn.submitRec(JSON.stringify(n)):_f&&parent.postMessage(Object.assign({h3d:"rec"},n),"*")}catch{}}function Tr(n){if(!(vs>0||I.roll>0||Lo>0)){if(n&&(Vu=n),Do){Do=!1,Fc=[0,40,30,20][ct(12)],vs=.6,kt(te("\xA1ABSORBIDO!"),I.x,I.y-2,0,F.cyan),bt(900,.2,"sine",.05,300);return}hi--,yf++,vs=1.3,Ks=.35,Pa=.25,Qn(.22),bt(140,.3,"sawtooth",.07,50),kt(te("\xA1IMPACTO!"),I.x,I.y-2,0,F.red),hi<=0&&(Mn(I.x,I.y,0,F.cyan,70),Mn(I.x,I.y,0,F.org,50),Un(!1,te("\xA1Sin escudos!")+(Vu?" \xB7 "+_e("te alcanz\xF3: {0}",te(Vu)):"")))}}function Un(n,e){if(xe!==Rt)return;if(At=Math.round(At),vi=n,nf=e||"",xe=Da,Sm=0,Ti){vi=!1,ki=Math.round(Math.min(400,At/400)),Fi={},Bi("cr",ki*10),ps="",Ur(Math.min(200,Math.round(At/600))+Ar),Tn(),Bc=At>Rc,Bc&&(Rc=At,Vi.set("h3dfree",Rc)),im({kind:"free",score:Math.round(At),level:L.lv||1,kills:To});return}let t=Math.min(3,Math.max(1,hi)),i=!(Yn.stars[Qt]>0);if(ki=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*L.sec)*1.2),Fi={},Bi("cr",ki*10),n&&L.kind==="boss"?(Bi("nuc",2+L.sec),Bi("frag",1+Math.floor(L.sec/2)),Fi={nuc:2+L.sec,frag:1+Math.floor(L.sec/2)},i&&(Bi("plan",1),Fi.lic=1),Ar+=80):n&&Math.random()<.35&&(Bi("nuc",1),Fi={nuc:1}),ps="",Ur((n?60+6*Qt+(i?30:0):8)+Ar),Tn(),n){let r=t;At+=hi*500,Yn.stars[Qt]=Math.max(Yn.stars[Qt]||0,r),Yn.best[Qt]=Math.max(Yn.best[Qt]||0,At),Vi.set("h3d",Yn),im({kind:"adv",n:Qt+1,score:Math.round(At),stars:r,time10:Math.max(1,Math.round(ne*10)),hits:yf}),bt(523,.12,"square",.06),setTimeout(()=>bt(659,.12,"square",.06),120),setTimeout(()=>bt(784,.25,"square",.06),240)}}function vM(){if(!L)return 0;let n=L.kind;return n==="rocks"||n==="mines"||n==="nebula"||n==="meteor"||n==="lasers"||n==="storm"?ne/L.time:n==="stars"||n==="gravity"?wt/(L.total||1):n==="bombers"||n==="turrets"||n==="swarm"?Ke/L.need:n==="rings"||n==="cells"||n==="trench"?wt/(L.total||L.len||1):n==="squad"||n==="hunt"?Ke/L.need:n==="boss"&&Se?1-Se.hp/Se.max:0}function _M(){if(!L||L.kind==="boss"||L.free)return!1;let n=Math.min(2,Math.floor(vM()*3));if(n>(L.wave||0)){L.wave=n,L.calm=ne+3,L.bannerT=ne+2.6,bt(660,.2,"square",.05,990);for(let e=0;e<2;e++)fe.push({type:"pow",yset:1,x:R(-J*.6,J*.6),y:R(Te+2,De-1),z:Le+e*25,r:1.2,ax:0,ay:0})}return ne<(L.calm||0)}function MM(n){var t;if(UM(n),Ti&&xe===Rt){Ut-=n,Ut<=0&&HM(n);return}if(Ti&&xe===Rt){let i=Math.floor(ne/25);i!==L.phase&&(L=freePhase(i),qt=Math.min(64,34*(1+.05*L.sec)),fn=Math.min(2.6,fn*1.05),$s*=1.05,L.bannerT=ne+2.6,L.wave=-1,wt=0,Ke=0,Si=0,bt(660,.2,"square",.05,990))}if(Ut-=n,Ut>0)return;if(_M()){Ut=.3;return}let e=L.kind;if(Am.includes(e)){FM(e);return}if(e==="rocks"){let i=Ue()<.35,r=i?R(2.2,3):R(1,1.7),s=Ue()<.55,a=R(-J,J),o=R(Te,De),l=Le/qt,h=s?R(-14,14):0,f=s?-R(10,22):0;if(fe.push({type:"rock",yset:1,x:a+h,y:o+f,z:Le,r,hp:i?3:1,big:i,hot:s&&Ue()<.5,m:on(r),ax:R(0,6),ay:R(0,6),sx:R(-3,3),sy:R(-3,3),vx:-h/l,vy:-f/l,curve:R(-1.5,1.5)}),Ue()<.2*fn){let c=-R(8,16);fe.push({type:"rock",yset:1,hot:!0,x:I.x+R(-1,1),y:I.y+c,z:Le,r:1.3,hp:1,m:on(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-c/l})}Ue()<.08*(1+.5*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.13,.3)*(1-Math.min(.45,ne/L.time*.5))*(L.sec===0?2.6:1.8)/fn,ne>6&&ne-(L.lastF||0)>11&&!fe.some(c=>c.type==="fighter")&&(L.lastF=ne,Vs(zc>=18?4:3,0,30,50))}else if(e==="rings")if(wt<L.total){let i=fe.filter(c=>c.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=wt*.7+(L.ringPh=(t=L.ringPh)!=null?t:R(0,6)),o=Ue()<.25,l=ze((Te+De)/2+Math.sin(a*.9)*(De-Te)*.38+(o?R(-5,5):R(-2,2)),Te+1.5,De-1),h=ze(Math.cos(a*.6)*J*.7+(o?R(-5,5):R(-1.5,1.5)),-J*.85,J*.85),f=wt>4&&Ue()<.4;fe.push({type:"ring",yset:1,x:h,y:l,z:Le,r:2.7,m:mM(2.7),az:0,vx:f?R(-2.2,2.2):0,vy:f?R(-1.8,1.8):0,orb:wt>8&&Ue()<.3?R(1.5,2.5):0,cx0:h,cy0:l}),(wt===2||wt===9)&&!fe.some(c=>c.elite)&&rm(),wt%6===4&&fe.filter(c=>c.type==="fighter").length<3&&Vs(3,wt%2,30,52),wt++,Ut=1.45;for(let c=0;c<2;c++)fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le+R(10,40),r:1.2,hp:1,m:on(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else fe.some(i=>i.type==="ring")?Ut=.5:Un(Si>=L.need,Si>=L.need?"":_e("ANILLOS {0}/{1}",Si,L.need)+" \xB7 "+_e("Te faltaron {0} anillos: pasa por el centro",L.need-Si));else if(e==="squad"){if(fe.filter(i=>i.type==="fighter").length<6&&wt<L.need+20){let r=R(-4,4),s=R(-8,2),a=wt%3;Vs(5,a),wt+=5,Ut=4.5}else Ut=.5;Ue()<.3&&fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le,r:1,hp:1,m:on(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(wt<L.len){let i=wt%6,r=R(-J*.6,J*.6),s=R(-an*.6,an*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],h=R(Te+l,De+.4-l*.6);a=[r-o,h-l,r+o,h+l],fe.push({type:"gate",x:0,y:0,z:Le,gap:a,slide:wt>14&&i===5?R(-3,3):0,ph:R(0,6)}),wt++,Ut=Math.max(.75,1.25-wt*.015),wt%5===3&&!fe.some(f=>f.type==="fighter")&&Vs(wt>15?3:2,0,30,52),wt%4===2&&fe.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:Le+6,r:1.2,ax:0,ay:0})}else fe.some(i=>i.type==="gate")?Ut=.5:Un(!0);else if(e==="mines"){let i=Ue()<.3,r=i?3+Math.floor(Ue()*3):1,s=R(-J,J),a=R(Te+1,De-.5),o=Ue()<.5;for(let l=0;l<r;l++)fe.push({type:"mine",yset:1,x:ze(s+(o?(l-(r-1)/2)*3:0),-J,J),y:ze(a+(o?0:(l-(r-1)/2)*2.6),Te,De),z:Le+l*(o?0:2),r:1.1,hp:1,ph:R(0,6),hunter:Ue()<.35});Ue()<.06*(1+.5*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.28,.5)*(1-Math.min(.35,ne/90))/fn}else if(e==="cells"){wt<L.total&&ne-(L.lastCell||0)>1.6&&(L.lastCell=ne,wt++,fe.push({type:"cell",yset:1,x:R(-J*.85,J*.85),y:R(Te+1,De-.3),z:Le,r:1,ax:0,ay:0}));let i=Ue()<.5?1:-1,r=Le/qt,s=i*R(16,24),a=-R(6,16),o=R(-J,J),l=R(Te,De);ne>5&&ne-(L.lastF||0)>13&&!fe.some(h=>h.type==="fighter")&&(L.lastF=ne,Vs(3,1,30,50)),fe.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:Le,r:R(.9,1.5),hp:1,m:on(1.2),ax:R(0,6),ay:R(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),Ut=R(.22,.4)/fn,wt>=L.total&&!fe.some(h=>h.type==="cell")&&Un(Ke>=L.need,Ke>=L.need?"":_e("CELDAS {0}/{1}",Ke,L.need)+" \xB7 "+_e("Te faltaron {0} celdas de energ\xEDa",L.need-Ke))}else if(e==="hunt"){fe.filter(i=>i.elite).length<(ne>30?2:1)&&Ke+fe.filter(i=>i.elite).length<L.need+2&&rm();for(let i of fe)i.elite&&!i.dead&&i.z<Le-10&&i.z>30&&Ue()<.025&&fe.push({type:"mine",yset:1,x:i.x,y:ze(i.y,Te,De),z:i.z,r:1.1,hp:1,ph:R(0,6),hunter:!1});Ue()<.25&&fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le,r:1,hp:1,m:on(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Ue()<.04*(1+.5*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.7,J*.7),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.3,.6)}else if(e==="nebula"){let i=Ue();if(i<.62){let r=R(1,2);fe.push({type:"rock",yset:1,x:R(-J,J),y:R(Te,De),z:Le,r,hp:r>1.6?2:1,m:on(r),ax:R(0,6),ay:R(0,6),sx:R(-2,2),sy:R(-2,2),vx:R(-1.5,1.5),vy:0})}else if(i<.8)fe.push({type:"mine",yset:1,x:R(-J,J),y:R(Te+1,De-.5),z:Le,r:1.1,hp:1,ph:R(0,6),hunter:!1});else if(i<.86&&ne-(L.lastGate||-9)>3){L.lastGate=ne;let r=4.2,s=4,a=R(-J*.5,J*.5),o=R(Te+s,De+.4-s*.6);fe.push({type:"gate",x:0,y:0,z:Le,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}Ue()<.05*(1+.5*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.7,J*.7),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.25,.45)/fn}else e==="boss"&&(Se&&!fe.some(i=>i.type==="fighter")&&ne>3&&ne-(Se.lastAdd||0)>7&&(Se.lastAdd=ne,Vs(Se.phase===3?4:3,1,26,44)),Ue()<.35&&fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le,r:1.1,hp:1,m:on(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),Ue()<.05*(1+.5*ct(3))&&fe.push({type:"pow",x:R(-J*.7,J*.7),y:R(-an*.7,an*.7),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.5,.9))}function Vs(n,e,t,i){let r=[...Array(n).keys()].sort(()=>Ue()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(Ue()*5))%5,h=(r[s]+.5)/n;fe.push({type:"fighter",pat:l,x:o*(J+6+R(0,6)),y:-R(2,7),z:Le+s*18+R(0,12)+(e===1?Math.abs(a)*6:0),bx:ze(-J+1+h*(2*J-2)+R(-1,1),-J+1,J-1),by:R(Te+1,De-1),r:2.4,hp:3,m:null,v:Math.floor(Ue()*10),hold:R(t||30,i||55)*1.5,t:0,fireT:R(.8,2.4),dive:0,ph:s*1.3+R(0,2),diveAt:R(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function sm(n,e){let t={t0:ne,ph:R(0,6),hold:R(34,46)},i=n>5?0:e==null?Math.floor(Ue()*3):e;for(let r=0;r<n;r++){let s=Math.ceil(r/2),a=r%2?1:-1,o=r-(n-1)/2,l=i===0?[a*s*4.4,s*.8,s*6]:i===1?[o*5,0,Math.abs(o)*1.5]:[o*4.6,Math.abs(o)*2,Math.abs(o)*3];fe.push({type:"fighter",sq:t,off:l,pat:0,arrived:1,at:0,x:l[0],y:-6+l[1],z:Le+10+l[2],bx:0,by:0,r:2.4,hp:3,m:null,v:t.ph*10%10|0,hold:t.hold,t:0,fireT:R(1.5,3.5),dive:0,ph:r,diveAt:12+r*1.2,wa:0,wf:1,wz:0,ax:0,ay:0,az:0,spin:0,pitch:0})}}function rm(){fe.push({type:"fighter",elite:!0,pat:5,x:R(-3,3),y:-12,z:Le+20,bx:0,by:-3,r:2.6,hp:L&&L.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:R(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var EM=["laser","laser","laser","missile","plasma"];function An(n,e,t,i,r,s,a){let o=Math.max(1,(t-I.zs)/s);a=a||"orb",Ei.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"||a==="acid"?.6:a==="void"?1.1:a==="ion"?1.2:a==="shell"?.8:.7,hp:a==="missile"||a==="shell"?1:a==="ion"?3:0,t:0})}function SM(n){let e=n;xe===Rt&&Ca>0&&(Ca-=n,n*=.5),xe===Rt&&Cr>0&&(Cr-=e),xe===Rt&&ct(15)>0&&bi<1&&(bo+=e,bo>=[0,90,70,50][ct(15)]&&(bo=0,bi=1,kt(te("\xA1BOMBA LISTA!"),I.x,I.y-2,0,F.org))),ne+=n,gM+=n,xe===Fo&&ne>2.4&&(xe=Rt,ne=0);for(let s of pM)s[2]-=n*(xe===Rt?qt*1.6:12),s[2]<-Mr+1&&(s[2]+=Le+Mr,s[0]=R(-60,60),s[1]=R(-80,80));let t=I.tx-I.x,i=I.ty-I.y,r=1-Math.exp(-e*14*(1+.12*ct(4))*bc.spd);I.x+=t*r,I.y+=i*r,I.zs+=(I.tz-I.zs)*r,I.bank+=(-t*.12-I.bank)*r,I.x=ze(I.x,-J,J),I.y=ze(I.y,Te,De),I.zs=ze(I.zs,Pr,wo);for(let s of fe)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=bm()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=Te+1+(s.y+an)/(2*an)*(De-Te-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*$s)))),s.type==="fighter"?s.y=ze(s.y,Te-2,De):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=ze(s.y,Te,De));Gs+=(I.x*.9-Gs)*(1-Math.exp(-n*5)),Kp+=(I.y*.3-4.5-Kp)*(1-Math.exp(-n*5)),Yu=wr?0:I.bank*.25,I.roll>0&&(I.roll-=n),I.rollCd>0&&(I.rollCd-=n),vs>0&&(vs-=n),Ks>0&&(Ks-=n),Pa>0&&(Pa-=n);for(let s of ci)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-qt*.5)*n;ci=ci.filter(s=>s.t<s.life);for(let s of Rr)s.t+=n;if(Rr=Rr.filter(s=>s.t<1.1),xe===Rt){if(MM(n),OM(n),zM(n),wm(vf,n),Lo>0&&(Lo-=n),!Do&&ct(12)>0&&(Fc-=n,Fc<=0&&(Do=!0)),ct(11)>0&&hi<Nr&&(Tc+=n,Tc>=[0,60,45,30][ct(11)]&&(Tc=0,hi++,kt(te("+1 ESCUDO"),I.x,I.y-2,0,F.grn))),Gu-=e,Gu<=0&&!ui){Gu=.16*(1-.1*ct(0));let s=ct(8),a=I.x,o=I.y;_n.push({x:a-.9,y:o,z:I.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:I.zs+1.5,vz:120,pierce:s}),ct(7)>=1&&_n.push({x:a-2.3,y:o,z:I.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:I.zs+1,vz:120,vx:3,pierce:s}),ct(7)>=2&&_n.push({x:a,y:o-.4,z:I.zs+2,vz:125,pierce:s}),Cr>0&&_n.push({x:a,y:o,z:I.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:I.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:I.zs+2,vz:130,pierce:s+1,mult:1}),bt(880,.04,"square",.012,600)}if(ct(9)>0&&(wc-=e,wc<=0)){wc=[0,6,4.5,3][ct(9)];let s=null,a=1e9;for(let o of fe)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-I.x,o.y-I.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&Se&&Se.phase!==2&&(s=Se),s&&(_n.push({x:I.x,y:I.y,z:I.zs+1,vx:R(-12,12),vy:-14,vz:25,target:s,mult:1}),bt(420,.2,"sawtooth",.03,900))}if(ct(14)>0&&(Ac-=e,Ac<=0&&(Ac=.5/ct(14),_n.push({x:I.x+3.4,y:I.y-1.4,z:I.zs+1,vz:115}))),ct(2)>0)for(let s of fe)s.type==="pow"&&s.z<45&&(s.x+=(I.x-s.x)*n*.9*ct(2),s.y+=(I.y-s.y)*n*.9*ct(2));if(ui&&(So-=n,So<=0&&Rn.length<8)){So=.14;let s=null,a=1e9;for(let o of fe)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="turret"||o.type==="bossbody")&&o.z>I.zs+4&&o.z<110&&!Rn.includes(o)){let l=Math.hypot(o.x-I.x,o.y-I.y)+o.z*.05;l<a&&(a=l,s=o)}Se&&Se.phase!==2&&!Rn.some(o=>o===Se)&&Se.z<110&&Math.hypot(Se.x-I.x,Se.y-I.y)+Se.z*.05<a&&(s=Se),s&&(Rn.push(s),bt(1200+Rn.length*90,.05,"sine",.04))}for(let s of _n){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,h=a.z-s.z,f=Math.hypot(o,l,h)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,e*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(h/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*e,s.y+=(s.vy||0)*e,s.z+=s.vz*e}for(let s of fe)if(s.type==="fighter"){s.t+=n,s.bomber&&s.z<Le-10&&s.z>I.zs+15&&(s.bt-=n,s.bt<=0&&(s.bt=R(2,3.2),Rm(s.x,s.y+1.5,s.z-3)));let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=qt*1.25*n;let u=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*u,s.y+=(s.by-s.y)*u,s.z<=I.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=R(4,9),s.wf=R(.9,1.7),s.wz=R(3,7))}else if(s.dive)s.z-=qt*1.6*n,s.x+=(I.x-s.x)*n*(s.drone?.5:1.2),s.y+=(I.y-s.y)*Math.min(1,n*(s.drone?.9:2)),s.spin+=n*6;else{s.at+=n,s.bx+=(I.x-s.bx)*n*.08,s.bx=ze(s.bx,-J+1,J-1);let u=s.at,d=I.zs+s.hold,m,x,g,p;switch(s.pat){case 1:p=u*2+s.ph,m=s.bx+Math.cos(p)*5.5,x=-5+Math.sin(p)*5,g=d+Math.sin(u*.6+s.ph)*4,s.spin=p;break;case 2:p=u*1.3+s.ph,m=s.bx+Math.sin(u*.7)*5,x=-5-Math.sin(p)*5.5,g=d+Math.cos(p)*10,s.pitch=p;break;case 3:p=u*1.1+s.ph,m=ze(I.x+Math.cos(p)*J*.85,-J-1,J+1),x=-5+Math.sin(u*1.4+s.ph)*5.5,g=d+Math.sin(p)*9;break;case 4:p=u*.9+s.ph,m=Math.sin(p)*(J+.5),x=-5+Math.cos(u*1.8)*5.5,g=d+Math.cos(p)*8;break;default:m=ze(s.bx+Math.sin(u*s.wf+s.ph)*s.wa,-J-1,J+1),x=-5+Math.sin(u*1.3+s.ph)*5,g=d+Math.sin(u*.8+s.ph*1.7)*s.wz*1.5;case 5:p=u*.45+s.ph,m=ze(I.x*.4+Math.sin(u*1.7+s.ph)*(J-1),-J,J),x=-5+Math.cos(u*1.3)*5.5,g=I.zs+30+(Math.sin(p)*.5+.5)*70,s.spin=Math.sin(u*2.5)*2.2;break}if(s.sq){let y=s.sq,M=ne-y.t0;m=ze(Math.sin(M*.5+y.ph)*J*.35+s.off[0],-J-3,J+3),x=ze(-6+Math.sin(M*.8+y.ph)*3.5+s.off[1],Te-1,De),g=Math.max(I.zs+y.hold,Le+10-M*qt*1.1)+s.off[2],s.spin=Math.sin(M*.5+y.ph)*.5}if(!s.sq&&(!s.evT||s.evT<=0)){for(let y of _n)if(!y.target&&y.z<s.z&&s.z-y.z<22&&Math.abs(y.x-s.x)<2.6&&Math.abs(y.y-s.y)<3){s.evx=(s.x>=y.x?1:-1)*R(5,8),s.evy=(s.y>=y.y?1:-1)*R(2,4),s.evT=R(.5,.9);break}}s.evT>0&&(s.evT-=n,m+=s.evx,x+=s.evy,s.spin+=n*5*Math.sign(s.evx));let _=Math.min(1,n*3.5);s.x+=(m-s.x)*_,s.y+=(ze(x,Te-1,De)-s.y)*_,s.z+=(g-s.z)*_,s.at>s.diveAt&&(s.dive=1,An(s.x,s.y,s.z,I.x,I.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>I.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=R(2,3.4)*(s.elite?.75:1),s.burst=Ei.length>12?0:s.elite?3:2,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let u=s.elite?"beam":EM[Qt%5]||"laser";u==="missile"?s.burst===1&&An(s.x,s.y,s.z-1.5,I.x,I.y,20,"missile"):u==="beam"?(An(s.x-1.2,s.y,s.z-1.5,I.x-.6,I.y,44,"beam"),An(s.x+1.2,s.y,s.z-1.5,I.x+.6,I.y,44,"beam")):An(s.x,s.y,s.z-1.5,I.x+R(-.6,.6),I.y+R(-.5,.5),u==="laser"?46:30,u)}ci.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:F.red}),bt(330,.06,"triangle",.02,200)}let h=(s.x-a)/n,f=(s.y-o)/n,c=(s.z-l)/n;s.bank=(s.bank||0)+(ze(-h*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(ze(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(ze(h*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=qt*n,s.slide){let a=Math.sin(ne*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else if(s.type==="core")s.a+=n*1.4,s.x=Se.x+Math.cos(s.a)*7.5,s.y=Se.y+Math.sin(s.a*1.3)*3,s.z=Se.z-7+Math.sin(s.a)*5;else if(s.type==="lbeam")s.t+=n,!s.snd&&s.t>s.warn&&(s.snd=1,bt(1400,.25,"sawtooth",.04,300)),s.t>s.warn&&s.t<s.warn+s.on&&Math.hypot(I.x-s.tx,I.y-s.ty)<1.15&&Tr("un l\xE1ser"),s.t>s.warn+s.on&&(s.dead=!0);else if(s.type==="sentinel")s.t+=n,s.ax+=n*.4,s.t<5.2?s.z=Math.max(I.zs+105,s.z-qt*.5*n):s.z+=qt*.45*n,s.charge=s.t>2&&s.t<4.6?Math.min(1,(s.t-2)/1.2):Math.max(0,(s.charge||0)-n*2),s.t>3.2+s.shots*.45&&s.shots<3&&(s.shots++,An(s.x,s.y,s.z-5,I.x+R(-.8,.8),I.y+R(-.6,.6),30,"shell"),bt(90,.3,"square",.05,50),Ks=Math.max(Ks,.08)),s.z>Le+40&&(s.dead=!0);else if(s.type==="turret"){if(s.t+=n,s.t<22?s.z=Math.max(I.zs+s.hold,s.z-qt*.8*n):s.z+=qt*.6*n,s.x=ze(s.x+Math.sin(ne*.9+s.ph)*n*3,-J,J),s.ax+=n*.5,s.z<Le-5&&s.t<22&&(s.fireT-=n,s.fireT<=0)){s.fireT=R(1.3,2);for(let a=-1;a<=1;a++)An(s.x,s.y,s.z-2,I.x+a*2.2,I.y,26);bt(260,.08,"square",.03,140)}s.z>Le+25&&(s.dead=!0)}else s.z-=qt*(s.slow||1)*n,s.type==="gbomb"&&(s.fuse==null&&s.z<42&&(s.fuse=2.4),s.fuse!=null&&(s.fuse-=n,s.fuse<=0&&bM(s))),s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&Ue()<.7&&ci.push({x:s.x+R(-.4,.4)*s.r,y:s.y+R(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:R(.25,.5),col:s.comet?Ue()<.5?F.cyan:"#cfefff":Ue()<.5?F.org:F.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=ze(s.cx0+Math.cos(s.oa)*s.orb*1.6,-J,J),s.y=ze(s.cy0+Math.sin(s.oa)*s.orb,Te+1,De-.5)),(s.x>J||s.x<-J)&&(s.vx=-s.vx),s.vy&&(s.y<Te+1||s.y>De-.5)&&(s.vy=-s.vy));for(let s of fe)if(s.type==="mine"&&!s.dead&&s.z>I.zs+2&&s.z<34&&(s.hunter||L.kind==="hunt")){let a=I.x-s.x,o=I.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}Se&&kM(n);for(let s of _n)if(!s.dead){for(let a of fe)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"||a.type==="gbomb"||a.type==="turret"||a.type==="sentinel"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,xf(a,(s.target?3:1)*(1+.5*ct(6))*bc.atk,s.mult||1),s.dead)break}!s.dead&&Se&&Se.phase!==2&&Math.abs(Se.z-s.z)<7&&Math.hypot(Se.x-s.x,Se.y-s.y)<9.5&&(s.dead=!0,Dm((s.target?6:1)*bc.atk)),s.z>Le+10&&(s.dead=!0)}_n=_n.filter(s=>!s.dead);for(let s of fe)if(!(s.dead||s.type==="core"||s.type==="lbeam"||s.type==="turret"||s.type==="sentinel")){if(s.z<=I.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-I.x,s.y-I.y);if(s.type==="ring")a<s.r-.5&&(Si++,At+=300+Math.round((s.r-a)*120),kt(te("\xA1ANILLO!"),s.x,s.y,0,F.yel),bt(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*ct(2)&&(Ke++,At+=200,kt(te("+1 ENERG\xCDA"),s.x,s.y,0,F.grn),bt(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*ct(2)&&xM(s);else if(s.type==="pow")a<s.r+1.3+1.5*ct(2)&&(hi<Nr&&hi++,At+=250,kt("+1",s.x,s.y,0,F.grn),bt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;I.x>o[0]+.9&&I.x<o[2]-.9&&I.y>o[1]+.6&&I.y<o[3]-.6?(At+=120,bt(520,.05,"triangle",.03)):Tr("una compuerta"),Si++}else a<s.r+.65?I.roll>0?(s.dead=!0,Mn(s.x,s.y,0,F.cyan,12)):Tr(s.type==="mine"?s.jelly?"una cr\xEDa de medusa":"una mina":s.type==="gbomb"?"una bomba gal\xE1ctica":s.type==="fighter"?s.drone?"un dron kamikaze":"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(At+=40)}s.z<-Mr+2&&(s.dead=!0)}for(let s of Ei){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>I.zs+4){let a=Math.max(1,(s.z-I.zs)/20);s.vx+=((I.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((I.y-s.y)/a-s.vy)*Math.min(1,n*2.2),Ue()<.8&&ci.push({x:s.x,y:s.y,z:s.z+.8,vx:R(-1,1),vy:R(-1,1),vz:6,t:0,life:R(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.kind==="shell"&&Ue()<.6&&ci.push({x:s.x,y:s.y,z:s.z+.9,vx:R(-1,1),vy:R(-1,1),vz:5,t:0,life:R(.2,.45),col:Ue()<.5?F.org:F.yel}),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=I.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-I.x,s.y-I.y)<s.r+.45&&(I.roll>0?(kt(te("\xA1DESVIADO!"),I.x,I.y-2,0,F.cyan),_n.push({x:s.x,y:s.y,z:I.zs+.5,vz:90,mult:2}),bt(1500,.06,"square",.03)):Tr({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"una p\xFAa del Tit\xE1n",acid:"el \xE1cido del Tit\xE1n",ion:"una esfera de iones",shell:"un proyectil de artiller\xEDa",fire:"el fuego del Tit\xE1n",zap:"una descarga el\xE9ctrica",void:"el ojo del vac\xEDo"}[s.kind]||"un disparo enemigo")))}for(let s of Ei)if((s.kind==="missile"||s.kind==="ion"||s.kind==="shell")&&!s.dead){for(let a of _n)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<(s.kind==="ion"?1.8:1.1)){a.dead=!0,--s.hp<=0&&(s.dead=!0,Mn(s.x,s.y,s.z,s.kind==="ion"?F.pur:F.org,s.kind==="ion"?26:14),At+=s.kind==="ion"?120:60);break}}Ei=Ei.filter(s=>!s.dead&&s.z>-Mr+1),fe=fe.filter(s=>!s.dead),["rocks","mines","nebula","meteor","lasers","storm"].includes(L.kind)&&ne>=L.time&&Un(!0),(L.kind==="bombers"||L.kind==="turrets"||L.kind==="swarm")&&Ke>=L.need&&Un(!0),(L.kind==="bombers"||L.kind==="turrets")&&ne>=L.time&&Ke<L.need&&Un(!1,_e(L.kind==="bombers"?"BOMBARDEROS {0}/{1}":"TORRETAS {0}/{1}",Ke,L.need)+" \xB7 "+te("Se acab\xF3 el tiempo")),L.kind==="swarm"&&wt>=L.need+25&&!fe.some(s=>s.drone)&&Ke<L.need&&Un(!1,_e("DRONES {0}/{1}",Ke,L.need)+" \xB7 "+_e("Escaparon demasiados: te faltaron {0}",L.need-Ke)),L.kind==="hunt"&&Ke>=L.need&&Un(!0),L.kind==="hunt"&&ne>=L.time&&Ke<L.need&&Un(!1,_e("INTERCEPTORES {0}/{1}",Ke,L.need)+" \xB7 "+te("Se acab\xF3 el tiempo")),L.kind==="squad"&&Ke>=L.need&&Un(!0),L.kind==="squad"&&wt>=L.need+20&&!fe.some(s=>s.type==="fighter")&&Ke<L.need&&Un(!1,_e("CAZAS {0}/{1}",Ke,L.need)+" \xB7 "+_e("Escaparon demasiados: te faltaron {0}",L.need-Ke))}}function bM(n){n.dead=!0,Mn(n.x,n.y,n.z,F.red,40),Mn(n.x,n.y,n.z,F.yel,20),Qn(.15),bt(90,.4,"sawtooth",.06,40);for(let e=0;e<10;e++){let t=Math.PI*2*e/10;An(n.x,n.y,n.z,n.x+Math.cos(t)*9,n.y+Math.sin(t)*7,22,"orb")}Math.abs(n.z-I.zs)<8&&Math.hypot(n.x-I.x,n.y-I.y)<4&&Tr("una bomba gal\xE1ctica")}function xf(n,e,t){if(n.hp-=e,n.hp>0){bt(300,.04,"square",.02);return}if(n.dead=!0,Rn=Rn.filter(i=>i!==n),n.type==="rock"){if(At+=(n.big?60:25)*t,Mn(n.x,n.y,n.z,F.org,n.big?26:12),Qn(.07),n.big)for(let i=0;i<(n.mega?4:3);i++)fe.push({type:"rock",yset:1,x:n.x+R(-1,1),y:n.y+R(-1,1),z:n.z,r:n.mega?1.6:1,hp:n.mega?2:1,big:!1,m:on(1),ax:0,ay:0,sx:2,sy:2,vx:R(-4,4),vy:R(-4,4)})}else if(n.type==="fighter")To++,(!(L&&(L.kind==="bombers"||L.kind==="swarm"))||(L.kind==="bombers"?n.bomber:n.drone))&&Ke++,Ar+=3,n.bomber&&(At+=400*t),At+=(n.dive?300:150)*t,Mn(n.x,n.y,n.z,F.mag,30),Qn(.1);else if(n.type==="sentinel")To++,Ar+=8,At+=800*t,Mn(n.x,n.y,n.z,F.org,70),Mn(n.x,n.y,n.z,F.yel,40),Qn(.25),kt(te("\xA1CENTINELA DESTRUIDO!"),n.x,n.y-5,0,F.yel);else if(n.type==="gbomb")At+=100*t,Mn(n.x,n.y,n.z,F.org,16),Qn(.06);else if(n.type==="turret")To++,L.kind==="turrets"&&Ke++,Ar+=5,At+=400*t,Mn(n.x,n.y,n.z,F.org,45),Mn(n.x,n.y,n.z,F.yel,25),Qn(.16);else if(n.type==="core")At+=500,Mn(n.x,n.y,n.z,F.yel,40),Qn(.15);else if(n.type==="mine"){At+=80*t,Mn(n.x,n.y,n.z,F.red,28),Qn(.12);for(let i of fe)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,xf(i,1,t))}}function Es(n,e,t,i,r,s,a,o,l){(n.q=n.q||[]).push({d:e,a:[t,i,r,s,a,o,l]})}function wm(n,e){if(!(!n.q||!n.q.length)){for(let t of n.q)if(t.d-=e,t.d<=0){let i=t.a;An(i[0],i[1],i[2],i[3]==null?I.x:i[3],i[4]==null?I.y:i[4],i[5],i[6])}n.q=n.q.filter(t=>t.d>0)}}function Hc(n,e,t,i,r,s,a){if(n=ze(n,-J,J),e=ze(e,Te,De),r==null){let o=R(0,Math.PI*2),l=R(5,11);r=n+Math.cos(o)*l,s=e+Math.sin(o)*l*.6-2,a=I.zs+R(85,110)}Es(Se||vf,Math.max(0,(t||1)-1),r,s,a,n,e,30,"shell")}var vf={q:[]};function Xc(n,e,t,i,r,s){let a=Math.floor(Ue()*e);for(let o=0;o<e;o++){if((o-a+e)%e<t)continue;let l=Math.PI*2*o/e;An(n.x,n.y,n.z-5,I.x+Math.cos(l)*(s||5),I.y+Math.sin(l)*(s||4),i,r)}}function TM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=1.9*e;for(let i=-2;i<=2;i++)An(n.x,n.y+2,n.z-6,I.x+i*2.6,I.y+R(-1,1),24,"acid")}else if(t===1)n.fireT=2.3*e,Xc(n,14,2,R(18,26),"acid",6);else if(t===2){n.fireT=1.7*e;for(let i of[-1,1])for(let r=0;r<3;r++)Es(n,r*.18,n.x+i*11,n.y+6,n.z-2-r*3,null,null,34,"beam")}else{n.fireT=2*e;for(let i=0;i<7;i++){let r=-J+i*(2*J/6);An(r,Te-4,n.z-10,r+R(-1,1),ze(I.y+R(-1,1),Te,De),R(24,32),"acid")}}}function wM(n,e){if(!n.open)n.hwT=(n.hwT==null?7:n.hwT)-e,n.hwT<=0&&!n.charging&&n.phase!==2&&(n.open=1,n.ot=0,kt(te("\xA1ARMA OCULTA!"),n.x,n.y-8,20,F.pur),bt(70,1.1,"sawtooth",.07,220));else if(n.ot+=e,n.open===1&&n.ot>1.3){n.open=2,n.ot=0;let t=Ue()<.5?1:-1,i=26,r=I.y;for(let s=0;s<i;s++){let a=s/(i-1),o=t*(-J-2+(2*J+4)*a);Es(n,.25+s*.075,n.x,n.y,n.z-7,o,ze(r+Math.sin(a*6)*2.5,Te,De),42,"beam")}Es(n,2.4,n.x,n.y,n.z-7,null,null,20,"void"),kt(te("\xA1Dispara al ojo!"),n.x,n.y-8,20,F.yel)}else n.open===2&&n.ot>2.8?(n.open=3,n.ot=0):n.open===3&&n.ot>.8&&(n.open=0,n.hwT=n.phase===3?6:9.5);n.openA=(n.openA||0)+((n.open===1||n.open===2?1:0)-(n.openA||0))*Math.min(1,e*4)}function AM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2.4*e,n.breath=1.2;for(let i=0;i<11;i++)Es(n,i*.09,n.x,n.y+1,n.z-6,null,null,30,"fire")}else if(t===1){n.fireT=1.8*e;let i=n.trail||[];for(let r=2;r<14;r+=2){let s=i[Math.min(i.length-1,r*5)]||[n.x,n.y,n.z];Es(n,r*.05,s[0],s[1]-2,s[2]+4+r*2.6,I.x+R(-1.5,1.5),I.y+R(-1,1),26,"shard")}}else if(t===2)n.fireT=2.1*e,Xc(n,12,2,R(20,28),"fire",6);else{n.fireT=1.6*e,n.chargeT=0;for(let i=-1;i<=1;i++)An(n.x,n.y,n.z-6,I.x+i*3,I.y,28,"fire")}}function RM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(n.zap=.6,t===0)n.fireT=2.2*e,Xc(n,16,3,R(18,24),"zap",6.5);else if(t===1){n.fireT=2.4*e;for(let i=0;i<3;i++)Hc(I.x+(i-1)*R(2.5,3.5),I.y+R(-1.5,1.5),.95+i*.25,.45,I.x+R(-6,6),Te-14,I.zs+R(18,30));kt(te("\xA1TORMENTA!"),I.x,I.y-3,0,F.cyan)}else if(t===2){n.fireT=2.6*e;for(let i=0;i<3;i++)fe.push({type:"mine",yset:1,jelly:1,x:ze(n.x+R(-6,6),-J,J),y:ze(n.y+R(-2,4),Te,De),z:n.z-6-i*4,r:1.1,hp:1,ph:R(0,6),hunter:!0})}else{n.fireT=1.7*e;for(let i=0;i<8;i++)Es(n,i*.08,n.x+R(-5,5),n.y+6,n.z-4,I.x+R(-2,2),I.y+R(-1.5,1.5),30,"zap")}}function CM(n,e){let t=n.atk=((n.atk|0)+1)%4;if(t===0){n.fireT=2*e;for(let i=0;i<8;i++){let r=i/8*Math.PI*2+n.t*.3;Es(n,i*.13,n.x+Math.cos(r)*10,n.y-Math.sin(r)*10,n.z,null,null,40,"laser")}}else if(t===1){n.fireT=2.6*e,n.sweep=2;let i=20,r=Ue()<.5;for(let s=0;s<i;s++){let a=s/(i-1);Es(n,.3+s*.08,n.x,n.y,n.z-5,ze(I.x+(r?1:-1)*(a-.5)*12,-J,J),Te+(De-Te)*(r?a:1-a),40,"beam")}}else t===2?(n.fireT=2.2*e,Hc(I.x,I.y,1,.55,n.x,n.y,n.z-5),Hc(I.x+R(-4,4),I.y+R(-3,3),1.35,.5,n.x,n.y,n.z-5)):(n.fireT=2.4*e,n.shut=2.2,Xc(n,12,2,22,"orb",5))}var Am=["meteor","lasers","bombers","stars","swarm","storm","gravity","turrets"],am=["rocks","squad","mines","cells","hunt","nebula","trench","rings"],PM=["lasers","bombs","wind","fog"],IM={lasers:"centinelas",bombs:"bombas",wind:"viento",fog:"niebla"},om=[5909130,2779722,9058858,2771594,8022570,9054826,3832458,6957610,4864634],sf=n=>te(n.name)+(n.mix?" + "+te(IM[n.mix]):"");function LM(n){let e=Math.floor(n/10),t=n%10,i=e-1,r=Math.floor(n/5);if(t===4||t===9){let h=i*2+(t===9?1:0),f=Ta[(h+2)%Ta.length],c=[2,3,4,1,0][h%5];return{name:_e("{0} colosal",f),boss:f,goal:()=>te(["Derrota al Tit\xE1n","Derrota al Tit\xE1n ar\xE1cnido","Derrota a la serpiente colosal","Derrota a la medusa estelar","Derrota al ojo colosal"][c]),kind:"boss",variant:c,tint:om[h%om.length],col:F.mag,sec:r}}let s=t<4?t:t-1,a=(s+i)%8;if(a<6){let h=Am[(i*3+a)%8],f=80+5*i;if(h==="meteor")return{name:"Lluvia de meteoritos",goal:()=>_e("Sobrevive a la lluvia: {0} s",f),kind:h,time:f,col:F.org,sec:r};if(h==="lasers")return{name:"Centinelas estelares",goal:()=>_e("Esquiva la artiller\xEDa de los centinelas: {0} s",f),kind:h,time:f,col:F.red,sec:r};if(h==="bombers"){let u=6+i;return{name:"Bombarderos",goal:()=>_e("Derriba {0} bombarderos en {1} s",u,140+6*i),kind:h,need:u,time:140+6*i,col:F.yel,sec:r}}if(h==="stars"){let u=28+2*i;return{name:"Cosecha estelar",goal:()=>_e("Recoge {0} estrellas",u),kind:h,need:u,total:u+14,col:F.yel,sec:r}}if(h==="swarm"){let u=45+4*i;return{name:"Enjambre kamikaze",goal:()=>_e("Derriba {0} drones",u),kind:h,need:u,col:F.mag,sec:r}}if(h==="storm")return{name:"Tormenta magn\xE9tica",goal:()=>_e("Aguanta el viento: {0} s",f),kind:h,time:f,col:F.cyan,sec:r};if(h==="gravity"){let u=20+i;return{name:"Pozo gravitatorio",goal:()=>_e("Recoge {0} celdas junto al agujero negro",u),kind:h,need:u,total:u+10,col:F.pur,sec:r}}let c=8+i;return{name:"Estaci\xF3n artillera",goal:()=>_e("Destruye {0} torretas en {1} s",c,150+6*i),kind:"turrets",need:c,time:150+6*i,col:F.org,sec:r}}let o=mf(am[(i*2+a)%8]==="rocks"?0:{rings:1,squad:2,trench:3,mines:5,cells:6,hunt:7,nebula:8}[am[(i*2+a)%8]]),l=1+.12*i;return Object.assign({},o,{sec:r,mix:PM[(i+a)%4],time:o.time?Math.round(o.time*l):o.time,need:o.need?Math.round(o.need*l):o.need,total:o.total?Math.round(o.total*l):o.total,len:o.len?Math.round(o.len*l):o.len})}function lm(n){let e=n?R(2.4,3.4):R(1,1.7),t=Le/qt,i=R(-J,J),r=R(Te,De),s=R(-5,5),a=-R(18,30);fe.push({type:"rock",yset:1,x:i+s,y:r+a,z:Le,r:e,hp:n?4:1,big:n,hot:!0,m:on(e),ax:R(0,6),ay:R(0,6),sx:R(-3,3),sy:R(-3,3),vx:-s/t,vy:-a/t})}function Rm(n,e,t){fe.push({type:"gbomb",yset:1,x:ze(n,-J,J),y:ze(e,Te,De),z:t,r:1.2,hp:2,slow:.55,fuse:null,ax:0,ay:0})}function Cm(){fe.push({type:"fighter",bomber:1,pat:4,x:R(-1,1)*(J+8),y:-R(4,8),z:Le+20,bx:R(-4,4),by:R(Te+2,Te+7),r:2.8,hp:10,m:null,v:7,hold:R(50,70),t:0,fireT:3,dive:0,ph:R(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0,bt:R(1.5,2.5)})}function Pm(n){for(let e=0;e<n;e++)fe.push({type:"fighter",drone:1,dive:1,pat:0,x:R(-J-4,J+4),y:R(Te-2,De),z:Le+e*6+R(0,10),bx:0,by:0,r:1.5,hp:1,m:null,v:Math.floor(Ue()*10),hold:40,t:0,fireT:99,ph:R(0,6),diveAt:0,ax:0,ay:0,az:0,spin:0,pitch:0})}function DM(){fe.push({type:"turret",yset:1,x:R(-J*.8,J*.8),y:R(Te+3,De-2),z:Le,r:2.3,hp:12,hold:R(38,60),t:0,fireT:R(1,2),ph:R(0,6),ax:0,ay:0})}function NM(){let e=R(-J*.7,J*.7),t=R(Te+2,De-1),i=R(-1.4,1.4),r=R(-1,1);for(let s=0;s<5;s++)fe.push({type:"pow",pk:"star",yset:1,x:ze(e+i*s,-J,J),y:ze(t+r*s+Math.sin(s)*.8,Te+.5,De),z:Le+s*5,r:1.1,ax:0,ay:0});wt+=5}function Im(){let n=Ue()<.5?-1:1;fe.push({type:"sentinel",yset:1,x:n*R(4,J-2),y:R(Te-4,Te+3),z:Le+25,r:4.2,hp:30,t:0,shots:0,ax:0,ay:0}),kt(te("\xA1CENTINELA ESTELAR!"),0,Te+2,60,F.org),bt(110,.5,"sawtooth",.05,70)}function Lm(n){fe.some(e=>e.type==="sentinel")||Im()}function UM(n){!L.mix||ne<3||(L.mixT=(L.mixT==null?3:L.mixT)-n,!(L.mixT>0)&&(L.mix==="lasers"?(L.mixT=R(14,20),Lm(L.sec)):L.mix==="bombs"?(L.mixT=R(4,6),Rm(R(-J,J),R(Te+1,De),Le)):L.mixT=99))}function OM(n){if(!(L.kind==="storm"||L.mix==="wind")){L.windV=0;return}L.windT=(L.windT||0)-n,L.windT<=0&&(L.windT=R(4,6.5),L.windTo=(Ue()<.5?-1:1)*R(4,7+.4*(L.sec|0))),L.windV=(L.windV||0)+((L.windTo||0)-(L.windV||0))*Math.min(1,n*1.5),I.tx=ze(I.tx+L.windV*n,-J,J),Ue()<.18&&ci.push({x:L.windV>0?-J-6:J+6,y:R(Te-2,De+1),z:R(I.zs+2,I.zs+40),vx:L.windV*6,vy:0,vz:qt*.5,t:0,life:1.2,col:"#9fd8ff"})}function zM(n){if(L.kind!=="gravity")return;let e=L.hole=L.hole||{x:0,y:(Te+De)/2};e.x=Math.sin(ne*.25)*J*.55,e.y=(Te+De)/2+Math.sin(ne*.37)*(De-Te)*.3;let t=e.x-I.x,i=e.y-I.y,r=Math.hypot(t,i)||1,s=(5+.5*(L.sec-4))/Math.max(.6,r/6);I.tx=ze(I.tx+t/r*s*n,-J,J),I.ty=ze(I.ty+i/r*s*n,Te,De),r<1.9&&(Tr("el agujero negro"),I.tx=ze(I.x-t/r*6,-J,J),I.ty=ze(I.y-i/r*4,Te,De));for(let a of fe)if(a.type==="rock"&&a.z<70){let o=e.x-a.x,l=e.y-a.y,h=Math.hypot(o,l)||1;a.vx=(a.vx||0)+(o/h*6-l/h*4)*n,a.vy=(a.vy||0)+(l/h*6+o/h*4)*n}}function FM(n){let e=Math.max(0,(L.sec|0)-2)/2;if(n==="meteor"){if(lm(Ue()<.45),Ue()<.35&&lm(!1),ne-(L.megaT||0)>6){L.megaT=ne;let t=3.8,i=Le/qt,r=ze(I.x+R(-3,3),-J,J),s=-30;fe.push({type:"rock",yset:1,mega:1,x:r,y:ze(I.y,Te,De)+s,z:Le,r:t,hp:8,big:!0,hot:!0,m:on(t),ax:0,ay:0,sx:1,sy:1,vx:0,vy:-s/i}),kt(te("\xA1MEGAMETEORITO!"),r,Te,40,F.org)}Ue()<.06*(1+.5*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.16,.3)/fn}else if(n==="lasers")ne-(L.lasT||0)>Math.max(5,9-.3*e)&&fe.filter(t=>t.type==="sentinel").length<2&&(L.lasT=ne,Im()),Ue()<.45&&fe.push({type:"rock",yset:1,x:R(-J,J),y:R(Te,De),z:Le,r:R(.9,1.4),hp:1,m:on(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Ue()<.06&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.3,.5);else if(n==="bombers")fe.filter(t=>t.bomber).length<(ne>40?3:2)&&ne-(L.bT||-9)>4&&(L.bT=ne,Cm()),ne>8&&ne-(L.lastF||0)>14&&fe.filter(t=>t.type==="fighter"&&!t.bomber).length<3&&(L.lastF=ne,Vs(3,0,30,50)),Ue()<.3&&fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le,r:1,hp:1,m:on(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Ue()<.05&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.4,.7);else if(n==="stars"){wt<L.total&&ne-(L.sT||-9)>3.2&&(L.sT=ne,NM());let t=Ue();if(t<.45){let i=R(1,2.2);fe.push({type:"rock",yset:1,x:R(-J,J),y:R(Te,De),z:Le,r:i,hp:i>1.7?3:1,big:i>1.7,m:on(i),ax:R(0,6),ay:R(0,6),sx:1,sy:1,vx:R(-2,2),vy:R(-1,1)})}else t<.6&&fe.push({type:"mine",yset:1,x:R(-J,J),y:R(Te+1,De-.5),z:Le,r:1.1,hp:1,ph:R(0,6),hunter:Ue()<.5});Ut=R(.3,.5)/fn,wt>=L.total&&!fe.some(i=>i.pk==="star")&&Un(Ke>=L.need,Ke>=L.need?"":_e("ESTRELLAS {0}/{1}",Ke,L.need)+" \xB7 "+_e("Te faltaron {0} estrellas",L.need-Ke))}else if(n==="swarm"){if(wt<L.need+25&&fe.filter(t=>t.drone).length<14){let t=4+Math.floor(Ue()*4);Pm(t),wt+=t}Ue()<.05&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(1.1,1.8)/fn}else if(n==="storm"){let t=R(.9,1.6);if(fe.push({type:"rock",yset:1,hot:Ue()<.3,x:R(-J-6,J+6),y:R(Te,De),z:Le,r:t,hp:1,m:on(t),ax:R(0,6),ay:R(0,6),sx:2,sy:2,vx:(L.windV||0)*.8,vy:0}),ne-(L.zT||0)>5.5){L.zT=ne;let i=Ue()<.5?I.x:R(-J,J),r=Ue()<.5?I.y:R(Te,De);Hc(i,r,1,.4,i+R(-4,4),Te-16,I.zs+R(25,45))}Ue()<.05&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.2,.35)/fn}else if(n==="gravity"){let t=L.hole||{x:0,y:-8};if(wt<L.total&&ne-(L.lastCell||0)>1.9){L.lastCell=ne,wt++;let r=R(0,6.28),s=R(3.2,6);fe.push({type:"cell",yset:1,x:ze(t.x+Math.cos(r)*s,-J,J),y:ze(t.y+Math.sin(r)*s*.7,Te+.5,De),z:Le,r:1,ax:0,ay:0})}let i=R(.9,1.5);fe.push({type:"rock",yset:1,x:R(-J,J),y:R(Te,De),z:Le,r:i,hp:1,m:on(i),ax:0,ay:0,sx:2,sy:2,vx:0,vy:0}),Ut=R(.3,.5)/fn,wt>=L.total&&!fe.some(r=>r.type==="cell")&&Un(Ke>=L.need,Ke>=L.need?"":_e("CELDAS {0}/{1}",Ke,L.need)+" \xB7 "+_e("Te faltaron {0} celdas de energ\xEDa",L.need-Ke))}else n==="turrets"&&(fe.filter(t=>t.type==="turret").length<(ne>50?3:2)&&ne-(L.tT||-9)>5&&(L.tT=ne,DM()),ne>10&&ne-(L.lastF||0)>16&&!fe.some(t=>t.type==="fighter")&&(L.lastF=ne,Vs(3,1,30,50)),Ue()<.3&&fe.push({type:"rock",x:R(-J,J),y:R(-an,an),z:Le,r:1,hp:1,m:on(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),Ue()<.05&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),Ut=R(.4,.7))}function BM(){return{free:!0,kind:"free",lv:1,sec:0,name:"Modo libre",goal:()=>te("Aguanta todo lo que puedas"),time:1e9,col:F.grn}}function HM(n){let e=1+Math.floor(ne/20);e!==L.lv&&(L.lv=e,L.sec=Math.floor(e/2),qt=Math.min(66,34*(1+.045*e)),fn=Math.min(1.8,fn*1.04),$s*=1.05,L.bannerT=ne+2.6,L.squad=e%3===0,bt(660,.2,"square",.05,990),L.squad&&sm(Math.min(7,5+(e/3|0)),0));let t=Ue(),i=Ue()<.18,r=i?R(2,2.7):R(.9,1.5),s=Ue()<.5,a=Le/qt,o=s?R(-12,12):0,l=s?-R(10,20):0;if(fe.push({type:"rock",yset:1,x:R(-J,J)+o,y:R(Te,De)+l,z:Le,r,hp:i?3:1,big:i,hot:s&&Ue()<.5,m:on(r),ax:R(0,6),ay:R(0,6),sx:R(-3,3),sy:R(-3,3),vx:-o/a,vy:-l/a}),t<.07?fe.push({type:"pow",pk:"star",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.1,ax:0,ay:0}):t<.1*(1+.3*ct(3))&&fe.push({type:"pow",yset:1,x:R(-J*.8,J*.8),y:R(Te+1,De-.5),z:Le,r:1.2,ax:0,ay:0}),e>=2&&ne-(L.lastF||0)>Math.max(7,14-e)&&fe.filter(h=>h.type==="fighter"&&!h.drone).length<2+(e>>1)&&(L.lastF=ne,sm(3+Math.min(2,e>>2))),e>=3&&ne-(L.bT||0)>Math.max(9,18-e)&&(L.bT=ne,Cm()),e>=4&&ne-(L.lasT||0)>Math.max(16,30-e)&&(L.lasT=ne,Lm(e)),e>=5&&Ue()<.08&&fe.push({type:"mine",yset:1,x:R(-J,J),y:R(Te+1,De-.5),z:Le,r:1.1,hp:1,ph:R(0,6),hunter:!0}),e>=6&&Ue()<.08){let h=Ue()<.5?1:-1,f=h*R(16,24),c=-R(6,16);fe.push({type:"rock",comet:!0,yset:1,hot:!0,x:R(-J,J)+f,y:R(Te,De)+c,z:Le,r:R(.9,1.4),hp:1,m:on(1.2),ax:0,ay:0,sx:4,sy:3,vx:-f/a*1.1,vy:-c/a})}e>=9&&ne-(L.dT||0)>15&&(L.dT=ne,Pm(5)),Ut=R(.6,.95)*Math.max(.65,1.25-e*.03)/Math.min(1.4,fn)}function kM(n){let e=Se;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let i=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,bt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,i=e.ct<1.3?I.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(i-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}e.variant===2?(e.x=Math.sin(e.t*.75)*12,e.y=-7+Math.sin(e.t*1.1)*5.5):(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2),e.variant||GM(n),wm(e,n);for(let i of["breath","zap","shut","sweep"])e[i]>0&&(e[i]-=n);e.variant===2&&((e.trail=e.trail||[]).unshift([e.x,e.y,e.z]),e.trail.length>100&&(e.trail.length=100)),e.variant===1&&wM(e,n);let t=1/(1+.035*(L.sec|0))*(e.phase===3?.75:1);if(e.fireT-=n,e.fireT<=0&&!(e.variant===1&&e.open)){if(e.phase===2){e.fireT=1.2;for(let i of fe)i.type==="core"&&An(i.x,i.y,i.z,I.x,I.y,R(28,40),["spore","acid","fire","zap","beam"][e.variant])}else if(e.variant===1)TM(e,t);else if(e.variant===2)AM(e,t);else if(e.variant===3)RM(e,t);else if(e.variant===4)CM(e,t);else if(e.phase===1){e.fireT=1.8;let i=6,r=R(17,27);for(let s=0;s<i;s++){let a=Math.PI*2*s/i+e.t;An(e.x,e.y,e.z-4,I.x+Math.cos(a)*4,I.y+Math.sin(a)*2,r+s,"spore")}An(e.x,e.y,e.z-4,I.x,I.y,r+8,"spore")}else{e.fireT=.9;for(let i=0;i<7;i++){let r=Math.PI*2*i/7+e.t*2;An(e.x,e.y,e.z-4,I.x+Math.cos(r)*6,I.y+Math.sin(r)*2,R(20,32),"spore")}}bt(180,.2,"sawtooth",.04,90)}e.phase===2&&!fe.some(i=>i.type==="core")&&(e.phase=3,kt(te("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,F.yel),bt(400,.4,"square",.05,900))}function GM(n){let e=Se;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+Ue()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,h=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-I.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=I.x,t.ty=I.y,t.tz=I.zs,bt(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),d=u*u*(3-2*u);h+=(t.tx-h)*d,f+=(t.ty-f)*d,c+=(t.tz-c)*d,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);h+=(t.tx-h)*u,f+=(t.ty-f)*u,c+=(t.tz-c)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+Ue()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let d=u/17,m=a+r*6,x=o+s*6+2,g=(l+c)/2+3,p=1-d;t.pts.push([p*p*a+2*p*d*m+d*d*h,p*p*o+2*p*d*x+d*d*f,p*p*l+2*p*d*g+d*d*c])}if(xe===Rt)for(let u=11;u<18;u++){let d=t.pts[u];if(Math.abs(d[2]-I.zs)<1.8&&Math.hypot(d[0]-I.x,d[1]-I.y)<1.1+(1.1-u*.048)){Tr("un tent\xE1culo");break}}}}function Dm(n){let e=Se;if(e.phase!==2){if(e.variant===4&&e.shut>0){Ue()<.06&&kt(te("\xA1BLINDADO!"),e.x,e.y-7,20,F.gry);return}if(e.variant===1&&e.open===2&&(n*=2.5,Ue()<.05&&kt(te("\xA1PUNTO D\xC9BIL!"),e.x,e.y-7,20,F.yel)),e.hp-=n,At+=10*n,Ue()<.3&&Mn(e.x+R(-4,4),e.y+R(-4,4),e.z-5,F.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,kt(te("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,F.yel),bt(260,.4,"square",.05,700),Rn=Rn.filter(t=>t!==e);for(let t=0;t<3;t++)fe.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:on(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(Mn(e.x,e.y,e.z,F.grn,90),Mn(e.x,e.y,e.z,F.yel,60),Qn(.3),At+=3e3,Se=null,Un(!0))}}function VM(){if(bi>0||ct(15)>0){let t=v*8,i=me-v*21,r=bi>0;U.save(),U.globalAlpha=r?.95:.35,U.fillStyle="rgba(255,77,94,.25)",U.strokeStyle=F.red,U.lineWidth=2*Yt,U.beginPath(),U.arc(t,i,v*4.6,0,7),U.fill(),U.stroke(),U.restore(),ie("\u{1F4A3}",t,i,v*4.4,"#fff","center","bold",r?1:.4),(bi>1||!r)&&ie(r?"x"+bi:Math.ceil([0,90,70,50][ct(15)]-bo)+"s",t+v*4.5,i-v*3.8,v*2.6,r?F.yel:F.gry)}{let t=v*15;Ca>0&&(ie(_e("C\xC1MARA LENTA {0} s",Math.ceil(Ca)),v*3,t,v*2.8,F.pur,"left"),t+=v*4),Cr>0&&ie(_e("TRIPLE DISPARO {0} s",Math.ceil(Cr)),v*3,t,v*2.8,F.cyan,"left")}if(L&&L.bannerT&&ne<L.bannerT&&xe===Rt&&L.free)Lr(_e("NIVEL {0}",L.lv),N/2,me*.3,v*8,F.yel),ie(L.squad?te("\xA1ESCUADR\xD3N ALIEN\xCDGENA!"):te("Sube la dificultad"),N/2,me*.3+v*8,v*3.6,L.squad?F.mag:F.cyan);else if(L&&L.bannerT&&ne<L.bannerT&&xe===Rt){let t=Math.min(1,(L.bannerT-ne)*2);Lr(_e("OLEADA {0}/3",(L.wave||0)+1),N/2,me*.3,v*8,F.yel),ie(te("\xA1Respira! Premios a la vista"),N/2,me*.3+v*8,v*3.4,F.grn,"center","bold",t)}for(let t=0;t<Nr;t++){U.strokeStyle=t<hi?F.cyan:"#334",U.fillStyle=t<hi?"rgba(34,240,255,.25)":"transparent",U.lineWidth=2*Yt;let i=Math.min(v*5.6,v*26/Nr),r=v*5+t*i,s=v*7;U.beginPath(),U.moveTo(r,s-v*2.4),U.lineTo(r+v*2.2,s-v*1.4),U.lineTo(r+v*1.8,s+v*1.4),U.lineTo(r,s+v*2.6),U.lineTo(r-v*1.8,s+v*1.4),U.lineTo(r-v*2.2,s-v*1.4),U.closePath(),U.fill(),U.stroke()}ie(dn(Math.round(At)),N-v*15,v*7,v*5,"#fff","right"),U.strokeStyle="#fff",U.lineWidth=2*Yt,U.beginPath(),U.arc(N-v*7,v*7,v*4,0,7),U.stroke(),U.fillStyle="#fff",U.fillRect(N-v*8.4,v*5.2,v*.9,v*3.6),U.fillRect(N-v*6.5,v*5.2,v*.9,v*3.6);let n="",e=0;if(L.free)n=_e("LIBRE \xB7 NIVEL {0} \xB7 {1}",L.lv,Math.floor(ne)+" s"),e=ne%20/20;else if(L.kind==="meteor"||L.kind==="lasers"||L.kind==="storm")n=_e("BALIZA {0} s",Math.max(0,Math.ceil(L.time-ne))),e=ne/L.time;else if(L.kind==="stars")n=_e("ESTRELLAS {0}/{1}",Ke,L.need),e=Ke/L.need;else if(L.kind==="bombers")n=_e("BOMBARDEROS {0}/{1} \xB7 {2} s",Ke,L.need,Math.max(0,Math.ceil(L.time-ne))),e=Ke/L.need;else if(L.kind==="turrets")n=_e("TORRETAS {0}/{1} \xB7 {2} s",Ke,L.need,Math.max(0,Math.ceil(L.time-ne))),e=Ke/L.need;else if(L.kind==="swarm")n=_e("DRONES {0}/{1}",Ke,L.need),e=Ke/L.need;else if(L.kind==="gravity")n=_e("CELDAS {0}/{1}",Ke,L.need),e=Ke/L.need;else if(L.kind==="rocks")n=_e("BALIZA {0} s",Math.max(0,Math.ceil(L.time-ne))),e=ne/L.time;else if(L.kind==="rings")n=_e("ANILLOS {0}/{1}",Si,L.need),e=Si/L.need;else if(L.kind==="squad")n=_e("CAZAS {0}/{1}",Ke,L.need),e=Ke/L.need;else if(L.kind==="trench"){let t=Math.round(Si/L.len*100);n=_e("TRINCHERA {0} %",t),e=Si/L.len}else L.kind==="boss"?(n=L.boss,e=Se?Se.hp/Se.max:0):L.kind==="mines"||L.kind==="nebula"?(n=_e("BALIZA {0} s",Math.max(0,Math.ceil(L.time-ne))),e=ne/L.time):L.kind==="cells"?(n=_e("CELDAS {0}/{1}",Ke,L.need),e=Ke/L.need):L.kind==="hunt"&&(n=_e("INTERCEPTORES {0}/{1} \xB7 {2} s",Ke,L.need,Math.max(0,Math.ceil(L.time-ne))),e=Ke/L.need);ie(n,N/2,v*5,v*3.6,L.col),Math.abs(L.windV||0)>1&&ie(L.windV>0?te("VIENTO")+" \u25B6\u25B6":"\u25C0\u25C0 "+te("VIENTO"),N/2,v*12.5,v*3,"#9fd8ff","center","bold",.6+.4*Math.sin(ne*6)),U.fillStyle="rgba(255,255,255,.12)",U.fillRect(N*.3,v*8,N*.4,v*1.2),U.fillStyle=L.col,U.fillRect(N*.3,v*8,N*.4*ze(e,0,1),v*1.2);{let t=If(),i=(I.tz-Pr)/(wo-Pr),r=t.y1-i*(t.y1-t.y0);U.globalAlpha=.35,U.fillStyle="#0a1430",U.beginPath(),U.roundRect(t.x-v*2,t.y0-v*2,v*4,t.y1-t.y0+v*4,v*2),U.fill(),U.globalAlpha=.7,U.strokeStyle=F.cyan,U.lineWidth=1.5*Yt,U.stroke(),U.globalAlpha=1,U.fillStyle=F.cyan,U.beginPath(),U.arc(t.x,r,v*2.6,0,7),U.fill(),ie("\u25B2",t.x,t.y0-v*5,v*3,F.cyan),ie("\u25BC",t.x,t.y1+v*5,v*3,F.cyan);let s=(De-I.y)/(De-Te);U.globalAlpha=.6,U.fillStyle=F.grn,U.fillRect(v*3,me*.62-s*me*.2,v*1.2,s*me*.2),U.strokeStyle=F.grn,U.strokeRect(v*3,me*.42,v*1.2,me*.2),U.globalAlpha=1}U.globalAlpha=I.rollCd>0?.3:.9,U.strokeStyle=F.cyan,U.lineWidth=2*Yt,U.beginPath(),U.arc(v*8,me-v*9,v*4.2,0,7),U.stroke(),ie("\u27F2",v*8,me-v*9,v*5,F.cyan),U.globalAlpha=1}function WM(){U.save(),U.shadowColor=F.cyan,U.shadowBlur=v*4,ie(te("HORIZONTE"),N/2,me*.075,v*11,"#E9FDFF"),U.restore(),ie("E S Q U I V A",N/2,me*.075+v*9,v*3.6,F.yel),ie(te("AVENTURA 3D"),N/2,me*.075+v*15,v*3.4,F.mag),ie(`\u25C6 ${dn(ji("cr"))}`,v*5,v*6,v*3.4,"#FFD23A","left"),Io&&ie(te("MODO ADMINISTRADOR \xB7 todos los niveles abiertos"),N/2,me*.075+v*22,v*2.8,F.org,"center","bold",1,N*.9);let n=me*.36,e=v*13.4,t=v*11.6;{let s=Em(),a=Ra/5-1;zi=ze(zi,0,a);let o=zi,l=Dr(o*5),h=!tf(o*5);ie(_e("NIVELES {0}-{1} \xB7 {2}",o*5+1,o*5+5,Mm(Dr(o*5))),N/2,me*.335,v*3.1,h?F.yel:F.gry,"center","bold",1,N*.7),zi>0&&(ie("\u25C0",v*6,me*.335,v*5,"#fff"),Cn.push({id:"secprev",x:0,y:me*.335-v*5,w:v*14,h:v*10})),zi<a&&(ie("\u25B6",N-v*6,me*.335,v*5,"#fff"),Cn.push({id:"secnext",x:N-v*14,y:me*.335-v*5,w:v*14,h:v*10}));for(let f=0;f<5;f++){let c=zi*5+f,u=n+f*e,d=mf(c),m=N*.08,x=N*.84,g=!Wc(c),p=!(!g||!tf(c));U.save(),U.globalAlpha=g?.35:1,U.strokeStyle=d.col,U.lineWidth=2*Yt,U.shadowColor=d.col,U.shadowBlur=v*1.5,U.fillStyle="rgba(6,10,26,.72)",U.beginPath(),U.roundRect(m,u,x,t,v*3),U.fill(),U.stroke(),U.restore(),ie(String(c+1),m+v*6.5,u+t/2,v*(c+1>99?4:5.5),d.col,"center","bold",g?.4:1),ie(g?"\u{1F512} "+sf(d):sf(d),m+v*13,u+t*.36,v*3.6,"#fff","left","bold",g?.5:1,x*.55),ie(p?_e("Supera el nivel {0} para desbloquearlo",c):d.goal(),m+v*13,u+t*.7,v*2.6,p?F.yel:F.gry,"left","normal",g?.75:1,x*.62);let _=Yn.stars[c]||0;for(let y=0;y<3;y++)ie("\u2605",m+x-v*14+y*v*4.4,u+t*.36,v*3.8,y<_?F.yel:"#333");Yn.best[c]&&ie(_e("R\xC9CORD {0}",dn(Yn.best[c])),m+x-v*3,u+t*.72,v*2.5,F.gry,"right","normal"),g||Cn.push({id:"lv"+c,x:m,y:u,w:x,h:t})}if(h){let f=N*.1,c=N*.8,u=n+e*1.1,d=e*2.9;U.save(),U.strokeStyle=F.yel,U.lineWidth=2.5*Yt,U.shadowColor=F.yel,U.shadowBlur=v*3,U.fillStyle="rgba(8,10,24,.94)",U.beginPath(),U.roundRect(f,u,c,d,v*3),U.fill(),U.stroke(),U.restore(),ie(_e("\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}",Tf(l),l*10+1,l*10+10),N/2,u+v*6,v*3.4,F.yel,"center","bold",1,c*.92);let m=ji("crys")>=Oc;Gi(_e("DESBLOQUEAR \xB7 {0} \u25C7",Oc),N/2,u+v*15,c*.86,v*8.5,m?F.cyan:"#556","buysec"),ie(_e("Tienes {0} cristales",dn(ji("crys"))),N/2,u+v*22,v*2.6,m?F.grn:F.gry,"center","normal"),Gi(_e("PASE GAL\xC1CTICO \xB7 {0}",gf),N/2,u+v*30,c*.86,v*8.5,F.mag,"pass3"),ie(Uo>0?te("Disponible pr\xF3ximamente en Google Play"):te("Abre los 90 niveles de una vez"),N/2,u+v*37,v*2.6,Uo>0?F.yel:F.gry,"center","normal",1,c*.9)}}let i=n+5*e+v*2;ie(_e("Comodidad (c\xE1mara fija): {0}",te(wr?"S\xCD":"NO")),N/2,i,v*3,F.gry,"center","normal"),Cn.push({id:"comfort",x:N*.1,y:i-v*3,w:N*.8,h:v*6}),i+=v*4.4,ie(_e("Pilotas: {0} \xB7 nivel {1}",te(bn[Me.p.shipSel].name),Me.p.ships[Me.p.shipSel].lv),N/2,i,v*2.6,F.gry,"center","normal",.9);let r=Math.min(me-v*9,i+v*11);oi("TALLER",N*.28,r,F.org,"taller",N*.4),oi("VOLVER",N*.72,r,F.pur,"back",N*.4)}function XM(){U.globalAlpha=.55,U.fillStyle="#000",U.fillRect(0,me*.27,N,me*.36),U.globalAlpha=1,Ti?Lr(te("MODO LIBRE"),N/2,me*.33,v*8,F.grn):(Lr(_e("NIVEL {0}",Qt+1),N/2,me*.33,v*8,L.col),ie(_e("SECTOR {0} \xB7 {1}",Tf(Dr(Qt)),Mm(Dr(Qt))),N/2,me*.295,v*2.8,F.gry)),ie(sf(L),N/2,me*.4,v*4.6,"#fff","center","bold",1,N*.92),ie(L.goal(),N/2,me*.45,v*3.6,F.yel);let n=me*.5;for(let e of Po(te("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),N*.86,v*2.8))ie(e,N/2,n,v*2.8,F.gry,"center","normal"),n+=v*3.8;for(let e of Po(te("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),N*.86,v*2.6))ie(e,N/2,n,v*2.6,F.gry,"center","normal",.7),n+=v*3.6}function qM(){if(U.globalAlpha=.6,U.fillStyle="#000",U.fillRect(0,0,N,me),U.globalAlpha=1,Ti){Lr(te("PARTIDA TERMINADA"),N/2,me*.22,v*7,F.cyan),ie(_e("Nivel {0} \xB7 {1} s",L.lv,Math.floor(ne)),N/2,me*.285,v*3.6,F.yel),ie(`${dn(Math.round(At))} ${te("puntos")}`,N/2,me*.35,v*5,"#fff"),ie(Bc?te("\xA1NUEVO R\xC9CORD!"):_e("R\xE9cord: {0}",dn(Rc)),N/2,me*.395,v*3.4,Bc?F.yel:F.gry),ki&&ie(_e("+{0} cr\xE9ditos",dn(ki*10)),N/2,me*.435,v*3.2,"#FFD23A"),ps&&ie(ps,N/2,me*.47,v*3.4,F.cyan),br&&ie(br,N/2,me*.47+(ps?v*4.4:0),v*3.2,F.grn,"center","bold",1,N*.9);let e=me*.54;oi("OTRA VEZ",N/2,e,F.cyan,"freeagain"),e+=v*15,oi("TALLER",N/2,e,F.org,"taller"),e+=v*15,oi("MEN\xDA",N/2,e,F.pur,"menu");return}if(Lr(te(vi?"NIVEL SUPERADO":"NIVEL FALLIDO"),N/2,me*.22,v*7,vi?F.grn:F.red),!vi&&nf){let e=nf.split(" \xB7 ");ie(e[0],N/2,me*.285,v*3.8,F.yel,"center","bold",1,N*.9),e[1]&&ie(e[1],N/2,me*.325,v*3,"#fff","center","normal",1,N*.9)}if(vi)for(let e=0;e<3;e++)ie("\u2605",N/2+(e-1)*v*13,me*.3,v*11,e<Math.max(1,hi)?F.yel:"#333");ie(`${dn(Math.round(At))} ${te("puntos")}`,N/2,me*.39,v*5,"#fff"),ki&&ie(_e("+{0} cr\xE9ditos",dn(ki*10))+(Fi.nuc?_e(" \xB7 +{0} n\xFAcleos",Fi.nuc):"")+(Fi.frag?_e(" \xB7 +{0} fragmentos",Fi.frag):"")+(Fi.lic?_e(" \xB7 +{0} licencia de vuelo",Fi.lic):""),N/2,me*.43,v*3.2,"#FFD23A","center","bold",1,N*.94),ps&&ie(ps,N/2,me*.465,v*3.4,F.cyan),br&&ie(br,N/2,me*.465+(ps?v*4.2:0),v*3.1,F.grn,"center","bold",1,N*.9);let n=me*.52;vi&&Qt+1<Ra&&Wc(Qt+1)?(oi("SIGUIENTE",N/2,n,F.grn,"next"),n+=v*15):vi&&Qt+1<Ra&&(ie(_e("Desbloquea el sector {0}",Tf(Dr(Qt+1))),N/2,n-v*4,v*3.2,F.yel),ie(_e("{0} cristales o Pase Gal\xE1ctico ({1})",Oc,gf),N/2,n+v*.5,v*2.6,F.gry,"center","normal"),n+=v*6,oi("VER SECTOR",N/2,n+v*3,F.yel,"gosector"),n+=v*18),vi||(oi("REINTENTAR",N/2,n,F.cyan,"retry"),n+=v*15),oi("TALLER",N/2,n,F.org,"taller"),n+=v*15,oi("MEN\xDA",N/2,n,F.pur,"menu")}function YM(){U.globalAlpha=.6,U.fillStyle="#000",U.fillRect(0,0,N,me),U.globalAlpha=1,Lr(te("PAUSA"),N/2,me*.3,v*9,F.cyan),oi("CONTINUAR",N/2,me*.45,F.grn,"resume"),oi("TALLER",N/2,me*.45+v*15,F.org,"taller"),oi("MEN\xDA",N/2,me*.45+v*30,F.pur,"menu")}var Zn=window.EsquivaAndroid||null,_f=window.parent!==window;if(Zn)try{xs=Zn.getLang()|0,document.documentElement.lang=["es","en","zh"][xs]}catch{}var Ia=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Mf=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],cm=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],kc=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],bn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],Nm=["Ataque","Escudo","Velocidad","Casco"],rf=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],ZM=[10,20,35,50],JM=[0,6,14,30],$M=[0,3e3,9e3,22e3],Ef=["MORRO","ALAS","MOTORES","CA\xD1ONES"],ys=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],Bo=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],qc=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],af=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],KM=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y cr\xE9ditos","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],Um=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],jM=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],QM=[1,2,3.2],Om=(n,e)=>Math.round(jM[n]*QM[Math.min(2,e)]/5)*5,zm=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],eE=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],Me={p:null};function tE(){return bn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function nE(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==bn.length)&&(n.ships=tE());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);return n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=ze(n.paint,0,Bo.length-1),n.trail=ze(n.trail,0,qc.length-1),n.shipSel=ze(n.shipSel,0,bn.length-1),n.ships[n.shipSel].own||(n.shipSel=0),n}function Sf(){try{Io=Zn&&Zn.isAdmin?!!Zn.isAdmin():!!Vi.get("admin_ok",!1)}catch{Io=!1}let n=null;if(Zn)try{n=JSON.parse(Zn.getProg())}catch{}return n||(n=Vi.get("prog",{})),Me.p=nE(n),Me.p}function Tn(){let n=Me.p,e=ko(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:Bo[n.paint][1]||0},n.hull=bn[n.shipSel].hull,Zn)try{Zn.setProg(JSON.stringify(n))}catch{}else{let t=Vi.get("prog",{});Vi.set("prog",Object.assign(t,n))}}var ji=n=>n==="cr"?Me.p.scrap*10:Me.p[n]|0;function Bi(n,e){n==="cr"?Me.p.scrap=Math.max(0,Me.p.scrap+Math.round(e/10)):Me.p[n]=Math.max(0,(Me.p[n]|0)+e)}var of=n=>Object.keys(n).every(e=>ji(e)>=n[e]);function Ho(n){if(!of(n))return!1;for(let e in n)Bi(e,-n[e]);return!0}var dn=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,xs===0?".":",");function iE(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${dn(n[e])} ${te(Ia.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var Wu=n=>Math.round(50+8*Math.pow(n,1.3));function _s(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=Wu(e);)t-=Wu(e),e++;return{lv:e,into:t,need:e<100?Wu(e):0,name:Mf[Math.min(10,Math.floor(e/10))]}}var ps="";function Ur(n){let e=_s(Me.p.xp).lv;Me.p.xp+=Math.max(0,Math.round(n));let t=_s(Me.p.xp).lv;return t>e&&(Me.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(Me.p.crys+=2,Me.p.plan+=1),ps=_e("\xA1RANGO {0}! \xB7 {1}",t,te(_s(Me.p.xp).name))),t>e}function ko(n,e){let t=bn[n],i=Me.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,h)=>l+t.gr[h]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,h)=>{let f=(ys[h][l]||{}).m;f&&f.forEach((c,u)=>o[u]+=c)}),{tier:s,lv:r,v:a.map((l,h)=>Math.round(l*o[h]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function bf(n){let e=Me.p.ships[n];if(e.lv>=50)return null;if(e.lv>=ZM[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:$M[t],frag:JM[t]}}}return{evolve:!1,cost:{cr:Math.round((220+60*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/3)}}}function sE(n){let e=bf(n);if(!e||!Ho(e.cost))return!1;let t=Me.p.ships[n];return e.evolve?(t.evo++,Ur(80)):(t.lv++,Ur(15)),Tn(),!0}function rE(n){let e=bn[n],t=_s(Me.p.xp).lv;return Me.p.ships[n].own||t<e.rank||!Ho({plan:e.plans})?!1:(Me.p.ships[n].own=1,Tn(),!0)}function lf(n,e){let t=ys[n][e];return e===0||_s(Me.p.xp).lv>=(t.rank||0)||(Me.p.partsOwned[n]||[]).includes(e)}var Fm=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},aE=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},Bm=()=>Me.p.lastChestDay!==Fm(),No=()=>(Bm()?1:0)+(Me.p.artPend|0);function Hm(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var hm={cr:[150,300,600,1200,2500,5e3],nuc:[1,1,2,4,7,12],frag:[0,1,2,3,6,10],crys:[0,0,0,1,3,6],plan:[0,0,0,1,1,2],caps:[0,0,1,1,2,3]};function oE(){if(!No())return null;let n=Me.p.chestStreak;Bm()?(Me.p.chestStreak=Me.p.lastChestDay===aE()?Me.p.chestStreak+1:1,n=Me.p.chestStreak,Me.p.lastChestDay=Fm()):Me.p.artPend--;let e=Hm(_s(Me.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in hm){let o=hm[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;Bi(a,l),s[a]=l}}return typeof Me.p.cores=="number"&&(Me.p.cores=Math.min(9,Me.p.cores+1)),Me.p.artSeen=!0,Ur(20),Tn(),{rar:r,got:s}}function lE(){let n=null,e=0;for(;No()&&e<50;){let t=oE();if(!t)break;e++,n||(n={rar:t.rar,got:{}}),n.rar=Math.max(n.rar,t.rar);for(let i in t.got)n.got[i]=(n.got[i]||0)+t.got[i]}return n&&(n.n=e),n}function cE(){if(!Ho({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(ys.forEach((i,r)=>i.forEach((s,a)=>{lf(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(Me.p.partsOwned[i]=Me.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);Bi(t,i),e={k:t,n:i}}return Ur(5),Tn(),e}var hE=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],um=[null,11824127,16756768,2883504,16726862],fm=[null,2757712,9067038,2906746,3811886];function uE(n,e,t){t=t|0;let i=Object.assign({},hE[n]);um[t]&&(i.glow=um[t],i.body=new ke(i.body).lerp(new ke(fm[t]),.55).getHex(),i.body2=new ke(i.body2).lerp(new ke(fm[t]),.35).getHex());let r=e!=null?new ke(e).lerp(new ke(i.body),.35):new ke(i.body);return{body:new rt({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?X.hull.map:null}),body2:new rt({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new Ye({color:je(i.glow,2.6),toneMapped:!1}),dark:new rt({color:789776,roughness:.25,metalness:.3}),panel:new rt({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:X.glass,glowHex:i.glow}}function fE(n,e,t){return new zs(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function dE(n){let e=new us;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function si(n,e,t,i){let r=new G(fE(dE(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Xt=(n,e,t,i)=>new G(new wn(n,e,t),i),xi=(n,e,t,i,r)=>new G(new vn(n,e,t,i),r);function km(n,e,t,i,r){let s=bn[n],a=uE(e,i,n),o=new lt,l=new lt;o.add(l);let[h,f,c,u]=t||[0,0,0,0],d=[],m=[1,1.35,.85,1.5][h],x=[1,.8,1.35,.7][h],g=[1,.85,1,1.2][f],p=[1,1.5,1,1.25][f];if(e===0){let E=new G(new Li(1,0),a.body);E.scale.set(2.3*g,.42,2.5*m),l.add(E);let b=new G(new Li(1,0),a.body2);b.scale.set(.75*x,.6,1.9*m),b.position.y=.18,l.add(b);for(let W of[1,-1]){let j=xi(.52,.52,.14,8,a.body2);j.position.set(W*1.05*g,.28,.15),l.add(j);let O=xi(.42,.42,.16,8,a.glow);O.position.set(W*1.05*g,.29,.15),l.add(O);for(let Y=-2;Y<=2;Y++){let se=Xt(.7,.02,.05,a.dark);se.position.set(W*1.05*g,.38,.15+Y*.14),l.add(se)}let V=Xt(.06,.04,.7,a.glow);V.position.set(W*.5,.22,-1.2*m),V.rotation.y=W*.35,l.add(V)}let B=Xt(.5,.05,.12,a.glow);B.position.set(0,.42,-.8*m),l.add(B)}else if(e===1){let E=si([0,2.6*m,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);E.position.y=-.1,l.add(E);let b=si([0,1.9*m,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);b.position.y=.3,l.add(b);for(let B of[1,-1]){let W=Xt(.42,.38,3.6,a.body2);W.position.set(B*.95,0,-.1),l.add(W);let j=si([.2,.2,2.4*g,-.4*p,2.5*g,-1.6*p,.3,-1.2],.18,a.body,.04);j.scale.x=B,j.position.set(0,-.05,.3),l.add(j);let O=si([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);O.rotation.set(0,0,B*1.2),O.position.set(B*2.3*g,.2,-.9*p),l.add(O);for(let Y=0;Y<3;Y++){let se=Xt(.06,.05,.5,a.glow);se.position.set(B*(1.2+Y*.38)*g,.16,-.4-Y*.25),l.add(se)}let V=Xt(.05,.05,1.6,a.glow);V.position.set(B*.7,.24,.2),l.add(V)}}else if(e===2){let E=new G(new $i(.62*x,1.9*m,6,14),a.body);E.rotation.x=Math.PI/2,E.position.z=-1.5*m,l.add(E);let b=new G(new nt(.4,16,10),a.glass);b.scale.set(1,.7,1.6),b.position.set(0,.48,-2.2*m),l.add(b);let B=Xt(1.1,.7,3.2,a.body);B.position.set(0,.05,.6),l.add(B);let W=Xt(.9,.3,1.6,a.panel);W.position.set(0,.45,.3),l.add(W);for(let O of[1,-1]){let V=si([.4,.8,2.9*g,1.6*p,3.1*g,1*p,.6,-1.2],.16,a.body,.05);V.scale.x=O,l.add(V);let Y=si([.8,.55,2.4*g,1.25*p,2.45*g,.95*p,.9,-.5],.06,a.panel,0);Y.scale.x=O,Y.position.y=.12,l.add(Y);let se=[.5*O,-.8],ae=[2.95*O*g,-1.6*p],re=ae[0]-se[0],ue=ae[1]-se[1],he=Xt(Math.hypot(re,ue),.05,.08,a.glow);he.position.set((se[0]+ae[0])/2,.14,(se[1]+ae[1])/2),he.rotation.y=-Math.atan2(ue,re),l.add(he);let Re=xi(.34,.4,1.8,14,a.body2);Re.rotation.x=Math.PI/2,Re.position.set(O*1.25,-.3,.9),l.add(Re);let ee=si([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);ee.rotation.set(0,Math.PI/2,O*.25),ee.position.set(O*.3,.4,1.6),l.add(ee);let de=Xt(.06,.1,.35,a.glow);de.position.set(O*.45,1.05,2.3),l.add(de)}let j=xi(.02,.02,1.6,5,a.body2);j.rotation.x=Math.PI/2.4,j.position.set(.6,.5,1.8),l.add(j)}else{let E=si([0,2.8*m,.7*x,2.4*m,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*m],.5,a.body,.03);E.position.y=-.25,l.add(E);let b=Xt(1.9,.54,.32,a.body2);b.position.set(0,.02,-.9),b.rotation.y=.35,l.add(b);for(let B=0;B<4;B++){let W=Xt(.32,.03,.5,a.dark);W.position.set(B%2?.2:-.2,.27,.35+Math.floor(B/2)*.58),l.add(W)}for(let B of[1,-1]){let W=xi(.42,.42,1.6,6,a.body);W.rotation.x=Math.PI/2,W.rotation.y=Math.PI/6,W.position.set(B*1.25,.25,.6),l.add(W);let j=xi(.44,.44,.22,6,a.body2);j.rotation.x=Math.PI/2,j.position.set(B*1.25,.25,.25),l.add(j);let O=si([.4,-.2,2.3*g,-1*p,2.3*g,-2.1*p,.6,-1.7],.12,a.body,0);O.scale.x=B,O.position.y=-.15,l.add(O);let V=Xt(1.8*g,.05,.1,a.body2);V.position.set(B*1.4*g,-.17,-1.45*p+1.1),V.rotation.y=B*-.45,l.add(V);let Y=Xt(.14,.14,1.4,a.body);Y.position.set(B*2.15*g,-.08,-.2),l.add(Y)}}let _=u===2?a.glow:a.body2,y=[.06,.1,.045,.08][u],M=[1,1,1.5,.9][u];for(let E of[1,-1]){let b=E*[1.6,1.2,1.55,2.15][e]*g,B=e===0?-.9:e===3?-.95:-1,W=xi(y,y*1.2,M,8,_);if(W.rotation.x=Math.PI/2,W.position.set(b,0,B),l.add(W),u===3){let j=new G(new nt(.16,10,8),a.glow);j.position.set(b,0,B-M/2-.1),l.add(j)}}let C=[2,3,4,2][c],w=r!=null?r:a.glowHex,P=c===3;for(let E=0;E<C;E++){let b=C===2?E?.55:-.55:C===3?(E-1)*.6:(E-1.5)*.45,B=[2.4,2.45,2.1,2.3][e],W=xi(P?.3:.2,P?.3:.22,.3,12,a.body2);W.rotation.x=Math.PI/2,W.position.set(b,0,B),l.add(W);let j=xi(P?.24:.15,P?.24:.15,.05,12,new Ye({color:je(P?6737151:w,2),toneMapped:!1}));j.rotation.x=Math.PI/2,j.position.set(b,0,B+.16),l.add(j);let O=Lt(P?6737151:w,P?1.2:.9,.4);O.position.set(b,0,B+.45),l.add(O),d.push(O)}if(n===1)for(let E of[1,-1]){let b=Xt(.2,.2,3,a.body2);b.position.set(E*1.75,.05,.7),l.add(b);let B=si([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);B.rotation.set(0,Math.PI/2,E*-.2),B.position.set(E*1.75,.2,2.2),l.add(B);let W=Xt(.05,.5,.05,a.glow);W.position.set(E*1.85,.7,1.9),l.add(W);let j=si([0,.45,.85,0,.7,-.25,0,-.1],.06,a.body,0);j.scale.x=E,j.position.set(E*.55,.05,-1.9),l.add(j);let O=xi(.06,.07,2.4,8,a.body2);O.rotation.x=Math.PI/2,O.position.set(E*.9,-.15,-1.9),l.add(O);let V=Xt(.08,.08,.12,a.glow);V.position.set(E*.9,-.15,-3.15),l.add(V)}else if(n===2){let E=new G(new Jn(.2,2.4,10),a.body2);E.rotation.x=-Math.PI/2,E.position.set(0,.1,-3.3),l.add(E);let b=Xt(.06,.06,.5,a.glow);b.position.set(0,.15,-2.6),l.add(b);for(let j of[1,-1]){let O=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let Y=0;Y<3;Y++){let se=O[Y],ae=O[Y+1],re=(ae[0]-se[0])*j,ue=ae[1]-se[1],he=Xt(Math.hypot(re,ue),.06,.09,a.glow);he.position.set((se[0]+ae[0])/2*j,.32,(se[1]+ae[1])/2),he.rotation.y=-Math.atan2(ue,re),l.add(he)}let V=si([0,0,.9,-.8,.2,-.8],.08,a.body,0);V.scale.x=j,V.position.set(j*.35,.05,2),l.add(V)}let B=new G(new Gt(.62,.1,8,28),a.body2);B.position.set(0,.1,2.35),l.add(B);let W=new G(new Gt(.62,.035,6,28),a.glow);W.position.set(0,.1,2.42),l.add(W)}else if(n===3){let E=new G(new Gt(2.55,.09,8,48),a.body2);E.rotation.x=Math.PI/2,E.position.y=.05,l.add(E);let b=new G(new Gt(2.55,.035,6,48),a.glow);b.rotation.x=Math.PI/2,b.position.y=.14,l.add(b);for(let B=0;B<4;B++){let W=B*Math.PI/2+Math.PI/4,j=new G(new nt(.2,10,8),a.glow);j.position.set(Math.cos(W)*2.55,.1,Math.sin(W)*2.55),l.add(j)}for(let B of[1,-1]){let W=Xt(.3,.55,2.2,a.body);W.position.set(B*1.85,.05,.1),l.add(W);let j=Xt(.05,.06,1.8,a.glow);j.position.set(B*2.02,.2,.1),l.add(j)}}else if(n===4){let E=Xt(.8,.55,1.3,a.body2);E.position.set(0,.6,.8),l.add(E);let b=Xt(.62,.12,.05,a.glow);b.position.set(0,.72,.14),l.add(b);let B=si([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);B.rotation.set(0,Math.PI/2,0),B.position.set(-.04,.85,1.6),l.add(B);for(let W of[1,-1]){let j=xi(.28,.32,.25,12,a.body2);j.position.set(W*1.35,.42,-.3),l.add(j);for(let V of[-.09,.09]){let Y=xi(.045,.05,1.1,6,a.body);Y.rotation.x=Math.PI/2,Y.position.set(W*1.35+V,.5,-.85),l.add(Y)}let O=Xt(.16,.16,3.4,a.body2);O.position.set(W*.75,-.25,.2),l.add(O)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let k=new G(new nt(2.6,32,16),new rn({uniforms:{c:{value:new ke(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Gn,depthWrite:!1}));return k.scale.set(.85,.5,.95),o.add(k),o.userData={flames:d,shield:k,body:l},o}var js=5,Na=6,Go=7,Ss=new URLSearchParams(location.search).get("mode")||"3d",xc=0,Uo=0,Tf=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n+1),_i=0,qs=0,wa=0,cf=0,wf="",Cc=0,Ui=null,dm="",jn=null,Xn=null,Or=0,Oo=null,pE=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function vr(n){wf=n,Cc=2.4}var gs=!1,La=!1;function mE(){for(let n of[fe,_n,Ei])for(let e of n)e.mesh=null,e.ringM=null;un&&Co()}function Af(){xe=Pn,mE(),Yc=Me.p.up}function Rf(n){Sf(),wa=0,Oo=null,Xn=null,(!(gs||La)||n==="3d")&&(gs=!1,zo()),n==="hangar"?(xe=js,qs=Me.p.shipSel):n==="artifact"?(xe=Na,Or=0):n==="rank"?xe=Go:n==="3dfree"?gs&&L&&Ti?(gs=!1,Af()):(gs=!1,zo(),xe=On,_r(-1)):xe=On}window.__openMode=n=>{Ss=n||"3d",Rf(Ss)};function Cf(){if(La){La=!1,Af();return}Ss!=="3d"?Pc(gs):xe=On}function gE(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=N/e.length;e.forEach((i,r)=>{let s=Ia.find(o=>o[0]===i),a=t*r+t/2;ie(s[3],a-v*4.2,n,v*3.4,s[2]),ie(dn(ji(i)),a+v*.8,n,v*2.9,"#fff","center")})}function Pf(){U.strokeStyle="#fff",U.lineWidth=2.5*Yt,U.beginPath(),U.moveTo(v*9,v*5),U.lineTo(v*5,v*9),U.lineTo(v*9,v*13),U.stroke(),Cn.push({id:"hback",x:0,y:0,w:v*16,h:v*18})}function bs(n,e,t,i,r,s){U.save(),U.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,U.strokeStyle=r||"rgba(120,160,255,.35)",U.lineWidth=1.5*Yt,U.beginPath(),U.roundRect(n,e,t,i,v*2.5),U.fill(),U.stroke(),U.restore()}function Gi(n,e,t,i,r,s,a,o){U.save(),U.globalAlpha=o?.4:1,U.strokeStyle=s,U.lineWidth=2*Yt,U.fillStyle="rgba(10,14,30,.85)",U.beginPath(),U.roundRect(e-i/2,t-r/2,i,r,r/2),U.fill(),U.stroke(),U.restore(),ie(te(n),e,t+1,Math.min(v*3.6,r*.42),o?"#889":"#fff"),o||Cn.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var yE=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function xE(n){Pf(),ie(te("TALLER"),N/2,v*9,v*6,F.org),gE(v*17),pE.forEach((t,i)=>{let r=N*(.18+i%3*.32),s=me*.43+Math.floor(i/3)*v*9;Gi(t,r,s,N*.29,v*7.2,i===_i?F.org:"rgba(150,170,220,.5)","tab"+i),i===_i&&(U.fillStyle=F.org,U.fillRect(r-N*.1,s+v*3.4,N*.2,v*.5))});let e=me*.43+v*19;if(_i===0?vE(e):_i===1?_E(e):_i===2?ME(e):_i===3?EE(e):_i===4?SE(e):bE(e),Uo>0&&(Uo-=n),Cc>0){Cc-=n;let t=Math.min(1,Cc*2);bs(N*.08,me*.36-v*5,N*.84,v*9,F.yel,.9*t),ie(wf,N/2,me*.36,v*3.2,F.yel,"center","bold",t)}}function vE(n){let e=qs,t=bn[e],i=Me.p.ships[e],r=ko(e),s=_s(Me.p.xp).lv;ie("\u25C0",v*8,me*.25,v*7,"#fff"),Cn.push({id:"sprev",x:0,y:me*.16,w:v*16,h:me*.18}),ie("\u25B6",N-v*8,me*.25,v*7,"#fff"),Cn.push({id:"snext",x:N-v*16,y:me*.16,w:v*16,h:me*.18}),ie(te(t.name),N/2,v*24,v*5,"#fff"),ie(_e("Nivel {0} / 50",i.lv)+"  "+yE(r.stars),N/2,v*29.5,v*3.4,F.yel),bs(N*.06,me*.37-v*3,N*.88,v*6,null,.6),ie(te("Forma")+": "+te(rf[r.tier])+" \xB7 "+te(t.desc),N/2,me*.37,v*2.7,"#fff","center","normal",1,N*.84);let a=[2600,2100,520,3800],o=n;if(bs(N*.04,o-v*4,N*.92,v*5.4*4+v*2.4,null,.72),Nm.forEach((h,f)=>{ie(te(h),N*.08,o,v*3,"#fff","left","bold",1,N*.25),U.fillStyle="rgba(255,255,255,.1)",U.fillRect(N*.34,o-v*1,N*.42,v*2),U.fillStyle=[F.red,F.cyan,F.grn,F.org][f],U.fillRect(N*.34,o-v*1,N*.42*ze(r.v[f]/a[f],0,1),v*2),ie(dn(r.v[f]),N*.92,o,v*3.2,"#fff","right"),o+=v*5.4}),o+=v*2,!i.own){let h=s>=t.rank;ie(_e("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,te(Mf[Math.min(10,Math.floor(t.rank/10))]),t.plans),N/2,o,v*2.8,h?F.grn:F.red,"center","bold",1,N*.9),Gi("DESBLOQUEAR",N/2,o+v*9,N*.6,v*9,F.grn,"sunlock",!h||ji("plan")<t.plans);return}let l=bf(e);l?(ie(te("Coste de mejora")+": "+iE(l.cost),N/2,o,v*2.8,of(l.cost)?"#fff":F.red,"center","bold",1,N*.9),Gi(l.evolve?"EVOLUCIONAR":"MEJORAR",N*.3,o+v*9,N*.4,v*9,l.evolve?F.pur:F.org,"sup",!of(l.cost))):ie(te("\xA1Nivel m\xE1ximo!"),N*.3,o+v*9,v*3.4,F.yel),l&&l.evolve&&ie(_e("Evoluciona a {0}",te(rf[i.evo+1])),N/2,o+v*4.2,v*2.6,F.pur,"center","normal"),Gi(Me.p.shipSel===e?"EN USO":"USAR",N*.73,o+v*9,N*.36,v*9,F.cyan,"suse",Me.p.shipSel===e)}function _E(n){let e=Me.p.shipSel,t=Me.p.ships[e];ie(te(bn[e].name),N/2,v*24,v*5,"#fff"),ie(te("Piezas de la nave que est\xE1s usando"),N/2,v*29.5,v*2.8,F.gry,"center","normal",1,N*.94);let i=n;Ef.forEach((r,s)=>{let a=t.parts[s],o=ys[s][a];bs(N*.05,i-v*4.5,N*.9,v*11),ie(te(r),N/2,i-v*2.2,v*2.5,F.cyan,"center","bold",1,N*.55),ie(te(o.n),N/2,i+v*1.2,v*3.6,"#fff","center","bold",1,N*.55);let l=o.m?o.m.map((h,f)=>h?`+${Math.round(h*100)}% ${te(Nm[f])}`:"").filter(Boolean).join(" \xB7 "):te("Sin bonificaci\xF3n");ie(l,N/2,i+v*4.3,v*2.4,F.grn,"center","normal",1,N*.58),ie("\u25C0",N*.12,i+v*1,v*5,"#fff"),Cn.push({id:"pp"+s,x:N*.05,y:i-v*4.5,w:N*.2,h:v*10.5}),ie("\u25B6",N*.88,i+v*1,v*5,"#fff"),Cn.push({id:"pn"+s,x:N*.75,y:i-v*4.5,w:N*.2,h:v*10.5}),i+=v*12.5}),ie(te("Las piezas se desbloquean con tu rango o en c\xE1psulas."),N/2,i,v*2.6,F.gry,"center","normal",1,N*.9)}function ME(n){ie(te("TECNOLOG\xCDAS"),N/2,v*24,v*4.6,"#fff"),ie(te("Mejoras generales para todas las naves"),N/2,v*29.5,v*2.8,F.gry,"center","normal",1,N*.94),U.save(),U.beginPath(),U.rect(0,n-v*5,N,me-n+v*5),U.clip();let e=v*12.5,t=Math.max(0,af.length*e-(me-n));wa=ze(wa,0,t),af.forEach((i,r)=>{let s=n+r*e-wa;if(s<n-e||s>me+e)return;let a=Me.p.up[r]|0,o=Um[r];bs(N*.04,s-v*4.8,N*.92,v*11),ie(te(i),N*.08,s-v*1.4,v*3.1,"#fff","left","bold",1,N*.48),ie(te(KM[r]),N*.08,s+v*3,v*2.3,F.gry,"left","normal",1,N*.62);for(let l=0;l<o;l++)U.fillStyle=l<a?F.org:"rgba(255,255,255,.15)",U.fillRect(N*.58+l*v*3,s-v*2.8,v*2.3,v*1.4);if(a<o){let l=Om(r,a)*10;Gi(dn(l)+" \u25C6",N*.82,s+v*.5,N*.22,v*7,F.yel,"up"+r,ji("cr")<l)}else ie(te("M\xC1X"),N*.82,s+v*.5,v*3,F.grn)}),U.restore()}function EE(n){ie(te("PINTURA Y ESTELA"),N/2,v*24,v*4.6,"#fff"),ie(te("Gratis: personaliza tu nave como quieras"),N/2,v*29.5,v*2.8,F.gry,"center","normal",1,N*.94);let e=n;ie(te("PINTURA"),N*.08,e,v*3,F.gry,"left","normal"),e+=v*7,Bo.forEach((t,i)=>{let r=N*(.12+i%5*.19),s=e+Math.floor(i/5)*v*13;U.beginPath(),U.arc(r,s,v*4.2,0,7),U.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),U.fill(),U.strokeStyle="rgba(255,255,255,.45)",U.lineWidth=1.5*Yt,U.stroke(),Me.p.paint===i&&(U.strokeStyle=F.yel,U.lineWidth=3*Yt,U.stroke()),ie(te(t[0]),r,s+v*6.3,v*2.3,"#fff","center","normal",1,N*.18),Cn.push({id:"paint"+i,x:r-v*5,y:s-v*5,w:v*10,h:v*12})}),e+=v*30,ie(te("ESTELA DE LOS MOTORES"),N*.08,e,v*3,F.gry,"left","normal"),e+=v*7,qc.forEach((t,i)=>{let r=N*(.12+i*.19);U.beginPath(),U.arc(r,e,v*4.2,0,7),U.fillStyle="#"+t[1].toString(16).padStart(6,"0"),U.fill(),Me.p.trail===i&&(U.strokeStyle="#fff",U.lineWidth=3*Yt,U.stroke()),ie(te(t[0]),r,e+v*6.3,v*2.3,"#fff","center","normal",1,N*.18),Cn.push({id:"trail"+i,x:r-v*5,y:e-v*5,w:v*10,h:v*12})})}function SE(n){ie(te("C\xC1PSULAS ESPACIALES"),N/2,v*24,v*4.6,"#fff"),ie(_e("Tienes {0}",ji("caps")),N/2,v*29.5,v*3.2,F.org);let e=n,t=Po(te("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),N*.84,v*2.8);bs(N*.05,e-v*3.5,N*.9,t.length*v*4.2+v*2.6,null,.72),t.forEach(i=>{ie(i,N/2,e,v*2.8,"#fff","center","normal"),e+=v*4.2}),Gi("ABRIR C\xC1PSULA",N/2,e+v*8,N*.62,v*10,F.org,"capopen",ji("caps")<1),Oo&&(e+=v*22,bs(N*.1,e-v*6,N*.8,v*12,F.yel),ie(Oo,N/2,e,v*3.6,F.yel))}function bE(n){ie(te("TIENDA DE CRISTALES"),N/2,v*24,v*4.6,"#fff"),ie(te("Todo se puede ganar jugando: los cristales solo aceleran"),N/2,v*29.5,v*2.6,F.gry,"center","normal",1,N*.94);let e=n;zm.forEach((t,i)=>{let r=Ia.find(s=>s[0]===t.give[0]);bs(N*.05,e-v*4.2,N*.9,v*8.4),ie(`${r[3]} ${dn(t.give[1])} ${te(r[1])}`,N*.09,e,v*2.9,r[2],"left","bold",1,N*.6),Gi(`${t.c} \u25C7`,N*.82,e,N*.2,v*6.4,"#7FFFF0","shop"+i,ji("crys")<t.c),e+=v*9.6}),e+=v*3,ie(te("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),N/2,e,v*2.6,F.yel,"center","bold",1,N*.9),e+=v*6,eE.forEach(t=>{ie(`\u25C7 ${t[1]} \xB7 ${te(t[0])}`,N*.09,e,v*2.7,"#7FFFF0","left","normal",1,N*.62),ie(te(t[2]),N*.91,e,v*2.7,F.gry,"right","normal"),e+=v*5}),ie(Me.p.pass3?te("PASE GAL\xC1CTICO: activo"):`\u2605 ${te("Pase Gal\xE1ctico: niveles 3D 11-100")}`,N*.09,e,v*2.7,F.mag,"left","bold",1,N*.62),Me.p.pass3||ie(gf,N*.91,e,v*2.7,F.gry,"right","normal")}function TE(n){let e=qs;if(n==="hback")Tn(),Cf();else if(n.startsWith("tab"))_i=+n.slice(3),wa=0,Oo=null;else if(n==="sprev")qs=(qs+bn.length-1)%bn.length;else if(n==="snext")qs=(qs+1)%bn.length;else if(n==="sup"){let t=bf(e).evolve;sE(e)&&(vr(t?_e("\xA1{0} evoluciona a {1}!",bn[e].name,te(rf[Me.p.ships[e].evo])):_e("{0} sube al nivel {1}",bn[e].name,Me.p.ships[e].lv)),Qn(.1))}else if(n==="sunlock")rE(e)&&vr(_e("\xA1{0} desbloqueada!",bn[e].name));else if(n==="suse")Me.p.shipSel=e,Tn(),vr(_e("Pilotas la {0}",bn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=Me.p.ships[Me.p.shipSel],r=ys[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!lf(t,s));o++);s===i.parts[t]?vr(te("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,Tn());let a=ys[t].map((o,l)=>l).filter(o=>!lf(t,o));if(a.length&&s===i.parts[t]){let o=ys[t][a[0]];vr(_e("Siguiente: {0} (rango {1})",te(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=Om(t,Me.p.up[t]|0);Me.p.scrap>=i&&Me.p.up[t]<Um[t]&&(Me.p.scrap-=i,Me.p.up[t]++,Ur(10),Tn(),vr(_e("{0} nivel {1}",te(af[t]),Me.p.up[t])))}else if(n.startsWith("paint"))Me.p.paint=+n.slice(5),Tn();else if(n.startsWith("trail"))Me.p.trail=+n.slice(5),Tn();else if(n==="capopen"){let t=cE();t&&(Oo=t.part?_e("\xA1Pieza nueva: {0} ({1})!",te(ys[t.part[0]][t.part[1]].n),te(Ef[t.part[0]])):`+${dn(t.n)} ${te(Ia.find(i=>i[0]===t.k)[1])}`,Qn(.08))}else if(n.startsWith("shop")){let t=zm[+n.slice(4)];Ho({crys:t.c})&&(Bi(t.give[0],t.give[1]),Tn(),vr(`+${dn(t.give[1])} ${te(Ia.find(i=>i[0]===t.give[0])[1])}`))}}function wE(n){Or+=n,Pf(),ie(te("ARTEFACTO ALIEN\xCDGENA"),N/2,v*10,v*5,"#C8F7FF");let e=No();if(Xn){let t=kc[Xn.rar];U.save(),U.shadowColor=t,U.shadowBlur=v*4,ie(te(cm[Xn.rar]),N/2,v*18,v*7,t),U.restore(),Xn.n>1&&ie(_e("{0} artefactos abiertos \xB7 mejor rareza",Xn.n),N/2,v*25,v*2.8,F.gry,"center","normal");let i=me*.6;for(let r in Xn.got){let s=Ia.find(a=>a[0]===r);ie(`${s[3]} +${dn(Xn.got[r])} ${te(s[1])}`,N/2,i,v*3.3,s[2]),i+=v*5.2}typeof Me.p.cores=="number"&&(ie(_e("+{0} carga de energ\xEDa",Xn.n||1),N/2,i,v*3,F.cyan),i+=v*5.2)}else{if(ie(e?e>1?_e("\xD7{0} \xB7 se abren todos a la vez",e):te("Listo para abrir"):te("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),N/2,v*17,v*3,e?F.grn:F.gry,"center","normal"),e>1&&(U.save(),U.fillStyle=F.red,U.beginPath(),U.arc(N*.66,me*.24,v*5,0,7),U.fill(),U.restore(),ie("\xD7"+e,N*.66,me*.24,v*4,"#fff")),e){let s=.6+.4*Math.sin(Or*5);ie(te(e>1?"Toca el artefacto para abrirlos":"Toca el artefacto para abrirlo"),N/2,me*.55,v*3.4,"#fff","center","bold",s),Cn.push({id:"artopen",x:N*.15,y:me*.2,w:N*.7,h:me*.4})}let t=Hm(_s(Me.p.xp).lv,Me.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=me*.7;ie(te("PROBABILIDADES SEG\xDAN TU RANGO"),N/2,r,v*2.6,F.gry),r+=v*5,cm.forEach((s,a)=>{let o=N*(.1+a%3*.3)+N*.05,l=r+Math.floor(a/3)*v*6;ie(`${te(s)} ${(t[a]/i*100).toFixed(1)}%`,o+N*.04,l,v*2.5,kc[a])})}Gi("VOLVER",N/2,me-v*11,N*.6,v*10,F.pur,"hback")}function AE(n){if(n==="hback")Cf();else if(n==="artopen"){let e=lE();if(e){Xn=e,Or=0;for(let t=0;t<70;t++)ci.push({x:0,y:-10.8,z:-2,vx:R(-12,12),vy:R(-12,12),vz:R(-12,12),t:0,life:R(.6,1.4),col:kc[e.rar]});Qn(.2),bt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(Xn=null,Or=0)}function RE(){Pf();let n=_s(Me.p.xp);ie(te("RANGO GAL\xC1CTICO"),N/2,v*10,v*6,F.yel),ie(te(n.name),N/2,v*21,v*8,"#fff"),ie(_e("Nivel {0}",n.lv),N/2,v*29,v*4.8,F.cyan),U.fillStyle="rgba(255,255,255,.12)",U.fillRect(N*.1,v*33.5,N*.8,v*2.6),U.fillStyle=F.cyan,U.fillRect(N*.1,v*33.5,N*.8*(n.need?n.into/n.need:1),v*2.6),ie(n.need?_e("{0} / {1} EXP",dn(n.into),dn(n.need)):te("\xA1Rango m\xE1ximo!"),N/2,v*40,v*3.4,"#fff","center","normal");let e=v*47,t=me-v*35,i=ze((t-e-v*30)/11,v*4,v*6.2),r=Math.min(v*4,i*.7);bs(N*.05,e-i*.7,N*.9,i*11+i*.4,null,.55);let s=e;Mf.forEach((o,l)=>{let h=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=h&&n.lv<=f;ie(l===10?"100":`${h}-${f}`,N*.1,s,r,c?F.yel:F.gry,"left",c?"bold":"normal"),ie(te(o),N*.36,s,r*1.05,c?F.yel:"#dde","left",c?"bold":"normal",1,N*.56),s+=i}),s+=i*.6,ie(te("PR\xD3XIMOS DESBLOQUEOS"),N/2,s,v*3.6,F.grn),s+=v*6;let a=[];bn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,_e("Nave {0}",te(o.name))])}),ys.forEach((o,l)=>o.forEach(h=>{h.rank>n.lv&&a.push([h.rank,_e("{0}: {1}",te(Ef[l]),te(h.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,4).forEach(o=>{ie(`${te("Rango")} ${o[0]} \xB7 ${o[1]}`,N/2,s,v*3.4,"#fff","center","normal",1,N*.9),s+=v*5.2}),Po(te("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),N*.88,v*3).forEach((o,l)=>ie(o,N/2,me-v*31+l*v*4.2,v*3,F.gry,"center","normal")),Gi("VOLVER",N/2,me-v*11,N*.6,v*10,F.pur,"hback")}function CE(){let n=new lt,e=new G(new $n(1.4,0),new Di({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new G(new Li(.8,0),new Ye({color:je(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new G(new Gt(2.1+a*.45,.05,8,80),new Ye({color:je(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=Lt(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new G(new ec(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function PE(n){if(xe===js&&_i<=1){let t=_i===1?Me.p.shipSel:qs,i=Me.p.ships[t],r=ko(t),s=[t,r.tier,i.parts.join(""),Me.p.paint,Me.p.trail].join("|");s!==dm&&(Ui&&St.remove(Ui),Ui=km(t,r.tier,i.parts,Bo[Me.p.paint][1],qc[Me.p.trail][1]),dm=s,St.add(Ui)),Ui.visible=!0,cf+=n*.5,Ui.position.set(0,11.6,6),Ui.rotation.set(.45,cf,0),Ui.scale.setScalar(1.05),i.own||Ui.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else Ui&&(Ui.visible=!1);if(xe===Na){jn||(jn=CE(),St.add(jn)),jn.visible=!Xn||Or<.25;let t=Xn?kc[Xn.rar]:"#66aaff",i=new ke(t);jn.position.set(0,10.8,2),jn.rotation.y+=n*(No()?.9:.3);let r=No()?1+Math.sin(ne*4)*.06:1;jn.scale.setScalar(r*(Xn?1+Or*4:1)),jn.userData.core.material.emissive.copy(i),jn.userData.inner.material.color.copy(i).multiplyScalar(2.5),jn.userData.halo.material.color.copy(i).multiplyScalar(2),jn.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),jn.userData.shards.forEach((s,a)=>{let o=ne*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(ne*2,ne*3,0)})}else jn&&(jn.visible=!1)}var IE={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch(Ss==="3dfree"?"musica-3d-libre.mp3":"musica-3d-aventura.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function Pc(n){if(Tn(),Zn)try{Zn.close()}catch{}else if(_f)try{parent.postMessage({h3d:"close",keep:!!n},"*")}catch{}else location.href="index.html"}function LE(){Tn(),xe===Pn&&(La=!0),Rf("hangar")}Sf();var Yc=Me.p.up,ct=n=>Yc[n]|0;window.__h3dState=()=>xe;window.__h3dRefresh=()=>{Sf(),Yc=Me.p.up,typeof Co=="function"&&Co()};window.__h3dKeep=()=>gs;window.__h3dBack=()=>xe===Rt?(xe=Pn,!0):xe===Pn||xe===Da||xe===Fo?Ss==="3dfree"?(xe===Pn&&(gs=!0),Tn(),!1):(xe=On,zo(),!0):xe===js||xe===Na||xe===Go?(Tn(),La?(La=!1,Af(),!0):Ss!=="3d"?!1:(xe=On,!0)):!1;var Qi=document.getElementById("c"),U=Qi.getContext("2d"),N=0,me=0,v=1,Yt=1;function hf(){Yt=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[Qi,Lc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",N=Qi.width=Math.round(i*Yt),me=Qi.height=Math.round(t*Yt),v=N/100,pf()}window.addEventListener("resize",hf);function DE(){for(let e of Rn){let t=yo(e.x,e.y,e.z);if(!t)continue;let i=Math.max(v*3.5,(e.r||8)*t[2]*1.15);U.strokeStyle=F.cyan,U.lineWidth=2.5*Yt,U.save(),U.translate(t[0],t[1]),U.rotate(ne*3),U.beginPath();for(let r=0;r<4;r++)U.rotate(Math.PI/2),U.moveTo(i,i*.45),U.lineTo(i,i),U.lineTo(i*.45,i);U.stroke(),U.restore()}if(ui){let e=yo(I.x,I.y,I.zs+30);e&&(U.strokeStyle=F.cyan,U.globalAlpha=.7,U.lineWidth=1.5*Yt,U.beginPath(),U.arc(e[0],e[1],v*(11+Math.sin(ne*10)*2),0,7),U.stroke(),U.globalAlpha=1,ie(`${Rn.length}/8`,e[0],e[1]-v*15,v*3.6,F.cyan))}for(let e of Rr){let t=yo(e.x,e.y-e.t*3,e.z);t&&(U.save(),U.shadowColor=e.col,U.shadowBlur=v*2,ie(e.s,t[0],t[1],v*4.4,e.col,"center","bold",1-e.t/1.1),U.restore())}if(Se&&Se.phase===2){for(let e of fe)if(e.type==="core"){let t=yo(e.x,e.y,e.z),i=yo(Se.x,Se.y,Se.z);t&&i&&(U.strokeStyle=F.yel,U.globalAlpha=.45,U.lineWidth=2*Yt,U.beginPath(),U.moveTo(t[0],t[1]),U.lineTo(i[0],i[1]),U.stroke(),U.globalAlpha=1)}}let n=U.createRadialGradient(N/2,me/2,me*.3,N/2,me/2,me*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),U.fillStyle=n,U.fillRect(0,0,N,me),Pa>0&&(U.globalAlpha=Pa*1.4,U.fillStyle=F.red,U.fillRect(0,0,N,me),U.globalAlpha=1)}function zo(){fe=[],_n=[],Ei=[],ci=[],Rr=[],Rn=[],ui=!1,Se=null}var uf=performance.now(),Xu=0,vc=0;function NE(n){if(cM(n),U.clearRect(0,0,N,me),Cn.length=0,xe===On){WM();return}if(xe===js){xE(n);return}if(xe===Na){wE(n);return}if(xe===Go){RE();return}DE(),(xe===Rt||xe===Pn)&&VM(),xe===Fo&&XM(),xe===Da&&qM(),xe===Pn&&YM()}function Gm(n){let e=(n-uf)/1e3,t=Math.min(.05,e);uf=n,xe===Rt&&(Xu+=e,vc++,vc>=90&&(vc/Xu<38&&vo>.6&&(vo=Math.max(.6,vo-.2),pf(),vo<=.6&&(Dc.enabled=!1)),Xu=0,vc=0));try{xe!==Pn&&!window.__frz&&(xe===Da&&(Sm+=t),SM(t)),NE(xe===Pn?0:t)}catch(i){console.error(i)}requestAnimationFrame(Gm)}function UE(){hf(),U.fillStyle="#05081A",U.fillRect(0,0,N,me),ie(te("Cargando\u2026"),N/2,me/2,v*4.5,F.cyan),setTimeout(()=>{try{rM()}catch(n){console.error(n),U.fillStyle="#05081A",U.fillRect(0,0,N,me),Po(te("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),N*.8,v*4).forEach((t,i)=>ie(t,N/2,me/2+i*v*6,v*4,F.red));return}hf(),Rf(Ss),uf=performance.now(),requestAnimationFrame(Gm)},30)}UE();var Wn=null,pm=0,Gc=null,li=null,If=()=>({x:N-v*7,y0:me*.42,y1:me*.86});function OE(n,e){let t=If();return xe===Rt&&n>N-v*15&&e>t.y0-v*6&&e<t.y1+v*6}function Vm(n){let e=If(),t=ze((e.y1-n)/(e.y1-e.y0),0,1);I.tz=Pr+t*(wo-Pr)}var zE=()=>J*2.6/N;function Ic(n){let e=Qi.getBoundingClientRect();return[(n.clientX-e.left)*Yt,(n.clientY-e.top)*Yt]}function FE(n,e){for(let t=Cn.length-1;t>=0;t--){let i=Cn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function Wm(n){if(bt(660,.06,"square",.04),xe===js){TE(n);return}if(xe===Na){AE(n);return}if(xe===Go){n==="hback"&&Cf();return}if(n==="secprev"){zi--;return}if(n==="secnext"){zi++;return}if(n&&n.startsWith("lv"))_r(+n.slice(2));else if(n==="back")Pc();else if(n==="taller")LE();else if(n==="comfort")wr=!wr,Vi.set("h3d_comfort",wr);else if(n==="next")Wc(Qt+1)&&_r(Qt+1);else if(n==="freeagain")_r(-1);else if(n==="gosector")xe=On,zo(),xc=0,zi=Math.floor((Qt+1)/5);else if(n==="tabadv")xc=0;else if(n==="tabfree")xc=1;else if(n==="playfree")_r(-1);else if(n==="buysec")dM(Dr(zi*5))?(wf="",bt(880,.2,"square",.06,1320)):bt(140,.2,"sawtooth",.05);else if(n==="pass3")Uo=3;else if(n==="retry")_r(Qt);else if(n==="menu"){if(Ss==="3dfree"){xe===Pn?(gs=!0,Pc(!0)):Pc();return}xe=On,zo(),Ti||(zi=Math.floor(Qt/5)),xc=Ti?1:0}else n==="resume"&&(xe=Rt)}function Lf(){if(Rn.length){let n=Rn.length;n>=2&&kt(_e("\xA1FIJADOS x{0}!",n),I.x,I.y-3,0,F.cyan);for(let e of Rn)_n.push({x:I.x,y:I.y,z:I.zs+1,vx:R(-20,20),vy:R(-25,-5),vz:30,target:e,mult:n});bt(500,.25,"sawtooth",.05,1600)}Rn=[],ui=!1}function ff(){I.rollCd>0||xe!==Rt||(I.roll=.6,I.rollCd=2.5*(1-.2*ct(5)),kt(te("\xA1TONEL!"),I.x,I.y-2.5,0,F.wht),bt(400,.3,"sine",.05,1200))}Qi.addEventListener("pointerdown",n=>{mm(),!Zn&&!_f&&IE.start();let[e,t]=Ic(n);if(Qi.setPointerCapture(n.pointerId),xe===Rt&&Math.hypot(e-(N-v*7),t-v*7)<v*6){xe=Pn;return}if(xe===Rt&&Math.hypot(e-v*8,t-(me-v*9))<v*6){ff();return}if(xe===Rt&&bi>0&&Math.hypot(e-v*8,t-(me-v*21))<v*6){Tm();return}if(xe!==Rt){li={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(OE(e,t)){Gc=n.pointerId,Vm(t);return}let i=performance.now();i-pm<280&&ff(),pm=i,Wn={id:n.pointerId,x:e,y:t,sx:I.tx,sy:I.ty,still:0,lx:e,ly:t,t:i}});Qi.addEventListener("pointermove",n=>{if(li&&n.pointerId===li.id){let[r,s]=Ic(n),a=s-li.ly,o=r-li.lx;li.moved+=Math.abs(o)+Math.abs(a),xe===js&&_i===2&&(wa-=a),xe===js&&_i<=1&&li.y<me*.38&&(cf+=o*.01),li.lx=r,li.ly=s;return}if(Gc===n.pointerId&&xe===Rt){Vm(Ic(n)[1]);return}if(!Wn||n.pointerId!==Wn.id||xe!==Rt)return;let[e,t]=Ic(n),i=zE();I.tx=ze(I.tx+(e-Wn.lx)*i,-J,J),I.ty=ze(I.ty+(t-Wn.ly)*i*.9,Te,De),Math.hypot(e-Wn.lx,t-Wn.ly)>3*Yt&&(Wn.t=performance.now(),ui&&Lf()),Wn.lx=e,Wn.ly=t});var Xm=n=>{if(li&&n.pointerId===li.id){let e=li;if(li=null,e.moved<12*Yt){let t=FE(e.x,e.y);t&&Wm(t)}return}Gc===n.pointerId&&(Gc=null),Wn&&n.pointerId===Wn.id&&(Wn=null,ui&&Lf())};Qi.addEventListener("pointerup",Xm);Qi.addEventListener("pointercancel",Xm);setInterval(()=>{Wn&&xe===Rt&&!ui&&performance.now()-Wn.t>350&&(ui=!0,So=0,bt(900,.08,"sine",.04))},50);var Ki={};addEventListener("keydown",n=>{mm(),Ki[n.key.toLowerCase()]=!0,n.key==="Escape"&&(xe===Rt?xe=Pn:xe===Pn&&(xe=Rt)),n.key==="Shift"&&ff(),(n.key==="b"||n.key==="B")&&Tm(),n.key===" "&&xe===Rt&&!ui&&(ui=!0,So=0,n.preventDefault()),n.key==="Enter"&&xe===Da&&Wm(vi?"next":"retry")});addEventListener("keyup",n=>{Ki[n.key.toLowerCase()]=!1,n.key===" "&&ui&&Lf()});setInterval(()=>{if(xe!==Rt)return;let n=.32;(Ki.arrowleft||Ki.a)&&(I.tx=ze(I.tx-n,-J,J)),(Ki.arrowright||Ki.d)&&(I.tx=ze(I.tx+n,-J,J)),Ki.arrowup&&(I.ty=ze(I.ty-n*.8,Te,De)),Ki.arrowdown&&(I.ty=ze(I.ty+n*.8,Te,De)),Ki.w&&(I.tz=ze(I.tz+n,Pr,wo)),Ki.s&&(I.tz=ze(I.tz-n,Pr,wo))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&xe===Rt&&(xe=Pn)});window.__h3d={dbg:()=>({SUMUP:zc,DENS:fn,ARMOR:$s,counter:Ke,t:ne}),startLevel:_r,get state(){return xe},set t(n){ne=n},finish:(n,e)=>Un(n,e),objs:()=>fe,setShip:(n,e)=>{I.tx=n,I.ty=e},god:()=>{hi=99,Nr=99},boss:()=>Se,L:()=>L,freeze:n=>{window.__frz=n},tc:()=>ai,setScore:n=>{At=n}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
