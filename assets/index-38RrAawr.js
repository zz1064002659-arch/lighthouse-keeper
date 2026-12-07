(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,N=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,Fe=2400,Ie=2401,L=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Qe(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,Qe(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n){return(1-n)*e+n*t}function dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ft(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Qe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_t.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_t.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gt.copy(this).projectOnVector(e),this.sub(gt)}reflect(e){return this.sub(gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gt=new z,_t=new ht,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yt=new vt,bt=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xt=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function St(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wt(e.r),e.g=wt(e.g),e.b=wt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tt(e.r),e.g=Tt(e.g),e.b=Tt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:bt,fromXYZ:xt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:bt,fromXYZ:xt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var Ct=St();function wt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Et,Dt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Et===void 0&&(Et=qe(`canvas`)),Et.width=e.width,Et.height=e.height;let t=Et.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Et}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wt(t[e]/255)*255):t[e]=wt(t[e]);return{data:t,width:e.width,height:e.height}}return Qe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ot=0,kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ot++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(At(r[t].image)):e.push(At(r[t]))}else e=At(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function At(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Dt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qe(`Texture: Unable to serialize Texture.`),{})}var jt=0,Mt=new z,Nt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jt++}),this.uuid=st(),this.name=``,this.source=new kt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mt).x}get height(){return this.source.getSize(Mt).y}get depth(){return this.source.getSize(Mt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null,Nt.DEFAULT_MAPPING=300,Nt.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ft=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Nt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},It=class extends Ft{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lt=class extends Nt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rt=class extends Nt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Bt.setFromMatrixColumn(e,0).length(),i=1/Bt.setFromMatrixColumn(e,1).length(),a=1/Bt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ht,e,Ut)}lookAt(e,t,n){let r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Wt.crossVectors(n,Kt),Wt.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Wt.crossVectors(n,Kt)),Wt.normalize(),Gt.crossVectors(Kt,Wt),r[0]=Wt.x,r[4]=Gt.x,r[8]=Kt.x,r[1]=Wt.y,r[5]=Gt.y,r[9]=Kt.y,r[2]=Wt.z,r[6]=Gt.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Bt.set(r[0],r[1],r[2]).length(),o=Bt.set(r[4],r[5],r[6]).length(),s=Bt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Vt.copy(this);let c=1/a,l=1/o,u=1/s;return Vt.elements[0]*=c,Vt.elements[1]*=c,Vt.elements[2]*=c,Vt.elements[4]*=l,Vt.elements[5]*=l,Vt.elements[6]*=l,Vt.elements[8]*=u,Vt.elements[9]*=u,Vt.elements[10]*=u,t.setFromRotationMatrix(Vt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bt=new z,Vt=new zt,Ht=new z(0,0,0),Ut=new z(1,1,1),Wt=new z,Gt=new z,Kt=new z,qt=new zt,Jt=new ht,Yt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Qe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jt.setFromEuler(this),this.setFromQuaternion(Jt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER=`XYZ`;var Xt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Zt=0,Qt=new z,$t=new ht,en=new zt,tn=new z,nn=new z,rn=new z,an=new ht,on=new z(1,0,0),sn=new z(0,1,0),cn=new z(0,0,1),ln={type:`added`},un={type:`removed`},dn={type:`childadded`,child:null},fn={type:`childremoved`,child:null},pn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Yt,r=new ht,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new vt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $t.setFromAxisAngle(e,t),this.quaternion.multiply($t),this}rotateOnWorldAxis(e,t){return $t.setFromAxisAngle(e,t),this.quaternion.premultiply($t),this}rotateX(e){return this.rotateOnAxis(on,e)}rotateY(e){return this.rotateOnAxis(sn,e)}rotateZ(e){return this.rotateOnAxis(cn,e)}translateOnAxis(e,t){return Qt.copy(e).applyQuaternion(this.quaternion),this.position.add(Qt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(on,e)}translateY(e){return this.translateOnAxis(sn,e)}translateZ(e){return this.translateOnAxis(cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tn.copy(e):tn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(nn,tn,this.up):en.lookAt(tn,nn,this.up),this.quaternion.setFromRotationMatrix(en),r&&(en.extractRotation(r.matrixWorld),$t.setFromRotationMatrix(en),this.quaternion.premultiply($t.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(un),fn.child=e,this.dispatchEvent(fn),fn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),en.multiply(e.parent.matrixWorld)),e.applyMatrix4(en),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,e,rn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,an,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pn.DEFAULT_UP=new z(0,1,0),pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var B=class extends pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mn={type:`move`},hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new B,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new B,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new B,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new B;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_n={h:0,s:0,l:0},vn={h:0,s:0,l:0};function yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ct.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yn(i,r,e+1/3),this.g=yn(i,r,e),this.b=yn(i,r,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&Qe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Qe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Qe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=gn[e.toLowerCase()];return n===void 0?Qe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wt(e.r),this.g=wt(e.g),this.b=wt(e.b),this}copyLinearToSRGB(e){return this.r=Tt(e.r),this.g=Tt(e.g),this.b=Tt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Ct.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,i=bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Re){Ct.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(vn);let n=ut(_n.h,vn.h,t),r=ut(_n.s,vn.s,t),i=ut(_n.l,vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new V;V.NAMES=gn;var xn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Sn=class extends pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new z,wn=new z,Tn=new z,En=new z,Dn=new z,On=new z,kn=new z,An=new z,jn=new z,Mn=new z,Nn=new Pt,Pn=new Pt,Fn=new Pt,In=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cn.subVectors(r,t),wn.subVectors(n,t),Tn.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(wn),s=Cn.dot(Tn),c=wn.dot(wn),l=wn.dot(Tn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,En)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,En.x),s.addScaledVector(a,En.y),s.addScaledVector(o,En.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Nn.setScalar(0),Pn.setScalar(0),Fn.setScalar(0),Nn.fromBufferAttribute(e,t),Pn.fromBufferAttribute(e,n),Fn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nn,i.x),a.addScaledVector(Pn,i.y),a.addScaledVector(Fn,i.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),wn.subVectors(e,t),Cn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Cn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Dn.subVectors(r,n),On.subVectors(i,n),An.subVectors(e,n);let s=Dn.dot(An),c=On.dot(An);if(s<=0&&c<=0)return t.copy(n);jn.subVectors(e,r);let l=Dn.dot(jn),u=On.dot(jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Dn,a);Mn.subVectors(e,i);let f=Dn.dot(Mn),p=On.dot(Mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(On,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Dn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zn):zn.fromBufferAttribute(r,t),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Jn.subVectors(this.max,qn),Vn.subVectors(e.a,qn),Hn.subVectors(e.b,qn),Un.subVectors(e.c,qn),Wn.subVectors(Hn,Vn),Gn.subVectors(Un,Hn),Kn.subVectors(Vn,Un);let t=[0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0];return!Zn(t,Vn,Hn,Un,Jn)||(t=[1,0,0,0,1,0,0,0,1],!Zn(t,Vn,Hn,Un,Jn))?!1:(Yn.crossVectors(Wn,Gn),t=[Yn.x,Yn.y,Yn.z],Zn(t,Vn,Hn,Un,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,Bn=new Ln,Vn=new z,Hn=new z,Un=new z,Wn=new z,Gn=new z,Kn=new z,qn=new z,Jn=new z,Yn=new z,Xn=new z;function Zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xn.fromArray(e,a);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),s=t.dot(Xn),c=n.dot(Xn),l=r.dot(Xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qn=new z,$n=new R,er=0,tr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.array):Math.round(e*t)}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ir=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ar=new Ln,or=new z,sr=new z,cr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ar.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(sr)),this.expandByPoint(or.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lr=0,ur=new zt,dr=new pn,fr=new z,pr=new Ln,mr=new Ln,hr=new z,gr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?rr:nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,t,n){return ur.makeTranslation(e,t,n),this.applyMatrix4(ur),this}scale(e,t,n){return ur.makeScale(e,t,n),this.applyMatrix4(ur),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ir(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Qe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,pr.min),this.boundingBox.expandByPoint(hr),hr.addVectors(this.boundingBox.max,pr.max),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(pr.min),this.boundingBox.expandByPoint(pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(pr.min,mr.min),pr.expandByPoint(hr),hr.addVectors(pr.max,mr.max),pr.expandByPoint(hr)):(pr.expandByPoint(mr.min),pr.expandByPoint(mr.max))}pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hr.fromBufferAttribute(a,t),o&&(fr.fromBufferAttribute(e,t),hr.add(fr)),r=Math.max(r,n.distanceToSquared(hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hr.fromBufferAttribute(e,t),hr.normalize(),e.setXYZ(t,hr.x,hr.y,hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return Qe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=st()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=st()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yr=new z,br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ft(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.data.array):Math.round(e*t)}},xr=new z,Sr=new z,Cr=new vt,wr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Er{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,kr=new z,Ar=new z,jr=new z,Mr=new R,Nr=new R,Pr=new zt,Fr=new z,Ir=new z,Lr=new z,Rr=new R,zr=new R,Br=new R,Vr=class extends pn{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type=`Sprite`,Or===void 0){Or=new gr;let e=new _r(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute(`position`,new br(e,3,0,!1)),Or.setAttribute(`uv`,new br(e,2,3,!1))}this.geometry=Or,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ar.setFromMatrixScale(this.matrixWorld),Pr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hr(Fr.set(-.5,-.5,0),jr,a,Ar,r,i),Hr(Ir.set(.5,-.5,0),jr,a,Ar,r,i),Hr(Lr.set(.5,.5,0),jr,a,Ar,r,i),Rr.set(0,0),zr.set(1,0),Br.set(1,1);let o=e.ray.intersectTriangle(Fr,Ir,Lr,!1,kr);if(o===null&&(Hr(Ir.set(-.5,.5,0),jr,a,Ar,r,i),zr.set(0,1),o=e.ray.intersectTriangle(Fr,Lr,Ir,!1,kr),o===null))return;let s=e.ray.origin.distanceTo(kr);s<e.near||s>e.far||t.push({distance:s,point:kr.clone(),uv:In.getInterpolation(kr,Fr,Ir,Lr,Rr,zr,Br,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hr(e,t,n,r,i,a){Mr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Nr.copy(Mr):(Nr.x=a*Mr.x-i*Mr.y,Nr.y=i*Mr.x+a*Mr.y),e.copy(t),e.x+=Nr.x,e.y+=Nr.y,e.applyMatrix4(Pr)}var Ur=new z,Wr=new z,Gr=new z,Kr=new z,qr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=O-M*A,ae=k-N*A,oe=ee-M*te,se=j-N*te,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new zt,Xr=new qr,Zr=new cr,Qr=new z,$r=new z,ei=new z,ti=new z,ni=new z,ri=new z,ii=new z,ai=new z,oi=class extends pn{constructor(e=new gr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=si(e,t,n,r,$r,ei,ti,ii);if(u){let e=new z;In.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=In.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=In.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=In.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};In.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var li=class extends Nt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ui=class extends tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},di=new zt,fi=new zt,pi=[],mi=new Ln,hi=new zt,gi=new oi,_i=new cr,vi=class extends oi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),mi.copy(e.boundingBox).applyMatrix4(di),this.boundingBox.union(mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),_i.copy(e.boundingSphere).applyMatrix4(di),this.boundingSphere.union(_i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gi.geometry=this.geometry,gi.material=this.material,gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_i.copy(this.boundingSphere),_i.applyMatrix4(n),e.ray.intersectsSphere(_i)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,di),fi.multiplyMatrices(n,di),gi.matrixWorld=fi,gi.raycast(e,pi);for(let e=0,n=pi.length;e<n;e++){let n=pi[e];n.instanceId=i,n.object=this,t.push(n)}pi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yi=new cr,bi=new R(.5,.5),xi=new z,Si=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476+bi.distanceTo(e.center),yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xi.x=r.normal.x>0?e.max.x:e.min.x,xi.y=r.normal.y>0?e.max.y:e.min.y,xi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new zt,wi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ci.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Si),n[e].setFromProjectionMatrix(Ci,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Si),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ti=class extends Er{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ei=new z,Di=new z,Oi=new zt,ki=new qr,Ai=new cr,ji=new z,Mi=new z,Ni=class extends pn{constructor(e=new gr,t=new Ti){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ei.fromBufferAttribute(t,e-1),Di.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ei.distanceTo(Di);e.setAttribute(`lineDistance`,new ir(n,1))}else Qe(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(r),Ai.radius+=i,e.ray.intersectsSphere(Ai)===!1)return;Oi.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Oi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Pi(this,e,ki,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Pi(this,e,ki,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Pi(this,e,ki,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Pi(this,e,ki,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Pi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ei.fromBufferAttribute(s,i),Di.fromBufferAttribute(s,a),n.distanceSqToSegment(Ei,Di,ji,Mi)>r)return;ji.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ji);if(!(c<t.near||c>t.far))return{distance:c,point:Mi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Fi=new z,Ii=new z,Li=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Fi.fromBufferAttribute(t,e),Ii.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Fi.distanceTo(Ii);e.setAttribute(`lineDistance`,new ir(n,1))}else Qe(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ri=class extends Er{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zi=new zt,Bi=new qr,Vi=new cr,Hi=new z,Ui=class extends pn{constructor(e=new gr,t=new Ri){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere),Vi.applyMatrix4(r),Vi.radius+=i,e.ray.intersectsSphere(Vi)===!1)return;zi.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(zi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Hi.fromBufferAttribute(l,n),Wi(Hi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Hi.fromBufferAttribute(l,a),Wi(Hi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Wi(e,t,n,r,i,a,o){let s=Bi.distanceSqToPoint(e);if(s<n){let n=new z;Bi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gi=class extends Nt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ki=class extends Nt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends Nt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ji=class extends qi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class e extends gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zi=class e extends gr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ir(o,3)),this.setAttribute(`normal`,new ir(s,3)),this.setAttribute(`uv`,new ir(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qi=class e extends gr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ir(a,3)),this.setAttribute(`normal`,new ir(o,3)),this.setAttribute(`uv`,new ir(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$i=class e extends gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ir(u,3)),this.setAttribute(`normal`,new ir(d,3)),this.setAttribute(`uv`,new ir(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class e extends $i{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends gr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ir(i,3)),this.setAttribute(`normal`,new ir(i.slice(),3)),this.setAttribute(`uv`,new ir(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},na=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new zt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends na{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ia=class extends ra{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function aa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oa=new z,sa=new z,ca=new aa,la=new aa,ua=new aa,da=class extends na{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(sa.subVectors(r[0],r[1]).add(r[0]),c=sa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ca.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),la.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ua.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ca.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ua.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ca.calc(s),la.calc(s),ua.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pa(e,t){let n=1-e;return n*n*t}function ma(e,t){return 2*(1-e)*e*t}function ha(e,t){return e*e*t}function ga(e,t,n,r){return pa(e,t)+ma(e,n)+ha(e,r)}function _a(e,t){let n=1-e;return n*n*n*t}function va(e,t){let n=1-e;return 3*n*n*e*t}function ya(e,t){return 3*(1-e)*e*e*t}function ba(e,t){return e*e*e*t}function xa(e,t,n,r,i){return _a(e,t)+va(e,n)+ya(e,r)+ba(e,i)}var Sa=class extends na{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends na{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y),xa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends na{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends na{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends na{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends na{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y),ga(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends na{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fa(o,s.x,c.x,l.x,u.x),fa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:da,CubicBezierCurve:Sa,CubicBezierCurve3:Ca,EllipseCurve:ra,LineCurve:wa,LineCurve3:Ta,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Da,SplineCurve:Oa}),Aa=class extends na{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ka[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ja=class extends Aa{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ea(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Sa(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Oa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ra(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class extends ja{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ja().fromJSON(n))}return this}};function Na(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Pa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Va(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ia(a,o,n,s,c,l,0),o}function Pa(e,t,n,r,i){let a;if(i===fo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=co(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=co(i/r|0,e[i],e[i+1],a);return a&&eo(a,a.next)&&(lo(a),a=a.next),a}function Fa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(eo(n,n.next)||$a(n.prev,n,n.next)===0)){if(lo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ia(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ra(e,r,i,a):La(e))t.push(c.i,e.i,l.i),lo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=za(Fa(e),t),Ia(e,t,n,r,i,a,2)):o===2&&Ba(e,t,n,r,i,a):Ia(Fa(e),t,n,r,i,a,1);break}}}function La(e){let t=e.prev,n=e,r=e.next;if($a(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Za(i,s,a,c,o,l,m.x,m.y)&&$a(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ra(e,t,n,r){let i=e.prev,a=e,o=e.next;if($a(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ja(p,m,t,n,r),v=Ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function za(e,t){let n=e;do{let r=n.prev,i=n.next.next;!eo(r,i)&&to(r,n,n.next,i)&&ao(r,i)&&ao(i,r)&&(t.push(r.i,n.i,i.i),lo(n),lo(n.next),n=e=i),n=n.next}while(n!==e);return Fa(n)}function Ba(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qa(o,e)){let s=so(o,e);o=Fa(o,o.next),s=Fa(s,s.next),Ia(o,t,n,r,i,a,0),Ia(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Va(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Pa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ya(o))}i.sort(Ha);for(let e=0;e<i.length;e++)n=Ua(i[e],n);return n}function Ha(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ua(e,t){let n=Wa(e,t);if(!n)return t;let r=so(n,e);return Fa(r,r.next),Fa(n,n.next)}function Wa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(eo(e,n))return n;do{if(eo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ao(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ga(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ga(e,t){return $a(e.prev,e,t.prev)<0&&$a(t.next,e,e.next)<0}function Ka(e,t,n,r){let i=e;do i.z===0&&(i.z=Ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qa(i)}function qa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ya(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xa(e,t,n,r,i,a,o,s)}function Qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!io(e,t)&&(ao(e,t)&&ao(t,e)&&oo(e,t)&&($a(e.prev,e,t.prev)||$a(e,t.prev,t))||eo(e,t)&&$a(e.prev,e,e.next)>0&&$a(t.prev,t,t.next)>0)}function $a(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function eo(e,t){return e.x===t.x&&e.y===t.y}function to(e,t,n,r){let i=ro($a(e,t,n)),a=ro($a(e,t,r)),o=ro($a(n,r,e)),s=ro($a(n,r,t));return!!(i!==a&&o!==s||i===0&&no(e,n,t)||a===0&&no(e,r,t)||o===0&&no(n,e,r)||s===0&&no(n,t,r))}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ro(e){return e>0?1:e<0?-1:0}function io(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&to(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ao(e,t){return $a(e.prev,e,e.next)<0?$a(e,t,e.next)>=0&&$a(e,e.prev,t)>=0:$a(e,t,e.prev)<0||$a(e,e.next,t)<0}function oo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function so(e,t){let n=uo(e.i,e.x,e.y),r=uo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function co(e,t,n,r){let i=uo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var po=class{static triangulate(e,t,n=2){return Na(e,t,n)}},mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ho(e),go(n,e);let a=e.length;t.forEach(ho);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,go(n,t[e]);let o=po.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ho(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _o=class e extends gr{constructor(e=new Ma([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ir(r,3)),this.setAttribute(`uv`,new ir(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!mo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];mo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let N;if(p===0)N=mo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=mo.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ka[i.type]().fromJSON(i)),new e(r,t.options)}},vo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function yo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var bo=class e extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xo=class e extends gr{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ir(a,3)),this.setAttribute(`uv`,new ir(o,2)),this.setAttribute(`normal`,new ir(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},So=class e extends ta{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Co=class e extends gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wo=class e extends gr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ir(s,3)),this.setAttribute(`normal`,new ir(c,3)),this.setAttribute(`uv`,new ir(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},To=class e extends gr{constructor(e=new Ma([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ir(r,3)),this.setAttribute(`normal`,new ir(i,3)),this.setAttribute(`uv`,new ir(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;mo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];mo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=mo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Eo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Eo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Do=class e extends gr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Oo=class e extends gr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ko=class e extends gr{constructor(e=new Da(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new ir(u,3)),this.setAttribute(`normal`,new ir(d,3)),this.setAttribute(`uv`,new ir(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ao(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Mo(i))i.isRenderTargetTexture?(Qe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Mo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function jo(e){let t={};for(let n=0;n<e.length;n++){let r=Ao(e[n]);for(let e in r)t[e]=r[e]}return t}function Mo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function No(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Po(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}var Fo={clone:Ao,merge:jo},Io=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ro=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Io,this.fragmentShader=Lo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=No(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zo=class extends Ro{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Bo=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vo=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Wo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Go=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ko=class extends Go{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Jo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends Go{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Qo(n,t,g,y,r);i[p]=Xo(x,o,_,b,m)}return i}};function Xo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Zo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Xo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Zo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var $o=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Wo(e.settings)&&(n.settings={inTangents:Uo(e.settings.inTangents,Array),outTangents:Uo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Qe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wo(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wo(this.settings)&&(ts(this.settings.inTangents,e),ts(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Wo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ts(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}$o.prototype.ValueTypeName=``,$o.prototype.TimeBufferType=Float32Array,$o.prototype.ValueBufferType=Float32Array,$o.prototype.DefaultInterpolation=Ne;var ns=class extends $o{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`bool`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=Me,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`color`;var is=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};is.prototype.ValueTypeName=`number`;var as=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},os=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new as(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName=`quaternion`,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends $o{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName=`string`,ss.prototype.ValueBufferType=Array,ss.prototype.DefaultInterpolation=Me,ss.prototype.InterpolantFactoryMethodLinear=void 0,ss.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};cs.prototype.ValueTypeName=`vector`;var ls=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},us=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ds=new zt,fs=new z,ps=new z,ms=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fs.setFromMatrixPosition(e.matrixWorld),t.position.copy(fs),ps.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ps),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ds.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ds,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ds)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hs=new z,gs=new ht,_s=new z,vs=class extends pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hs,gs,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hs,gs,_s.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hs,gs,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hs,gs,_s.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new z,bs=new R,xs=new R,Ss=class extends vs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,bs,xs),t.subVectors(xs,bs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=class extends ms{constructor(){super(new Ss(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends vs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=class extends ms{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Es}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Os=-90,ks=1,As=class extends pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ss(Os,ks,e,t);r.layers=this.layers,this.add(r);let i=new Ss(Os,ks,e,t);i.layers=this.layers,this.add(i);let a=new Ss(Os,ks,e,t);a.layers=this.layers,this.add(a);let o=new Ss(Os,ks,e,t);o.layers=this.layers,this.add(o);let s=new Ss(Os,ks,e,t);s.layers=this.layers,this.add(s);let c=new Ss(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},js=class extends Ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ns.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ns(){this._document.hidden===!1&&this.reset()}var Ps=`\\[\\]\\.:\\/`,Fs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Is=`[^\\[\\]\\.:\\/]`,Ls=`[^`+Ps.replace(`\\.`,``)+`]`,Rs=`((?:WC+[\\/:])*)`.replace(`WC`,Is),zs=`(WCOD+)?`.replace(`WCOD`,Ls),Bs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Is),Vs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Is),Hs=RegExp(`^`+Rs+zs+Bs+Vs+`$`),Us=[`material`,`materials`,`bones`,`map`],Ws=class{constructor(e,t,n){let r=n||Gs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fs,``)}static parseTrackName(e){let t=Hs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Us.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){$e(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gs.Composite=Ws,Gs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gs.prototype.GetterByBindingType=[Gs.prototype._getValue_direct,Gs.prototype._getValue_array,Gs.prototype._getValue_arrayElement,Gs.prototype._getValue_toArray],Gs.prototype.SetterByBindingTypeAndVersioning=[[Gs.prototype._setValue_direct,Gs.prototype._setValue_direct_setNeedsUpdate,Gs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_array,Gs.prototype._setValue_array_setNeedsUpdate,Gs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_arrayElement,Gs.prototype._setValue_arrayElement_setNeedsUpdate,Gs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_fromArray,Gs.prototype._setValue_fromArray_setNeedsUpdate,Gs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ks=new zt,qs=class{constructor(e,t,n=0,r=1/0){this.ray=new qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Xt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ks.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ks),this}intersectObject(e,t=!0,n=[]){return Ys(e,this,n,t),n.sort(Js),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ys(e[r],this,n,t);return n.sort(Js),n}};function Js(e,t){return e.distance-t.distance}function Ys(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ys(r[e],t,n,!0)}}var Xs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Zs(e,t,n,r){let i=Qs(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Qe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function $s(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ec(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var tc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},nc={basic:{uniforms:jo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:tc.meshbasic_vert,fragmentShader:tc.meshbasic_frag},lambert:{uniforms:jo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:tc.meshlambert_vert,fragmentShader:tc.meshlambert_frag},phong:{uniforms:jo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tc.meshphong_vert,fragmentShader:tc.meshphong_frag},standard:{uniforms:jo([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tc.meshphysical_vert,fragmentShader:tc.meshphysical_frag},toon:{uniforms:jo([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:tc.meshtoon_vert,fragmentShader:tc.meshtoon_frag},matcap:{uniforms:jo([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:tc.meshmatcap_vert,fragmentShader:tc.meshmatcap_frag},points:{uniforms:jo([H.points,H.fog]),vertexShader:tc.points_vert,fragmentShader:tc.points_frag},dashed:{uniforms:jo([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tc.linedashed_vert,fragmentShader:tc.linedashed_frag},depth:{uniforms:jo([H.common,H.displacementmap]),vertexShader:tc.depth_vert,fragmentShader:tc.depth_frag},normal:{uniforms:jo([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:tc.meshnormal_vert,fragmentShader:tc.meshnormal_frag},sprite:{uniforms:jo([H.sprite,H.fog]),vertexShader:tc.sprite_vert,fragmentShader:tc.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tc.background_vert,fragmentShader:tc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:tc.backgroundCube_vert,fragmentShader:tc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tc.cube_vert,fragmentShader:tc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tc.equirect_vert,fragmentShader:tc.equirect_frag},distance:{uniforms:jo([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tc.distance_vert,fragmentShader:tc.distance_frag},shadow:{uniforms:jo([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:tc.shadow_vert,fragmentShader:tc.shadow_frag}};nc.physical={uniforms:jo([nc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:tc.meshphysical_vert,fragmentShader:tc.meshphysical_frag};var rc={r:0,b:0,g:0},ic=new zt,ac=new vt;ac.set(-1,0,0,0,1,0,0,0,1);function oc(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new oi(new Xi(1,1,1),new Ro({name:`BackgroundCubeMaterial`,uniforms:Ao(nc.backgroundCube.uniforms),vertexShader:nc.backgroundCube.vertexShader,fragmentShader:nc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ic.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ac),l.material.toneMapped=Ct.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oi(new Co(2,2),new Ro({name:`BackgroundMaterial`,uniforms:Ao(nc.background.uniforms),vertexShader:nc.background.vertexShader,fragmentShader:nc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(rc,Po(e)),n.buffers.color.setClear(rc.r,rc.g,rc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function sc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function cc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Qe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function uc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dc=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Gi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xi(5,5,5),i=new Ro({name:`CubemapFromEquirect`,uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oi(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new As(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fc=256,pc=3,mc=20,hc=256,gc=16,_c=3,vc=new z,yc=new V,bc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new oi(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yc));let h=new As(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fc,dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xc(e,!1,!1),n=Math.log2(e)-pc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ec()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cc(),this._integrationMaterial=wc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_c)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xc(e,t,n){return new dc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ze,depthBuffer:n})}function Sc(e,t,n){return new Ro({name:e,uniforms:t,vertexShader:tc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cc(){return Sc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wc(){return Sc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tc(){return Sc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ec(){return Sc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dc(){return Sc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Oc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new bc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new bc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function kc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ac(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rr:nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function jc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Mc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Nc(e,t,n){let r=new WeakMap,i=new Pt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Lt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Pc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ic(e,t,n,r,i,a){let o=new It(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gr;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oi(u,d),p=new Ts(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new It(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new It(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new qi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ct.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Fc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Lc=new Nt,Rc=new qi(1,1),zc=new Ji(1),Bc=new Lt,Vc=new Rt,Hc=new Gi,Uc=[],Wc=[],Gc=new Float32Array(16),Kc=new Float32Array(9),qc=new Float32Array(4);function Jc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Uc[i];if(a===void 0&&(a=new Float32Array(i),Uc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Yc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Xc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Zc(e,t){let n=Wc[t];n===void 0&&(n=new Int32Array(t),Wc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yc(n,t))return;e.uniform2fv(this.addr,t),Xc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Yc(n,t))return;e.uniform3fv(this.addr,t),Xc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yc(n,t))return;e.uniform4fv(this.addr,t),Xc(n,t)}}function nl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xc(n,t)}else{if(Yc(n,r))return;qc.set(r),e.uniformMatrix2fv(this.addr,!1,qc),Xc(n,r)}}function rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xc(n,t)}else{if(Yc(n,r))return;Kc.set(r),e.uniformMatrix3fv(this.addr,!1,Kc),Xc(n,r)}}function il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xc(n,t)}else{if(Yc(n,r))return;Gc.set(r),e.uniformMatrix4fv(this.addr,!1,Gc),Xc(n,r)}}function al(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yc(n,t))return;e.uniform2iv(this.addr,t),Xc(n,t)}}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yc(n,t))return;e.uniform3iv(this.addr,t),Xc(n,t)}}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yc(n,t))return;e.uniform4iv(this.addr,t),Xc(n,t)}}function ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yc(n,t))return;e.uniform2uiv(this.addr,t),Xc(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yc(n,t))return;e.uniform3uiv(this.addr,t),Xc(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yc(n,t))return;e.uniform4uiv(this.addr,t),Xc(n,t)}}function pl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?pl(Rc):Lc,n.setTexture2D(t||a,i)}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Vc,i)}function gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?pl(zc):Hc,n.setTextureCube(t||a,i)}function _l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Bc,i)}function vl(e){switch(e){case 5126:return Qc;case 35664:return $c;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return rl;case 35676:return il;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return cl;case 5125:return ll;case 36294:return ul;case 36295:return dl;case 36296:return fl;case 35678:case 36198:case 36298:case 36306:case 35682:return ml;case 35679:case 36299:case 36307:return hl;case 35680:case 36300:case 36308:case 36293:return gl;case 36289:case 36303:case 36311:case 36292:return _l}}function yl(e,t){e.uniform1fv(this.addr,t)}function bl(e,t){let n=Jc(t,this.size,2);e.uniform2fv(this.addr,n)}function xl(e,t){let n=Jc(t,this.size,3);e.uniform3fv(this.addr,n)}function Sl(e,t){let n=Jc(t,this.size,4);e.uniform4fv(this.addr,n)}function Cl(e,t){let n=Jc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wl(e,t){let n=Jc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tl(e,t){let n=Jc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function El(e,t){e.uniform1iv(this.addr,t)}function Dl(e,t){e.uniform2iv(this.addr,t)}function Ol(e,t){e.uniform3iv(this.addr,t)}function kl(e,t){e.uniform4iv(this.addr,t)}function Al(e,t){e.uniform1uiv(this.addr,t)}function jl(e,t){e.uniform2uiv(this.addr,t)}function Ml(e,t){e.uniform3uiv(this.addr,t)}function Nl(e,t){e.uniform4uiv(this.addr,t)}function Pl(e,t,n){let r=this.cache,i=t.length,a=Zc(n,i);Yc(r,a)||(e.uniform1iv(this.addr,a),Xc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?pl(Rc):Lc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Fl(e,t,n){let r=this.cache,i=t.length,a=Zc(n,i);Yc(r,a)||(e.uniform1iv(this.addr,a),Xc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Vc,a[e])}function Il(e,t,n){let r=this.cache,i=t.length,a=Zc(n,i);Yc(r,a)||(e.uniform1iv(this.addr,a),Xc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?pl(zc):Hc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ll(e,t,n){let r=this.cache,i=t.length,a=Zc(n,i);Yc(r,a)||(e.uniform1iv(this.addr,a),Xc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Bc,a[e])}function Rl(e){switch(e){case 5126:return yl;case 35664:return bl;case 35665:return xl;case 35666:return Sl;case 35674:return Cl;case 35675:return wl;case 35676:return Tl;case 5124:case 35670:return El;case 35667:case 35671:return Dl;case 35668:case 35672:return Ol;case 35669:case 35673:return kl;case 5125:return Al;case 36294:return jl;case 36295:return Ml;case 36296:return Nl;case 35678:case 36198:case 36298:case 36306:case 35682:return Pl;case 35679:case 36299:case 36307:return Fl;case 35680:case 36300:case 36308:case 36293:return Il;case 36289:case 36303:case 36311:case 36292:return Ll}}var zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vl(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rl(t.type)}},Vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Ul(e,t){e.seq.push(t),e.map[t.id]=t}function Wl(e,t,n){let r=e.name,i=r.length;for(Hl.lastIndex=0;;){let a=Hl.exec(r),o=Hl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ul(n,l===void 0?new zl(s,e,t):new Bl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Vl(s),Ul(n,e)),n=e}}}var Gl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Wl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Kl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ql=37297,Jl=0;function Yl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Xl=new vt;function Zl(e){Ct._getMatrix(Xl,Ct.workingColorSpace,e);let t=`mat3( ${Xl.elements.map(e=>e.toFixed(4))} )`;switch(Ct.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return Qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ql(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Yl(e.getShaderSource(t),r)}return i}function $l(e,t){let n=Zl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var eu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function tu(e,t){let n=eu[t];return n===void 0?(Qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var nu=new z;function ru(){return Ct.getLuminanceCoefficients(nu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nu.x.toFixed(4)}, ${nu.y.toFixed(4)}, ${nu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function iu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(su).join(`
`)}function au(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ou(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function su(e){return e!==``}function cu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uu=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(e){return e.replace(uu,fu)}function fu(e,t){let n=tc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return du(n)}var pu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(e){return e.replace(pu,hu)}function hu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _u={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function vu(e){return _u[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var yu={302:`ENVMAP_MODE_REFRACTION`};function bu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:yu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var xu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Su(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:xu[e.combine]||`ENVMAP_BLENDING_NONE`}function Cu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=vu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=bu(n),d=Su(n),f=iu(n),p=au(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(su).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(su).join(`
`),g.length>0&&(g+=`
`)):(h=[gu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(su).join(`
`),g=[gu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tc.tonemapping_pars_fragment,n.toneMapping===0?``:tu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tc.colorspace_pars_fragment,$l(`linearToOutputTexel`,n.outputColorSpace),ru(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(su).join(`
`)),o=du(o),o=cu(o,n),o=lu(o,n),s=du(s),s=cu(s,n),s=lu(s,n),o=mu(o),s=mu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Kl(i,i.VERTEX_SHADER,v),x=Kl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ql(i,b,`vertex`),n=Ql(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Gl(i,m),w=ou(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ql)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wu=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=wu++,this.code=e,this.usedTimes=0}};function Du(e){return e===1030||e===37490||e===36285}function Ou(e,t,n,r,i,a){let o=new Xt,s=new Tu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Qe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=nc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Du(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Ct.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=nc[t];n=Fo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Cu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ku(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Au(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ju(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Mu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Au),r.length>1&&r.sort(t||ju),i.length>1&&i.sort(t||ju)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Nu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Mu,e.set(t,[i])):n>=r.length?(i=new Mu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function Fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Iu=0;function Lu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ru(e){let t=new Pu,n=Fu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new zt,o=new zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Lu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Iu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function zu(e){let t=new Ru(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Bu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new zu(e),t.set(n,[a])):r>=i.length?(a=new zu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hu=`uniform sampler2D shadow_pass;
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
}`,Uu=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Wu=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Gu=new zt,Ku=new z,qu=new z;function Ju(e,t,n){let i=new Si,a=new R,s=new R,c=new Pt,l=new Vo,u=new Ho,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:Vu,fragmentShader:Hu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new gr;y.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Qe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new It(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new qi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new dc(a.x),p.map.depthTexture=new Ji(a.x,m)):(p.map=new It(a.x,a.y),p.map.depthTexture=new qi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ku.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ku),qu.copy(e.position),qu.add(Uu[t]),e.up.copy(Wu[t]),e.lookAt(qu),e.updateMatrixWorld(),n.makeTranslation(-Ku.x,-Ku.y,-Ku.z),Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new It(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Yu(e,t){function n(){let t=!1,n=new Pt,r=null,i=new Pt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Pt().fromArray(re),oe=new Pt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:ze}}function Xu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:Ct.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Oe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),N(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ct.getPrimaries(Ct.workingColorSpace),n=t.colorSpace===``?null:Ct.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ke(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Zs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Zs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ae(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ae(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ct.getPrimaries(Ct.workingColorSpace),o=t.colorSpace===``?null:Ct.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ke(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);he(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ae(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ct.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&Qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&De(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(De(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Zu(e,t){function n(n,r=``){let i,a=Ct.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Qu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$u=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ro({vertexShader:Qu,fragmentShader:$u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oi(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ed,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,ee=new Ss;ee.viewport=new Pt;let j=new Ss;j.viewport=new Pt;let te=[ee,j],M=new js,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new It(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new qi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new It(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ss,o.layers.enable(n),o.viewport=new Pt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Yi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let F=new $s;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},nd=new zt,rd=new vt;rd.set(-1,0,0,0,1,0,0,0,1);function id(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Po(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ad(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Qe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var od=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sd=null;function cd(){return sd===null&&(sd=new li(od,16,16,k,g),sd.name=`DFG_LUT`,sd.minFilter=o,sd.magFilter=o,sd.wrapS=t,sd.wrapT=t,sd.generateMipmaps=!1,sd.needsUpdate=!0),sd}var ld=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Pt,fe=new Pt,pe=null,me=new V(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Pt(0,0,ge,_e),Se=new Pt(0,0,ge,_e),Ce=!1,we=new Si,Te=new wi,Ee=!1,De=!1,Oe=new zt,ke=new z,Ae=new Pt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,et,nt,rt,it,at,ot,st,ct,lt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),$e(`WebGLRenderer: `+e.message),e}function ut(){Fe=new kc(I),Fe.init(),st=new Zu(I,Fe),Ie=new lc(I,Fe,e,st),L=new Yu(I,Fe),Ie.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new Mc(I),ze=new ku,Be=new Xu(I,Fe,L,ze,Ie,st,Le),Ve=new Oc(P),He=new ec(I),ct=new sc(I,He),Ue=new Ac(I,He,Le,ct),Ge=new Pc(I,Ue,He,ct,Le),it=new Nc(I,Ie,Be),et=new uc(ze),Ke=new Ou(P,Ve,Fe,Ie,ct,et),qe=new id(P,ze),Ye=new Nu,Ze=new Bu(Fe),rt=new oc(P,Ve,L,Ge,x,s),nt=new Ju(P,Ge,Ie),lt=new ad(I,Le,Ie,L),at=new cc(I,Fe,Le),ot=new jc(I,Fe,Le),Le.programs=Ke.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=ze,P.renderLists=Ye,P.shadowMap=nt,P.state=L,P.info=Le}S!==1009&&(N=new Ic(S,t.width,t.height,o,r,i));let dt=new td(P,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){dt.isPresenting?Qe(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),rt.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),ze.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),ct.dispose(),lt.dispose(),Ke.dispose(),dt.dispose(),dt.removeEventListener(`sessionstart`,bt),dt.removeEventListener(`sessionend`,xt),St.stop()};function ft(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function pt(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Le.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;ut(),Le.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function mt(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function R(e){let t=e.target;t.removeEventListener(`dispose`,R),ht(t)}function ht(e){gt(e),ze.remove(e)}function gt(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=He.get(c),g=ot,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Ze.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Ee=et.init(this.clippingPlanes,De),Ee===!0&&et.setGlobalState(this.clippingPlanes,t),re!==null&&nt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),j=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new $s;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,dt.setAnimationLoop(e),e===null?St.stop():St.start()},dt.addEventListener(`sessionstart`,bt),dt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=dt.enabled===!0&&dt.isPresenting===!0,r=N!==null&&(F===null||n)&&N.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(t),t=dt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),j=Ze.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=et.init(this.clippingPlanes,De),k=Ye.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,P.sortObjects)}wt(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ye,be),Me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Me&&rt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&et.beginShadows();let i=j.state.shadowsArray;if(nt.render(i,e,t),Ee===!0&&et.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Me&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(k,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Me&&rt.render(e),Tt(k,e,t)}F!==null&&ce===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ct.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),Ee===!0&&et.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,re!==null&&re.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&et.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new It(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(0xffffff,.5),P.clear(),Me&&rt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&et.setGlobalState(P.clippingPlanes,r),Dt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=je);let r=ze.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,R),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ke.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),Nt(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Gl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=je),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ct.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ze.get(r),y=j.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,Be),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=cd()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Lt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Gl.upload(I,Mt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Gl.upload(I,Mt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,S),lt.bind(n,S)}}return S}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ze.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Bt(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Bt(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Bt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,st.convert(l),st.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}},ud={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},dd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},fd=new Ts(-1,1,1,-1,0,1),pd=new class extends gr{constructor(){super(),this.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ir([0,2,0,0,2,0],2))}},md=class{constructor(e){this._mesh=new oi(pd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},hd=class extends dd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ro?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fo.clone(e.uniforms),this.material=new Ro({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new md(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gd=class extends dd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},_d=class extends dd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},vd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hd(ud),this.copyPass.material.blending=0,this.timer=new Ms}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}gd!==void 0&&(r instanceof gd?n=!0:r instanceof _d&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},yd=class extends dd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},bd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},xd=class e extends dd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new It(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new It(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new It(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=bd;this.highPassUniforms=Fo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ro({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fo.clone(ud.uniforms),this.blendMaterial=new Ro({uniforms:this.copyUniforms,vertexShader:ud.vertexShader,fragmentShader:ud.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new Jr,this._fsQuad=new md(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Ro({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ro({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xd.BlurDirectionX=new R(1,0),xd.BlurDirectionY=new R(0,1);var Sd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Cd=class extends dd{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fo.clone(Sd.uniforms),this.material=new zo({name:Sd.name,uniforms:this.uniforms,vertexShader:Sd.vertexShader,fragmentShader:Sd.fragmentShader}),this._fsQuad=new md(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},U=(e,t,n)=>Math.max(t,Math.min(n,e)),wd=(e,t,n)=>e+(t-e)*n,Td=(e,t,n,r)=>wd(e,t,1-Math.exp(-n*r)),Ed=(e,t,n)=>{let r=U((n-e)/(t-e),0,1);return r*r*(3-2*r)},Dd=(e=0,t=1)=>e+Math.random()*(t-e),Od=e=>e[Math.floor(Math.random()*e.length)];function kd(e){let t=0;for(let n in e)t+=e[n];let n=Math.random()*t;for(let t in e)if(n-=e[t],n<=0)return t;return Object.keys(e)[0]}function Ad(e){let t=e;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jd(e,t,n,r){let i=t-e;return i=((i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,e+i*(1-Math.exp(-n*r))}function Md(e,t={}){return new Bo({color:e,roughness:.85,flatShading:!0,...t})}function W(e,t={}){return new Bo({color:e,roughness:.78,...t})}function Nd(e,t=28){let n=e.map(e=>e.isVector2?e:new R(e[0],e[1])),r=[...n,new R(0,n[n.length-1].y),new R(0,n[0].y)],i=0;for(let e=0;e<r.length;e++){let t=r[e],n=r[(e+1)%r.length];i+=t.x*n.y-n.x*t.y}return i<0&&(n=n.slice().reverse()),new xo(n,t)}var Pd=new Map;function Fd(e,t){let n=`${e}|${t}`;if(!Pd.has(n)){let r=new Jr({color:t,side:1});r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>\ntransformed += normalize(normal) * ${e.toFixed(4)};`)},r.customProgramCacheKey=()=>`outline${n}`,r.userData.bakeOk=!0,Pd.set(n,r)}return Pd.get(n)}function Id(e,t=.018,n=`#3a2a24`){let r=[];e.traverse(e=>{if(!e.isMesh||e.userData.noOutline)return;let t=e.material;t.isMeshStandardMaterial&&!t.transparent&&t.side!==2&&r.push(e)});for(let e of r){let r=new oi(e.geometry,Fd(t,n));r.userData.noOutline=!0,r.userData.isOutline=!0,e.add(r)}return e}function G(e,t,n=0,r=0,i=0,a=null){let o=new oi(e,t);return o.position.set(n,r,i),o.castShadow=!0,o.receiveShadow=!0,a&&a.add(o),o}function Ld(e,t={}){let{w:n=256,h:r=256,font:i=`bold 150px "Noto Serif SC","Songti SC","SimSun",serif`,color:a=`#ffffff`,bg:o=null,vertical:s=!1,lineGap:c=1.05}=t,l=document.createElement(`canvas`);l.width=n,l.height=r;let u=l.getContext(`2d`);if(o&&(u.fillStyle=o,u.fillRect(0,0,n,r)),u.fillStyle=a,u.font=i,u.textAlign=`center`,u.textBaseline=`middle`,s){let t=[...e],a=parseInt(i.match(/(\d+)px/)[1],10)*c,o=r/2-(t.length-1)*a/2;t.forEach((e,t)=>u.fillText(e,n/2,o+t*a))}else u.fillText(e,n/2,r/2);let d=new Ki(l);return d.colorSpace=Re,d.anisotropy=4,d}var Rd=19.5,zd=1.2,Bd=.45,Vd=-2.2,Hd={neap:{low:-.85,high:0,wave:1},spring:{low:-2.02,high:.36,wave:1.9}},Ud=Hd.neap.low,Wd=Hd.neap.high,Gd={1:[7,5],2:[8,6],3:[9,7]},K={x0:-3.95,z0:-2.25,cell:1.7,h:1.45,level:1},Kd={x:2,z:2};function qd(e){let[t,n]=Gd[e]||Gd[1];return{cols:t,rows:n,w:t*K.cell,d:n*K.cell}}function Jd(e){let t=qd(e);K.level=Gd[e]?e:1,Object.assign(K,t),K.cx=K.x0+K.w/2,K.cz=K.z0+K.d/2}Jd(1);var Yd={z:9,x0:14,x1:38,w:2.4,h:1.1},Xd=new z(-8.5,zd,-3.5),Zd=new z(2,zd,-5.4),Qd=new z(-25.5,0,36);function $d(e,t){let n=Math.atan2(t,e);return 1+.1*Math.sin(3*n+.5)+.06*Math.sin(5*n+2)+.04*Math.sin(7*n+4.1)}var ef=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function tf(e,t){return Math.hypot(e,t)/$d(e,t)}function nf(e,t){let n=tf(e,t);return n<16?zd:n<19.5?zd-.75*ef((n-16)/3.5):n<33?Bd+-1.45*((n-Rd)/13.5):n<46?-1+-1.2000000000000002*((n-33)/13):Math.max(-7,Vd-(n-46)*.35)}function rf(e){return e>=-1?Rd+(Bd-e)/1.45*13.5:33+(-1-e)/1.2000000000000002*13}function af(e,t){let n=1-ef((tf(e,t)-16+3)/3);return nf(e,t)+n*(.12*Math.sin(e*.7)*Math.cos(t*.6)+.06*Math.sin(e*1.7+t*1.3))}function of(e,t,n=.15){return e>K.x0-n&&e<K.x0+K.w+n&&t>K.z0-n&&t<K.z0+K.d+n}function sf(e,t){return e>Yd.x0-1&&e<Yd.x1+.6&&Math.abs(t-Yd.z)<Yd.w/2}K.built=!0;function cf(e,t){if(K.built&&of(e,t))return K.h;let n=af(e,t);return sf(e,t)?Math.max(n,Yd.h):n}var lf=[[-5.7,-2,-3.9,.6],[8,3.2,14,9],[2,6.3,2.6,13],[2.6,13,4.2,21.5]];function uf(e,t){let n=1/0;for(let[r,i,a,o]of lf){let s=a-r,c=o-i,l=Math.min(1,Math.max(0,((e-r)*s+(t-i)*c)/(s*s+c*c)));n=Math.min(n,Math.hypot(e-r-s*l,t-i-c*l))}return n}function df(e,t,n=Ud,r=Wd){let i=$d(Math.cos(e),Math.sin(e)),a=rf(r)+.6,o=(a+(rf(n)-.9-a)*t)*i;return new z(Math.cos(e)*o,0,Math.sin(e)*o)}function ff(){let e=new Co(150,150,300,300);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new V,i=Ad(11),a=new V(`#66b444`),o=new V(`#4f9f3c`),s=new V(`#c49a66`),c=new V(`#dcbb86`),l=new V(`#fbeab6`),u=new V(`#eed8a2`),d=new V(`#c6b48e`),f=new V(`#a4b4a2`),p=new V(`#7f8c8a`);for(let e=0;e<t.count;e++){let m=t.getX(e),h=t.getZ(e),g=af(m,h);t.setY(e,g);let _=tf(m,h);if(_<15.2)r.copy(a).lerp(o,(Math.sin(m*.35)*Math.cos(h*.41)+1)*.35+i()*.15);else if(_<16.6)r.copy(o).lerp(s,(_-15.2)/1.4);else if(_<19.1)r.copy(s).lerp(l,(_-16-.6)/2.5);else if(g>Hd.spring.high)r.copy(l);else if(g>Hd.neap.low)r.copy(l).lerp(u,.25+.75*ef((Hd.spring.high-g)/(Hd.spring.high-Hd.neap.low)));else if(g>-2.2){let e=(Hd.neap.low-g)/(Hd.neap.low-Vd),t=Math.sin(_*2.6+Math.sin(m*.4)*2+Math.cos(h*.37)*2)*.5+.5;r.copy(u).lerp(d,ef(e*2.2)).lerp(f,t*.45*ef(e*1.5))}else r.copy(f).lerp(p,Math.min(1,(Vd-g)/2));if(_<21){let e=uf(m,h);e<1.1&&r.lerp(c,(1-ef((e-.45)/.65))*.85)}let v=(i()-.5)*.035;n[e*3]=r.r+v,n[e*3+1]=r.g+v,n[e*3+2]=r.b+v}e.setAttribute(`color`,new tr(n,3)),e.computeVertexNormals();let m=new Bo({vertexColors:!0,roughness:.95}),h={value:Wd};m.onBeforeCompile=e=>{e.uniforms.uWet=h,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vH;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vH = position.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWet;
varying float vH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float wetK = smoothstep(uWet + 0.16, uWet - 0.06, vH);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.83, 0.86), wetK);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor *= mix(1.0, 0.32, wetK);`)};let g=new oi(e,m);return g.receiveShadow=!0,g.userData.wet=h,g}var pf=`
uniform float uTime;
uniform float uLevel;
uniform float uWave;
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float wave = sin(w.x * 0.22 + uTime * 1.1) * 0.11
             + sin(w.z * 0.29 + uTime * 0.85) * 0.09
             + sin((w.x + w.z) * 0.55 + uTime * 1.9) * 0.035;
  float d = length(w.xz);
  // Swell that rolls toward the island; much stronger on spring tides.
  wave += (uWave - 1.0) * 0.16 * sin(d * 0.42 + uTime * 1.5 + sin(atan(w.z, w.x) * 3.0));
  wave *= (smoothstep(16.0, 34.0, d) * 0.75 + 0.25) * (0.7 + 0.3 * uWave);
  w.y = uLevel + wave;
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,mf=`
uniform float uTime;
uniform float uLevel;
uniform float uWave;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uNight;
uniform vec3 uBeamDir;
uniform float uBeam;
uniform sampler2D uClouds;
uniform vec3 uSkyTop;
varying vec3 vWorld;

float shoreMod(vec2 p) {
  float a = atan(p.y, p.x);
  return 1.0 + 0.1 * sin(3.0 * a + 0.5) + 0.06 * sin(5.0 * a + 2.0) + 0.04 * sin(7.0 * a + 4.1);
}
float baseH(vec2 p) {
  float r = length(p) / shoreMod(p);
  if (r < 16.0) return 1.2;
  if (r < 19.5) { float t = clamp((r - 16.0) / 3.5, 0.0, 1.0); t = t * t * (3.0 - 2.0 * t); return 1.2 - 0.75 * t; }
  if (r < 33.0) return 0.45 - 1.45 * ((r - 19.5) / 13.5);
  if (r < 46.0) return -1.0 - 1.2 * ((r - 33.0) / 13.0);
  return max(-7.0, -2.2 - (r - 46.0) * 0.35);
}

void main() {
  float h = baseH(vWorld.xz);
  float depth = uLevel - h;
  // Glass-clear aqua over the sand, deepening through turquoise to a strong blue past the flats.
  vec3 col = mix(uShallow, uDeep, smoothstep(0.2, 5.0, depth));
  col = mix(col, uShallow * 1.06 + vec3(0.05, 0.07, 0.04), smoothstep(1.5, 0.15, depth) * 0.4);
  vec2 p = vWorld.xz;
  // A net of light on the sandy bottom where the water is shallow.
  float ca = sin(p.x * 2.1 + uTime * 1.1 + sin(p.y * 1.3 + uTime * 0.9) * 1.4) * sin(p.y * 2.4 - uTime * 0.9 + sin(p.x * 1.7 - uTime * 0.7) * 1.4);
  float net = smoothstep(0.16, 0.0, abs(ca));
  col += vec3(0.85, 1.0, 0.9) * net * smoothstep(1.7, 0.2, depth) * smoothstep(0.02, 0.2, depth) * 0.09 * (1.0 - uNight);

  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (n.y < 0.0) n = -n;
  // Small ripples riding the swell: they break the sky's reflection up and make the sun glitter.
  // Five wave trains on unrelated headings over a slow warp, so no grid shows in the highlights.
  vec2 q = p + 0.7 * vec2(sin(p.y * 0.31 + uTime * 0.3), sin(p.x * 0.27 - uTime * 0.25));
  vec2 rip = vec2(0.92, 0.39) * cos(dot(q, vec2(0.92, 0.39)) * 1.3 + uTime * 1.2) * 0.5
           + vec2(-0.45, 0.89) * cos(dot(q, vec2(-0.45, 0.89)) * 2.3 + uTime * 1.7) * 0.4
           + vec2(0.31, -0.95) * cos(dot(q, vec2(0.31, -0.95)) * 3.7 + uTime * 2.3) * 0.3
           + vec2(-0.86, -0.5) * cos(dot(q, vec2(-0.86, -0.5)) * 5.9 + uTime * 2.9) * 0.22
           + vec2(0.7, 0.71) * cos(dot(q, vec2(0.7, 0.71)) * 8.3 - uTime * 3.4) * 0.15;
  float calm = smoothstep(260.0, 40.0, length(vWorld - cameraPosition));
  n = normalize(n + vec3(rip.x, 0.0, rip.y) * 0.05 * calm);
  vec3 v = normalize(cameraPosition - vWorld);
  float fres = pow(clamp(1.0 - dot(n, v), 0.0, 1.0), 3.0);
  // What the sea mirrors: the sky's own gradient, and the clouds painted on it.
  vec3 rd = reflect(-v, n);
  float rise = max(rd.y, 0.0) / max(length(rd.xz), 0.001);
  vec3 refl = mix(uSky, uSkyTop, smoothstep(0.0, 1.1, rise));
  vec4 cl = texture2D(uClouds, vec2(atan(rd.z, rd.x) / 6.2831853, min(rise / 0.9, 1.0)));
  float ck = 0.92 * smoothstep(0.9, 0.6, rise);
  refl = refl * (1.0 - cl.a * ck) + cl.rgb * ck;
  col = mix(col, refl, fres * 0.68);
  vec3 hv = normalize(uSunDir + v);
  float nh = clamp(dot(n, hv), 0.0, 1.0);
  // Moonlight lays a soft path on the water rather than a white sheet.
  col += uSunColor * (pow(nh, 260.0) * 2.4 + pow(nh, 36.0) * 0.16) * (1.0 - uNight * 0.72);

  float reach = 0.34 + 0.12 * uWave;
  float f = smoothstep(reach, 0.0, depth);
  float stripes = sin(depth * 22.0 / (0.6 + 0.4 * uWave) - uTime * 2.2 + sin(vWorld.x * 0.7 + vWorld.z * 0.5) * 1.6) * 0.5 + 0.5;
  // A crisp line at the very edge, then lacy bands that thin out with depth.
  float foam = f * f * (0.2 + 0.8 * smoothstep(0.35, 0.75, stripes)) + smoothstep(0.07, 0.0, depth);
  // Whitecaps on the open swell during spring tides.
  float crest = smoothstep(0.18, 0.36, vWorld.y - uLevel) * (uWave - 1.0) * 0.7;
  foam += crest * (0.5 + 0.5 * sin(vWorld.x * 1.3 + vWorld.z * 1.1 + uTime));
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * 0.8);

  vec2 bd = normalize(uBeamDir.xz);
  vec2 rel = vWorld.xz - vec2(-8.5, -3.5);
  float along = dot(rel, bd);
  float side = abs(rel.x * bd.y - rel.y * bd.x);
  float beam = uBeam * step(0.0, along) * smoothstep(along * 0.12 + 1.2, 0.0, side) * smoothstep(70.0, 10.0, along);
  col += vec3(1.0, 0.86, 0.55) * beam * 0.3;

  float alpha = clamp(0.36 + depth * 0.46, 0.36, 0.96);
  float dist = length(vWorld - cameraPosition);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(col, alpha);
}
`;function hf(){let e=new Co(700,700,220,220);e.rotateX(-Math.PI/2);let t={uTime:{value:0},uLevel:{value:0},uWave:{value:1},uShallow:{value:new V(`#5fd0c6`)},uDeep:{value:new V(`#1d5f8a`)},uFoam:{value:new V(`#ffffff`)},uSky:{value:new V(`#bfe3f5`)},uSunDir:{value:new z(.3,.8,.2)},uSunColor:{value:new V(`#fff2d6`)},uFogColor:{value:new V(`#d6e6f0`)},uFogDensity:{value:.006},uNight:{value:0},uBeamDir:{value:new z(1,0,0)},uBeam:{value:0},uClouds:{value:null},uSkyTop:{value:new V(`#4aa9ee`)}},n=new oi(e,new Ro({uniforms:t,vertexShader:pf,fragmentShader:mf,transparent:!0}));return n.renderOrder=1,n.frustumCulled=!1,{mesh:n,uniforms:t}}var gf=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w;
}
`,_f=`
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uHorizon;
uniform vec3 uLightDir;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform vec3 uRim;

float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return texture2D(uNoise, (i + f + 0.5) / 256.0).r;
}
float fbm3(vec2 p) { return vnoise(p) * 0.57 + vnoise(p * 2.07 + 13.1) * 0.29 + vnoise(p * 4.19 + 31.7) * 0.14; }
float fbm5(vec2 p) {
  float a = 0.516; float s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return s;
}
float bands(vec2 q) { return fbm3(q * 0.5) * 0.6 + fbm5(q * 1.7) * 0.4; }
vec2 bandSpace(vec3 d) {
  vec2 p = d.xz / (max(d.y, 0.0) + 0.16) * 1.25;
  return vec2(p.x * 0.62 - p.y * 0.14, p.y + p.x * 0.1) + vec2(uTime * 0.007, uTime * 0.002);
}
vec4 over(vec4 under, vec3 c, float a) { return vec4(under.rgb * (1.0 - a) + c * a, under.a * (1.0 - a) + a); }

// Premultiplied colour and cover of the clouds in direction d.
vec4 cloudscape(vec3 d) {
  vec4 acc = vec4(0.0);
  float h = d.y;
  if (h <= 0.0) return acc;
  vec3 L = normalize(uLightDir);
  float s = max(dot(d, L), 0.0);
  float haze = smoothstep(0.0, 0.32, h);

  // The far bank.
  vec2 c = normalize(d.xz + vec2(1e-5));
  float ca = cos(uTime * 0.0012); float sa = sin(uTime * 0.0012);
  c = vec2(c.x * ca - c.y * sa, c.x * sa + c.y * ca);
  float prof = vnoise(c * 1.9 + 7.3) * 0.62 + vnoise(c * 4.7 + 1.3) * 0.38;
  float top = 0.012 + 0.135 * smoothstep(0.42, 0.8, prof);
  float frill = (vnoise(c * 15.0 + vec2(h * 19.0, -h * 13.0)) - 0.5) * 0.06 + (vnoise(c * 37.0 + vec2(-h * 37.0, h * 29.0)) - 0.5) * 0.022;
  float hb = h + frill * smoothstep(0.0, 0.05, top - 0.012);
  float bank = smoothstep(top, top - 0.014, hb);
  float crest = smoothstep(top - 0.085, top - 0.008, hb);
  vec3 bc = mix(uCloudShade, uCloudLit, crest * 0.9 + 0.06);
  bc += uRim * pow(s, 5.0) * crest * 0.3;
  bc = mix(uHorizon, bc, 0.4 + 0.5 * smoothstep(0.0, 0.14, h));
  acc = over(acc, bc, bank * 0.95);

  // Cirrus.
  vec2 u = d.xz / (h + 0.3);
  u = vec2(u.x * 0.34 + u.y * 0.2, u.y * 1.3 - u.x * 0.45) + vec2(uTime * 0.003, 0.0);
  float ci = fbm3(u * 1.5) * 0.6 + fbm3(u * 4.1 + 9.0) * 0.4;
  float wisp = smoothstep(0.54, 0.7, ci) * smoothstep(0.16, 0.46, h) * 0.6;
  acc = over(acc, uCloudLit + uRim * pow(s, 6.0) * 0.35, wisp);

  // Long thin bars of cloud lying low in the distance, the first thing to take the colour of the evening.
  vec2 t = d.xz / (h + 0.06) * 0.8;
  t = vec2(t.x * 0.22 + t.y * 0.05, t.y - t.x * 0.08) + vec2(uTime * 0.004, 31.0);
  float bar = fbm3(t) * 0.7 + vnoise(t * vec2(3.0, 5.0) + 7.0) * 0.3;
  float ba = smoothstep(0.565, 0.635, bar) * smoothstep(0.02, 0.07, h) * smoothstep(0.42, 0.18, h) * 0.85;
  vec3 tc = mix(uCloudShade, uCloudLit, 0.8) + uRim * (0.12 + pow(s, 4.0) * 0.5);
  acc = over(acc, mix(uHorizon, tc, 0.45 + 0.55 * haze), ba);

  // The drifting bands: bright where they thin out toward the light, shadowed where they are thick.
  vec2 p = bandSpace(d);
  vec2 q = p + (vec2(fbm3(p * 0.8 + 3.1), fbm3(p * 0.8 + 21.7)) - 0.5) * 0.8;
  float f = bands(q);
  vec2 toSun = normalize(bandSpace(L) - p + vec2(1e-4));
  float f2 = bands(q + toSun * 0.3);
  float a = smoothstep(0.538, 0.59, f) * smoothstep(0.05, 0.2, h);
  float edge = clamp((f - f2) * 7.0 + 0.45, 0.0, 1.0);
  float body = smoothstep(0.58, 0.72, f);
  float tone = clamp(edge * (1.0 - body * 0.5) + (1.0 - body) * 0.3, 0.0, 1.0);
  vec3 mc = mix(uCloudShade, uCloudLit, smoothstep(0.25, 0.6, tone));
  mc += uRim * pow(s, 5.0) * (1.0 - body) * 0.45;
  mc = mix(uHorizon, mc, 0.6 + 0.4 * haze);
  acc = over(acc, mc, a * 0.96);
  return acc;
}
`,vf=`
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform float uStars;
uniform float uMoonSize;
uniform float uMoonDay;
varying vec3 vDir;
${_f}

float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // Three bands of paint, the way a summer sky is laid in on a background: a pale wash along the
  // horizon, clear turquoise above it, cobalt overhead. Kept as separate bands so they never mix to grey.
  float hc = clamp(h, 0.0, 1.0);
  vec3 col = mix(uMid, uTop, smoothstep(0.1, 0.7, hc));
  col = mix(uHorizon, col, smoothstep(0.0, 0.24, hc));
  col = mix(col, uHorizon, exp(-hc * 18.0) * 0.55);
  if (h < 0.0) col = uHorizon;
  // The wash is not perfectly even: broad, barely visible pools of lighter and deeper colour.
  col *= 0.96 + 0.08 * vnoise(d.xz / (hc + 0.5) * 1.3 + 40.0);

  if (uStars > 0.01 && h > 0.03) {
    // The river of heaven: a band of soft light across the night, thick with small stars.
    float bd = dot(d, normalize(vec3(0.42, 0.5, -0.76)));
    float river = exp(-bd * bd * 11.0);
    vec2 rp = d.xz / (h + 0.45) * 2.6;
    float dust = fbm3(rp + 5.0) * 0.6 + fbm3(rp * 3.1) * 0.4;
    float rise = smoothstep(0.03, 0.3, h) * uStars;
    col += vec3(0.3, 0.38, 0.72) * river * smoothstep(0.3, 0.75, dust) * 0.2 * rise;
    col += vec3(0.5, 0.3, 0.6) * river * smoothstep(0.55, 0.85, dust) * 0.06 * rise;
    for (int k = 0; k < 2; k++) {
      float grid = k == 0 ? 180.0 : 310.0;
      vec3 cell = floor(d * grid);
      float r = hash(cell + float(k) * 7.0);
      float tw = 0.6 + 0.4 * sin(uTime * 2.0 + r * 40.0);
      // Round points of light, a few of them larger and warmer than the rest.
      float big = k == 0 ? step(0.9993, r) : 0.0;
      float cut = k == 0 ? 0.9962 : 0.9975 - river * 0.006;
      float dot2 = length(fract(d * grid) - 0.5);
      float star = smoothstep(0.3 + 0.18 * big, 0.04, dot2) * step(cut, r);
      col += mix(vec3(0.86, 0.92, 1.0), vec3(1.0, 0.93, 0.8), big) * star * (k == 0 ? 1.0 + big : 0.55) * tw * rise;
    }
  }

  vec4 cl = cloudscape(d);
  col = col * (1.0 - cl.a) + cl.rgb;

  // The sun burns through thin cloud and is only dimmed by thick; its glow lies over everything.
  float s = clamp(dot(d, normalize(uSunDir)), 0.0, 1.0);
  col += uSunColor * (pow(s, 600.0) * 4.0 * (1.0 - cl.a * 0.7) + pow(s, 12.0) * 0.35 + pow(s, 3.0) * 0.09);
  float m = clamp(dot(d, normalize(uMoonDir)), 0.0, 1.0);
  float edge = 1.0 - 0.0007 * uMoonSize * uMoonSize;
  float disc = smoothstep(edge, edge + 0.00025, m);
  float moonVis = max(uStars, uMoonDay);
  vec3 moonCol = mix(vec3(1.0, 0.98, 0.94), vec3(0.85, 0.9, 1.0), uStars);
  col = mix(col, col + moonCol * (0.55 + 1.05 * uStars), disc * moonVis * (1.0 - cl.a * 0.45));
  col += moonCol * pow(m, 40.0 / uMoonSize) * 0.25 * uStars;
  col += moonCol * pow(m, 6.0) * 0.07 * uStars;
  col += moonCol * pow(m, 220.0 / uMoonSize) * 0.18 * uMoonDay * (1.0 - uStars);
  gl_FragColor = vec4(col, 1.0);
}
`,yf=.9,bf=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,xf=`
varying vec2 vUv;
${_f}
void main() {
  float a = vUv.x * 6.2831853;
  gl_FragColor = cloudscape(normalize(vec3(cos(a), vUv.y * ${yf.toFixed(2)}, sin(a))));
}
`;function Sf(){let t=Ad(1234),n=new Uint8Array(262144);for(let e=0;e<65536;e++){let r=Math.floor(t()*256);n[e*4]=r,n[e*4+1]=r,n[e*4+2]=r,n[e*4+3]=255}let r=new li(n,256,256,w);return r.wrapS=r.wrapT=e,r.magFilter=r.minFilter=o,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Cf(n=null){let r={uTop:{value:new V(`#4a90d9`)},uMid:{value:new V(`#4aa9ee`)},uHorizon:{value:new V(`#cfe6f5`)},uSunDir:{value:new z(0,1,0)},uSunColor:{value:new V(`#fff6e6`)},uMoonDir:{value:new z(-.4,.6,-.7)},uStars:{value:0},uTime:{value:0},uMoonSize:{value:1},uMoonDay:{value:0},uNoise:{value:Sf()},uLightDir:{value:new z(0,1,0)},uCloudLit:{value:new V(`#ffffff`)},uCloudShade:{value:new V(`#a8c8f0`)},uRim:{value:new V(`#fff6e6`)}},i=new Ro({uniforms:r,vertexShader:gf,fragmentShader:vf,side:1,depthWrite:!1}),a=new oi(new Do(450,32,16),i);a.frustumCulled=!1,a.renderOrder=10;let s=new It(1024,256,{type:g,depthBuffer:!1,wrapS:e,wrapT:t,minFilter:o,magFilter:o,generateMipmaps:!1}),c=new Sn,l=new Ts(-1,1,1,-1,0,1),u=new oi(new Co(2,2),new Ro({uniforms:r,vertexShader:bf,fragmentShader:xf,depthTest:!1,depthWrite:!1}));return u.frustumCulled=!1,c.add(u),n&&(n.uniforms.uClouds.value=s.texture),{mesh:a,uniforms:r,renderPano(e){let t=e.getRenderTarget();e.setRenderTarget(s),e.render(c,l),e.setRenderTarget(t)}}}var wf=31,Tf=Er.prototype.onBeforeCompile,Ef=pn.prototype.onBeforeRender;function Df(e){if(!e.isMesh||e.isInstancedMesh||e.isSkinnedMesh||e.userData.noBake)return!1;let t=e.material;if(!t||Array.isArray(t)||t.transparent||!t.isMeshStandardMaterial&&!t.isMeshBasicMaterial||t.onBeforeCompile!==Tf&&!t.userData.bakeOk||e.onBeforeRender!==Ef||e.customDepthMaterial||e.morphTargetInfluences)return!1;let n=e.geometry,r=n.attributes;if(!r.position||!r.normal||r.position.isInterleavedBufferAttribute)return!1;for(let e in r)if(e!==`position`&&e!==`normal`&&e!==`uv`&&e!==`color`)return!1;return!(t.vertexColors&&(!r.color||r.color.itemSize!==3)||n.drawRange.start!==0||n.drawRange.count!==1/0)}function Of(e,t){let n=[],r=e=>{for(let i of e.children)!i.userData.baked&&i.visible&&(i.userData.live?t.push(i):(Df(i)&&n.push(i),r(i)))};return r(e),n}var kf=new zt,Af=new vt,jf=new z;function Mf(e,t){let n=0,r=0,i=!1;for(let t of e){let e=t.geometry;n+=e.attributes.position.count,r+=e.index?e.index.count:e.attributes.position.count,e.attributes.uv&&(i=!0)}let a=new Float32Array(n*3),o=new Float32Array(n*3),s=i?new Float32Array(n*2):null,c=e[0].material.vertexColors?new Float32Array(n*3):null,l=n>65535?new Uint32Array(r):new Uint16Array(r),u=0,d=0;for(let n of e){let e=n.geometry,r=e.attributes.position,i=e.attributes.normal,f=e.attributes.uv;c&&c.set(e.attributes.color.array.subarray(0,r.count*3),u*3),kf.multiplyMatrices(t,n.matrixWorld),Af.getNormalMatrix(kf);let p=kf.determinant()<0;for(let e=0;e<r.count;e++)jf.fromBufferAttribute(r,e).applyMatrix4(kf),a[(u+e)*3]=jf.x,a[(u+e)*3+1]=jf.y,a[(u+e)*3+2]=jf.z,jf.fromBufferAttribute(i,e).applyMatrix3(Af).normalize(),o[(u+e)*3]=jf.x,o[(u+e)*3+1]=jf.y,o[(u+e)*3+2]=jf.z,s&&f&&(s[(u+e)*2]=f.getX(e),s[(u+e)*2+1]=f.getY(e));let m=e.index,h=m?m.count:r.count;for(let e=0;e+2<h;e+=3){let t=m?m.getX(e):e,n=m?m.getX(e+1):e+1,r=m?m.getX(e+2):e+2;l[d++]=u+t,l[d++]=u+(p?r:n),l[d++]=u+(p?n:r)}u+=r.count}let f=new gr;return f.setAttribute(`position`,new tr(a,3)),f.setAttribute(`normal`,new tr(o,3)),s&&f.setAttribute(`uv`,new tr(s,2)),c&&f.setAttribute(`color`,new tr(c,3)),f.setIndex(new tr(d===r?l:l.subarray(0,d),1)),f.computeBoundingSphere(),f.computeBoundingBox(),f}function Nf(e,t){let n=new zt().copy(e.matrixWorld).invert(),r=new Map;for(let e of t){let t=`${e.material.uuid}|${+!!e.castShadow}${+!!e.receiveShadow}|${e.renderOrder}|${+!!e.userData.isOutline}`;r.has(t)||r.set(t,[]),r.get(t).push(e)}let i=[];for(let e of r.values()){let t=e[0],r=new oi(Mf(e,n),t.material);r.castShadow=t.castShadow,r.receiveShadow=t.receiveShadow,r.renderOrder=t.renderOrder,r.userData.baked=!0,r.userData.noOutline=!0,t.userData.isOutline&&(r.userData.isOutline=!0),i.push(r)}return i}function Pf(e){e.updateWorldMatrix(!0,!0);let t=[],n=Of(e,t);if(n.length>1){let t=Nf(e,n);for(let e=n.length-1;e>=0;e--){let t=n[e];t.children.length===0?t.parent.remove(t):t.layers.set(wf)}for(let n of t)e.add(n)}for(let e of t)Pf(e);return e}function Ff(e,t){e.updateWorldMatrix(!0,!1);let n=[];for(let e of t)e.updateWorldMatrix(!0,!1),Df(e)&&e.children.length===0&&n.push(e);for(let t of Nf(e,n))e.add(t);for(let e of n)e.parent?.remove(e);return e}function If(e){e.updateWorldMatrix(!0,!0);let t=[],n=Of(e,t),r=new B;r.userData.baked=!0;for(let t of Nf(e,n))r.add(t);e.add(r);let i=new Set(n),a=e=>e.userData.live||e.userData.baked||!e.visible||(e.isMesh?!i.has(e):e.type!==`Group`&&e.type!==`Object3D`)?!1:e.children.every(a),o=e.children.filter(e=>e!==r&&a(e)),s=new Set(o),c=n.filter(t=>{let n=t;for(;n.parent!==e;)n=n.parent;return!s.has(n)}),l=!1,u=t=>{if(t!==l){l=t,r.visible=l;for(let e of c)e.layers.set(l?wf:0);for(let t of o)l?e.remove(t):e.add(t)}};u(!0);for(let e of t)Pf(e);return{set:u,holder:r}}function Lf(e){let t=new B;t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale);let n=new Map;for(let r of e.children){let e=r.clone(!0);n.set(r,e),t.add(e)}for(let r in e.userData){let i=e.userData[r];t.userData[r]=i?.isObject3D?n.get(i):i?.clone?i.clone():i}return t}var Rf=[];function zf(e,t=1,n=0){return Rf.push({mat:e,night:t,day:n}),e.emissiveIntensity=n,e}function Bf(t=`#a5754a`,n=`#6e4a2c`,r=8){let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,256,256);let o=Ad(3),s=256/r;for(let e=0;e<r;e++){a.fillStyle=`rgba(0,0,0,${.04+o()*.1})`,a.fillRect(0,e*s,256,s),a.fillStyle=n,a.fillRect(0,e*s,256,3);let t=o()*256;a.fillRect(t,e*s,3,s)}let c=new Ki(i);return c.colorSpace=Re,c.wrapS=c.wrapT=e,c}function Vf(){let e=[],t=[],n=[],r=new V(`#3f9438`),i=new V(`#6cbc3e`),a=new V(`#d4f078`),o=new V,s=Ad(7);for(let c=0;c<9;c++){let l=c<3?3:2,u=c/9*Math.PI*2+s()*.6,d=c<3?.04:.13,f=Math.cos(u)*d,p=Math.sin(u)*d,m=c<3?.46+s()*.22:.24+s()*.22,h=.085+s()*.045,g=(c<3?.1:.16)+s()*.2,_=Math.cos(u),v=Math.sin(u),y=-v,b=_,x=e.length/3;for(let n=0;n<=l;n++){let s=n/l,c=h*(1-s*.92)*.5,u=g*s*s,d=f+_*u,x=p+v*u,S=m*s;e.push(d-y*c,S,x-b*c,d+y*c,S,x+b*c);let C=Math.min(1,S/.56)*.75+s*.25;C<.5?o.copy(r).lerp(i,C*2):o.copy(i).lerp(a,(C-.5)*2),t.push(o.r,o.g,o.b,o.r,o.g,o.b)}for(let e=0;e<l;e++){let t=x+e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}}let c=new gr;return c.setAttribute(`position`,new ir(e,3)),c.setAttribute(`color`,new ir(t,3)),c.setAttribute(`normal`,new ir(Array(e.length).fill(0).map((e,t)=>+(t%3==1)),3)),c.setIndex(n),c}function Hf(){let e=[],t=[],n=[],r=[],i=(i,a,o,s)=>{let c=e.length/3;i.forEach(r=>{e.push(...r),t.push(a.r,a.g,a.b),n.push(s)}),o.forEach(e=>r.push(c+e))},a=new V(`#5fa63a`),o=new V(`#ffffff`),s=new V(`#d6dcec`),c=new V(`#ffc23a`),l=(l,u,d,f,p)=>{i([[l*.3-.011,0,u*.3],[l*.3+.011,0,u*.3],[l-.008,d,u],[l+.008,d,u]],a,[0,1,2,1,3,2],0);for(let i=0;i<5;i++){let a=i/5*Math.PI*2+p,c=l+Math.cos(a)*.05*f,m=u+Math.sin(a)*.05*f,h=e.length/3;e.push(l+Math.cos(a)*.012,d,u+Math.sin(a)*.012),t.push(s.r,s.g,s.b),n.push(1);for(let i=0;i<=4;i++){let s=a-Math.PI*.62+i/4*Math.PI*1.24;e.push(c+Math.cos(s)*.046*f,d+.03*f,m+Math.sin(s)*.046*f),t.push(o.r,o.g,o.b),n.push(1),i>0&&r.push(h,h+i,h+i+1)}}let m=[[l,d+.022*f,u]],h=[];for(let e=0;e<=6;e++){let t=e/6*Math.PI*2;m.push([l+Math.cos(t)*.026*f,d+.014*f,u+Math.sin(t)*.026*f]),e>0&&h.push(0,e+1,e)}i(m,c,h,0)};l(0,0,.34,1.15,0),l(.12,.05,.25,.95,.5),l(-.07,.11,.29,1,1.1),l(-.04,-.12,.2,.85,1.9);let u=new gr;return u.setAttribute(`position`,new ir(e,3)),u.setAttribute(`color`,new ir(t,3)),u.setAttribute(`aTint`,new ir(n,1)),u.setAttribute(`normal`,new ir(Array(e.length).fill(0).map((e,t)=>+(t%3==1)),3)),u.setIndex(r),u}function Uf(e,t=!1){let n=new Bo({vertexColors:!0,side:2,roughness:1});return n.onBeforeCompile=n=>{n.uniforms.uTime=e.uTime,t&&(n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTint;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb = mix(color.rgb, vColor.rgb, aTint);`)),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec4 wpos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float hgt = max(position.y, 0.0);
        float gust = sin(uTime * 1.3 + wpos.x * 0.21 + wpos.z * 0.17) * 0.5 + 0.5;
        float flutter = sin(uTime * 3.1 + wpos.x * 1.7 + wpos.z * 1.3);
        float sway = hgt * hgt * (2.2 * gust + 0.6 * flutter);
        mat3 windIm = mat3(instanceMatrix);
        vec3 windLocal = transpose(windIm) * vec3(0.7, 0.0, 0.35) / dot(windIm[0], windIm[0]);
        transformed += windLocal * sway;
        // Where a gust lays the blades over they catch the light: pale bands that run across the field.
        float band = sin(uTime * 0.9 + wpos.x * 0.34 + wpos.z * 0.22 + sin(wpos.z * 0.13 - wpos.x * 0.07) * 2.0) * 0.5 + 0.5;
        vColor.rgb *= 1.0 + smoothstep(0.55, 1.0, band) * min(hgt * 2.2, 1.0) * 0.38;`),n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},n.customProgramCacheKey=()=>t?`windPetals`:`wind`,n}function Wf(e){let t=new B;t.position.set(150,0,-170),t.lookAt(0,0,0),G(new $i(40,46,4,10),Md(`#4a4f5c`),0,-1,0,t);let n=Md(`#6e3a34`),r=Md(`#2f4a46`),i=new Jr({color:`#ffb35a`,transparent:!0,opacity:0}),a=Ad(9),o=new vi(new Co(.9,.7),i,260),s=new pn,c=0,l=(e,i,l,u)=>{let d=1;for(let f=0;f<u;f++){let u=l*(1-f*.12),p=3.2;G(new Xi(u,p,u*.8),n,e,d+p/2,i,t);let m=G(new ea(u*.85,1.4,4),r,e,d+p+.5,i,t);m.rotation.y=Math.PI/4;for(let t=0;t<Math.floor(u/1.6)&&c<260;t++)s.position.set(e-u/2+.8+t*1.6,d+p/2,i+u*.4+.02),s.rotation.set(0,0,0),s.updateMatrix(),a()>.25&&o.setMatrixAt(c++,s.matrix);d+=3.8000000000000003}};return l(0,0,14,6),l(-16,6,9,3),l(15,4,10,4),l(-26,-4,7,2),l(26,-6,6,2),o.count=c,Pf(t),t.add(o),e.add(t),{update(e){i.opacity=e*.95}}}function Gf(e=`255,236,170`){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${e},1)`),r.addColorStop(.3,`rgba(${e},0.6)`),r.addColorStop(1,`rgba(${e},0)`),n.fillStyle=r,n.fillRect(0,0,64,64);let i=new Ki(t);return i.colorSpace=Re,i}function Kf(e){let t=new gr,n=new Float32Array(270),r=[];for(let e=0;e<90;e++){let e=Math.random()*Math.PI*2,t=3+Math.random()*13;r.push({x:Math.cos(e)*t,z:Math.sin(e)*t,y:1.6+Math.random()*2.5,p:Math.random()*10})}t.setAttribute(`position`,new tr(n,3));let i=new Ri({size:.5,map:Gf(`190,255,200`),transparent:!0,depthWrite:!1,blending:2,opacity:0}),a=new Ui(t,i);return a.frustumCulled=!1,e.add(a),{update(e,o){if(i.opacity=o*.9,a.visible=o>.02,a.visible){for(let t=0;t<90;t++){let i=r[t];n[t*3]=i.x+Math.sin(e*.4+i.p)*1.2,n[t*3+1]=i.y+Math.sin(e*.9+i.p*2)*.4,n[t*3+2]=i.z+Math.cos(e*.35+i.p)*1.2}t.attributes.position.needsUpdate=!0}}}}function qf(e){let t=new B,n=new Jr({color:`#ffb766`,transparent:!0,opacity:0}),r=new Dr({map:Gf(`255,180,100`),transparent:!0,depthWrite:!1,blending:2,opacity:0}),i=[];for(let e=0;e<16;e++){let e=new B,a=new oi(new Xi(.5,.55,.5),n),o=new Vr(r);o.scale.setScalar(2.4),e.add(a,o),e.userData={a:Math.random()*Math.PI*2,r:34+Math.random()*40,s:.004+Math.random()*.006,p:Math.random()*6},t.add(e),i.push(e)}return e.add(t),{update(e,a,o,s){n.opacity=o,r.opacity=o*.8,t.visible=o>.02;for(let t of i){let n=t.userData;n.a+=n.s*a*10,t.position.set(Math.cos(n.a)*n.r,s+.25+Math.sin(e+n.p)*.1,Math.sin(n.a)*n.r)}}}}var Jf=[{t:.18,top:`#2e3c8c`,mid:`#8f7cc0`,hor:`#f8ac9c`,sun:`#ffb08a`,si:1.3,amb:`#a094c8`,gnd:`#6c6282`,ai:.8,fog:`#dcaeb0`},{t:.235,top:`#2674e0`,mid:`#78b8f0`,hor:`#fbe2be`,sun:`#ffdcae`,si:2.1,amb:`#c2ccf0`,gnd:`#8e93ac`,ai:1.05,fog:`#e2e0de`},{t:.3,top:`#1668dc`,mid:`#48aef0`,hor:`#cdf2f2`,sun:`#fff0d2`,si:2.4,amb:`#c6d8f6`,gnd:`#93a2ba`,ai:1.15,fog:`#cfecf3`},{t:.5,top:`#0e5cd4`,mid:`#38a4ee`,hor:`#bdf0f2`,sun:`#fff8ea`,si:2.5,amb:`#d0e2fa`,gnd:`#98aac0`,ai:1.2,fog:`#c4e8f5`},{t:.68,top:`#2468d2`,mid:`#7ab0e8`,hor:`#f9daa8`,sun:`#ffd096`,si:2.15,amb:`#ccc2e2`,gnd:`#9a909e`,ai:1.05,fog:`#e8dcc4`},{t:.77,top:`#28307c`,mid:`#9a62a0`,hor:`#f88c5a`,sun:`#ff9a5e`,si:1.5,amb:`#b89cc8`,gnd:`#7c6888`,ai:.95,fog:`#c88c7e`},{t:.85,top:`#0a1030`,mid:`#161e4c`,hor:`#2b3160`,sun:`#a9bcff`,si:.55,amb:`#4a5a98`,gnd:`#2c3252`,ai:.62,fog:`#1f2650`},{t:1,top:`#080d2a`,mid:`#131a44`,hor:`#262c58`,sun:`#a9bcff`,si:.5,amb:`#4a5a98`,gnd:`#2c3252`,ai:.62,fog:`#1c2349`}],Yf=[`top`,`mid`,`hor`,`sun`,`amb`,`gnd`,`fog`],Xf=Jf.map(e=>{let t={...e};for(let n of Yf)t[n]=new V(e[n]);return t}),Zf=1,Qf=new V(`#ffffff`),$f=new V(`#5a6aa4`),ep=new V(`#1a2250`),tp=new V(`#6f84c8`),np=new V(`#58e0cf`),rp=new V(`#2478c6`),ip=new V(`#1a4763`),ap=new V(`#07142e`);function op(e){let t=U(e,Xf[0].t,1),n=0;for(;n<Xf.length-2&&Xf[n+1].t<t;)n++;let r=Xf[n],i=Xf[n+1],a=U((t-r.t)/(i.t-r.t),0,1),o={};for(let e of Yf)o[e]=r[e].clone().lerp(i[e],a);return o.si=r.si+(i.si-r.si)*a,o.ai=r.ai+(i.ai-r.ai)*a,o}function sp(e,t){let n=new Ds(`#ffffff`,2.5);n.castShadow=!0,n.shadow.mapSize.set(4096,4096);let r=n.shadow.camera;r.left=-50,r.right=50,r.top=50,r.bottom=-50,r.near=1,r.far=190,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,e.add(n,n.target);let i=new us(`#d0e2fa`,`#98aac0`,1.2);e.add(i),e.fog=new xn(`#d3e5ef`,.0065);let a=new z,o=new z(-.35,.62,-.7).normalize();return{sun:n,hemi:i,sunDir:a,night:0,tint:new V(`#ffffff`),update(r,s,c,l){let u=op(r),d=Ed(.74,.86,r);this.night=d;let f=U((r-.18)/(.8-.18),0,1),p=Math.sin(f*Math.PI)*.8+.32,m=.5+f*2.14;a.set(Math.cos(m)*Math.cos(p),Math.sin(p),Math.sin(m)*Math.cos(p)).normalize();let h=a.clone().lerp(o,d).normalize();n.position.copy(h).multiplyScalar(95),n.target.position.set(0,0,0),n.color.copy(u.sun),n.intensity=u.si,i.color.copy(u.amb),i.groundColor.copy(u.gnd),i.intensity=u.ai,e.fog.color.copy(u.fog),e.fog.density=.005+d*.0045,t.toneMappingExposure=Zf+d*.25,this.tint.copy(u.sun).lerp(u.hor,.35);let g=s.sky.uniforms;g.uTop.value.copy(u.top),g.uMid.value.copy(u.mid),g.uHorizon.value.copy(u.hor).lerp(u.fog,.2),g.uCloudLit.value.copy(this.tint).lerp(Qf,.5).lerp($f,d),g.uCloudShade.value.copy(u.mid).lerp(Qf,.4).lerp(ep,d),g.uRim.value.copy(u.sun).multiplyScalar(1-d).lerp(tp,d),g.uLightDir.value.copy(h),g.uSunDir.value.copy(a),g.uSunColor.value.copy(u.sun).multiplyScalar(1-d),g.uMoonDir.value.copy(o),g.uStars.value=d,g.uTime.value=l,s.sky.mesh.position.copy(c);let _=s.water.uniforms;_.uSky.value.copy(u.hor).lerp(u.mid,.3),_.uSkyTop.value.copy(u.mid).lerp(u.top,.35),_.uSunDir.value.copy(h),_.uSunColor.value.copy(u.sun).multiplyScalar(.8),_.uFogColor.value.copy(u.hor).lerp(u.top,.22),_.uFogDensity.value=e.fog.density*.95,_.uShallow.value.copy(np).lerp(ip,d*.93),_.uDeep.value.copy(rp).lerp(ap,d*.9),_.uFoam.value.setScalar(1-d*.7),_.uNight.value=d;for(let e of Rf)e.mat.emissiveIntensity=e.day+(e.night-e.day)*d;return d}}}function q(e,t,n,r,i,a,o=1,s=1,c=1){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}var cp=(e,t=18,n=12)=>new Do(e,t,n),J=(e,t,n)=>new Xi(e,t,n),lp=(e,t,n,r=14)=>new $i(e,t,n,r),up=`"LXGW WenKai Screen","Noto Serif SC","SimSun",serif`;function dp(e,t){let n=new $i(e,e,t,18,1,!1,0,Math.PI);return n.rotateX(Math.PI/2),n.rotateZ(Math.PI/2),n}function fp(t,n,r,i=!1){let a=document.createElement(`canvas`);a.width=t,a.height=n,r(a.getContext(`2d`),t,n);let o=new Ki(a);return o.colorSpace=Re,o.anisotropy=4,i&&(o.wrapS=o.wrapT=e),o}function pp(){return fp(256,256,e=>{let t=Ad(17);e.fillStyle=`#a8a297`,e.fillRect(0,0,256,256);for(let n=0;n<4;n++){let r=n%2*32;for(let i=-1;i<4;i++){let a=Math.floor(t()*26)-13;e.fillStyle=`rgb(${168+a},${162+a},${151+a})`,e.fillRect(i*64+r+2,n*64+2,60,60)}}e.strokeStyle=`rgba(70,62,54,0.55)`,e.lineWidth=4;for(let t=0;t<4;t++){let n=t%2*32;e.strokeRect(-4,t*64,264,64);for(let r=-1;r<5;r++)e.beginPath(),e.moveTo(r*64+n,t*64),e.lineTo(r*64+n,t*64+64),e.stroke()}},!0)}var mp=null;function hp(){return mp||(mp=fp(128,128,e=>{e.fillStyle=`#2f8a74`,e.fillRect(0,0,128,128);for(let t=-1;t<5;t++)for(let n=-1;n<5;n++){let r=n*32+(t%2?16:0),i=t*28,a=e.createLinearGradient(0,i,0,i+40);a.addColorStop(0,`#1f6f5c`),a.addColorStop(.55,`#3fa888`),a.addColorStop(1,`#7fd6b4`),e.fillStyle=a,e.beginPath(),e.arc(r+16,i+14,16,0,Math.PI),e.lineTo(r,i),e.lineTo(r+32,i),e.fill(),e.strokeStyle=`rgba(14,52,44,0.75)`,e.lineWidth=2,e.beginPath(),e.arc(r+16,i+14,16,0,Math.PI),e.stroke()}},!0),mp)}function gp(){return fp(128,96,(e,t,n)=>{e.fillStyle=`#fff3d6`,e.fillRect(0,0,t,n),e.strokeStyle=`#6b4630`,e.lineWidth=4;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*t/4,0),e.lineTo(r*t/4,n),e.stroke();for(let r=0;r<=3;r++)e.beginPath(),e.moveTo(0,r*n/3),e.lineTo(t,r*n/3),e.stroke()})}function _p(e,t,n,r,i=1,a=null){let o=new B;o.position.set(t,n,r),o.scale.setScalar(i),e.add(o),q(Nd([[.001,0],[.26,0],[.33,.2],[.35,.4],[.33,.6],[.26,.8],[.001,.8]],18),W(`#b98a5a`),0,0,0,o);for(let e of[.17,.63])q(new Oo(.325,.022,6,20),W(`#4a3a34`,{metalness:.3}),0,e,0,o).rotation.x=Math.PI/2;if(a){let e=q(new Co(.34,.3),new Bo({map:a,roughness:.9}),0,.4,.352,o);e.castShadow=!1}return o}function vp(e,t,n,r,i,a=.3){let o=new B;o.position.set(t,n,r),e.add(o);let s=W(`#2a1c14`);q(lp(.012,.012,.3,5),s,0,a*1.25+.2,0,o),q(lp(a*.5,a*.6,.08),s,0,a*1.25,0,o);let c=q(cp(a,20,14),i,0,0,0,o,1,1.25,1);c.userData.noOutline=!0;for(let e of[-.5,0,.5]){let t=q(new Oo(a*Math.sqrt(1-e*e*.9)*1.005,.008,5,22),W(`#a8301f`),0,e*a*1.25,0,o);t.rotation.x=Math.PI/2,t.userData.noOutline=!0}return q(lp(a*.6,a*.5,.08),s,0,-a*1.25,0,o),q(lp(.02,.035,.22,6),W(`#e8c06a`),0,-a*1.25-.15,0,o),o}var yp={1:{H:5.8,r0:1.85,r1:1.2,rings:5,lamp:.82,beam:.75},2:{H:9.6,r0:2.02,r1:1.28,rings:7,lamp:1,beam:1},3:{H:13.2,r0:2.4,r1:1.52,rings:9,lamp:1.28,beam:1.3}},bp=.45;function xp(e){return fp(512,1024,t=>{let n=Ad(21+e),r=e=>{t.strokeStyle=`rgba(70,45,30,${e})`,t.lineWidth=2;for(let e=0;e<1024;e+=26){t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();for(let n=e/26%2?0:26;n<512;n+=52)t.beginPath(),t.moveTo(n,e),t.lineTo(n,e+26),t.stroke()}},i=(e,r)=>{for(let i=0;i<e;i++){let e=n()*512,i=n()*900,a=60+n()*240,o=t.createLinearGradient(0,i,0,i+a);o.addColorStop(0,`rgba(70,55,45,${r})`),o.addColorStop(1,`rgba(70,55,45,0)`),t.fillStyle=o,t.fillRect(e,i,3+n()*10,a)}};if(e===1){t.fillStyle=`#a49c8e`,t.fillRect(0,0,512,1024);for(let e=0;e<1024;e+=52)for(let r=e/52%2?-52:0;r<512;r+=104){let i=Math.floor(n()*34)-17;t.fillStyle=`rgb(${164+i},${156+i},${142+i})`,t.fillRect(r+2,e+2,100,48)}t.strokeStyle=`rgba(60,52,44,0.5)`,t.lineWidth=4;for(let e=0;e<1024;e+=52){t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();for(let n=e/52%2?52:0;n<512;n+=104)t.beginPath(),t.moveTo(n,e),t.lineTo(n,e+52),t.stroke()}for(let e=0;e<26;e++)t.fillStyle=e%3?`rgba(216,206,188,${.5+n()*.3})`:`rgba(168,88,72,${.5+n()*.3})`,t.beginPath(),t.ellipse(n()*512,n()*820,14+n()*40,8+n()*26,n()*3,0,Math.PI*2),t.fill();i(80,.22),t.fillStyle=`rgba(86,118,66,0.45)`;for(let e=0;e<60;e++)t.beginPath(),t.ellipse(n()*512,1024-n()*n()*520,14+n()*34,10+n()*26,0,0,Math.PI*2),t.fill();return}let a=e===2?7:9,o=1024/a;for(let e=0;e<a;e++)t.fillStyle=e%2?`#d4452f`:`#fbf5e9`,t.fillRect(0,1024-(e+1)*o-1,512,o+2);if(r(e===2?.08:.05),i(e===2?26:10,.06),e===3){t.fillStyle=`#e8bd55`;for(let e=1;e<a;e++)t.fillRect(0,1024-e*o-5,512,10);t.strokeStyle=`#e8bd55`,t.lineWidth=5;for(let e=0;e<512;e+=64)for(let[n,r]of[[30,1010],[20,1010],[10,1010]])t.beginPath(),t.arc(e+32,r,n,Math.PI,0),t.stroke()}})}function Sp(t,n,r,i){let a=yp[t],{H:o}=a,s=new B;n.add(s);let c=bp+o,l=a.lamp;c+1.2*l;let u=e=>a.r1+(a.r0-a.r1)*(1-U(e/o,0,1))**1.7,d=a.r1,f=W(t===1?`#6f6a62`:`#7d776d`,{roughness:.95}),p=W(t===1?`#4a4038`:`#3b3a42`,{roughness:t===1?.9:.55,metalness:t===1?.1:.35}),m=W(`#6b4630`),h=W(`#e8b84a`,{metalness:.55,roughness:.3,emissive:`#7a5410`,emissiveIntensity:.25}),g=t===3?h:p,_=t===1?W(`#8a5244`,{roughness:.9}):t===2?W(`#cc3f2c`,{roughness:.6}):new Bo({map:hp(),roughness:.55,side:2}),v=xp(t);v.wrapS=e,v.anisotropy=8;let y=new Bo({map:v,roughness:t===1?.95:.82});for(let e=0;e<a.rings;e++){let t=e/a.rings*o,n=(e+1)/a.rings*o,r=[];for(let e=0;e<=5;e++){let i=t+(n-t)*e/5;r.push([u(i),i])}let i=Nd(r,44),c=i.attributes.uv,l=i.attributes.position;for(let e=0;e<c.count;e++)c.setY(e,l.getY(e)/o);q(i,y,0,bp,0,s)}let b=zf(new Bo({color:`#46557e`,emissive:`#ffcf7a`,roughness:.3}),1.5,.05),x=W(`#7a5a40`,{roughness:.95}),S=(e,n,r=1,i=!1)=>{let a=new B,o=u(n)-.03;a.position.set(Math.sin(e)*o,bp+n,Math.cos(e)*o),a.rotation.y=e,a.scale.setScalar(r),s.add(a),q(J(.62,.66,.2),f,0,0,0,a),q(dp(.31,.2),f,0,.33,0,a),q(J(.42,.62,.06),b,0,0,.085,a).userData.noOutline=!0,q(dp(.21,.06),b,0,.31,.085,a).userData.noOutline=!0,q(J(.04,.84,.03),f,0,.1,.12,a).userData.noOutline=!0,q(J(.42,.04,.03),f,0,.05,.12,a).userData.noOutline=!0,q(J(.78,.09,.3),f,0,-.37,.05,a),i&&(q(J(.74,.13,.05),x,0,.16,.15,a).rotation.z=.22,q(J(.74,.13,.05),x,0,-.1,.15,a).rotation.z=-.16),t===3&&q(J(.86,.07,.34),h,0,.7,.05,a)};t===1?(S(i+1.3,2.3,1,!0),S(i-1.1,3.9,.95),S(i,3.2,.85,!0)):t===2?([[1.3,2.6],[3,4.5],[-1.2,6.3],[.5,8]].forEach(([e,t])=>S(i+e,t)),S(i,3.3,.9)):([[1.3,2.4],[3,3.4],[-1.2,5.8],[.5,6.9],[2.2,7.6],[-.6,10.3],[1.6,11.2],[3.6,10.6]].forEach(([e,t])=>S(i+e,t,1.05)),S(i,3.4,1),S(i,6.6,.95));let C=new B,w=u(.8)-.04;C.position.set(r.x*w,bp,r.z*w),C.rotation.y=i,s.add(C),q(J(.96,1.35,.16),m,0,.675,0,C),q(dp(.48,.16),m,0,1.35,0,C);for(let e of[-1,1])q(J(.22,1.4,.4),f,e*.59,.7,0,C);q(new Oo(.59,.115,8,18,Math.PI),t===3?h:f,0,1.38,.02,C,1,1,1.6);for(let e of[.4,1.1])q(J(.9,.07,.03),p,0,e,.09,C).userData.noOutline=!0;q(cp(.045,10,8),t===1?p:h,.3,.75,.11,C);let T=q(lp(.13,.13,.05,16),b,0,1.38,.08,C);T.rotation.x=Math.PI/2,T.userData.noOutline=!0;let E=new B;s.add(E),E.position.copy(C.position),E.rotation.y=i,q(J(1.7,.3,.55),f,0,-.3,1,E),q(J(1.45,.3,.5),f,0,-.45,1.42,E);let D=zf(new Bo({color:`#ffe0a0`,emissive:`#ffb04a`}),2.6,.2);q(J(.05,.05,.34),p,.86,1.75,.12,C),q(lp(.085,.07,.2,10),D,.86,1.6,.27,C).userData.noOutline=!0,q(lp(.02,.11,.08,10),p,.86,1.74,.27,C);let O=new B;if(O.position.copy(C.position),O.rotation.y=i,s.add(O),_p(O,-1.2,0,.2,1,Ld(`油`,{w:128,h:128,bg:`#f4ead5`,color:`#c8402f`,font:`bold 96px ${up}`})),_p(O,-1.75,0,-.25,.85),q(J(.5,.42,.5),W(`#a17a50`),1.3,.21,.15,O).rotation.y=.3,t===1){let e=[W(`#4f8a45`,{roughness:1}),W(`#6aa552`,{roughness:1})],t=new B;s.add(t);let n=Ad(5);for(let r=0;r<22;r++){let a=.2+n()*n()*4.6,o=i+2.4+(n()-.5)*1.5+a*.12,s=u(a)+.02,c=.2+n()*.22,l=q(cp(1,8,6),e[r%2],Math.sin(o)*s,bp+a,Math.cos(o)*s,t,c,c*.8,c*.45);l.rotation.y=o,l.userData.noOutline=!0}let r=new B;s.add(r);for(let[e,t,n]of[[-2.2,3.6,.42],[-2.55,3,.5]]){let a=i+e,o=q(J(.16,t,.16),x,Math.sin(a)*2.75,bp+t*.42,Math.cos(a)*2.75,r);o.rotation.set(0,a,0),o.rotateX(-n)}}if(t===3){q(Nd([[2.42,0],[2.95,0],[2.92,.2],[2.5,.26]],44),f,0,.43,0,s);let e=zf(new Bo({color:`#ffe2a0`,emissive:`#ffb34d`}),2.4,.1);for(let t=0;t<4;t++){let n=i+.8+t/4*Math.PI*2,r=new B;r.position.set(Math.sin(n)*2.72,.65,Math.cos(n)*2.72),s.add(r),q(lp(.07,.1,.5,8),f,0,.25,0,r),q(J(.2,.2,.2),e,0,.6,0,r).userData.noOutline=!0,q(Nd([[.001,.2],[.22,0],[.001,0]],4),f,0,.7,0,r).rotation.y=Math.PI/4}for(let e of[4.4,8.8]){let t=u(e),n=q(Nd([[t-.02,.5],[t+.3,.3],[t+.75,.02],[t+1,-.04],[t+1.08,.08],[t+1,.02],[t+.7,-.08],[t-.02,.05]],44),_,0,bp+e,0,s);n.userData.noOutline=!0,q(new Oo(t+1.05,.05,6,44),h,0,bp+e+.03,0,s).rotation.x=Math.PI/2,q(new Oo(t+.03,.08,8,40),h,0,bp+e+.56,0,s).rotation.x=Math.PI/2}q(new Oo(u(11.9)+.03,.07,8,40),h,0,12.35,0,s).rotation.x=Math.PI/2}q(Nd([[d-.04,-.75],[d+.08,-.5],[d+.42,-.14],[d+.72,0],[d+.72,.14],[.001,.14]],40),p,0,c,0,s);let k=d+.6,A=new B;s.add(A);let ee=t===3?24:20;for(let e=0;e<ee;e++){if(t===1&&(e%7==3||e%7==4||e===12))continue;let n=e/ee*Math.PI*2;q(lp(.03,.03,.78,6),g,Math.cos(n)*k,c+.53,Math.sin(n)*k,A).userData.noOutline=!0}for(let e of[.56,.92]){let n=q(new Oo(k,e>.6?.045:.025,6,40,t===1?Math.PI*1.25:Math.PI*2),g,0,c+e,0,s);n.rotation.x=Math.PI/2,n.userData.noOutline=e<.6}q(lp(d*.875,d*.9,.44*l,28),W(t===1?`#cfc6b4`:`#f6efe1`),0,c+.14+.22*l,0,s);let j=1.3*l,te=c+.14+.44*l+j/2,M=new Bo({color:`#fff3c4`,emissive:`#ffcf70`,emissiveIntensity:.3,transparent:!0,opacity:.55,roughness:.1});G(new $i(d*.8,d*.8,j,24,1,!0),M,0,te,0,s).castShadow=!1;let N=new B;s.add(N);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;q(J(.07,j,.07),g,Math.cos(t)*d*.81,te,Math.sin(t)*d*.81,N).userData.noOutline=!0}let P=te+j/2;q(lp(d*.89,d*.89,.12,28),g,0,P+.05,0,s);let ne=new Bo({color:`#fff7dc`,emissive:`#ffd27a`,emissiveIntensity:.4}),re=q(cp(.42*l,20,14),ne,0,te,0,s,1,1.2,1);if(re.castShadow=!1,re.userData.noOutline=!0,t>1)for(let e of[-.26,0,.26]){let t=q(new Oo(.44*l*Math.sqrt(1-(e/.5)**2),.022,6,24),h,0,te+e*l,0,s);t.rotation.x=Math.PI/2,t.userData.noOutline=!0}q(lp(.12,.2,j*.4,12),p,0,te-j*.3,0,s).userData.noOutline=!0;let ie=P+.11,ae;if(t===3){let e=d*1.3,t=q(Nd([[.001,2.1],[.16,1.9],[.4,1.3],[e*.5,.72],[e*.8,.32],[e,.1],[e+.14,.2],[e+.02,.02],[.001,0]],40),_,0,ie,0,s);t.userData.noOutline=!0,q(new Oo(e+.08,.055,6,40),h,0,ie+.14,0,s).rotation.x=Math.PI/2;let n=new B;s.add(n);for(let t=0;t<8;t++){let r=t/8*Math.PI*2;q(cp(.1,10,8),h,Math.cos(r)*(e+.1),ie+.22,Math.sin(r)*(e+.1),n)}ae=ie+2.1,q(cp(.26,16,12),h,0,ae+.16,0,s),q(cp(.15,14,10),h,0,ae+.52,0,s)}else{let e=t===1?.92:1;q(Nd([[.001,0],[d*1.11,0],[d*1.06,.1],[d*.84,.48],[d*.48,.92],[.19,1.2],[.001,1.3]],36),_,0,ie,0,s,1,e,1),ae=ie+1.3*e,t===1?q(J(.7,.05,.4),x,.52,ie+.62,.3,s).rotation.set(.3,.5,-.75):q(cp(.17,14,10),h,0,ae+.07,0,s)}q(lp(.012,.03,.7,6),g,0,ae+(t===3?.95:.5),0,s);let oe=new B;oe.position.set(0,ae+(t===3?1.12:.66),0),t===1&&(oe.rotation.z=.32),s.add(oe),q(J(.9,.03,.03),g,0,0,0,oe).userData.noOutline=!0;let se=q(new ea(.08,.2,8),g,.5,0,0,oe);se.rotation.z=-Math.PI/2,q(J(.2,.16,.02),g,-.42,0,0,oe).userData.noOutline=!0;let ce=[];if(t===3){let e=new Bo({color:`#d4452f`,side:2,roughness:.9}),t=zf(new Bo({color:`#e8553a`,emissive:`#ff6a3d`,roughness:.6}),1.6,.2);for(let n=0;n<8;n++){let r=n/8*Math.PI*2+.4,i=new B;i.position.set(Math.cos(r)*(k+.12),c-.1,Math.sin(r)*(k+.12)),i.rotation.y=-r+Math.PI/2,s.add(i),n%2?(G(new Co(.5,1.7),e,0,-.85,0,i),q(cp(.05,8,6),h,0,-1.75,0,i)):vp(i,0,-.75,0,t,.24),ce.push(i)}}Id(s,.028),oe.userData.live=!0;for(let e of ce)e.userData.live=!0;let F=If(s);return s.visible=!1,{group:s,lampMat:ne,glassMat:M,lampY:te,vane:oe,banners:ce,H:o,beam:a.beam,tilt:t===1?.32:0,bake:F}}function Cp(){let e=new B;e.position.copy(Xd);let t=new Bo({map:pp(),roughness:.95});t.map.repeat.set(9,1),q(Nd([[.001,-.7],[3.05,-.7],[3,.22],[2.86,.34],[2.7,bp],[.001,bp]],44),t,0,0,0,e),Id(e,.028);let n=new z(Kd.x-e.position.x,0,Kd.z-e.position.z).normalize(),r=Math.atan2(n.x,n.z),i=new z(e.position.x+n.x*3.2,zd,e.position.z+n.z*3.2),a=[null,1,2,3].map(t=>t?Sp(t,e,n,r):null),o=new ea(4.5,46,24,1,!0);o.translate(0,-23,0),o.rotateX(-Math.PI/2);let s=new Ro({uniforms:{uOpacity:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uOpacity; varying vec2 vUv; void main(){ float a=pow(clamp(vUv.y,0.0,1.0),2.2)*uOpacity; gl_FragColor=vec4(1.0,0.9,0.65,a);}`,transparent:!0,depthWrite:!1,blending:2,side:2}),c=new B;e.add(c);let l=new oi(o,s),u=new oi(o,s);u.rotation.y=Math.PI,c.add(l,u);let d=new ws(`#ffd58a`,0,40,1.4);e.add(d);let f={group:e,doorWorld:i,beams:c,models:a,lampWorld:new z,level:1,setBaked(e){for(let t of a)t&&t.bake.set(e)},setLevel(t,n=!0){f.level=t;let r=a[t];a.forEach((e,r)=>e&&(e.group.visible=n&&r===t)),c.position.y=r.lampY,c.scale.set(r.beam,r.beam,1),d.position.y=r.lampY,f.lampWorld.set(e.position.x,e.position.y+r.lampY,e.position.z)},setLight(e,t,n){let r=a[f.level],i=e*(e<.6?.85+Math.sin(n*13)*.08+Math.sin(n*31)*.05:1),o=Math.min(1,e*12);r.lampMat.emissiveIntensity=.4*o+i*(1+t*5),r.glassMat.emissiveIntensity=.2*o+i*t*1.6,s.uniforms.uOpacity.value=t*i*.3,c.visible=t>.02&&i>.02&&r.group.visible,d.intensity=t*i*60*r.beam,r.vane.rotation.y=Math.sin(n*.4)*.6+.5,r.banners.forEach((e,t)=>e.rotation.x=Math.sin(n*1.7+t)*.12)}};return f.setLevel(1),f}var wp={x:0,z:0,hw:4.35,hd:2.95,ridge:1.9,base:3.3,rise:2},Tp={x:5.6,z:-.1,w:3.9,d:3.5},Ep={x:2.7,z:-2.45};function Dp(e,t,n){let r=(e,n)=>{let r=Math.abs(n)/t.hd,i=Math.max(0,(Math.abs(e)-t.ridge)/(t.hw-t.ridge)),a=Math.min(1,Math.max(r,i)),o=Math.abs(e)/t.hw*r;return t.base+t.rise*(1-a)**1.55+.5*o**3},i=U(t.hw/4.35,.62,1),a=new Co(t.hw*2,t.hd*2,Math.round(t.hw*13),Math.round(t.hd*13.5));a.rotateX(-Math.PI/2);let o=a.attributes.position,s=a.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,r(o.getX(e),o.getZ(e))),s.setXY(e,s.getX(e)*t.hw*2.53,s.getY(e)*t.hd*2.71);a.computeVertexNormals(),G(a,n.tile,t.x,0,t.z,e).userData.noOutline=!0;let c=q(new Zi(.14*i,t.ridge*2,6,12),n.ridge,t.x,t.base+t.rise+.03,t.z,e);c.rotation.z=Math.PI/2;for(let a of[-1,1]){let o=q(new ea(.13*i*(t.gilt?1.5:1),.5*i*(t.gilt?1.7:1),10),n.gold,t.x+a*(t.ridge+.1),t.base+t.rise+.28*i,t.z,e);o.rotation.z=a*.5;for(let o of[-1,1]){let s=[];for(let e=0;e<=10;e++){let n=e/10,i=a*(t.ridge+n*(t.hw-t.ridge)),c=o*n*t.hd;s.push(new z(t.x+i,r(i,c)+.04,t.z+c))}G(new ko(new da(s),20,.09*i,8),t.gilt?n.gold:n.ridge,0,0,0,e);let c=s[s.length-1];q(cp(.12*i,10,8),n.gold,c.x,c.y+.05,c.z,e)}}return t.gilt&&q(cp(.2,14,10),n.gold,t.x,t.base+t.rise+.3,t.z,e),(e,n)=>r(e-t.x,n-t.z)}function Op(e,t,n,r,i,a,o){let s=new B;e.add(s);let c=Math.hypot(r-t,i-n),l=Math.max(2,Math.round(c/.62)),u=Math.atan2(i-n,r-t);s.position.set((t+r)/2,a,(n+i)/2),s.rotation.y=-u;for(let e=0;e<=l;e++){let t=-c/2+c*e/l,n=e===0||e===l;q(J(n?.11:.06,n?.62:.46,n?.11:.06),o.rail,t,n?.31:.23,0,s).userData.noOutline=!n,n&&q(cp(.075,8,6),o.gold,t,.68,0,s)}return q(J(c,.07,.09),o.rail,0,.47,0,s),q(J(c,.04,.05),o.rail,0,.23,0,s).userData.noOutline=!0,s}function kp(e,t,n){let{x:r,z:i,w:a,d:o,y0:s,h:c}=t,l=s+c;q(J(a,c+t.sink,o),n.plaster,r,s+(c-t.sink)/2,i,e),q(J(a+.06,.62,o+.06),n.wall,r,s+.31,i,e);for(let t of[-1,1]){for(let l of[-1,1])q(J(.2,c,.2),n.wood,r+a/2*t,s+c/2,i+o/2*l,e);q(J(.26,.2,o+.3),n.wood,r+a/2*t,l-.1,i,e)}for(let t of[-1,1])q(J(a+.3,.2,.26),n.wood,r,l-.1,i+o/2*t,e);let u=a/2+.52,d=o/2+.52;q(J(u*2,.1,d*2),n.woodLight,r,s-.05,i,e),Op(e,r-u,i+d,r+u,i+d,s,n),Op(e,r-u,i-d,r+u,i-d,s,n),Op(e,r-u,i-d,r-u,i+d,s,n),Op(e,r+u,i-d,r+u,i+d,s,n);let f=s+.62+(c-.82)/2,p=c-1.12,m=(t,s)=>{let c=Math.min(1.25,(a-.6)/t-.3);for(let l=0;l<t;l++){let u=r+(l-(t-1)/2)*((a-.5)/t);q(J(c+.2,p+.2,.1),n.wood,u,f,i+s*(o/2+.01),e);let d=q(new Co(c,p),n.win,u,f,i+s*(o/2+.07),e);d.castShadow=!1,s<0&&(d.rotation.y=Math.PI)}};m(t.win,1),m(Math.max(1,t.win-1),-1);for(let t of[-1,1]){let o=q(new Qi(p*.5,24),n.win,r+t*(a/2+.012),f,i,e);o.rotation.y=t*Math.PI/2,o.castShadow=!1,q(new Oo(p*.5+.02,.05,8,24),n.wood,r+t*(a/2+.012),f,i,e).rotation.y=Math.PI/2}Dp(e,{x:r,z:i,base:l,...t.roof},n);for(let a of[-1,1])n.lanterns.push(vp(e,r+a*(t.roof.hw-.45),l-.5,i+t.roof.hd-.42,n.lantern,.2));return l}function Ap(){let e=new B;e.position.copy(Zd);let t=[null,new B,new B,new B];e.add(t[1],t[2],t[3]);let n=gp(),r={wood:W(`#4e2c1e`),woodLight:W(`#a5754a`),wall:W(`#c4452f`,{roughness:.7}),rail:W(`#d4452f`,{roughness:.55}),plaster:W(`#f6ecd8`,{roughness:.95}),tile:new Bo({map:hp(),side:2,roughness:.6}),ridge:W(`#1f5a4c`),gold:W(`#e8b84a`,{metalness:.5,roughness:.32,emissive:`#7a5410`,emissiveIntensity:.2}),win:zf(new Bo({map:n,emissiveMap:n,emissive:`#ffb64d`,roughness:.8}),.9,.12),lantern:zf(new Bo({color:`#e8553a`,emissive:`#ff6a3d`,roughness:.6}),1.5,.18),brick:W(`#a8604a`,{roughness:.9}),brickDark:W(`#6a3a30`,{roughness:.9}),lanterns:[]},{wood:i,woodLight:a,wall:o,plaster:s,gold:c}=r,l=new Bo({map:pp(),roughness:.95});l.map.repeat.set(5,.5);let u=t[1];q(J(7.3,1,4.5),l,0,-.1,0,u),q(J(6.6,.9,3.8),o,0,.85,0,u),q(J(6.6,2,3.8),s,0,2.3,0,u);for(let e of[-3.3,-1.1,1.1,3.3])q(J(.24,2.9,.24),i,e,1.85,1.92,u),Math.abs(e)>3&&q(J(.24,2.9,.24),i,e,1.85,-1.92,u);q(J(6.9,.22,.28),i,0,3.2,1.92,u),q(J(6.9,.22,.28),i,0,3.2,-1.92,u);for(let e of[-1,1]){q(J(.28,.22,4),i,e*3.3,3.2,0,u),q(J(2.1,.14,.2),i,e*2.2,1.32,1.93,u);let t=new B;u.add(t);for(let n=0;n<5;n++)q(J(.07,.86,.05),i,e*(1.4+n*.42),.86,1.92,t).userData.noOutline=!0}q(J(7.2,.14,4.5),i,0,3.32,0,u),Dp(u,wp,r);let d=(e,t,n,i)=>{q(J(i,n-t,i),r.brick,Ep.x,(t+n)/2,Ep.z,e),q(J(i+.16,.14,i+.16),r.brickDark,Ep.x,n-.07,Ep.z,e)},f=[0,6.1,8.8,11.8];d(u,-.1,f[1]-.1,.62);let p=[];for(let t=0;t<6;t++){let t=new oi(cp(1,12,8),new Bo({color:`#ffffff`,transparent:!0,opacity:0,roughness:1,depthWrite:!1}));e.add(t),p.push(t)}let m=zf(new Bo({color:`#5a3020`,emissive:`#ff9a48`,roughness:1}),1.3,.22);q(J(1.98,1.25,.1),m,0,1.92,1.88,u).userData.noOutline=!0,q(J(2.5,.1,.62),a,0,1.32,2.1,u),q(J(1.98,.9,.12),o,0,.85,1.9,u).userData.noOutline=!0;let h=W(`#f3ede0`);for(let[e,t]of[[-.75,`#c8402f`],[-.35,`#35507a`]])q(Nd([[.001,0],[.06,0],[.12,.09],[.1,.09],[.001,.03]],14),W(t),e,1.37,2.15,u);q(Nd([[.001,0],[.07,0],[.085,.14],[.03,.22],[.03,.3],[.001,.3]],12),W(`#4e7a5c`,{roughness:.3}),.9,1.37,2.1,u);let g=new B;g.position.set(.42,1.37,2.14),u.add(g),q(cp(.11,14,10),h,0,.1,0,g,1,1.05,.95),q(cp(.095,14,10),h,0,.26,.01,g);for(let e of[-1,1])q(new ea(.035,.07,8),h,e*.06,.35,0,g);let _=q(new Zi(.03,.09,4,8),h,.105,.24,.03,g);q(new Oo(.075,.016,6,14),W(`#c8402f`),0,.185,.01,g).rotation.x=Math.PI/2,q(cp(.022,8,6),c,0,.165,.08,g);for(let e of[-1,1])q(cp(.013,6,5),W(`#2a1c1c`),e*.035,.275,.092,g).userData.noOutline=!0;for(let e of[-1,1]){q(J(1.7,1.25,.1),i,e*2.2,2.15,1.9,u),q(new Co(1.5,1.05),r.win,e*2.2,2.15,1.96,u).castShadow=!1;let t=q(new Qi(.55,28),r.win,e*3.31,2.2,.2,u);t.rotation.y=e*Math.PI/2,t.castShadow=!1;let n=q(new Oo(.57,.06,8,28),i,e*3.31,2.2,.2,u);n.rotation.y=Math.PI/2}let v=Ld(`食`,{bg:`#2e3f6e`,color:`#f4ead5`,font:`bold 170px ${up}`}),y=[];for(let e=0;e<3;e++){let t=v.clone();t.needsUpdate=!0,t.repeat.set(1/3,1),t.offset.set(e/3,0);let n=new oi(new Co(.64,.8),new Bo({map:t,side:2,roughness:.9})),r=new B;r.position.set(-.66+e*.66,2.56,2),n.position.y=-.4,n.castShadow=!0,r.add(n),u.add(r),y.push(r)}q(lp(.025,.025,2.2,6),i,0,2.57,2,u).rotation.z=Math.PI/2;let b=Ld(`交界食堂`,{w:512,h:128,bg:`#3a2418`,color:`#e8c06a`,font:`bold 84px ${up}`});q(J(2.9,.74,.08),i,0,2.99,2.02,u),q(J(2.7,.58,.06),new Bo({map:b,roughness:.8}),0,2.99,2.07,u).userData.noOutline=!0;for(let e of[-1,1])q(J(.08,.08,.7),i,e*1.55,2.85,2.25,u),r.lanterns.push(vp(u,e*1.55,2.15,2.5,r.lantern,.3));let x=zf(new Bo({color:`#fff0c0`,emissive:`#ffc35a`}),3,.3),S=zf(new Bo({color:`#ffd0c0`,emissive:`#ff7a5a`}),3,.3),C=[],w=new B;u.add(w);for(let e=0;e<=12;e++){let t=e/12,n=-4+t*8,r=3.12-Math.sin(t*4%1*Math.PI)*.16;if(C.push(new z(n,r,2.78)),e>0&&e<12){let t=q(cp(.065,10,8),e%2?x:S,n,r-.07,2.78,w);t.userData.noOutline=!0,t.castShadow=!1}}G(new ko(new da(C),40,.012,5),i,0,0,0,w).userData.noOutline=!0;let T=Ld(`酒`,{w:128,h:128,bg:`#f4ead5`,color:`#2e3f6e`,font:`bold 96px ${up}`});_p(u,-3.85,-.05,1.3,1.05,T).rotation.y=.3,_p(u,-3.9,-.05,.5,1.05,T).rotation.y=-.2,_p(u,-3.87,.78,.9,.95,T).rotation.y=.1;let E=W(`#8a6444`),D=W(`#d9b98a`),O=new B;u.add(O);for(let e=0;e<6;e++){let t=e<3?0:e<5?1:2,n=e<3?e:e<5?e-3+.5:1,r=q(lp(.11,.11,.7,10),E,-2.75+n*.23,.52+t*.19,2.08,O);r.rotation.x=Math.PI/2,q(lp(.085,.085,.01,10),D,0,.352,0,r).userData.noOutline=!0}q(J(1.3,.08,.36),a,2.25,.82,2.2,u);for(let e of[1.7,2.8])q(J(.08,.42,.3),i,e,.6,2.2,u);q(J(.62,.5,.62),W(`#a17a50`),3.3,.2,2.66,u).rotation.y=.2,q(J(.5,.4,.5),W(`#8f6a44`),3.34,.64,2.62,u).rotation.y=-.3;let k=q(Nd([[.001,0],[.2,0],[.28,.34],[.24,.36],[.001,.3]],16),W(`#4a6a8a`),-3.2,-.05,2.62,u);for(let e=0;e<5;e++)q(cp(.2,10,8),W(e%2?`#5c9a5a`:`#3d7448`),Math.cos(e*1.4)*.12,.55+e%3*.16,Math.sin(e*1.4)*.12,k,.5,1.5,.5).rotation.set(Math.sin(e)*.5,0,Math.cos(e*1.4)*.5);u=t[2],kp(u,{x:0,z:0,w:5.8,d:2.6,y0:4.32,h:2.25,sink:.5,win:3,roof:{hw:3.75,hd:2.15,ridge:1.75,rise:1.5}},r),d(u,f[1]-.1,f[2]-.1,.54);let A=Tp;q(J(A.w+.3,1,A.d+.4),l,A.x,-.1,A.z,u),q(J(A.w,.9,A.d),o,A.x,.85,A.z,u),q(J(A.w,1.7,A.d),s,A.x,2.15,A.z,u);for(let e of[-1,1]){for(let t of[-1,1])q(J(.22,2.7,.22),i,A.x+e*(A.w/2),1.75,A.z+t*(A.d/2),u);q(J(.26,.2,A.d+.3),i,A.x+e*(A.w/2),2.95,A.z,u)}for(let e of[-1,1])q(J(A.w+.3,.2,.26),i,A.x,2.95,A.z+e*(A.d/2),u);let ee=A.z+A.d/2,j=q(new Qi(.66,28),r.win,A.x-.85,1.95,ee+.012,u);j.castShadow=!1,q(new Oo(.68,.07,8,28),i,A.x-.85,1.95,ee+.012,u),q(J(1.15,1.9,.08),i,A.x+.95,1.3,ee+.01,u),q(new Co(.95,1.6),r.win,A.x+.95,1.3,ee+.06,u).castShadow=!1;let te=Ld(`茶`,{bg:`#a8301f`,color:`#f4ead5`,font:`bold 170px ${up}`}),M=new B;M.position.set(A.x+.95,2.4,ee+.12),u.add(M);let N=new oi(new Co(1.1,.6),new Bo({map:te,side:2,roughness:.9}));N.position.y=-.3,N.castShadow=!0,M.add(N),y.push(M),q(new Co(1.5,.95),r.win,A.x+A.w/2+.012,2.1,A.z,u).rotation.y=Math.PI/2,q(J(.08,1.15,1.7),i,A.x+A.w/2-.02,2.1,A.z,u),Dp(u,{x:A.x+.05,z:A.z,hw:2.5,hd:2.3,ridge:.9,base:3.02,rise:1.25},r),r.lanterns.push(vp(u,A.x-.85,2.72,ee+.42,r.lantern,.22)),q(J(1.5,.1,.42),a,A.x-.85,.38,ee+.42,u);for(let e of[-.6,.6])q(J(.1,.38,.36),i,A.x-.85+e,.19,ee+.42,u);u=t[3],kp(u,{x:0,z:0,w:4.9,d:1.95,y0:7.32,h:2.1,sink:.6,win:2,roof:{hw:3.25,hd:1.8,ridge:1.45,rise:1.5,gilt:!0}},r),d(u,f[2]-.1,f[3]-.1,.46),kp(u,{x:A.x+.05,z:A.z,w:2.9,d:2.2,y0:3.7,h:1.9,sink:.5,win:2,roof:{hw:2.05,hd:1.7,ridge:.75,rise:1.1}},r);let P=Ld(`交界食堂`,{w:128,h:512,bg:`#b8321f`,color:`#f3d27a`,vertical:!0,font:`bold 96px ${up}`});for(let e of[-1,1]){let t=new B;t.position.set(e*2.72,6.42,1.94),u.add(t);let n=new oi(new Co(.5,1.95),new Bo({map:P,side:2,roughness:.9}));n.position.y=-1,n.castShadow=!0,t.add(n),q(lp(.03,.03,.66,6),c,0,-.02,0,t).rotation.z=Math.PI/2,y.push(t)}let ne=Ld(`食`,{w:256,h:256,bg:`#e8b84a`,color:`#a8301f`,font:`bold 190px ${up}`});q(lp(.62,.62,.08,28),c,0,8.58,1.02,u).rotation.x=Math.PI/2;let re=q(new Qi(.52,28),new Bo({map:ne,roughness:.5}),0,8.58,1.07,u);re.userData.noOutline=!0,re.castShadow=!1;let ie=new ws(`#ffad66`,0,14,1.6);ie.position.set(0,2.4,3.2),e.add(ie);for(let e of t)e&&Id(e,.024);for(let e of[...y,...r.lanterns,_])e.userData.live=!0;let ae=t.map(e=>e?If(e):null),oe={x:Zd.x,z:Zd.z,hw:4,hd:2.5},se={x:Zd.x+A.x,z:Zd.z+A.z,hw:A.w/2+.3,hd:A.d/2+.3},ce={group:e,tiers:t,level:1,pantry:new z(Zd.x,K.h,Zd.z+2.6),obstacles:[oe],wingRect:{x0:se.x-se.hw-.4,x1:se.x+se.hw+.4,z0:se.z-se.hd-.4,z1:se.z+se.hd+.3},setBaked(e){for(let t of ae)t&&t.set(e)},setLevel(e){ce.level=e,t.forEach((t,n)=>t&&(t.visible=n<=e)),ce.obstacles=e>=2?[oe,se]:[oe]},update(e,t){y.forEach((t,n)=>t.rotation.x=Math.sin(e*1.6+n)*.09),r.lanterns.forEach((t,n)=>t.rotation.z=Math.sin(e*1.2+n*2)*.07),_.rotation.x=-.4+Math.sin(e*3)*.5,ie.intensity=t*8;let n=f[ce.level];p.forEach((r,i)=>{let a=(e*.16+i/p.length)%1;r.position.set(Ep.x+a*1.4+Math.sin(a*6+i)*.2,n+a*3,Ep.z+Math.cos(a*5+i*2)*.15),r.scale.setScalar(.22+a*.75),r.material.opacity=Math.min(1,a*6)*(1-a)*.5*(1-t*.5)})}};return ce.setLevel(1),ce}function jp(){let e=new B,t=W(`#5b3a24`),n=zf(new Bo({color:`#ffe2a0`,emissive:`#ffb34d`}),2.2,.1),r=new Ti({color:`#fff4d6`,transparent:!0,opacity:.55}),i=Bf(),a=new Bo({map:i,roughness:.9}),o={group:e,grid:null,top:null,rebuild:s};function s(){for(let t of[...e.children])e.remove(t),t.traverse(e=>e.geometry?.dispose());i.repeat.set(K.w/3,K.d/3);let s=G(J(K.w,.3,K.d),a,K.cx,K.h-.15,K.cz,e);s.castShadow=!1;for(let[n,r,i,a]of[[K.cx,K.z0,K.w+.24,.24],[K.cx,K.z0+K.d,K.w+.24,.24],[K.x0,K.cz,.24,K.d],[K.x0+K.w,K.cz,.24,K.d]])G(J(i,.4,a),t,n,K.h-.16,r,e);for(let r of[0,1])for(let i of[0,1]){let a=K.x0+r*K.w,o=K.z0+i*K.d;q(lp(.11,.13,1.1,10),t,a,K.h+.3,o,e),q(J(.2,.2,.2),n,a,K.h+.95,o,e).userData.noOutline=!0,q(Nd([[.001,.14],[.2,0],[.001,0]],4),t,a,K.h+1.05,o,e).rotation.y=Math.PI/4}q(J(2.2,.14,.5),t,K.cx,K.h-.2,K.z0+K.d+.36,e);let c=[];for(let e=0;e<=K.cols;e++){let t=K.x0+e*K.cell;c.push(new z(t,K.h+.02,K.z0),new z(t,K.h+.02,K.z0+K.d))}for(let e=0;e<=K.rows;e++){let t=K.z0+e*K.cell;c.push(new z(K.x0,K.h+.02,t),new z(K.x0+K.w,K.h+.02,t))}let l=new Li(new gr().setFromPoints(c),r);l.visible=!1,e.add(l),Id(e,.02),o.grid=l,o.top=s}return s(),o}function Mp(){let e=new B,t=Bf(`#9a6c44`,`#5e3f26`,6),n=Yd.x1-Yd.x0;t.repeat.set(n/2.5,1),G(J(n,.22,Yd.w),new Bo({map:t,roughness:.9}),(Yd.x0+Yd.x1)/2,Yd.h-.11,Yd.z,e);let r=W(`#4f3420`),i=W(`#d8c9a0`),a=0;for(let t=Yd.x0+1;t<=Yd.x1;t+=2.6,a++){for(let n of[-1,1]){let o=Yd.h+4.2,s=(a+ +(n>0))%3==0,c=Yd.z+n*(Yd.w/2-.08);q(lp(.15,.17,o+(s?.5:0),10),r,t,Yd.h-o/2+.3+(s?.25:0),c,e),s&&(q(new Oo(.17,.045,6,14),i,t,Yd.h+.5,c,e).rotation.x=Math.PI/2)}q(J(.16,.14,Yd.w+.3),r,t,Yd.h-.3,Yd.z,e).userData.noOutline=!0}let o=zf(new Bo({color:`#ffd27a`,emissive:`#ffb347`}),2.4,.15),s=Yd.x1-.4,c=Yd.z-Yd.w/2+.2;q(lp(.07,.09,2.6,8),r,s,Yd.h+1.3,c,e),q(J(.7,.07,.07),r,s-.25,Yd.h+2.5,c,e),vp(e,s-.52,Yd.h+1.95,c,o,.2),q(J(.6,.5,.6),W(`#a17a50`),Yd.x1-2.6,Yd.h+.25,Yd.z-.75,e).rotation.y=.2,_p(e,Yd.x1-3.4,Yd.h,Yd.z-.8,.85);let l=q(new Oo(.26,.07,6,16),i,Yd.x0+3,Yd.h+.07,Yd.z+.8,e);return l.rotation.x=Math.PI/2,q(new Oo(.2,.07,6,16),i,Yd.x0+3,Yd.h+.19,Yd.z+.8,e).rotation.x=Math.PI/2,Id(e,.02),Pf(e),{group:e}}function Np(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,Pp(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>Pp(e,c,l));return h.setIndex(u),h}function Pp(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Fp=[{name:`普通`,color:`#e8dcc4`,mult:1},{name:`优质`,color:`#f2c14e`,mult:1.6},{name:`异彩`,color:`#d08cff`,mult:3}],Ip={fish:{name:`小鱼`,kind:`food`,lv:1,color:`#8fc3e6`,icon:`鱼`,desc:`潮水带来的小银鱼。`},kelp:{name:`海带`,kind:`food`,lv:1,color:`#5f9a55`,icon:`藻`,desc:`厚实的海带，可以煮汤。`},clam:{name:`花蛤`,kind:`food`,lv:1,color:`#e6cda8`,icon:`蛤`,desc:`藏在湿沙里的花蛤。`},shrimp:{name:`红虾`,kind:`food`,lv:2,color:`#ef7d5e`,icon:`虾`,desc:`灯光照得更远后，才会被潮水带来。`},grape:{name:`海葡萄`,kind:`food`,lv:2,color:`#86cf72`,icon:`葡`,desc:`一串串亮晶晶的海葡萄。`},snail:{name:`星螺`,kind:`food`,lv:3,color:`#f3bd74`,icon:`螺`,desc:`壳上有星星纹路的深海螺。`},moonfish:{name:`月光鱼`,kind:`food`,lv:3,color:`#d6e8ff`,icon:`月`,desc:`只在明灯下出现，会微微发光。`},wood:{name:`漂流木`,kind:`mat`,lv:1,color:`#b08a5e`,icon:`木`,fuel:1,desc:`建材，也能当灯油烧（+1）。`},iron:{name:`沉船铁件`,kind:`mat`,lv:1,color:`#8a94a3`,icon:`铁`,desc:`误入妖怪海域的船留下的零件。`},algae:{name:`萤藻`,kind:`fuel`,lv:1,color:`#a8f5df`,icon:`萤`,fuel:3,desc:`会发光的海藻，上好的灯油（+3）。`},copper:{name:`铜料`,kind:`mat`,lv:99,color:`#eaa56a`,desc:`妈妈留下的铜料，修灯座用的。`},stone:{name:`石料`,kind:`mat`,lv:99,color:`#c2bdb2`,desc:`妈妈留下的石料，打地基用的。`}},Lp={wood:44,iron:5,copper:2,stone:6,fish:4,kelp:4,clam:4},Rp={floor:[160],favorStep:[40,120,180],atmos:[10,13,16,18],v:2};function zp(e,t){let n=Math.max(0,t-1),r=Rp.favorStep[Math.min(n,Rp.favorStep.length-1)];return{favor:Math.max(Rp.floor[n]||0,Math.ceil((e+r)/10)*10),atmos:Rp.atmos[Math.min(n,Rp.atmos.length-1)],v:Rp.v}}var Bp={name:`交界食堂`,cost:{wood:8,stone:6},desc:`一片给客人坐的木台，加一间能做饭、也能睡觉的小屋。`},Vp={2:{name:`扩建 · 二层楼`,cost:{wood:24},size:`8 × 6`,desc:`木台向东、向南各扩一排；食堂加盖二层和东厢。`},3:{name:`扩建 · 汤屋楼阁`,cost:{wood:45},size:`9 × 7`,desc:`木台再扩一圈；食堂加盖三层金顶，东厢起楼，烟囱也跟着长高。`}},Hp={hits:3,woodPerHit:1,fellBonus:1,regrowDays:1},Up=e=>Math.min(14,Math.round(Math.sqrt(Math.max(0,e))*1.1)),Wp={1:{fish:3,kelp:3.4,clam:4,wood:5.5,iron:1.1,algae:1.2},2:{fish:2.8,kelp:2.8,clam:3,wood:5,iron:1.6,algae:1.5,shrimp:3,grape:2.2},3:{fish:2.6,kelp:2.8,clam:2.8,wood:5,iron:2,algae:1.8,shrimp:2.5,grape:2,snail:2,moonfish:1.8}},Gp={baseCount:13,perLevel:3,bigTideMult:1.6,netMult:1.4,quality:{normal:[.17,.04],big:[.3,.1]},giftChance:.4,stolenReturnChance:.35,morningCount:15,morningPerLevel:2,morningFood:2.4,firstStock:4,morningRise:.45,morningLevel:{neap:-.6,spring:-1}},Kp={skewer:{name:`烤鱼串`,lv:1,need:{fish:1},price:6,time:2.5,icon:`串`,color:`#d99a5b`},soup:{name:`海带花蛤汤`,lv:1,need:{kelp:1,clam:1},price:10,time:3,icon:`汤`,color:`#cfd9a6`},tempura:{name:`红虾天妇罗`,lv:2,need:{shrimp:2},price:18,time:3.5,icon:`炸`,color:`#f0c460`},bowl:{name:`海葡萄鱼饭`,lv:2,need:{grape:1,fish:1,kelp:1},price:24,time:4,icon:`饭`,color:`#a6d585`},snailyaki:{name:`星螺烧`,lv:3,need:{snail:1,clam:1},price:32,time:4,icon:`烧`,color:`#ee9c52`},chazuke:{name:`月光茶泡饭`,lv:3,need:{moonfish:1,kelp:1},price:38,time:4.5,icon:`月`,color:`#dce9ff`}},qp={jelly:{name:`水母灵`,kind:`normal`,lv:1,model:`jelly`,orders:[`skewer`,`soup`],tip:1,hello:[`咕噜……好香。`,`这里的灯，暖暖的。`],thanks:[`好吃，身体都变透明了。`,`明天还来。`]},puffer:{name:`河豚丸`,kind:`normal`,lv:1,model:`puffer`,orders:[`soup`,`skewer`],tip:1.1,hello:[`快点快点，饿得要鼓起来了！`],thanks:[`呼——舒服了。`]},octo:{name:`章鱼小僧`,kind:`normal`,lv:2,model:`octo`,orders:[`tempura`,`bowl`,`soup`],tip:1.2,hello:[`施主，贫僧化个缘。`],thanks:[`善哉，善哉。`]},angler:{name:`灯笼鱼`,kind:`normal`,lv:2,model:`angler`,orders:[`bowl`,`tempura`,`skewer`],tip:1.2,hello:[`我也提着一盏小灯哦。`],thanks:[`你的灯比我的亮多了。`]},seabunny:{name:`海兔仙`,kind:`normal`,lv:3,model:`seabunny`,orders:[`chazuke`,`snailyaki`,`bowl`],tip:1.4,hello:[`听说明灯下有好吃的。`],thanks:[`月光的味道……`]},hermit:{name:`寄居蟹宝宝`,kind:`special`,lv:1,model:`hermit`,orders:[`soup`,`skewer`,`tempura`],tip:1,hello:[`背、背着宝贝走了好远……`],thanks:[`这个给你，是我在海底捡到的！`]},xiaoxi:{name:`小汐`,kind:`special`,lv:1,model:`seahorse`,orders:[`soup`],tip:1.2,tutorial:!0,hello:[`灯……亮了呢。好久没有看见这座塔亮起来了。`],thanks:[`好好喝！`]},whale:{name:`白鲸灵`,kind:`big`,model:`whale`,orders:[`soup`,`skewer`],reward:{favor:40,token:`whaleScale`},hello:[`小五，我又循着光来了。`],thanks:[`还是这个味道。`,`灯要一直亮着啊，小五。`]},dragon:{name:`龙之子`,kind:`big`,model:`dragon`,orders:[`tempura`,`bowl`],reward:{favor:80,token:`dragonTear`},hello:[`听说这里有人类的灯？哼，我才不是专门来吃饭的。`],thanks:[`……再来一份也不是不行。`,`这个给你，「龙泪珠」。别弄丢了，笨蛋守塔人。`]}},Jp=[`jelly`,`puffer`,`octo`,`angler`,`seabunny`],Yp={whaleScale:{name:`鲸歌之鳞`,desc:`白鲸灵的信物。可以让灯塔升到第 2 级。`},dragonTear:{name:`龙泪珠`,desc:`龙之子的信物。可以让灯塔升到第 3 级。`}},Xp={bell:{name:`醒神铃`,hint:`据说做机器的工坊很想要它：摇一摇，整夜都不困。`,trade:`robot`,icon:`铃`},conch:{name:`潮音螺`,hint:`据说做机器的工坊也想要它：贴在耳边，能听见客人心里想吃什么。`,trade:`chef`,icon:`螺`},pearl:{name:`忆往珠`,hint:`据说开馆子的老厨子很想要它：能尝到过去的味道。`,trade:`pot`,icon:`珠`},mirage:{name:`蜃气贝`,hint:`据说跑船的渔队很想要它：能看见海里藏着什么。`,trade:`net`,icon:`贝`}},Zp={robot:{name:`赶海机器人`,from:`机械工坊`,desc:`退潮时自己去沙滩捡东西。背篓很小，装满就得送回木台西边的货箱，再回去捡。`},chef:{name:`掌勺机器人`,from:`机械工坊`,desc:`看得懂客人想吃什么：有灶台就上灶台做，没有就找炭炭做，做好了自己端上桌。刚出厂手脚慢。`},pot:{name:`名厨铜锅`,from:`老厨子`,desc:`做菜速度翻倍（炭炭和灶台都算）。`},net:{name:`大渔网`,from:`渔队`,desc:`每次潮水带来的东西多 40%。`},bell:{name:`驱妖铃`,from:`行商`,desc:`守夜时挥灯的范围更大、威力翻倍。`}},Qp={speed:3.4,carry:[1,2,4],upgrades:[{cost:40,name:`双格背篓`},{cost:90,name:`四格大背篓`}]},$p=e=>Qp.carry[Math.min(Qp.carry.length,Math.max(1,e||1))-1],em={speed:[2.2,3,3.8],cook:[1.6,1,.65],grades:[`学徒`,`熟手`,`主厨`],upgrades:[{cost:45,name:`快火灶芯`},{cost:100,name:`主厨机芯`}]},tm=(e,t)=>Math.min(t,Math.max(1,e||1))-1,nm=e=>em.speed[tm(e,em.speed.length)],rm=e=>em.cook[tm(e,em.cook.length)],im=[{id:`oil`,name:`灯油桶`,desc:`灯油 +4`,cost:8},{id:`wood`,name:`木料一捆`,desc:`漂流木 ×3`,cost:6},{id:`iron`,name:`铁件一捆`,desc:`沉船铁件 ×2`,cost:9},{id:`bell`,name:`驱妖铃`,desc:Zp.bell.desc,cost:30,once:!0},{id:`robotUp`,name:`背篓改装`,desc:``,cost:0,workshop:!0},{id:`chefUp`,name:`掌勺改装`,desc:``,cost:0,workshop:!0}],am={1:{name:`残灯`,cap:10,need:3,repair:{wood:4,iron:2,copper:2},repairOil:6,unlock:``},2:{name:`重燃`,cap:14,need:5,cost:{wood:6,iron:2,token:`whaleScale`},unlock:`潮水开始带来红虾和海葡萄；解锁天妇罗和鱼饭；章鱼小僧、灯笼鱼会循光而来。`,foods:`红虾和海葡萄`},3:{name:`明灯`,cap:18,need:7,cost:{wood:10,iron:5,token:`dragonTear`},unlock:`潮水开始带来星螺和月光鱼；解锁星螺烧和茶泡饭；海兔仙会循光而来。`,foods:`星螺和月光鱼`}},om={table:{name:`食台`,cost:{wood:3},seat:!0,atmos:0,desc:`矮桌加坐垫，可以接待一位客人。`},lanternPost:{name:`红灯笼柱`,cost:{wood:2,iron:1},atmos:2,desc:`夜里会亮起来。氛围 +2`},stoneLantern:{name:`石灯笼`,cost:{iron:2},atmos:2,desc:`老派的石灯笼。氛围 +2`},pine:{name:`盆栽小松`,cost:{wood:1,kelp:1},atmos:1,desc:`海风吹不倒的小松。氛围 +1`},chime:{name:`风铃架`,cost:{iron:1,clam:2},atmos:1,desc:`贝壳做的风铃。氛围 +1`},fence:{name:`朱漆栏杆`,cost:{wood:1},atmos:.5,edge:!0,desc:`装在格子的边线上，不占格子。氛围 +0.5`},flowerBox:{name:`花箱`,cost:{wood:2},atmos:1,desc:`一箱岛上的野花。氛围 +1`},andon:{name:`行灯`,cost:{wood:1,algae:1},atmos:2,desc:`纸糊的落地灯，夜里很暖。氛围 +2`},sakuraPot:{name:`盆栽樱`,cost:{wood:2,clam:1},atmos:2,desc:`一小株四季都开的樱。氛围 +2`},kamado:{name:`灶台`,cost:{wood:3,iron:2},atmos:1,stove:!0,desc:`掌勺机器人的灶：它在这里自己开火，不用排炭炭的队。氛围 +1`}},sm=[`table`,`fence`,`flowerBox`,`andon`,`lanternPost`,`stoneLantern`,`pine`,`sakuraPot`,`chime`,`kamado`],cm={day:{name:`白天 · 满潮营业`,morning:`上午 · 潮水渐涨`,dur:150},ebb:{name:`傍晚 · 退潮赶海`,dur:75,springDur:105},night:{name:`夜晚`,dur:45}},lm={spawnInterval:13,earlyPace:{2:1.6,3:1.45,4:1.3,5:1.15},leanPace:[.4,.6,.8],orderBySpare:[.55,.8,1],shortDish:.12,firstSpawn:4,patience:55,bigPatience:95,eatTime:4,atmosSpawnBonus:.03,atmosTipBonus:.03,atmosCap:20,specialChance:.4,newDishEase:[.3,.3,.55],newDishShort:.05};function um(e,t){let n=Kp[t];if(!n)return 0;if(n.lv<=1)return 1;let r=-1/0;for(let t in n.need){if(Ip[t].lv<=1)continue;let n=e.found[t];if(n===void 0)return 0;r=Math.max(r,n)}let i=lm.newDishEase[Math.max(0,e.day-r)];return i===void 0?1:i}var dm={raidDuration:55,hitCooldown:.42,radius:2.5,bellRadius:3.4,fleeSpeed:2.3,grabTime:2.6,kinds:{shrimp:{name:`虾兵`,hp:2,speed:1.75,coins:[2,5],furniture:.5},crab:{name:`蟹将`,hp:4,speed:1.2,coins:[5,9],furniture:.85}}},fm=`虾兵蟹将`,pm=e=>e%3==0,mm=(e,t={})=>W(e,{roughness:.92,...t}),hm=(e,t=16,n=12)=>new Do(e,t,n);function gm(e,t,n,r,i,a,o=1,s=1,c=1){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}function _m(e,t=.1,n=3){let r=new bo(1,n);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r=Np(r,1e-4);let i=r.attributes.position,a=new z;for(let n=0;n<i.count;n++){a.fromBufferAttribute(i,n);let r=Math.sin(a.x*3.1+e)*Math.cos(a.y*2.7+e*1.7)*Math.sin(a.z*2.9+e*.6)+.5*Math.sin(a.x*6.3+e*2.1)*Math.sin(a.z*5.7+e);a.multiplyScalar(1+r*t),i.setXYZ(n,a.x,a.y,a.z)}return r.computeVertexNormals(),r}function vm(e,t=-.18,n=.34){let r=e.attributes.normal,i=new Float32Array(r.count*3),a=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<r.count;e++){let o=r.getY(e)+r.getX(e)*.22,s=a(t-.07,t+.07,o),c=a(n-.07,n+.07,o);i[e*3]=.52+.3*s+.3*c,i[e*3+1]=.66+.22*s+.2*c,i[e*3+2]=.74+.1*s+.06*c}return e.setAttribute(`color`,new tr(i,3)),e}var ym=e=>mm(e,{vertexColors:!0}),bm=mm(`#8a5c3c`),xm=mm(`#9a5a40`),Sm=[ym(`#3a8458`),ym(`#46925a`),ym(`#559f5e`)],Cm=[ym(`#3a8a58`),ym(`#4c985c`)],wm=[ym(`#5aa648`),ym(`#6cb44c`),ym(`#7cbe50`)],Tm=[ym(`#f58fb6`),ym(`#fba6c6`),ym(`#ffbcd4`)],Em=[0,1,2].map(e=>vm(_m(e*2.3+1,.12))),Dm=[0,1,2,3,4].map(e=>_m(e*1.9+.5,.2)),Om=mm(`#9a6a44`),km=mm(`#e6c898`),Am={uTime:{value:0}},jm=Ad(77);function Mm(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=Ad(e===`leaf`?5:e===`needle`?9:13);n.translate(64,64);let i=(e,t,r,i)=>{n.fillStyle=i,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.fill()};if(e===`leaf`){i(0,0,30,`#dde6d6`);for(let e=0;e<20;e++){let t=e<12;n.save(),n.rotate(e/(t?12:8)*Math.PI*2+(r()-.5)*.4),n.translate(0,t?-24:-8);let i=t?30+r()*9:26+r()*8,a=19+r()*7,o=n.createLinearGradient(0,0,0,-i);o.addColorStop(0,t?`#dae3d2`:`#e6ecdf`),o.addColorStop(1,`#ffffff`),n.fillStyle=o,n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(a,-i*.45,0,-i),n.quadraticCurveTo(-a,-i*.45,0,4),n.fill(),n.restore()}}else if(e===`needle`){i(0,0,20,`#dfe7d8`);for(let e=0;e<30;e++){n.save(),n.rotate(e/30*Math.PI*2+(r()-.5)*.2);let t=38+r()*24,i=n.createLinearGradient(0,-10,0,-t);i.addColorStop(0,`#dde5d6`),i.addColorStop(1,`#ffffff`),n.fillStyle=i,n.beginPath(),n.moveTo(-5.5,0),n.lineTo(0,-t),n.lineTo(5.5,0),n.fill(),n.restore()}}else{i(0,0,24,`#f1dfe7`);for(let e=0;e<9;e++){let t=e/9*Math.PI*2+r(),n=e===0?0:27+r()*14,a=Math.cos(t)*n,o=Math.sin(t)*n,s=r()*6;for(let e=0;e<5;e++){let t=s+e/5*Math.PI*2;i(a+Math.cos(t)*8.5,o+Math.sin(t)*8.5,8.5,`#ffffff`)}i(a,o,4,`#f3c9d8`)}}let a=new Ki(t);return a.colorSpace=Re,a.anisotropy=4,a}var Nm={};function Pm(e){if(Nm[e])return Nm[e];let t=new Bo({map:Mm(e),alphaTest:.5,vertexColors:!0,roughness:.95});return t.onBeforeCompile=e=>{e.uniforms.uTime=Am.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aCard;
uniform float uTime;`).replace(`#include <project_vertex>`,`
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        // Sprays fold away as the camera pushes in among them, so a branch never papers over the lens.
        float cardScale = length(modelMatrix[0].xyz) * smoothstep(0.5, 2.4, -mvPosition.z);
        // Each spray of leaves stirs a little on its own.
        vec2 stir = vec2(sin(uTime * 1.7 + position.x * 2.3 + position.y * 1.9), cos(uTime * 1.3 + position.z * 2.1 + position.y * 1.3)) * 0.03;
        mvPosition.xy += (aCard + stir) * cardScale;
        gl_Position = projectionMatrix * mvPosition;`)},t.customProgramCacheKey=()=>`leafCard`,Nm[e]=t,t}var Fm=(e,t,n)=>({lo:new V(e),mid:new V(t),hi:new V(n)}),Im={leaf:[Fm(`#2f8f5a`,`#6cc04a`,`#c8ee70`),Fm(`#2a8858`,`#5cb450`,`#b4e668`),Fm(`#3a9650`,`#84c846`,`#dcf07a`)],sakura:[Fm(`#ee7fae`,`#ffb0cc`,`#ffe6f0`)],fir:[Fm(`#226a5c`,`#3b9264`,`#84c878`)],matsu:[Fm(`#22705a`,`#3f9a60`,`#92d07a`)],azalea:[Fm(`#f0639c`,`#ff94be`,`#ffd6e6`)]},Lm=new V;function Rm(e,t,n){t<.5?Lm.copy(e.lo).lerp(e.mid,t*2):Lm.copy(e.mid).lerp(e.hi,(t-.5)*2),jm()<.1&&Lm.lerp(e.hi,.45),n.r=Lm.r,n.g=Lm.g,n.b=Lm.b}function zm(e,t,n,r,i,a,o,s,c,l,u,{density:d=1,minY:f=-.55,flat:p=.3,size:m=1}={}){let h=(a+o+s)/3,g=Math.round((84*h*h+16)*d),_=jm()*6;for(let d=0;d<g;d++){let v=1-(d+.5)/g*(1-f),y=Math.sqrt(Math.max(0,1-v*v)),b=d*2.39996+_,x=Math.cos(b)*y,S=Math.sin(b)*y,C=.8+.28*jm(),w=n+x*a*C,T=r+v*o*C,E=i+S*s*C,D=w-c,O=T-l,k=E-u,A=Math.hypot(D,O,k)||1;D=x*.6+D/A*.4,O=v*.6+O/A*.4+p,k=S*.6+k/A*.4;let ee=Math.hypot(D,O,k)||1,j={x:w,y:T,z:E,nx:D/ee,ny:O/ee,nz:k/ee,size:Math.min(.44,Math.max(.24,h*.38))*(.8+.45*jm())*m,rot:jm()*6.283};Rm(t,Bm(-.55,.8,O/ee*.7+v*.3+(jm()-.5)*.5),j),e.push(j)}}function Bm(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var Vm=[[-1,-1],[1,-1],[1,1],[-1,1]];function Hm(e,t){let n=e.length,r=new Float32Array(n*12),i=new Float32Array(n*12),a=new Float32Array(n*12),o=new Float32Array(n*8),s=new Float32Array(n*8),c=[];e.forEach((e,t)=>{let n=Math.cos(e.rot)*e.size,l=Math.sin(e.rot)*e.size;for(let c=0;c<4;c++){let[u,d]=Vm[c];r.set([e.x,e.y,e.z],t*12+c*3),i.set([e.nx,e.ny,e.nz],t*12+c*3),a.set([e.r,e.g,e.b],t*12+c*3),o.set([(u+1)/2,(d+1)/2],t*8+c*2),s.set([u*n-d*l,u*l+d*n],t*8+c*2)}c.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3)});let l=new gr;l.setAttribute(`position`,new tr(r,3)),l.setAttribute(`normal`,new tr(i,3)),l.setAttribute(`color`,new tr(a,3)),l.setAttribute(`uv`,new tr(o,2)),l.setAttribute(`aCard`,new tr(s,2)),l.setIndex(c),l.computeBoundingSphere(),l.boundingSphere.radius+=1;let u=new oi(l,Pm(t));return u.userData.noOutline=!0,u}function Um(e=1){let t=new B;gm(new $i(.13,.24,1.5,12),bm,0,.7,0,t),[[1.6,1.6,1.5],[1.32,1.45,2.4],[1.02,1.3,3.25],[.72,1.1,4],[.42,.9,4.65]].forEach(([e,n,r],i)=>{let a=new ea(e,n,22,4),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e),r=Math.atan2(o.getZ(e),o.getX(e)),a=(.5-t/n)**2,s=1+Math.sin(r*7+i*2)*.1*a;o.setX(e,o.getX(e)*s),o.setZ(e,o.getZ(e)*s),t<-n*.3&&o.setY(e,t-.16*(.5+.5*Math.sin(r*7+i*2)))}a.computeVertexNormals(),vm(a,.2,.52),G(a,Sm[i%3],0,r,0,t).rotation.y=i*.7});let n=[],r=Im.fir[0];return[[1.6,1.6,1.5],[1.32,1.45,2.4],[1.02,1.3,3.25],[.72,1.1,4],[.42,.9,4.65]].forEach(([e,t,i],a)=>{let o=Math.round(30*e+12);for(let s=0;s<o;s++){let c=s/o*Math.PI*2+jm()*.5+a,l=jm()**1.6*.82,u=e*(1-l)*1.03+.04,d=Math.cos(c),f=Math.sin(c),p={x:d*u,y:i-t/2+l*t-.12*(1-l),z:f*u,nx:d*.74,ny:.56,nz:f*.74,size:(.3+.2*jm())*(.75+.25*e),rot:jm()*6.283};Rm(r,Math.min(1,Math.max(0,.16+.1*a+l*.5+(jm()-.5)*.5)),p),n.push(p)}}),t.add(Hm(n,`needle`)),t.scale.setScalar(e),t}var Wm=(e,t,n,r)=>{let i=new da(e.map(e=>new z(...e))),a=new ko(i,e.length*5,t,8),o=a.attributes.position,s=e.length*5+1,c=new z;for(let e=0;e<s;e++){let t=1-.6*(e/(s-1));i.getPointAt(e/(s-1),c);for(let n=0;n<=8;n++){let r=e*9+n;o.setXYZ(r,c.x+(o.getX(r)-c.x)*t,c.y+(o.getY(r)-c.y)*t,c.z+(o.getZ(r)-c.z)*t)}}return a.computeVertexNormals(),G(a,n,0,0,0,r)};function Gm(e=1){let t=new B;Wm([[0,-.1,0],[.22,1.1,.05],[-.12,2.3,0],[.3,3.3,-.1],[.2,4,0]],.26,xm,t);let n=[[1.35,2.55,.3,1.05],[-1.25,3.05,-.2,1],[.95,3.75,-.65,.85],[.2,4.35,.05,1.15],[-.75,1.95,.75,.72],[-.45,3.9,.75,.75]],r=[[.05,1.9,.03],[-.05,2.5,0],[.25,3.2,-.08],null,[.1,1.5,.05],[.2,3.5,-.05]],i=[],a=Im.matsu[0];return n.forEach(([e,n,o,s],c)=>{r[c]&&Wm([r[c],[(r[c][0]+e)/2,(r[c][1]+n)/2+.12,(r[c][2]+o)/2],[e*.9,n-.12,o*.9]],.09,xm,t);let l=gm(Em[c%3],Cm[c%2],e,n,o,t,s*.9,s*.32,s*.78);l.rotation.y=c*1.3,gm(Em[(c+1)%3],Cm[(c+1)%2],e+s*.35,n+s*.16,o-s*.2,t,s*.54,s*.23,s*.5).rotation.y=c*2.1,zm(i,a,e,n,o,s*1.02,s*.4,s*.9,e,n-s,o,{density:1.5,minY:-.3,flat:.75,size:.82}),zm(i,a,e+s*.35,n+s*.18,o-s*.2,s*.62,s*.3,s*.58,e,n-s,o,{density:1.4,minY:-.1,flat:.75,size:.8})}),t.add(Hm(i,`needle`)),t.scale.setScalar(e),t}var Km=0;function qm(e=1,t=wm,n=`leaf`){let r=new B;Wm([[0,-.1,0],[.06,.8,.02],[-.04,1.6,0],[.05,2.3,0]],.22,bm,r),Wm([[0,1.25,0],[.4,1.7,.1],[.75,2,.2]],.09,bm,r),Wm([[0,1.45,0],[-.35,1.85,-.2],[-.6,2.05,-.3]],.08,bm,r);let i=[],a=Im[n],o=a[Km++%a.length];return[[0,2.35,0,1.2],[.85,2.3,.3,.86],[-.78,2.25,-.25,.84],[.1,2.2,-.85,.8],[-.15,2.15,.85,.8],[.5,3.05,-.2,.82],[-.45,3.1,.2,.78],[.05,3.55,0,.66],[.75,1.85,-.55,.52],[-.7,1.8,.55,.5],[.6,1.8,.7,.46]].forEach(([e,n,a,s],c)=>{let l=gm(Em[c%3],t[c%3],e,n,a,r,s*.86,s*.72,s*.86);l.rotation.y=c*1.3,zm(i,o,e,n,a,s,s*.84,s,0,2.3,0)}),r.add(Hm(i,n===`sakura`?`blossom`:`leaf`)),r.scale.setScalar(e),r}function Jm(e){let t=new B;return gm(new $i(.2,.27,.34,12),Om,0,.14,0,t),gm(new $i(.19,.19,.02,12),km,0,.32,0,t).userData.noOutline=!0,t.scale.setScalar(e),t.visible=!1,t}var Ym={x:4.2,z:21.5,dx:.185,dz:.983},Xm=(e,t=0)=>[Ym.x+Ym.dx*e+Ym.dz*t,Ym.z+Ym.dz*e-Ym.dx*t];function Zm(e,t){let n=e-Ym.x,r=t-Ym.z,i=n*Ym.dx+r*Ym.dz;return i<-9||i>22?99:Math.abs(n*Ym.dz-r*Ym.dx)}function Qm(){let e=new B,t=W(`#d2452f`,{roughness:.55}),n=W(`#2c2a30`,{roughness:.6}),r=mm(`#9a958c`),i=(e,t,n,r)=>{let i=new Ma;for(let t=0;t<=14;t++){let n=-e+2*e*t/14,a=r*(n/e)**2;t===0?i.moveTo(n,a):i.lineTo(n,a)}for(let n=14;n>=0;n--){let a=-e+2*e*n/14;i.lineTo(a*1.02,r*(a/e)**2+t)}let a=new _o(i,{depth:n,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2});return a.translate(0,0,-n/2),a};for(let i of[-1,1]){let a=gm(new $i(.24,.3,6.2,18),t,i*1.95,2.9,0,e);a.rotation.z=i*.03,gm(new $i(.34,.4,1,18),n,i*2.02,.3,0,e),gm(new $i(.5,.58,.5,18),r,i*2.03,-.25,0,e)}gm(new Xi(5,.34,.28),t,0,4.45,0,e),gm(new Xi(.42,.72,.2),t,0,5,0,e),gm(new Xi(.3,.5,.06),W(`#e0b04a`,{metalness:.5,roughness:.35}),0,5,.12,e),G(i(3,.34,.44,.3),t,0,5.4,0,e),G(i(3.25,.2,.6,.34),n,0,5.74,0,e);let a=[];for(let e=0;e<=10;e++){let t=e/10;a.push(new z(-1.85+t*3.7,4.05-Math.sin(t*Math.PI)*.5,.22))}G(new ko(new da(a),24,.07,8),mm(`#e8d9a8`),0,0,0,e);let o=new Bo({color:`#ffffff`,side:2,roughness:.9}),s=[];for(let t of[.25,.5,.75]){let n=new B;n.position.set(-1.85+t*3.7,3.98-Math.sin(t*Math.PI)*.5,.22),e.add(n);for(let e=0;e<3;e++)G(new Co(.2,.22),o,e%2*.09-.045,-.12-e*.2,0,n).castShadow=!1;s.push(n)}Id(e,.03),e.userData.shide=s;for(let e of s)e.userData.live=!0;return Pf(e),e}function $m(){let e=new B,t=mm(`#5e4a3a`),n=mm(`#42332a`),r=gm(new Zi(.17,9.4,4,10),n,0,.1,0,e);r.rotation.z=Math.PI/2;for(let r=0;r<10;r++){let i=-4.2+r*.93,a=.5+1.3*Math.sqrt(1-(i/5.4)**2);gm(new Oo(a,.085,8,22,r===2||r===5||r===8?Math.PI*(.42+r%3*.08):Math.PI),r%2?t:n,i,a+.1,0,e).rotation.set(0,Math.PI/2,Math.PI)}let i=Bf(`#6a5444`,`#3a2c24`,7);i.repeat.set(1,2);let a=new Bo({map:i,side:2,roughness:.95}),o=G(new $i(1.82,1.82,5.4,16,1,!0,3.5,1.15),a,-.4,1.9,0,e);o.rotation.z=Math.PI/2;let s=G(new $i(1.82,1.82,2.6,12,1,!0,4.85,.75),a,1.6,1.9,0,e);s.rotation.z=Math.PI/2;let c=gm(new Zi(.15,2.3,4,10),n,5,1.1,0,e);c.rotation.z=-.55;let l=gm(new Zi(.15,1.8,4,10),n,-4.9,.9,0,e);l.rotation.z=.4;let u=new B;u.position.set(.6,.2,0),u.rotation.set(.22,0,.42),e.add(u),gm(new $i(.1,.17,5.2,10),t,0,2.6,0,u);let d=gm(new $i(.06,.06,2.6,8),t,0,4.3,0,u);d.rotation.x=Math.PI/2;let f=new Ma;[[-1.2,0],[1.2,0],[1.1,-.9],[.7,-1.5],[.45,-1],[.1,-1.9],[-.3,-1.2],[-.7,-1.6],[-1.1,-.7]].forEach(([e,t],n)=>n?f.lineTo(e,t):f.moveTo(e,t));let p=G(new To(f),new Bo({color:`#d9cdb2`,side:2,roughness:1}),0,4.25,0,u);p.rotation.y=Math.PI/2;let m=new B;m.position.set(-1.6,.25,.5),m.rotation.set(.1,.5,-.15),e.add(m),gm(new Xi(.8,.45,.52),mm(`#8a5a36`),0,.22,0,m),gm(new $i(.26,.26,.8,14,1,!1,0,Math.PI),mm(`#9a6840`),0,.45,0,m).rotation.set(0,0,Math.PI/2);let h=W(`#e0b04a`,{metalness:.5,roughness:.35});for(let e of[-.28,.28])gm(new Xi(.07,.48,.55),h,e,.23,0,m);gm(new Xi(.12,.14,.05),h,0,.36,.27,m);let g=zf(new Bo({color:`#7af5d0`,emissive:`#5ff0c0`,roughness:.5}),2.4,.7);for(let t=0;t<14;t++){let n=-4+t*2.13%8,r=gm(hm(.1+t%3*.04,10,8),g,n,.25+t*7%5*.28,(t%2*2-1)*(.6+t%4*.25),e,1,.6,1);r.castShadow=!1}return Pf(e)}function eh(){let e=new Ma;for(let t=0;t<10;t++){let n=t/10*Math.PI*2,r=t%2?.1:.24;t===0?e.moveTo(Math.cos(n)*r,Math.sin(n)*r):e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}let t=new _o(e,{depth:.03,bevelEnabled:!0,bevelThickness:.03,bevelSize:.035,bevelSegments:3});return t.rotateX(-Math.PI/2),t}function th(){let e=document.createElement(`canvas`);e.width=8,e.height=64;let t=e.getContext(`2d`);for(let e=0;e<8;e++)t.fillStyle=e%2?`#f4ecdc`:`#d2452f`,t.fillRect(0,e*8,8,8);let n=new Ki(e);return n.colorSpace=Re,n.magFilter=r,n}var nh=[[-4,-11,`f`,1.2],[-13,3,`m`,1.05],[-10.5,8.5,`r`,1.2],[9.5,-9.6,`f`,1.3],[12.9,-2.6,`r`,1.1],[-6,11.5,`m`,.95],[-13,-8,`r`,1],[7.5,-12,`r`,.9],[-1,-13.5,`f`,.95],[13.6,3,`m`,.9],[-2.5,13,`r`,1],[5.9,13.1,`r`,.9],[-14.3,-2,`f`,.9],[3.2,-11.8,`f`,1.05],[-9.5,-10.5,`f`,1.15],[-7.5,4.6,`s`,1.15],[9.3,12.1,`s`,.9]],rh={blue:[`#3f8dff`,`#5ea6ff`,`#86c0ff`,`#5ea6ff`],pink:[`#ff6fa6`,`#ff8fbc`,`#ffb4d2`,`#ff8fbc`],white:[`#ffffff`,`#fff7dc`,`#ffffff`,`#ffe9f0`],gold:[`#ffd23c`,`#ffe26e`,`#fff0a4`,`#ffd23c`]},ih=[[-10.6,3.4,4.2,`blue`],[-4.6,9.6,4,`pink`],[2.6,12.4,3.6,`blue`],[6.8,-9.6,3.1,`gold`],[-11.4,-7.4,3.6,`pink`],[-6.4,-10.4,3.2,`white`],[-13.4,7.6,2.9,`gold`],[-1.2,-9.6,2.9,`blue`],[12.4,.2,2.7,`pink`],[9.2,11,3.1,`white`],[-8.6,9.4,2.4,`white`],[-14.2,-2.4,2.5,`blue`],[11.6,-5.4,2.4,`white`]];function ah(e,t=null){let n=Ad(42),r=[],i=qd(1),a=(e,t,n=0)=>!(e>K.x0-.8-n&&e<K.x0+i.w+.8+n&&t>K.z0-.8-n&&t<K.z0+i.d+.8+n||Math.hypot(e-Xd.x,t-Xd.z)<3.6+n||Math.abs(e-Zd.x)<4.6+n&&Math.abs(t-Zd.z)<3.2+n),o=[null,null,qd(2),qd(3)],s=(e,n,r)=>{for(let i of[2,3]){let a=o[i];if(e>K.x0-r&&e<K.x0+a.w+r&&n>K.z0-r&&n<K.z0+a.d+r)return i;if(i===2&&t&&e>t.x0-r&&e<t.x1+r&&n>t.z0-r&&n<t.z1+r)return 2}return 0},c=[];nh.forEach(([t,i,a,o],s)=>{let l=af(t,i)-.05,u=new B;u.position.set(t,l,i);let d=a===`f`?Um(o):a===`m`?Gm(o):a===`s`?qm(o,Tm,`sakura`):qm(o,wm,`leaf`);d.rotation.y=n()*6,Pf(d),u.add(d);let f=Jm(o);f.position.set(t,l+.04,i),e.add(u,f);let p={x:t,z:i,r:.55*o};r.push(p),c.push({id:s,x:t,z:i,y:l,s:o,type:a,holder:u,stump:f,obstacle:p,hp:Hp.hits,down:!1,shake:0,dir:0,fall:null,grow:0,canChop:a!==`s`,top:(a===`f`?4.6:3.4)*o})});let l=[],u={0:[],2:[],3:[]};for(let t=0;t<34;t++){let r=n()*Math.PI*2,i=4+n()*11.5,o=Math.cos(r)*i,d=Math.sin(r)*i;if(!a(o,d,.4)||uf(o,d)<1.6||tf(o,d)>15||c.some(e=>Math.hypot(e.x-o,e.z-d)<1.3))continue;let f=.38+n()*.34,p=t%4==0,m=wm,h=new B,g=[[0,f*.6,0,f,f*.75,f],[f*.7,f*.45,f*.2,f*.7,f*.55,f*.7],[-f*.55,f*.4,-f*.3,f*.6,f*.5,f*.6]],_=[],v=[],y=[];g.forEach(([e,n,r,i,a,o],s)=>{y.push(gm(Em[(t+s)%3],m[(t+s)%3],e,n,r,h,i*.85,a*.82,o*.85)),zm(_,Im.leaf[t%3],e,n,r,i,a,o,0,0,0,{density:1.5,minY:-.2,size:.8}),p&&zm(v,Im.azalea[0],e,n+a*.12,r,i*1.06,a*1.06,o*1.06,0,0,0,{density:.9,minY:.05,size:.62})}),h.add(Hm(_,`leaf`)),p&&h.add(Hm(v,`blossom`)),h.position.set(o,af(o,d),d),h.rotation.y=n()*6,e.add(h);let b=s(o,d,.9);l.push({bush:h,lv:b}),u[b].push(...y)}let d=[0,2,3].map(t=>{let n=new B;return e.add(n),Ff(n,u[t]),{holder:n,lv:t}}),f=4300,p={uTime:{value:0}},m=new vi(Vf(),Uf(p),16320),h=new vi(Hf(),Uf(p,!0),f),g=new pn,_=0,v=0,y=new V(`#fff8a8`),b=new V(`#ffffff`),x=new V(`#9fd8b4`),S=(e,t,r)=>{let i=Math.sin(e*.31+1.7)*Math.cos(t*.27-.4)+.55*Math.sin(e*.12-t*.19+2.1)+.3*Math.sin(e*.83+t*.71);return i>0?r.copy(b).lerp(y,Math.min(1,i*.85)):r.copy(b).lerp(x,Math.min(1,-i*.8)),r.multiplyScalar(.9+n()*.2)},C=new V,w={2:[],3:[]},T=(e,t,n,r)=>{let i=s(n,r,.25);i&&w[i].push({inst:e,i:t,m:g.matrix.clone()})},E=(e,t)=>{if(tf(e,t)>15.5||!a(e,t,-.25))return!1;let r=uf(e,t);return!(r<.55||r<1&&n()>(r-.55)/.45)},D=(e,t)=>ih.some(([n,r,i])=>Math.hypot(e-n,t-r)<i*.85),O=0;for(;_<15500&&O++<2e5;){let e=n()*Math.PI*2,t=Math.sqrt(n())*16*1.12,r=Math.cos(e)*t,i=Math.sin(e)*t;if(!E(r,i))continue;let a=D(r,i);if(a&&n()<.3)continue;g.position.set(r,af(r,i)-.02,i),g.rotation.set((n()-.5)*.2,n()*6,(n()-.5)*.2);let o=Math.sin(r*.5+1.3)*Math.cos(i*.45)*.5+.5,s=.7+n()*.6+o*.5;g.scale.set(s,s*(.8+n()*.5)*(a?.62:1),s),g.updateMatrix(),m.setMatrixAt(_,g.matrix),m.setColorAt(_,S(r,i,C)),T(m,_,r,i),_++}let k=ih.map(([,,e])=>e*e),A=k.reduce((e,t)=>e+t,0),ee=[...rh.white,...rh.gold,...rh.pink];for(O=0;v<f&&O++<6e4;){let e,t,r=ee;if(n()<.86){let i=n()*A,a=ih[0];for(let e=0;e<ih.length;e++)if(i-=k[e],i<=0){a=ih[e];break}let o=n()*Math.PI*2,s=a[2]*n()**.62*(1+.25*Math.sin(o*3+a[0]));e=a[0]+Math.cos(o)*s,t=a[1]+Math.sin(o)*s*.8,r=rh[a[3]]}else{let r=n()*Math.PI*2,i=Math.sqrt(n())*16*1.1;e=Math.cos(r)*i,t=Math.sin(r)*i}if(!E(e,t))continue;g.position.set(e,af(e,t)-.02,t),g.rotation.set((n()-.5)*.16,n()*6,(n()-.5)*.16);let i=1.05+n()*.7;g.scale.set(i,i*(.85+n()*.4),i),g.updateMatrix(),h.setMatrixAt(v,g.matrix),h.setColorAt(v,C.set(r[Math.floor(n()*r.length)])),T(h,v,e,t),v++}let j=(e,t,r,i,a,o)=>{let s=_+e,c=0;for(;_<s&&c++<2e4;){let e=n()*Math.PI*2,s=t+n()*(r-t),c=Math.cos(e)*s,l=Math.sin(e)*s,u=tf(c,l);if(u<t||u>r||uf(c,l)<1.2||Zm(c,l)<1.6||Math.abs(l-Yd.z)<2&&c>12)continue;g.position.set(c,af(c,l)-.03,l),g.rotation.set((n()-.5)*.3,n()*6,(n()-.5)*.3);let d=a+n()*(o-a);g.scale.set(d,d*(.9+n()*.6),d),g.updateMatrix(),m.setMatrixAt(_,g.matrix),m.setColorAt(_,C.set(i[Math.floor(n()*i.length)])),_++}};j(560,15.7,Rd+1.2,[`#fff6b0`,`#f4eea0`,`#e6f0a0`],.6,1.1),j(260,33.5,45.5,[`#6f8f5c`,`#5c8a6a`,`#86a05a`],1.5,2.8),m.count=_,h.count=v,m.receiveShadow=!0,h.receiveShadow=!0,e.add(m,h);let te=[mm(`#8d877d`),mm(`#a39b8c`),mm(`#6f7270`)],M=[];for(let e=0;e<80;e++){let t=n()*Math.PI*2,i=17.5+n()*29,a=Math.cos(t)*i,o=Math.sin(t)*i;if(Math.abs(o-Yd.z)<3.4&&a>10||Zm(a,o)<3.2||uf(a,o)<2||Math.hypot(a-Qd.x,o-Qd.z)<7.5)continue;let s=tf(a,o),c=.3+n()*(s>30?1.3:.7),l=G(Dm[e%5],s>31.5?te[2]:te[e%2],a,af(a,o)+c*.18,o);l.scale.set(c,c*(.55+n()*.4),c*(.8+n()*.4)),l.rotation.y=n()*6,M.push(l),c>.95&&r.push({x:a,z:o,r:c*.75})}let N=new B;e.add(N),Ff(N,M);let P=new Bo({roughness:.7}),ne=new vi(eh(),P,70),re=[`#f08a5c`,`#f4b25a`,`#e8647a`,`#b78ad8`,`#f6d27a`];for(let e=0;e<70;e++){let t=n()*Math.PI*2,r=e<50?33+n()*12:23+n()*9,i=Math.cos(t)*r*1,a=Math.sin(t)*r*1;g.position.set(i,af(i,a)+.02,a),g.rotation.set(0,n()*6,0),g.scale.setScalar(.7+n()*.9),g.updateMatrix(),ne.setMatrixAt(e,g.matrix),ne.setColorAt(e,C.set(re[e%re.length]))}ne.receiveShadow=!0,e.add(ne);let ie=new Bo({map:th(),roughness:.8}),ae=mm(`#3a2e2a`);for(let t of[-1.5,2.5,6.5,10.5]){let[i,a]=Xm(t,2.1),o=new B;o.position.set(i,af(i,a)-.4,a),o.rotation.set((n()-.5)*.08,n()*6,(n()-.5)*.08),gm(new $i(.12,.14,3.2,12),ie,0,1.6,0,o),gm(new $i(.03,.17,.2,12),ae,0,3.3,0,o),Id(o,.02),e.add(o),r.push({x:i,z:a,r:.3})}let oe=Qm(),[se,ce]=Xm(16.5);oe.position.set(se,af(se,ce)-.05,ce),oe.rotation.y=Math.atan2(Ym.dx,Ym.dz),e.add(oe);for(let e of[-1,1]){let[t,n]=Xm(16.5,e*2.02);r.push({x:t,z:n,r:.55})}let F=$m();F.position.set(Qd.x,af(Qd.x,Qd.z)-.25,Qd.z),F.rotation.set(0,.75,.2),e.add(F);let le=c.filter(e=>e.type===`s`),ue=new Float32Array(le.length*46*3),de=[];for(let e=0;e<le.length*46;e++)de.push([n(),n(),n(),n()]);let fe=new gr;fe.setAttribute(`position`,new tr(ue,3)),fe.boundingSphere=new cr(new z(0,2,0),40);let pe=new Ui(fe,new Ri({map:(()=>{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`);t.translate(16,16),t.rotate(.6),t.fillStyle=`#ffffff`,t.beginPath(),t.moveTo(0,12),t.bezierCurveTo(11,6,9,-10,0,-12),t.bezierCurveTo(-9,-10,-11,6,0,12),t.fill();let n=new Ki(e);return n.colorSpace=Re,n})(),color:`#ffc4da`,size:.17,alphaTest:.4}));pe.frustumCulled=!1,e.add(pe);let me=e=>{le.forEach((t,n)=>{let r=3.2*t.s;for(let i=0;i<46;i++){let a=de[n*46+i],o=(e*(.07+a[0]*.06)+a[1])%1,s=a[2]*6.283+e*.25,c=(.5+a[3]*1.5)*t.s,l=(n*46+i)*3;ue[l]=t.x+Math.cos(s)*c+o*2.6+Math.sin(e*1.3+a[1]*30)*.25,ue[l+1]=t.down||t.fall?-40:t.y+.15+r*(1-o),ue[l+2]=t.z+Math.sin(s)*c+o*1.3+Math.cos(e*1.1+a[0]*30)*.25}}),fe.attributes.position.needsUpdate=!0},he=oe.userData.shide,ge=new zt().makeScale(0,0,0),_e=new z,ve=(e,t)=>{_e.set(Math.cos(e.dir),0,-Math.sin(e.dir)),e.holder.quaternion.setFromAxisAngle(_e,t)},ye=(e,t)=>{e.down=t,e.fall=null,e.grow=0,e.shake=0,e.hp=Hp.hits,e.holder.visible=!t,e.holder.scale.setScalar(1),e.holder.quaternion.identity(),e.stump.visible=t,e.obstacle.r=(t?.3:.55)*e.s},be={obstacles:r,trees:c,onFell:null,setCleared(e){for(let t of[2,3])for(let n of w[t])n.inst.setMatrixAt(n.i,e>=t?ge:n.m);m.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0;for(let t of l)t.bush.visible=!(t.lv&&e>=t.lv);for(let t of d)t.holder.visible=!(t.lv&&e>=t.lv)},nearestTree(e,t=1.5){let n=null,r=t;for(let t of c){if(t.down||t.fall||!t.canChop)continue;let i=Math.hypot(e.x-t.x,e.z-t.z)-t.obstacle.r;i<r&&(r=i,n=t)}return n},hitTree(e,t){return--e.hp,e.shake=1,e.dir=Math.atan2(e.x-t.x,e.z-t.z),e.hp>0?!1:(e.fall={t:0,landed:!1},!0)},setTree(e,t){c[e]&&ye(c[e],t)},regrow(e){let t=c[e];t&&t.down&&(ye(t,!1),t.grow=.001,t.holder.scale.setScalar(.001))},reset(){for(let e of c)ye(e,!1)},update(e,t=0){p.uTime.value=e,Am.uTime.value=e,me(e),he.forEach((t,n)=>t.rotation.x=Math.sin(e*1.8+n)*.3);for(let e of c)if(e.fall){let n=e.fall;n.t+=t;let r=Math.min(1,n.t/.95);ve(e,r*r*1.5+(r>=1?Math.sin(Math.min(1,(n.t-.95)/.25)*Math.PI)*-.05:0)),r>=1&&!n.landed&&(n.landed=!0,be.onFell?.(e,new z(e.x+Math.sin(e.dir)*e.top*.75,e.y+.5,e.z+Math.cos(e.dir)*e.top*.75))),n.t>1.25&&e.holder.scale.setScalar(Math.max(.001,1-(n.t-1.25)/.35)),n.t>1.6&&ye(e,!0)}else if(e.shake>0)e.shake=Math.max(0,e.shake-t*2.6),ve(e,Math.sin(e.shake*26)*.045*e.shake);else if(e.grow>0){e.grow=Math.min(1,e.grow+t*1.1);let n=e.grow-1;e.holder.scale.setScalar(1+2.7*n*n*n+1.7*n*n),e.grow>=1&&(e.grow=0)}}};return be}var oh=(e,t,n)=>new Xi(e,t,n);function sh(e,t,n,r,i,a){return G(e,t,n,r,i,a)}function ch(){let e=new z(Kd.x-Xd.x,0,Kd.z-Xd.z).normalize(),t=Math.atan2(e.x,e.z)+1,n=new z(Xd.x+Math.sin(t)*4.5,0,Xd.z+Math.cos(t)*4.5);n.y=af(n.x,n.z);let r=new B;r.position.copy(n),r.rotation.y=t+.25;let i=1.3;r.scale.setScalar(i);let a=W(`#a5754a`),o=W(`#6b4630`),s=W(`#4a4a52`,{metalness:.4,roughness:.5}),c=W(`#e0b04a`,{metalness:.55,roughness:.32});sh(oh(1.1,.5,.7),a,0,.27,0,r);for(let e of[-.36,.36])sh(oh(.08,.54,.74),s,e,.27,0,r);let l=new B;l.position.set(0,.52,-.35),r.add(l);let u=new $i(.35,.35,1.1,16,1,!1,0,Math.PI);u.rotateZ(Math.PI/2),sh(u,o,0,0,.35,l).scale.set(1,.62,1),sh(oh(1.12,.06,.72),o,0,.02,.35,l);for(let e of[-.36,.36])sh(oh(.085,.07,.76),s,e,.03,.35,l);sh(oh(.16,.2,.05),c,0,-.04,.72,l);let d=new B;r.add(d);let f=W(`#b08a5e`),p=W(`#e6c898`);for(let e=0;e<6;e++){let t=e<3?0:e<5?1:2,n=e<3?e:e<5?e-3+.5:1,r=sh(new $i(.11,.11,1.3,10),f,1.25+n*.23,.12+t*.2,.05,d);r.rotation.x=Math.PI/2,sh(new $i(.085,.085,.01,10),p,0,.652,0,r).userData.noOutline=!0}let m=W(`#bdb8ac`,{roughness:.95});[[-1.2,.17,.25,.1],[-1.55,.17,-.15,-.3],[-1.32,.5,.05,.4]].forEach(([e,t,n,r])=>{sh(oh(.5,.34,.42),m,e,t,n,d).rotation.y=r});let h=W(`#e89a5a`,{metalness:.6,roughness:.3});[[-.2,.07,.75,.2],[.15,.07,.8,-.15],[-.03,.2,.78,.5]].forEach(([e,t,n,r])=>{sh(oh(.34,.13,.18),h,e,t,n,d).rotation.y=r});let g=W(`#8a94a3`,{metalness:.5,roughness:.45}),_=sh(new Oo(.17,.06,6,8),g,.7,.1,.72,d);_.rotation.x=Math.PI/2,sh(new Oo(.13,.05,6,8),g,.82,.2,.6,d).rotation.set(1.1,.4,0),sh(oh(.5,.1,.4),W(`#f4c531`),1.5,.62,.3,d).rotation.y=.2,sh(new $i(.2,.16,.2,14),W(`#b98a4e`),1.45,.6,-.3,d),sh(new Do(.18,12,8),W(`#8fc3e6`),1.45,.7,-.3,d).scale.set(1,.5,1),Id(r,.016);let v=new z(0,.74*i,0).applyAxisAngle(new z(0,1,0),r.rotation.y).add(n),y={open:!1,k:0};return{group:r,pos:n,seat:v,anchor:new z(n.x,n.y+2.3,n.z),obstacle:{x:n.x,z:n.z,r:1.05},setOpened(e){y.open=e,y.k=+!!e,l.rotation.x=e?-1.9:0,d.visible=!e},open(){y.open=!0,d.visible=!1},update(e){if(y.open&&y.k<1){y.k=Math.min(1,y.k+e*2.2);let t=1-(1-y.k)**3;l.rotation.x=-1.9*t}}}}var lh=(e,t=24,n=16)=>new Do(e,t,n),uh=new z(0,1,0),dh=Math.PI*2,fh=(e,t,n)=>e+(t-e)*n,ph=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},mh=e=>e-Math.floor(e);function hh(e,t,n,r,i,a,o=1,s=1,c=1){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}var gh=e=>(e.userData.noOutline=!0,e),_h=(e,t,n,r,i={})=>zf(new Bo({color:e,emissive:t,roughness:.4,...i}),n,r),vh=zf(new Bo,1,0),yh=()=>vh.emissiveIntensity,bh=(t,n,r,i=null)=>{let a=document.createElement(`canvas`);a.width=t,a.height=n,r(a.getContext(`2d`),t,n);let o=new Ki(a);return o.colorSpace=Re,o.anisotropy=4,i&&(o.wrapS=o.wrapT=e,o.repeat.set(i[0],i[1])),o},xh={},Sh=(e,t)=>xh[e]||(xh[e]=t()),Ch=()=>Sh(`halo`,()=>bh(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.25,`rgba(255,255,255,0.5)`),t.addColorStop(.6,`rgba(255,255,255,0.12)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})),wh=()=>Sh(`spark`,()=>bh(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,30);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.16,`rgba(255,255,255,0.85)`),t.addColorStop(.42,`rgba(255,255,255,0.2)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64),e.globalCompositeOperation=`lighter`;for(let t of[!0,!1]){let n=t?e.createLinearGradient(0,0,64,0):e.createLinearGradient(0,0,0,64);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.5,`rgba(255,255,255,0.9)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,t?e.fillRect(0,30.5,64,3):e.fillRect(30.5,0,3,64)}})),Th=()=>Sh(`rope`,()=>bh(64,64,e=>{e.fillStyle=`#f0e2b4`,e.fillRect(0,0,64,64),e.strokeStyle=`#b89858`,e.lineWidth=9;for(let t=-2;t<4;t++)e.beginPath(),e.moveTo(t*32,70),e.lineTo(t*32+44,-6),e.stroke();e.strokeStyle=`rgba(255,250,225,0.8)`,e.lineWidth=3;for(let t=-2;t<4;t++)e.beginPath(),e.moveTo(t*32+14,70),e.lineTo(t*32+58,-6),e.stroke()},[30,1])),Eh=()=>Sh(`brocade`,()=>bh(256,256,e=>{e.fillStyle=`#b6281f`,e.fillRect(0,0,256,256),e.lineWidth=2;for(let t=0;t<18;t++)for(let n=-1;n<9;n++){let r=n*32+t%2*16,i=t*16+8;for(let[t,n]of[[15,.6],[10,.45],[5,.6]])e.strokeStyle=`rgba(255,208,112,${n})`,e.beginPath(),e.arc(r,i,t,Math.PI,dh),e.stroke()}e.strokeStyle=`#f4c552`,e.lineWidth=26,e.strokeRect(0,0,256,256),e.strokeStyle=`#8a1c16`,e.lineWidth=2,e.strokeRect(16,16,224,224),e.strokeStyle=`#fff0b8`,e.strokeRect(5,5,246,246)})),Dh=()=>Sh(`scales`,()=>bh(512,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`#2f9a82`),r.addColorStop(.2,`#52bd9c`),r.addColorStop(.34,`#74d4b0`),r.addColorStop(.5,`#74d4b0`),r.addColorStop(.66,`#74d4b0`),r.addColorStop(.8,`#52bd9c`),r.addColorStop(1,`#2f9a82`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let t=-1;t<9;t++)for(let n=-1;n<17;n++){let r=n*32+(t%2?16:0),i=t*16;e.strokeStyle=`rgba(24,104,92,0.55)`,e.lineWidth=2.5,e.beginPath(),e.arc(r,i,16,0,Math.PI),e.stroke(),e.strokeStyle=`rgba(214,255,236,0.5)`,e.lineWidth=1.5,e.beginPath(),e.arc(r,i-3,14,Math.PI*.2,Math.PI*.8),e.stroke()}let i=t*.365,a=t*.635,o=e.createLinearGradient(i,0,a,0);o.addColorStop(0,`#f2d27c`),o.addColorStop(.5,`#fff0b6`),o.addColorStop(1,`#f2d27c`),e.fillStyle=o,e.fillRect(i,0,a-i,n),e.fillStyle=`rgba(190,132,52,0.75)`;for(let t=0;t<4;t++)e.fillRect(i,t*32+14,a-i,3);e.fillStyle=`#e2a83c`,e.fillRect(i-3,0,5,n),e.fillRect(a-2,0,5,n)},[1,1]));function Oh(e,t,n,r,i,a,o=10){let s=new ea(t,n,o);s.translate(0,n/2,0);let c=G(s,e,i[0],i[1],i[2],r);return c.quaternion.setFromUnitVectors(uh,new z(a[0],a[1],a[2]).normalize()),c}function kh(e,t,n,r,i,a=8){let o=new da(e.map(e=>e.isVector3?e:new z(e[0],e[1],e[2]))),s=Math.max(10,e.length*6),c=new ko(o,s,t,a);if(n!==t){let e=c.attributes.position,r=new z;for(let i=0;i<=s;i++){let c=fh(1,n/t,i/s);o.getPointAt(i/s,r);for(let t=0;t<=a;t++){let n=i*(a+1)+t;e.setXYZ(n,r.x+(e.getX(n)-r.x)*c,r.y+(e.getY(n)-r.y)*c,r.z+(e.getZ(n)-r.z)*c)}}}return G(c,r,0,0,0,i)}function Ah(e,t){let n=new _o(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.45,bevelSize:t*.45,bevelSegments:3,curveSegments:18});return n.translate(0,0,-t/2),n}function jh(e,t,n,r){let i=new Float32Array(e*3),a=new Float32Array(e*3),o=new gr;o.setAttribute(`position`,new tr(i,3)),o.setAttribute(`color`,new tr(a,3)),o.boundingSphere=new cr(new z,20);let s=new Ui(o,new Ri({map:wh(),size:t,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2}));s.frustumCulled=!1;let c=[];for(let t=0;t<e;t++){let e=e=>mh(Math.sin((t+1)*12.9898+e*78.233)*43758.5453);c.push({i:t,a:e(1),b:e(2),c:e(3),d:e(4)})}let l={x:0,y:0,z:0,k:1};return{points:s,update(t,s=1){for(let o=0;o<e;o++){l.k=1,r(c[o],t,l),i[o*3]=l.x,i[o*3+1]=l.y,i[o*3+2]=l.z;let e=Math.max(0,l.k)*s;a[o*3]=n[0]*e,a[o*3+1]=n[1]*e,a[o*3+2]=n[2]*e}o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0}}}function Mh(e,t,n){let r=e+1,i=new Float32Array(r*6),a=new Float32Array(r*6),o=[],s=new V;for(let t=0;t<r;t++)if(n(t/e,s),a.set([s.r,s.g,s.b,s.r,s.g,s.b],t*6),t<e){let e=t*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}let c=new gr;c.setAttribute(`position`,new tr(i,3)),c.setAttribute(`color`,new tr(a,3)),c.setIndex(o),c.boundingSphere=new cr(new z,20);let l=new oi(c,t);l.frustumCulled=!1,l.userData.noOutline=!0;let u=new z,d=new z;return{mesh:l,update(t){for(let n=0;n<r;n++)t(n/e,u,d),i[n*6]=u.x-d.x,i[n*6+1]=u.y-d.y,i[n*6+2]=u.z-d.z,i[n*6+3]=u.x+d.x,i[n*6+4]=u.y+d.y,i[n*6+5]=u.z+d.z;c.attributes.position.needsUpdate=!0,c.computeVertexNormals()}}}var Nh=(e,t,n)=>{let r=new Vr(new Dr({map:Ch(),color:e,transparent:!0,opacity:t,depthWrite:!1,blending:2}));return r.scale.setScalar(n),r},Ph=()=>W(`#f6c654`,{metalness:.3,roughness:.3,emissive:`#9a5a0a`,emissiveIntensity:.5}),Fh=()=>W(`#c8322a`,{roughness:.7});function Ih(e,t,n){let r=new B;return hh(lh(e*.2,12,8),t,0,-e*.16,0,r),G(new $i(e*.09,e*.2,e*.9,10),n,0,-e*.75,0,r),gh(G(new Oo(e*.115,e*.035,6,14),t,0,-e*.42,0,r)).rotation.x=Math.PI/2,r}function Lh(e,t,n,r){let i=new B;gh(G(new $i(e*.12,e*.12,e*.9,6),n,0,-e*.45,0,i)),hh(lh(e,20,14),t,0,-e*1.75,0,i),gh(G(new Oo(e*1.01,e*.1,6,26),t,0,-e*1.75,0,i)).rotation.x=Math.PI/2,gh(hh(new Xi(e*1.25,e*.5,e*.14),r,0,-e*2.56,0,i));let a=Ih(e*2.2,t,n);return a.position.y=-e*2.7,i.add(a),i}var Rh=[[1.95,0],[1.9,.3],[1.74,.58],[1.42,.8],[.95,.94],[.35,1],[-.25,.98],[-.85,.88],[-1.4,.7],[-1.85,.5]],zh=1.12,Bh=.95,Vh=e=>{if(e>=Rh[0][0])return 0;for(let t=1;t<Rh.length;t++)if(e>=Rh[t][0]){let[n,r]=Rh[t-1],[i,a]=Rh[t];return fh(r,a,(n-e)/(n-i))}return Rh[Rh.length-1][1]},Hh=(e,t,n=1,r=new z)=>{let i=Vh(t)*n;return r.set(Math.sin(e)*i*zh,Math.cos(e)*i*Bh,t)};function Uh(){let e=new B,t=new B;e.add(t);let n=W(`#ffffff`,{roughness:.5,vertexColors:!0,emissive:`#9db8d6`,emissiveIntensity:.42}),r=W(`#e6f0f8`,{roughness:.5,emissive:`#9db8d6`,emissiveIntensity:.4}),i=W(`#cdd6e2`),a=W(`#cf3f30`),o=Ph(),s=Fh(),c=W(`#3a2a24`),l=_h(`#c8f6fb`,`#2fc4ea`,2.6,.85),u=_h(`#8fe9ff`,`#39c9ff`,3.2,1.3,{roughness:.15}),d=new Bo({color:`#ffffff`,side:2,roughness:.9}),f=Nd(Rh.map(([e,t])=>[t,e]),44);f.rotateX(Math.PI/2);{let e=f.attributes.position,t=new Float32Array(e.count*3),n=new V(`#dcebf7`),r=new V(`#fffaf0`),i=new V(`#bfe6f2`),a=new V;for(let o=0;o<e.count;o++)a.copy(r).lerp(n,ph(-.45,.25,e.getY(o))),a.lerp(i,ph(-.9,-1.9,e.getZ(o))*.5),t[o*3]=a.r,t[o*3+1]=a.g,t[o*3+2]=a.b;f.setAttribute(`color`,new tr(t,3))}hh(f,n,0,0,0,t,zh,Bh,1),hh(lh(.6,30,22),r,0,.36,1.2,t,1.02,.76,1);for(let e=-3;e<=3;e++){let n=Math.PI+e*.17,r=[];for(let t=0;t<=8;t++)r.push(Hh(n,1.72-t*.25-Math.abs(e)*.03,1.004).clone());gh(kh(r,.013,.013,i,t,5))}let p=new B;p.position.set(0,.03,-1.72),t.add(p);let m=Nd([[.5,.2],[.44,-.25],[.3,-.65],[.18,-1],[0,-1.04]],28);m.rotateX(Math.PI/2),hh(m,r,0,0,0,p,1.08,.94,1);let h=new B;h.position.set(0,0,-.94),p.add(h),hh(lh(.19,16,12),r,0,0,0,h,1.1,.8,1);let g=new Ma;g.moveTo(-.14,-.05),g.quadraticCurveTo(-.34,.4,-1.08,.86),g.quadraticCurveTo(-.5,.82,0,.5),g.quadraticCurveTo(.5,.82,1.08,.86),g.quadraticCurveTo(.34,.4,.14,-.05),g.closePath();let _=Ah(g,.05);_.rotateX(-Math.PI/2),G(_,r,0,0,0,h),G(new Oo(.2,.035,8,28),o,0,0,.06,h).scale.set(1.1,.82,1);let v=[],y=[],b=[],x=new Ma;x.moveTo(0,.26),x.bezierCurveTo(.5,.42,1,.3,1.32,-.12),x.bezierCurveTo(1,-.36,.45,-.4,0,-.26),x.closePath();let S=Ah(x,.1);S.rotateX(Math.PI/2);let C=new Bo({vertexColors:!0,side:2,transparent:!0,opacity:.86,roughness:.6,emissive:`#7fd6ee`,emissiveIntensity:.25,depthWrite:!1});for(let e of[1,-1]){let n=new B;n.scale.x=e,t.add(n);let i=new B;i.position.copy(Hh(1.78,.72,.94)),n.add(i),G(S,r,0,0,0,i),v.push(i);let a=[];for(let e=0;e<=14;e++){let t=e/14;a.push(Hh(1.22+.13*Math.sin(t*dh*1.5),.35-t*1.95,1.012).clone())}gh(kh(a,.03,.008,l,n,6));let u=[];for(let e=0;e<=16;e++){let t=e/16,n=fh(.3,.04,t),r=t*2.7*Math.PI+.6,i=.98+n*Math.sin(r);u.push(Hh(.98+n*Math.cos(r)/Vh(i),i,1.012).clone())}gh(kh(u,.03,.01,l,n,6));for(let[e,t,r]of[[1.5,1.28,.05],[1.62,1.1,.035],[1.36,-1.75,.045],[1.1,-1.62,.03]])gh(hh(lh(r,10,8),l,0,0,0,n)).position.copy(Hh(e,t,1.005));for(let e of[-.72,-.42,-.12,.18,.44]){let t=Ih(.2,o,s);t.position.copy(Hh(1.02,e,1.045)),n.add(t),y.push({g:t,sp:2.1,amp:.3})}let d=Lh(.075,o,s,c);d.position.set(Math.cos(-.16*Math.PI)*1.13,Math.sin(-.16*Math.PI)*.97,.8),n.add(d),y.push({g:d,sp:1.7,amp:.26});let f=Mh(26,C,(e,t)=>t.set(`#ffffff`).lerp(new V(`#9fe6f4`),ph(0,.5,e)).lerp(new V(`#ffc4dc`),ph(.55,1,e)));n.add(f.mesh),b.push({sash:f,ph:e>0?0:1.7})}G(new Oo(1,.078,12,72),W(`#ffffff`,{map:Th(),roughness:.9}),0,0,.8,t).scale.set(1.115,.955,1);let w=[];for(let e of[-.3,-.42,-.58,-.7]){let n=new B;n.position.set(Math.cos(e*Math.PI)*1.14,Math.sin(e*Math.PI)*.98-.04,.86),t.add(n);for(let e=0;e<3;e++)G(new Co(.13,.15),d,e%2*.06-.03,-.08-e*.14,0,n);w.push(n)}let T=Lh(.13,o,s,c);T.position.set(0,-.99,.84),t.add(T),y.push({g:T,sp:1.4,amp:.22});{let e=[],n=[],r=[],i=new z;for(let t=0;t<=22;t++)for(let a=0;a<=14;a++)if(Hh(fh(-1.02,1.02,t/22),fh(-.78,.5,a/14),1.03,i),e.push(i.x,i.y+.008,i.z),n.push(t/22,a/14),t<22&&a<14){let e=t*15+a,n=e+14+1;r.push(e,e+1,n,e+1,n+1,n)}let a=new gr;a.setAttribute(`position`,new ir(e,3)),a.setAttribute(`uv`,new ir(n,2)),a.setIndex(r),a.computeVertexNormals(),G(a,new Bo({map:Eh(),side:2,roughness:.75}),0,0,0,t)}for(let[e,n]of[[-.98,.06],[-1.22,.05],[-1.44,.042],[-1.64,.034]]){let r=Hh(0,e,1);hh(lh(n*1.45,12,8),o,r.x,r.y,r.z,t,1,.5,1),gh(hh(lh(n,12,8),u,r.x,r.y+n*.5,r.z,t))}let E=new B;E.position.set(0,1.58,-.14),t.add(E);let D=_h(`#ffd76a`,`#ffb022`,2.2,.9,{metalness:.2,roughness:.3}),O=new B;E.add(O),G(new Oo(.5,.032,10,56),D,0,0,0,O);for(let e=0;e<12;e++){let t=e/12*dh,n=e%2==0;Oh(D,n?.045:.032,n?.2:.11,O,[Math.cos(t)*.52,Math.sin(t)*.52,0],[Math.cos(t),Math.sin(t),0],8)}let k=new B;E.add(k),G(new Oo(.34,.014,6,44),D,0,0,0,k);for(let e=0;e<6;e++){let t=e/6*dh;gh(hh(lh(.035,10,8),u,Math.cos(t)*.34,Math.sin(t)*.34,0,k))}let A=gh(hh(lh(.14,20,14),_h(`#f2feff`,`#9fe6ff`,3,1.4),0,0,0,E)),ee=Nh(`#bfefff`,.5,1.5);A.add(ee);let j=new B;j.position.set(0,Hh(0,-.14,1.03).y,-.14),t.add(j),hh(lh(.11,14,10),o,0,.03,0,j,1,.6,1);for(let e=0;e<8;e++){let t=e/8*dh;hh(lh(.075,10,8),o,Math.cos(t)*.14,.02,Math.sin(t)*.14,j,1,.3,.6).rotation.y=-t}let te=new B;te.position.set(0,.735,1.5),te.rotation.x=.46,t.add(te),gh(G(new Oo(.21,.03,8,36),o,0,.01,0,te)).rotation.x=Math.PI/2,G(new $i(.215,.2,.07,28,1,!0),o,0,.045,0,te),hh(lh(.185,18,10),s,0,.05,0,te,1,.62,1);for(let e=0;e<8;e++){let t=e/8*dh,n=.13+.1*Math.max(0,Math.cos(t))+(e===0?.05:0),r=Math.sin(t)*.205,i=Math.cos(t)*.205;Oh(o,.05,n,te,[r,.07,i],[Math.sin(t)*.3,1,Math.cos(t)*.3],8),gh(hh(lh(.026,10,8),_h(`#ffffff`,`#dff6ff`,2.4,.9),r+Math.sin(t)*n*.29,.075+n*.97,i+Math.cos(t)*n*.29,te))}gh(hh(new So(.062,0),u,0,.055,.225,te,.8,1.15,.55)),hh(lh(.055,12,8),o,0,.11,0,te).position.y=.17;let M=[-1,1].map(e=>{let t=tg(te,4,.02,.085,o,e*.215,0,.02);return gh(hh(lh(.036,10,8),u,0,-.105,0,t.segs[3],.8,1.3,.8)),t.s=e,t}),N=new B;N.position.set(0,.03,1.985),t.add(N);let P=eg(N,{y:0,z:0,spread:.52,eye:.088,mouthY:-.24,tilt:.1,R:.93});P.mouth.scale.set(2.4,.35,.45),P.mouth.position.z-=.07;let ne=(e,n,r,i,o,s)=>{let c=gh(hh(lh(.1,14,10),a,e,n,r,t,i,o,.16));return c.lookAt(e+e/.3745,n+(n-.36)/.208,r+(r-1.2)/.36),c.rotateZ(s),c};ne(0,.6,1.72,.55,1.25,0),ne(0,.4,1.8,.3,.3,0);for(let e of[-1,1])ne(e*.27,.5,1.7,.95,.3,e*.5);let re=Nh(`#bfe9ff`,.16,9);e.add(re);let ie=_h(`#fff6dc`,`#ffe2a0`,2.4,.9,{transparent:!0,opacity:.85}),ae=[];for(let t=0;t<6;t++){let t=gh(hh(lh(.1,12,8),ie,0,0,0,e));t.add(Nh(`#ffe6b0`,.5,.9)),ae.push(t)}let oe=[];for(let t=0;t<3;t++){let t=new oi(new wo(.93,1,56),new Jr({color:`#c8f4ff`,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}));t.rotation.x=-Math.PI/2,t.position.y=-1.32,e.add(t),oe.push(t)}let se=jh(26,.2,[1.5,2.3,2.7],(e,t,n)=>{let r=mh(t*.42+e.a),i=e.b*dh,a=.2+.55*e.c;n.x=Math.cos(i)*a*r,n.z=.86+Math.sin(i)*a*r-.25*r,n.y=1+1.9*r-1.5*r*r,n.k=Math.sin(Math.PI*r)**1.5}),ce=jh(46,.17,[2.5,2,1.1],(e,t,n)=>{let r=e.a*dh+t*(.1+.2*e.b),i=1.5+1.5*e.c;n.x=Math.cos(r)*i*1.1,n.z=Math.sin(r)*i*1.75,n.y=(e.d-.5)*2.6+Math.sin(t*.8+e.a*20)*.2,n.k=(.5+.5*Math.sin(t*2.4+e.b*50))**2});return t.add(se.points),e.add(ce.points),e.scale.setScalar(1.25),{root:e,body:t,face:P,hover:0,big:!0,update(e){let n=yh();t.rotation.z=Math.sin(e*.7)*.045,p.rotation.x=Math.sin(e*1.4)*.2,h.rotation.x=Math.sin(e*1.4-1)*.36,v.forEach((t,n)=>{t.rotation.z=-.42+Math.sin(e*1.4+n*.5)*.2,t.rotation.y=.34+Math.sin(e*.9+n)*.08,t.rotation.x=.75+Math.sin(e*1.4+n*.5-.8)*.16}),y.forEach((t,n)=>{t.g.rotation.x=Math.sin(e*t.sp+n*1.3)*t.amp,t.g.rotation.z=Math.cos(e*t.sp*.8+n)*t.amp*.5}),w.forEach((t,n)=>t.rotation.x=Math.sin(e*2+n)*.3),M.forEach(t=>t.segs.forEach((n,r)=>{n.rotation.x=-.12+Math.sin(e*2.4+r*.8)*.12,n.rotation.z=t.s*Math.cos(e*1.9+r)*.1})),O.rotation.z=e*.3,k.rotation.z=-e*.55,E.position.y=1.58+Math.sin(e*1.1)*.05,A.scale.setScalar(1+Math.sin(e*2.6)*.08),ee.material.opacity=.35+.3*n+Math.sin(e*2.6)*.08,re.material.opacity=.1+.26*n+Math.sin(e*.9)*.02,ae.forEach((t,n)=>{let r=e*.5+n/ae.length*dh;t.position.set(Math.cos(r)*2.3,Math.sin(e*1.3+n*1.7)*.5+.25,Math.sin(r)*3)}),oe.forEach((t,r)=>{let i=mh(e*.22+r/3),a=.7+2.5*i;t.scale.set(a*1.05,a*1.7,1),t.material.opacity=(1-i)*ph(0,.12,i)*(.5+.3*n)}),b.forEach(({sash:t,ph:n})=>t.update((t,r,i)=>{let a=ph(0,.25,t);r.set(1.16+.95*Math.sin(t*1.75)+.15*a*Math.sin(t*7-e*1.7+n),.12+.95*Math.sin(t*2.5)-.3*t+.17*a*Math.sin(t*6-e*2.2+n),.8-3.5*t);let o=.7+.9*Math.sin(t*5-e*1.4+n),s=.2*(.35+.65*ph(0,.12,t))*(1-.5*t);i.set(Math.sin(o)*s,Math.cos(o)*s,0)})),se.update(e,.75+.5*n),ce.update(e,.6+.6*n)}}}function Wh(e){let t=new B;return[[0,0,0,.3],[.3,-.03,.05,.22],[-.3,-.02,-.04,.24],[.12,.13,-.05,.2],[-.14,.11,.06,.18],[.53,-.07,0,.13],[-.53,-.06,0,.14]].forEach(([n,r,i,a])=>hh(lh(a,16,12),e,n,r,i,t,1,.72,.9)),t}function Gh(){let e=new B,t=new B;e.add(t);let n=W(`#52bd9c`,{roughness:.45,emissive:`#2f9f84`,emissiveIntensity:.34}),r=W(`#2f8f78`,{roughness:.5,emissive:`#1f7a66`,emissiveIntensity:.3}),i=W(`#ffffff`,{roughness:.45,map:Dh(),emissive:`#ffffff`,emissiveMap:Dh(),emissiveIntensity:.3}),a=W(`#fbe8a8`,{emissive:`#c9a45a`,emissiveIntensity:.3}),o=Ph(),s=Fh(),c=W(`#f4703a`,{emissive:`#ff5a1e`,emissiveIntensity:.3,roughness:.6}),l=W(`#ffc44e`,{emissive:`#ffa52a`,emissiveIntensity:.45,roughness:.6}),u=W(`#fffaf0`,{roughness:.3}),d=_h(`#ff7a6a`,`#ff3b2e`,2.8,1.1,{roughness:.15}),f=_h(`#c9fff0`,`#58f0c8`,2.8,1,{roughness:.15}),p=[],m=[],h=[],g=[];for(let e=0;e<=38;e++)p.push(new z),m.push(new z),h.push(new z),g.push(new z);let _=e=>e<.2?fh(.25,.37,ph(0,.2,e)):fh(.37,.05,((e-.2)/.8)**1.15),v=new Float32Array(1989),y=new Float32Array(1989),b=new Float32Array(1326),x=[];for(let e=0;e<=38;e++)for(let t=0;t<=16;t++)if(b[(e*17+t)*2]=t/16,b[(e*17+t)*2+1]=e/38*15,e<38&&t<16){let n=e*17+t;x.push(n,n+1,n+17,n+1,n+17+1,n+17)}let S=new gr;S.setAttribute(`position`,new tr(v,3)),S.setAttribute(`normal`,new tr(y,3)),S.setAttribute(`uv`,new tr(b,2)),S.setIndex(x),S.boundingSphere=new cr(new z,20);let C=G(S,i,0,0,0,t);C.frustumCulled=!1;let w=new Float32Array(234),T=new Float32Array(234),E=new Float32Array(234),D=[];{let e=new V(`#ee5a2c`),t=new V(`#ffd25a`);for(let n=0;n<=38;n++)if(E.set([e.r,e.g,e.b,t.r,t.g,t.b],n*6),n<38){let e=n*2;D.push(e,e+1,e+2,e+1,e+3,e+2)}}let O=new gr;O.setAttribute(`position`,new tr(w,3)),O.setAttribute(`normal`,new tr(T,3)),O.setAttribute(`color`,new tr(E,3)),O.setIndex(D),O.boundingSphere=new cr(new z,20);let k=new oi(O,new Bo({vertexColors:!0,side:2,roughness:.7,emissive:`#ff6a22`,emissiveIntensity:.28}));k.frustumCulled=!1,k.castShadow=!0,t.add(k);let A=[],ee=e=>{let n=new B;t.add(n);let r=Math.max(1,Math.min(38,Math.round(e*38)));return A.push({g:n,i:r}),{g:n,r:_(r/38)}};{let{g:e,r:t}=ee(.085);G(new Oo(t*1.03,.05,10,36),o,0,0,0,e);for(let n=-2;n<=2;n++){let r=-Math.PI/2+n*.42,i=Math.cos(r)*t*1.06,a=Math.sin(r)*t*1.06;gh(hh(new So(n===0?.075:.05,0),n%2==0?d:f,i,a-.07,.02,e,.8,1.25,.6))}}let j=[];for(let e of[.34,.48,.7,.86]){let{g:t,r:n}=ee(e);G(new Oo(n*1.04,.036,8,30),o,0,0,0,t);let r=Ih(.2,o,s);r.position.set(0,-n*1.06,0),t.add(r),j.push(r)}let te=[];for(let[e,t]of[[.2,0],[.58,1.6]]){let{g:r,r:i}=ee(e);for(let e of[1,-1]){let a=new B;a.scale.x=e,r.add(a);let s=new B;s.position.set(i*.72,-i*.5,0),s.rotation.z=.75,a.add(s),G(new Zi(i*.3,i*.55,4,10),n,0,-i*.35,0,s);let c=new B;c.position.set(0,-i*.78,0),c.rotation.set(-.7,0,-.55),s.add(c),G(new Zi(i*.22,i*.45,4,10),n,0,-i*.3,0,c),gh(G(new Oo(i*.25,i*.07,6,16),o,0,-i*.5,0,c)).rotation.x=Math.PI/2,hh(lh(i*.27,12,10),n,0,-i*.7,i*.06,c,1,.8,1.2);for(let e=-1;e<=1;e++)Oh(o,i*.085,i*.36,c,[e*i*.15,-i*.76,i*.24],[e*.3,-.55,1],8);te.push({leg:s,ph:t+(e>0?0:.9)})}}let M=[];{let{g:e}=ee(1);G(new Oo(.075,.028,8,18),o,0,0,.05,e);for(let t=0;t<7;t++){let n=t/7*dh,r=t===0,i=Oh(t%2?l:c,r?.1:.075,r?.7:.42+t%3*.08,e,[Math.cos(n)*.03,Math.sin(n)*.03,0],r?[0,.1,-1]:[Math.cos(n)*.5,Math.sin(n)*.5,-1],8);i.scale.z=.55,M.push(i)}}let N=new B;t.add(N),hh(lh(.43,28,20),n,0,0,0,N,1,.9,1.05),hh(lh(.26,22,16),n,0,-.06,.5,N,.95,.62,1.35),hh(lh(.22,20,14),a,0,-.17,.43,N,.88,.45,1.3),gh(hh(lh(.2,16,10),r,0,.3,-.05,N,.5,.35,1.3)),hh(lh(.085,14,10),o,0,.345,.2,N,1,.7,.9).rotation.x=-.9,gh(hh(new So(.06,0),d,0,.375,.225,N,.8,1.2,.6)).rotation.x=-.75,Oh(l,.06,.3,N,[0,-.24,.5],[0,-1,-.25],8).scale.z=.6,Oh(c,.045,.2,N,[.07,-.24,.42],[.2,-1,-.4],8),Oh(c,.045,.2,N,[-.07,-.24,.42],[-.2,-1,-.4],8);for(let e=0;e<11;e++){let t=fh(-2.25,2.25,e/10),n=.46+.26*Math.max(0,Math.cos(t))+e%2*.08;Oh(c,.1,n,N,[Math.sin(t)*.33,Math.cos(t)*.29+.02,-.2],[Math.sin(t)*.55,Math.cos(t)*.5+.12,-1],8).scale.z=.6}for(let e=0;e<8;e++){let t=fh(-1.9,1.9,e/7);Oh(l,.075,.3+e%2*.07,N,[Math.sin(t)*.36,Math.cos(t)*.32+.02,-.06],[Math.sin(t)*.8,Math.cos(t)*.7+.1,-1],8).scale.z=.6}let P=[],ne=[];for(let e of[1,-1]){let t=new B;t.scale.x=e,N.add(t),kh([[.17,.28,-.02],[.29,.58,-.15],[.37,.88,-.38],[.31,1.12,-.62]],.055,.012,o,t,8),kh([[.29,.58,-.15],[.41,.72,0],[.45,.9,.1]],.032,.008,o,t,7),kh([[.37,.88,-.38],[.5,.98,-.4],[.57,1.13,-.34]],.028,.008,o,t,7),kh([[.23,.43,-.08],[.2,.56,.06],[.2,.68,.12]],.024,.007,o,t,7),gh(hh(lh(.03,10,8),f,.31,1.13,-.63,t));let i=gh(hh(lh(.075,12,8),r,.19,.25,.34,t,1.6,.32,.5));i.rotation.z=.42,hh(lh(.055,12,8),n,.085,.015,.76,t,1,.8,1),gh(hh(lh(.022,8,6),r,.095,.03,.805,t)),Oh(u,.028,.1,t,[.1,-.17,.7],[.1,-1,.15],8);let a=new B;a.position.set(.36,.02,-.02),t.add(a);let s=new Ma;s.moveTo(0,.1),s.lineTo(.42,.3),s.lineTo(.3,.1),s.lineTo(.5,.02),s.lineTo(.28,-.07),s.lineTo(.36,-.24),s.lineTo(0,-.12),s.closePath(),G(Ah(s,.03),r,0,0,0,a),a.rotation.y=.75,ne.push(a);let c=tg(t,9,.017,.15,o,.17,-.07,.76);c.root.rotation.set(-1.05,0,1.15),hh(lh(.036,10,8),f,0,-.14,0,c.segs[8]),c.amp=1;let l=tg(t,4,.013,.1,o,.12,-.02,.8);l.root.rotation.set(-1.9,0,.7),l.amp=.6;for(let e of[c,l])e.root.traverse(e=>e.userData.noOutline=!0);P.push(c,l)}let re=eg(N,{y:.12,z:.38,spread:.19,eye:.075,mouthY:-.27,tilt:-.12});re.mouth.position.z+=.425,N.scale.setScalar(1.25);let ie=new B;e.add(ie),gh(hh(lh(.18,22,16),_h(`#eafff8`,`#8ff0d6`,3,1.2),0,0,0,ie));let ae=Nh(`#a8ffe6`,.5,1.5);ie.add(ae);let oe=new B;ie.add(oe);let se=_h(`#fff0b0`,`#ffb43a`,2.6,1.2,{transparent:!0,opacity:.9});for(let e=0;e<4;e++){let t=e/4*dh;gh(Oh(se,.05,.2,oe,[Math.cos(t)*.17,Math.sin(t)*.17,0],[Math.cos(t)-Math.sin(t)*1.3,Math.sin(t)+Math.cos(t)*1.3,0],8)).scale.z=.5}let ce=(e,t)=>t.set(Math.sin(e*.8)*1.75,1.05+Math.sin(e*1.3)*.28,1.15+Math.cos(e*.8)*1.5),F=new z,le=jh(18,.2,[1.3,2.6,2.2],(e,t,n)=>{ce(t-.045*(e.i+1),F),n.x=F.x+(e.a-.5)*.1,n.y=F.y+(e.b-.5)*.1,n.z=F.z+(e.c-.5)*.1,n.k=(1-e.i/18)**1.6});e.add(le.points);let ue=W(`#ffffff`,{roughness:1,emissive:`#b8d4ff`,emissiveIntensity:.4}),de=[0,1,2].map(t=>{let n=Wh(ue);return n.scale.setScalar(1.25-t*.22),e.add(n),n}),fe=jh(60,.15,[2.6,2.1,1],(e,t,n)=>{let r=1+Math.floor(e.a*37),i=e.b*dh+t*(.4+e.c),a=_(r/38)+.12+.4*e.d,o=Math.cos(i)*a,s=Math.sin(i)*a;n.x=p[r].x+h[r].x*o+g[r].x*s,n.y=p[r].y+h[r].y*o+g[r].y*s,n.z=p[r].z+h[r].z*o+g[r].z*s,n.k=(.5+.5*Math.sin(t*2.8+e.c*50))**2});t.add(fe.points),e.scale.setScalar(1.3);let pe=new zt,me=new z,he=new z,ge=new z,_e=0,ve=null,ye={root:e,body:t,face:re,hover:0,big:!0,update(e,t={}){let n=ve===null,r=n?0:Math.min(.1,Math.max(0,e-ve));ve=e;let i=+!!t.moving;_e=n?i:_e+(i-_e)*(1-Math.exp(-1.6*r));let a=ph(0,1,_e),o=yh();for(let t=0;t<=38;t++){let n=t/38,r=ph(0,.3,n),i=1.3*r*Math.sin(dh*1.15*n+.4)+.1*r*Math.sin(e*1.5-n*9),o=.5*Math.exp(-6*n)-.3*r+.95*ph(.62,1,n)+.09*Math.sin(e*1.9-n*8),s=1.45-3.3*n,c=.25+.75*Math.min(1,n*3),l=Math.sin(e*1.6-n*8.4)*.5*c,u=Math.sin(e*2.1-n*10)*.33*c,d=1.6-6*n;p[t].set(fh(i,l,a),fh(o,u,a),fh(s,d,a))}for(let e=0;e<=38;e++){let t=m[e].copy(p[Math.max(0,e-1)]).sub(p[Math.min(38,e+1)]).normalize(),n=h[e].copy(uh).addScaledVector(t,-t.y);n.lengthSq()<1e-4&&n.set(0,0,1),n.normalize(),g[e].crossVectors(n,t)}for(let t=0;t<=38;t++){let n=t===38?.012:_(t/38),r=p[t],i=h[t],a=g[t];for(let e=0;e<=16;e++){let o=e/16*dh,s=Math.cos(o),c=Math.sin(o),l=(t*17+e)*3,u=i.x*s+a.x*c,d=i.y*s+a.y*c,f=i.z*s+a.z*c;v[l]=r.x+u*n,v[l+1]=r.y+d*n*.96,v[l+2]=r.z+f*n,y[l]=u,y[l+1]=d,y[l+2]=f}let o=t/38,s=1+.12*Math.sin(e*5-t*1.3),c=t===0?0:(.34*(1-.72*o)+.04)*(t%2?.45:1)*s,l=m[t],u=t*6;w[u]=r.x+i.x*n*.85,w[u+1]=r.y+i.y*n*.85,w[u+2]=r.z+i.z*n*.85,w[u+3]=r.x+i.x*(n+c)-l.x*c*.75,w[u+4]=r.y+i.y*(n+c)-l.y*c*.75,w[u+5]=r.z+i.z*(n+c)-l.z*c*.75,T[u]=T[u+3]=i.x,T[u+1]=T[u+4]=i.y,T[u+2]=T[u+5]=i.z}S.attributes.position.needsUpdate=!0,S.attributes.normal.needsUpdate=!0,O.attributes.position.needsUpdate=!0,O.attributes.normal.needsUpdate=!0;for(let e of A)e.g.position.copy(p[e.i]),pe.makeBasis(g[e.i],h[e.i],m[e.i]),e.g.quaternion.setFromRotationMatrix(pe);N.position.copy(p[0]),ge.set(0,-.12,1).lerp(m[0],.25+.75*a).normalize(),me.crossVectors(uh,ge).normalize(),he.crossVectors(ge,me),pe.makeBasis(me,he,ge),N.quaternion.setFromRotationMatrix(pe),N.rotateZ(Math.sin(e*.8)*.05),P.forEach((t,n)=>t.segs.forEach((r,i)=>{r.rotation.x=Math.sin(e*2.6+i*.8+n)*.2*t.amp+(i>0?.1:0),r.rotation.z=Math.cos(e*2+i*.9+n)*.16*t.amp})),ne.forEach((t,n)=>t.rotation.y=.75+Math.sin(e*2.2+n)*.18),te.forEach(t=>t.leg.rotation.x=Math.sin(e*2+t.ph)*.3),j.forEach((t,n)=>{t.rotation.x=Math.sin(e*2.2+n*1.4)*.3,t.rotation.z=Math.cos(e*1.8+n)*.2}),M.forEach((t,n)=>t.scale.y=1+Math.sin(e*6+n*1.9)*.14),ce(e,ie.position),oe.rotation.z=-e*2.4,ae.material.opacity=.38+.3*o+Math.sin(e*3)*.08,de.forEach((t,n)=>{let r=e*(.16+n*.03)+n*2.2;t.position.set(Math.cos(r)*(1.7+n*.3),-.72-n*.14+Math.sin(e*.9+n*2)*.1,-.7+Math.sin(r)*(2+n*.2)),t.rotation.y=Math.sin(e*.3+n)*.3}),le.update(e,.7+.5*o),fe.update(e,.55+.6*o)}};return ye.update(0,{moving:!0}),ve=null,ye}var Kh=(e,t=24,n=16)=>new Do(e,t,n),qh=new z(0,1,0);function Jh(e,t,n,r,i,a,o=1,s=1,c=1){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}var Yh=W(`#2a1c1c`,{roughness:.15}),Xh=new Jr({color:`#ffffff`}),Zh=W(`#fffaf2`,{roughness:.4}),Qh=new Jr({color:`#ff8fa6`,transparent:!0,opacity:.55,depthWrite:!1}),$h=W(`#7a2a3a`);function eg(e,{y:t=0,z:n=.4,spread:r=.13,eye:i=.055,blush:a=!0,mouthY:o=-.085,scale:s=1,sclera:c=!1,tilt:l=0,R:u=null}={}){let d=new B;d.position.set(0,t,n),d.scale.setScalar(s),e.add(d);let f=u??Math.max(n,.2)*1.08,p=(e,t)=>{let n=Math.max(-.9,Math.min(.9,t/f));return e.position.z+=f*(Math.sqrt(1-n*n)-1),e.rotation.y=Math.asin(n),e},m=[];for(let e of[-1,1]){let t=new B;if(t.position.set(e*r,0,0),t.rotation.z=-e*l,p(t,e*r),d.add(t),c&&Jh(Kh(i*1.55,16,12),Zh,0,0,-i*.5,t,1,1.1,.6),Jh(Kh(i*1.15,16,12),Yh,0,0,0,t,1,1.28,.55),Jh(Kh(i*.42,10,8),Xh,i*.3,i*.55,i*.52,t),Jh(Kh(i*.2,8,6),Xh,-i*.38,-i*.5,i*.55,t),t.userData.sy=1,m.push(t),a){let t=e*(r+i*1.9);p(Jh(new Qi(i*1.1,14),Qh,t,-i*1.5,i*.25,d,1.25,.7,1),t)}}let h=Jh(Kh(i*.62,12,8),$h,0,o,i*.1,d,1.25,.42,.45);return d.traverse(e=>{e.userData.noOutline=!0,e.castShadow=!1}),{mouth:h,eyes:m,group:d}}function tg(e,t,n,r,i,a,o,s){let c=new B;c.position.set(a,o,s),e.add(c);let l=[],u=c;for(let e=0;e<t;e++){let a=new B;a.position.y=e===0?0:-r,u.add(a),G(new Zi(n*(1-e/(t+.5)*.85),r*.75,4,10),i,0,-r/2,0,a),l.push(a),u=a}return{root:c,segs:l}}function ng(e,t,n,r,i,a,o){let s=new B;return s.position.set(i,a,o),r.add(s),Jh(Kh(.5,16,10),e,t*.45,0,0,s,t,n,.09),s}var rg=(e,t,n,r,i={})=>{let a=new Bo({color:e,emissive:t,emissiveIntensity:r,roughness:.4,...i});return zf(a,n,r),a};function ig(){let e=new B,t=new B;e.add(t);let n=rg(`#b7e3ff`,`#5fb8ff`,1,.3,{transparent:!0,opacity:.82,side:2,roughness:.2}),r=rg(`#eefaff`,`#a6e4ff`,1.6,.6,{transparent:!0,opacity:.9}),i=G(Nd(new Oa([[.001,.46],[.16,.45],[.31,.39],[.43,.27],[.5,.12],[.52,0],[.5,-.07],[.45,-.1],[.4,-.06]].map(([e,t])=>new R(e,t))).getPoints(24),36),n,0,0,0,t);for(let e=0;e<12;e++){let t=e/12*Math.PI*2;Jh(Kh(.085,12,8),r,Math.cos(t)*.47,-.08,Math.sin(t)*.47,i,1,.75,1).castShadow=!1}for(let e=0;e<5;e++){let t=e*1.26+.4;Jh(Kh(.05,10,8),r,Math.cos(t)*.22,.4-e%2*.03,Math.sin(t)*.22-.05,i,1,.4,1).castShadow=!1}Jh(Kh(.2),r,0,.14,0,t).castShadow=!1;let a=eg(t,{y:.16,z:.46,spread:.15,eye:.062}),o=[];for(let e=0;e<4;e++){let n=e/4*Math.PI*2+.6;o.push(tg(t,4,.065,.16,r,Math.cos(n)*.13,-.02,Math.sin(n)*.13))}let s=[];for(let e=0;e<8;e++){let r=e/8*Math.PI*2;s.push(tg(t,5,.028,.15,n,Math.cos(r)*.38,-.08,Math.sin(r)*.38))}return{root:e,body:t,face:a,hover:.22,update(e){let t=1+Math.sin(e*3)*.07;i.scale.set(t,1/t,t),o.forEach((t,n)=>t.segs.forEach((t,r)=>{t.rotation.x=Math.sin(e*2.4+n*1.7+r*.8)*.22,t.rotation.z=Math.cos(e*2+n+r*.6)*.2})),s.forEach((t,n)=>t.segs.forEach((t,r)=>{t.rotation.x=Math.sin(e*3+n+r*.7)*.3+Math.sin(n*.785)*.12*(r===0),t.rotation.z=Math.cos(e*2.4+n*1.3+r)*.24}))}}}function ag(){let e=new B,t=new B;e.add(t);let n=W(`#f4cf63`),r=W(`#fff5d8`),i=W(`#c98f35`),a=W(`#f5a94e`),o=Jh(Kh(.46,28,20),n,0,0,0,t);Jh(Kh(.43,24,16),r,0,-.1,.07,o,1,.82,1);for(let e=0;e<22;e++){let t=Math.acos(1-2*(e+.5)/22),n=Math.PI*(1+Math.sqrt(5))*e,a=new z(Math.sin(t)*Math.cos(n),Math.cos(t),Math.sin(t)*Math.sin(n));a.z>.45||G(new ea(.045,.15,10),a.y<-.2?r:i,a.x*.47,a.y*.47,a.z*.47,o).quaternion.setFromUnitVectors(qh,a)}for(let e=0;e<6;e++)Jh(Kh(.05,10,8),i,Math.cos(e*1.9)*.26,.36-e%3*.05,-.12+Math.sin(e*1.9)*.16,o,1,.35,1).castShadow=!1;ng(a,.3,.42,t,0,.42,-.12).rotation.set(0,Math.PI/2,.5);let s=[-1,1].map(e=>{let n=ng(a,.34,.38,t,e*.42,-.02,.06);return n.rotation.y=e>0?0:Math.PI,n.userData.base=n.rotation.y,n}),c=new B;c.position.set(0,0,-.44),t.add(c);for(let e of[-1,1])ng(a,.36,.3,c,0,e*.05,0).rotation.set(0,Math.PI/2,e*.5);let l=eg(t,{y:.08,z:.43,spread:.17,eye:.062,sclera:!0,mouthY:-.13}),u=W(`#f59a9a`);for(let e of[-1,1])Jh(Kh(.035,10,8),u,0,-.13+e*.028,.02,l.group,1.5,.7,.8).userData.noOutline=!0;return{root:e,body:t,face:l,hover:.18,update(e,t){s.forEach((t,n)=>t.rotation.y=t.userData.base+Math.sin(e*12+n*3)*.55),c.rotation.y=Math.sin(e*8)*.45;let n=t.eating?1.14+Math.sin(e*10)*.04:1+Math.sin(e*2)*.03;o.scale.setScalar(n)}}}function og(){let e=new B,t=new B;e.add(t);let n=W(`#f6b3c6`),r=W(`#fff0e2`),i=W(`#ec6a4c`),a=W(`#c94a34`),o=new B;o.position.set(0,.16,-.14),o.rotation.x=-.35,t.add(o);for(let e=0;e<6;e++){let t=.37*.78**e,i=e*1.15;Jh(Kh(t,20,14),e%2?r:n,Math.cos(i)*.05*e,.03+e*.125,Math.sin(i)*.05*e,o,1,.8,1)}let s=G(new Oo(.27,.05,10,24),r,0,-.04,.24,o);s.rotation.x=.5,Jh(Kh(.25),i,0,-.06,.24,t,1.1,.85,1);let c=[-1,1].map(e=>{let n=new B;n.position.set(e*.1,.08,.38),t.add(n),G(new Zi(.028,.16,4,8),i,0,.1,0,n),Jh(Kh(.075,14,10),Zh,0,.25,.01,n);let r=Jh(Kh(.045,12,8),Yh,0,.25,.05,n,1,1.15,.6),a=Jh(Kh(.018,8,6),Xh,.018,.275,.085,n);return r.userData.noOutline=a.userData.noOutline=!0,n}),l=[-1,1].map(e=>{let n=new B;n.position.set(e*.3,-.12,.34),t.add(n),Jh(Kh(.1,14,10),i,0,0,0,n,1,.85,1.2);let r=G(new ea(.06,.2,10),a,0,.04,.14,n);r.rotation.x=1.25;let o=G(new ea(.045,.16,10),a,0,-.04,.12,n);return o.rotation.x=1.8,n.userData.up=r,n});for(let e=0;e<4;e++){let n=e<2?-1:1,r=G(new Zi(.03,.14,4,8),a,n*(.2+e%2*.07),-.22,.2-e%2*.14,t);r.rotation.z=n*.6}let u=G(new So(.13,0),rg(`#ffe28a`,`#ffc94a`,2.2,1.2,{roughness:.2,flatShading:!0}),0,.98,-.34,t);u.userData.noOutline=!0;let d=Jh(Kh(.035,10,8),$h,0,-.04,.49,t,1.3,.5,.5);return d.userData.noOutline=!0,Jh(new Qi(.04,12),Qh,-.13,-.02,.47,t).userData.noOutline=!0,Jh(new Qi(.04,12),Qh,.13,-.02,.47,t).userData.noOutline=!0,{root:e,body:t,face:{mouth:d,eyes:[]},hover:.12,gem:u,update(e){c.forEach((t,n)=>t.rotation.z=Math.sin(e*3+n*2)*.2),l.forEach((t,n)=>{t.rotation.x=Math.sin(e*5+n)*.25,t.userData.up.rotation.x=1.1+Math.abs(Math.sin(e*4+n*2))*.35}),u.rotation.y=e*2,u.position.y=.98+Math.sin(e*3)*.05}}}function sg(){let e=new B,t=new B;e.add(t);let n=rg(`#73dccb`,`#3fbfa8`,.8,.22,{roughness:.5}),r=W(`#e9fff4`),i=new da([[0,.34,0],[0,.18,.07],[0,0,.03],[0,-.16,-.07],[0,-.32,-.03],[0,-.42,.09],[0,-.54,.12],[0,-.62,.03],[0,-.55,-.05]].map(e=>new z(...e))),a=new ko(i,48,.1,12,!1),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=Math.floor(e/13)/48,n=1.3-t*.95,r=i.getPointAt(Math.min(t,1));o.setX(e,r.x+(o.getX(e)-r.x)*n),o.setZ(e,r.z+(o.getZ(e)-r.z)*n)}a.computeVertexNormals(),G(a,n,0,0,0,t);for(let e=0;e<4;e++){let n=i.getPointAt(.1+e*.1);Jh(Kh(.075-e*.008,12,8),r,0,n.y,n.z+.075-e*.004,t,1,.55,.6)}let s=new B;s.position.set(0,.44,.04),t.add(s),Jh(Kh(.19,20,14),n,0,0,0,s,1,1,1.05);let c=G(new $i(.04,.065,.2,14),n,0,-.04,.24,s);c.rotation.x=Math.PI/2+.25,G(new Oo(.042,.014,8,14),r,0,-.065,.335,s).rotation.x=.25;let l=rg(`#fff2a8`,`#ffe07a`,.8,.35,{transparent:!0,opacity:.85,side:2}),u=G(new Qi(.17,12,0,Math.PI),l,0,.08,-.11,t);u.rotation.set(0,Math.PI/2,-.3);let d=[-1,1].map(e=>{let t=G(new Qi(.08,10),l,e*.17,-.02,-.04,s);return t.rotation.y=e*1.1,t}),f=W(`#ffd86a`,{metalness:.3,roughness:.35}),p=new B;p.position.set(0,.19,-.02),s.add(p);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;G(new ea(.028,.1,8),f,Math.cos(t)*.055,.03,Math.sin(t)*.055,p)}G(new Oo(.06,.016,8,16),f,0,-.01,0,p).rotation.x=Math.PI/2;let m=W(`#ef6f7f`);Jh(Kh(.05,10,8),m,0,.26,.13,t);for(let e of[-1,1])Jh(Kh(.07,12,8),m,e*.08,.27,.12,t,1,.7,.4).rotation.z=e*.4;let h=eg(s,{y:.03,z:.165,spread:.105,eye:.05,mouthY:-.5});return h.mouth.position.set(0,-.095,.2),h.mouth.scale.set(.7,.3,.4),{root:e,body:t,face:h,hover:.6,update(e){u.rotation.z=-.3+Math.sin(e*14)*.22,d.forEach((t,n)=>t.rotation.y=(n?1:-1)*(1.1+Math.sin(e*10)*.3)),t.rotation.x=Math.sin(e*1.5)*.07,p.rotation.y=e*.8,s.rotation.z=Math.sin(e*1.1)*.08}}}function cg(){let e=new B,t=new B;e.add(t);let n=W(`#ee8f70`),r=W(`#ffd9c4`),i=Jh(Kh(.41,28,20),n,0,.2,-.02,t,1,1.12,1.02);Jh(Kh(.3,20,14),n,0,-.08,0,t,1.15,.6,1.1);let a=[];for(let e=0;e<8;e++){let i=e/8*Math.PI*2+.39,o=tg(t,5,.075,.12,n,Math.cos(i)*.24,-.14,Math.sin(i)*.24);o.root.rotation.set(+Math.sin(i),0,+-Math.cos(i)),o.segs.forEach((e,t)=>{t>0&&t<4&&Jh(Kh(.022,8,6),r,0,-.06,0,e,1,1,1).position.add(new z(-Math.cos(i)*.05,0,-Math.sin(i)*.05))}),o.a=i,a.push(o)}let o=W(`#e2c078`),s=G(Nd([[.001,.2],[.1,.165],[.3,.07],[.5,-.02],[.52,-.045],[.48,-.04],[.28,.03],[.001,.1]].map(([e,t])=>new R(e,t)),32),o,0,.68,-.02,t);s.rotation.z=.12;for(let e of[.2,.36])G(new Oo(e,.008,6,28),W(`#b8934c`),0,.145-e*.36,0,s).rotation.x=Math.PI/2;Jh(Kh(.03,8,6),W(`#c8402f`),0,.21,0,s);let c=W(`#7a3b2b`,{roughness:.35}),l=new B;l.position.set(0,-.04,.03),l.rotation.x=.28,t.add(l);for(let e=0;e<16;e++){let t=e/16*Math.PI*2;Jh(Kh(e===4?.058:.04,10,8),e===4?W(`#d9a441`):c,Math.cos(t)*.36,0,Math.sin(t)*.36,l)}return{root:e,body:t,face:eg(t,{y:.17,z:.385,spread:.15,eye:.065}),hover:.36,update(e){a.forEach((t,n)=>t.segs.forEach((r,i)=>{r.rotation.x=Math.sin(e*2.5+n*1.1+i*.8)*.3-Math.sin(t.a)*.28*(i>1),r.rotation.z=Math.cos(t.a)*.28*(i>1)})),s.rotation.y=Math.sin(e)*.2,i.scale.y=1.12+Math.sin(e*2.2)*.02}}}function lg(){let e=new B,t=new B;e.add(t);let n=W(`#44579a`,{roughness:.5}),r=W(`#8a9cd2`),i=W(`#6276bd`);Jh(Kh(.45,28,20),n,0,0,0,t,1,.94,1.06),Jh(Kh(.4,24,16),r,0,-.1,.06,t,.98,.78,1.02);let a=Jh(new Do(.3,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),r,0,-.1,.24,t,1.05,.8,.95),o=Jh(Kh(.2,20,12),W(`#2a1830`),0,-.09,.37,t,1.15,.35,.5);o.userData.noOutline=!0;let s=W(`#fffdf2`);for(let e=0;e<6;e++){let n=-.17+e*.068,r=G(new ea(.026,.085,10),s,n,-.115,.5-Math.abs(n)*.45,t);r.userData.noOutline=!0,r.rotation.x=-.15}G(new ko(new Da(new z(0,.38,.05),new z(0,.92,.18),new z(0,.66,.66)),20,.024,10),n,0,0,0,t);let c=rg(`#fff3b0`,`#ffd86a`,3.2,1.3),l=Jh(Kh(.095,16,12),c,0,.63,.68,t);l.castShadow=!1,l.userData.noOutline=!0;let u=new Vr(new Dr({map:dg(),color:`#ffd98a`,transparent:!0,opacity:.5,depthWrite:!1,blending:2}));u.scale.setScalar(.7),l.add(u);for(let e=0;e<3;e++){let n=G(new ea(.04,.2-e*.03,10),i,0,.4-e*.06,-.14-e*.14,t);n.rotation.x=-.5-e*.25}let d=[-1,1].map(e=>{let n=ng(i,.34,.36,t,e*.42,-.04,0);return n.rotation.y=e>0?0:Math.PI,n.userData.base=n.rotation.y,n}),f=new B;f.position.set(0,0,-.44),t.add(f);for(let e of[-1,1])ng(i,.4,.3,f,0,e*.06,0).rotation.set(0,Math.PI/2,e*.55);let p=eg(t,{y:.17,z:.4,spread:.19,eye:.06,blush:!1,sclera:!0,mouthY:-.5});return p.mouth.visible=!1,p.mouth=o,{root:e,body:t,face:p,hover:.22,update(e,t){l.position.y=.63+Math.sin(e*3)*.03,u.material.opacity=.4+Math.sin(e*4)*.12,d.forEach((t,n)=>t.rotation.y=t.userData.base+Math.sin(e*9+n*3)*.5),f.rotation.y=Math.sin(e*5)*.4,a.position.y=-.1-(t.eating?Math.abs(Math.sin(e*11))*.06:0)}}}var ug=null;function dg(){if(ug)return ug;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.3,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),ug=new Ki(e),ug}function fg(){let e=new B,t=new B;e.add(t);let n=W(`#fdf9f2`,{roughness:1}),r=W(`#2a2626`),i=G(new Zi(.31,.34,8,20),n,0,0,0,t);i.rotation.x=Math.PI/2,i.scale.set(1.02,1,.9);for(let e=0;e<26;e++){let i=e*2.4,a=-.36+e/26*.66,o=.35+.65*Math.abs(Math.sin(e*1.7)),s=Math.cos(i)*.29*Math.sqrt(1-o*o*.6);if(Jh(Kh(.055,10,8),n,s,.05+o*.2,a,t,1,.8,1).userData.noOutline=!0,e%2==0){let e=Jh(Kh(.026,8,6),r,s*1.03,.09+o*.22,a+.03,t);e.userData.noOutline=!0,e.castShadow=!1}}let a=[-1,1].map(e=>{let i=new B;return i.position.set(e*.12,.24,.27),t.add(i),G(new Zi(.052,.17,4,10),n,0,.11,0,i),Jh(Kh(.057,12,8),r,0,.235,0,i,1,.9,1),i}),o=W(`#f7a348`),s=new B;s.position.set(0,.27,-.32),t.add(s);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;G(new ea(.032,.15,10),o,Math.cos(t)*.06,.05,Math.sin(t)*.06,s).rotation.set(Math.sin(t)*.5,0,-Math.cos(t)*.5)}return Jh(Kh(.07,10,8),n,0,.02,-.5,t),{root:e,body:t,face:eg(t,{y:.03,z:.52,spread:.12,eye:.052}),hover:.26,update(e){a.forEach((t,n)=>t.rotation.z=(n?-1:1)*(.2+Math.sin(e*2.5+n)*.14)),s.rotation.y=Math.sin(e*1.5)*.3,t.scale.set(1+Math.sin(e*2)*.03,1-Math.sin(e*2)*.03,1)}}}var pg={jelly:ig,puffer:ag,hermit:og,seahorse:sg,octo:cg,angler:lg,seabunny:fg,whale:Uh,dragon:Gh},mg=new V(`#fff4dc`);function hg(e){if(e.userData.rim||(e.userData.rim=!0,e.color.getHSL({}).l<.15))return;let t=e.transparent?.5:.3;e.onBeforeCompile=e=>{e.uniforms.uRim={value:mg.clone().multiplyScalar(t)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float rimF = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        totalEmissiveRadiance += uRim * pow(rimF, 2.6);`)},e.customProgramCacheKey=()=>`rim${t}`,e.needsUpdate=!0}function gg(e){let t=pg[e]();t.root.traverse(e=>{e.isMesh&&(e.castShadow=!e.material.transparent,e.material.isMeshStandardMaterial&&hg(e.material))}),Id(t.root,t.big?.016:.02);let n=t.update,r=Math.random()*10;return t.update=(e,i={})=>{n(e,i);let a=(e*.31+r)%1>.955?.12:1;for(let e of t.face.eyes)e.scale.y=a},t}var _g=(e,t=20,n=14)=>new Do(e,t,n);function Y(e,t,n,r,i,a,o=1,s=1,c=1){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}function vg(){let e=document.createElement(`canvas`);e.width=128,e.height=160;let t=e.getContext(`2d`);t.fillStyle=`#f3e7cb`,t.fillRect(0,0,128,160),t.fillStyle=`#c8402f`,t.fillRect(0,22,128,16),t.fillRect(0,122,128,16),t.strokeStyle=`rgba(120,90,50,0.25)`;for(let e=0;e<160;e+=32)t.beginPath(),t.moveTo(0,e),t.lineTo(128,e),t.stroke();t.fillStyle=`#c8402f`,t.beginPath(),t.arc(64,80,20,0,Math.PI*2),t.fill();let n=new Ki(e);return n.colorSpace=Re,n}function yg(){let e=new B,t=new B;e.add(t);let n=W(`#f8dcc4`),r=W(`#f4c531`,{roughness:.55}),i=W(`#d9a41c`,{roughness:.55}),a=W(`#33456b`),o=W(`#2f4858`,{roughness:.4}),s=W(`#4a3024`),c=W(`#d94f38`),l=W(`#b98a4e`),u=Y(Nd([[.001,1.15],[.13,1.14],[.22,1.07],[.265,.93],[.31,.74],[.365,.53],[.385,.45],[.37,.415],[.3,.41],[.001,.43]]),r,0,0,0,t,1,1,.86);Y(new Xi(.05,.56,.02),i,0,.76,.275,u).rotation.x=-.14;for(let e=0;e<3;e++)Y(_g(.026,10,8),a,0,.94-e*.17,.262+e*.027,t,1,1,.5);for(let e of[-1,1]){let n=Y(_g(.085,12,8),i,e*.2,.6,.255,t,1,.85,.3);n.rotation.y=e*.55}let d=new B;d.position.set(0,.82,-.3),d.rotation.x=-.1,t.add(d),Y(Nd([[.001,-.15],[.13,-.15],[.17,.12],[.185,.15],[.15,.15],[.001,.11]],18),l,0,0,0,d,1,1,.8);for(let e of[-.06,.04])Y(new Oo(.155+e*.12,.012,6,18),W(`#8f6534`),0,e,0,d,1,.8,1).rotation.x=Math.PI/2;let f=Y(new Oo(.2,.075,10,22),c,0,1.13,0,t,1,.9,1);f.rotation.x=Math.PI/2;let p=new B;p.position.set(-.13,1.1,-.17),t.add(p),Y(new Zi(.055,.2,4,10),c,0,-.14,0,p,1,1,.5),Y(_g(.07,10,8),c,.13,1.1,.17,t,1,1,.8);let m=new B;m.position.y=1.44,t.add(m),Y(_g(.33,28,20),n,0,0,0,m,1.04,.95,1);for(let e of[-1,1])Y(_g(.06,10,8),n,e*.335,-.03,0,m,.6,1,1);Y(_g(.33,22,16),s,0,-.01,-.07,m,1.07,.98,.95);for(let[e,t,n]of[[-.19,.12,.5],[-.05,.14,.12],[.11,.13,-.25],[.22,.1,-.6]])Y(_g(t,14,10),s,e,.165,.245-Math.abs(e)*.25,m,1,.62,.42).rotation.set(-.35,e*1.6,n);for(let e of[-1,1])Y(new Zi(.055,.14,4,10),s,e*.305,-.08,.06,m,.7,1,1);let h=new B;h.position.set(0,.13,-.02),h.rotation.x=-.16,m.add(h),Y(new Do(.355,28,14,0,Math.PI*2,0,Math.PI/2),r,0,0,0,h,1.02,.88,1.02);let g=Y(Nd([[.3,.035],[.43,-.01],[.55,-.085],[.565,-.11],[.54,-.115],[.42,-.05],[.3,-.005]],32),r,0,0,-.07,h,1,1,1.22);g.rotation.x=-.1,Y(new Oo(.352,.03,8,28),c,0,.035,0,h,1.02,1.02,1).rotation.x=Math.PI/2,Y(_g(.045,10,8),i,0,.315,0,h);let _=eg(m,{y:-.045,z:.305,spread:.125,eye:.058,mouthY:-.115,R:.33}),v=(e,n)=>{let r=new B;return r.position.set(e,n,0),t.add(r),r},y=v(-.27,1.03),b=v(.27,1.03);for(let[e,t]of[[y,-1],[b,1]]){let a=new B;a.rotation.z=t*.2,e.add(a),Y(new Zi(.085,.24,4,12),r,0,-.17,0,a,1,1,.95),Y(new Oo(.08,.025,8,14),i,0,-.33,0,a).rotation.x=Math.PI/2,Y(_g(.075,14,10),n,0,-.39,0,a)}let x=v(-.12,.5),S=v(.12,.5);for(let e of[x,S])Y(new Zi(.08,.16,4,10),a,0,-.14,0,e),Y(new $i(.105,.095,.22,14),o,0,-.33,0,e),Y(new Oo(.1,.022,8,14),W(`#f4c531`),0,-.225,0,e).rotation.x=Math.PI/2,Y(_g(.11,14,10),o,0,-.44,.045,e,.95,.55,1.45);let C=new B;C.position.set(.085,-.42,.04),b.add(C);let w=W(`#3a3038`,{metalness:.4,roughness:.45});Y(new Oo(.05,.01,6,16),w,0,-.06,0,C),Y(Nd([[.001,.06],[.03,.05],[.085,0],[.09,-.015],[.001,-.015]],14),w,0,-.115,0,C);let T=new Bo({color:`#ffe6a8`,emissive:`#ffb04a`,emissiveIntensity:.3,roughness:.4});zf(T,2.6,.35);let E=Y(new $i(.07,.06,.15,14),T,0,-.205,0,C);E.userData.noOutline=!0,E.castShadow=!1;for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.78;Y(new $i(.007,.007,.16,5),w,Math.cos(t)*.072,-.205,Math.sin(t)*.072,C).userData.noOutline=!0}Y(new $i(.075,.085,.03,14),w,0,-.295,0,C);let D=new ws(`#ffb866`,0,7,1.8);D.position.set(0,-.2,0),C.add(D);let O=new B;O.position.set(.085,-.4,.02),O.rotation.x=-.3,b.add(O),Y(new $i(.02,.026,.56,8),W(`#a8743e`),0,0,.2,O).rotation.x=Math.PI/2,Y(new Xi(.05,.2,.13),w,0,-.06,.42,O),Y(new Xi(.024,.05,.17),W(`#dfe6ea`,{metalness:.5,roughness:.3}),0,-.175,.42,O),O.visible=!1;let k=C.children.filter(e=>e.isMesh);return Id(e,.016),{root:e,body:t,armL:y,armR:b,legL:x,legR:S,headG:m,lantern:C,lanternParts:k,axe:O,paperMat:T,light:D,face:_,scarfTail:p}}function bg(){let e=new B,t=new B;e.add(t);let n=W(`#c8744a`),r=W(`#8e4a2a`);Y(Nd([[.001,.08],[.2,.08],[.25,.14],[.285,.3],[.3,.44],[.31,.5],[.27,.5],[.24,.46],[.001,.44]],24),n,0,0,0,t),Y(new Oo(.295,.03,8,24),r,0,.49,0,t).rotation.x=Math.PI/2,Y(new Oo(.262,.018,8,24),r,0,.2,0,t).rotation.x=Math.PI/2;let i=Y(_g(.07,12,8),W(`#2a1612`),0,.15,.235,t,1.2,.6,.4);i.userData.noOutline=!0;let a=W(`#3a3a40`,{metalness:.5,roughness:.4});for(let e=-2;e<=2;e++){let n=Y(new $i(.01,.01,.5-Math.abs(e)*.06,6),a,0,.5,e*.09,t);n.rotation.z=Math.PI/2,n.userData.noOutline=!0}for(let e of[-1,1])Y(new Oo(.06,.018,6,12,Math.PI),a,e*.3,.38,0,t).rotation.set(0,Math.PI/2,e*-Math.PI/2);let o=eg(t,{y:.35,z:.292,spread:.095,eye:.045,mouthY:-.07,R:.3}),s=[-1,1].map(t=>Y(_g(.075,12,8),r,t*.13,.06,.03,e,1,.7,1.3)),c=new Bo({color:`#ffc45e`,emissive:`#ff7a1a`,emissiveIntensity:2.5,transparent:!0,opacity:.92}),l=new B;l.position.y=.5,t.add(l);for(let e=0;e<4;e++){let t=e/4*Math.PI*2,n=Y(Nd([[.001,.26],[.03,.17],[.06,.07],[.045,0],[.001,-.02]],10),c,Math.cos(t)*.1,0,Math.sin(t)*.1,l);n.castShadow=!1}l.visible=!1;let u=new B;u.position.y=.53,t.add(u);let d=W(`#d0914a`,{metalness:.55,roughness:.3});Y(Nd([[.001,0],[.15,0],[.21,.06],[.22,.15],[.2,.16],[.001,.15]],20),d,0,0,0,u),Y(_g(.19,16,10),W(`#8a5a36`),0,.15,0,u,1,.3,1),Y(_g(.035,10,8),W(`#3a2418`),0,.22,0,u);for(let e of[-1,1])Y(_g(.035,8,6),d,e*.23,.12,0,u,1.4,.6,1);return u.visible=!1,Id(e,.014),{root:e,body:t,feet:s,flames:l,potGroup:u,face:o}}function xg(e=`#7a5a3a`){let t=new B,n=W(`#ecc9a8`),r=W(e),i=W(new V(e).multiplyScalar(.72)),a=W(`#dcb96c`),o=W(`#7a5236`);Y(Nd([[.001,1.2],[.14,1.19],[.24,1.1],[.28,.9],[.33,.55],[.4,.12],[.39,.05],[.3,.03],[.001,.04]]),r,0,0,0,t,1,1,.88),Y(new Oo(.29,.045,8,22),W(`#e8c06a`),0,.72,0,t,1,.88,1).rotation.x=Math.PI/2,Y(new Oo(.17,.035,8,18,Math.PI),i,0,1.12,.1,t).rotation.set(-.5,0,Math.PI);for(let e of[-1,1])Y(new Zi(.085,.3,4,10),r,e*.3,.86,.06,t).rotation.set(-.5,0,e*.2),Y(_g(.07,12,8),n,e*.33,.68,.17,t),Y(_g(.1,12,8),W(`#3a2a20`),e*.13,.05,.1,t,1,.5,1.5);let s=new B;s.position.y=1.46,t.add(s),Y(_g(.29,24,18),n,0,0,0,s,1.03,.96,1),Y(_g(.29,18,14),W(`#3b3030`),0,.02,-.06,s,1.04,.95,.95);let c=eg(s,{y:-.03,z:.27,spread:.11,eye:.042,blush:!1,mouthY:-.5,R:.29});c.mouth.visible=!1;for(let e of[-1,1]){let t=Y(_g(.06,12,8),W(`#3b3030`),e*.055,-.115,.275,s,1.35,.42,.4);t.rotation.z=-e*.3,t.userData.noOutline=!0}Y(_g(.035,10,8),W(`#e0a98a`),0,-.07,.295,s).userData.noOutline=!0;let l=Y(Nd([[.001,.26],[.06,.24],[.62,-.02],[.63,-.05],[.56,-.04],[.001,.12]],30),a,0,.2,0,s);l.rotation.x=-.08;for(let e of[.2,.36,.52])Y(new Oo(e,.008,5,28),W(`#b5903f`),0,.245-e*.435,0,l).rotation.x=Math.PI/2;let u=new B;u.position.set(0,.95,-.36),t.add(u),Y(new Xi(.52,.7,.3),o,0,0,0,u),Y(new Xi(.56,.06,.34),W(`#5a3a26`),0,.2,0,u),Y(new Xi(.56,.06,.34),W(`#5a3a26`),0,-.2,0,u);let d=Y(new Zi(.11,.5,4,12),W(`#7fae8a`),0,.47,0,u);d.rotation.z=Math.PI/2,Y(_g(.14,14,10),W(`#d8617a`),.12,.66,.02,u,1,.85,1);let f=zf(new Bo({color:`#ffe0a0`,emissive:`#ffae47`}),2.4,.25);Y(new $i(.012,.012,.5,5),o,-.3,.5,0,u).rotation.z=.5;let p=Y(_g(.075,12,8),f,-.44,.6,0,u,1,1.2,1);return p.userData.noOutline=!0,Id(t,.016),{root:t,face:c}}function Sg(){let e=new B,t=W(`#7a4f32`),n=W(`#c8402f`),r=W(`#b98d5e`),i=new Ma;i.moveTo(-3.3,.1),i.quadraticCurveTo(0,-.35,3.3,.05),i.quadraticCurveTo(4.5,.6,5,1.6),i.lineTo(4.4,1.45),i.quadraticCurveTo(0,1.05,-3.9,1.5),i.quadraticCurveTo(-3.75,.6,-3.3,.1);let a=new _o(i,{depth:1.7,bevelEnabled:!0,bevelThickness:.28,bevelSize:.22,bevelSegments:4,curveSegments:16});a.translate(0,-.6,-.85),G(a,t,0,0,0,e);let o=new _o(i,{depth:1.7,bevelEnabled:!0,bevelThickness:.3,bevelSize:.25,bevelSegments:3,curveSegments:16});o.translate(0,-.6,-.85),Y(o,n,0,.62,0,e,1,.16,1),Y(new Xi(7.3,.1,1.9),r,.3,.6,0,e),Y(new Xi(1.8,.9,1.5),W(`#efe3cc`),-2,1.1,0,e);let s=new $i(.95,.95,2.1,20,1,!1,0,Math.PI);s.rotateZ(Math.PI/2),Y(s,W(`#3f6d5d`),-2,1.5,0,e,1,.5,.9);let c=zf(new Bo({color:`#ffe3a0`,emissive:`#ffb64d`}),1.8,.1);for(let t of[-1,1])Y(_g(.22,14,10),c,-2,1.15,t*.76,e,1,1,.15);let l=W(`#4a3220`);Y(new $i(.08,.11,5.4,10),l,.4,3.3,0,e);let u=new Co(3.2,3.8,1,10),d=u.attributes.position;for(let e=0;e<d.count;e++)d.setZ(e,Math.cos(d.getX(e)*.9)*.3+Math.sin(d.getY(e)*3.3)*.04);u.computeVertexNormals();let f=G(u,new Bo({map:vg(),side:2,roughness:.95}),.4,3.75,0,e);f.rotation.y=Math.PI/2-.25;for(let e=0;e<5;e++){let t=Y(new $i(.03,.03,3.3,6),l,0,-1.9+e*.95,.26,f);t.rotation.z=Math.PI/2}let p=Y(new ea(.2,.7,3),n,.75,5.85,0,e,1,1,.1);p.rotation.z=-Math.PI/2;let m=W(`#b08a5e`);Y(new Xi(.62,.52,.62),m,1.7,.93,.3,e),Y(new Xi(.5,.42,.5),W(`#96744c`),2.35,.88,-.3,e).rotation.y=.3,Y(new $i(.28,.24,.6,14),W(`#8a5a3a`),1.5,.96,-.42,e),Y(_g(.26,14,10),W(`#d8617a`),2.9,.85,.25,e,1,.8,1),Y(new $i(.035,.035,1.3,6),l,4.35,1.75,0,e).rotation.z=-.3;let h=zf(new Bo({color:`#ffd27a`,emissive:`#ffae47`}),2.6,.25);return Y(_g(.2,14,10),h,4.6,2.1,0,e,1,1.25,1).castShadow=!1,e}function Cg(e=`gleaner`){let t=e===`chef`,n=new B,r=W(`#eef0ea`,{roughness:.35,metalness:.15}),i=W(`#3d4250`,{roughness:.5,metalness:.3}),a=W(t?`#d2452f`:`#e9813f`);Y(new Zi(.3,.2,6,18),r,0,.58,0,n,1,1,.92),Y(new Oo(.3,.03,8,22),a,0,.5,0,n,1,.92,1).rotation.x=Math.PI/2,Y(_g(.27,22,16),r,0,1.08,0,n,1.05,.82,1);let o=Y(_g(.22,20,12),W(`#1f2a38`,{roughness:.15,metalness:.4}),0,1.07,.09,n,1.05,.62,.9);o.userData.noOutline=!0;let s=new Bo({color:`#9af4ff`,emissive:`#3ad8ff`,emissiveIntensity:2});for(let e of[-1,1]){let t=Y(_g(.05,12,8),s,e*.09,1.08,.275,n,1,1.25,.4);t.userData.noOutline=!0,t.castShadow=!1}let c=new Bo({color:t?`#d2452f`:`#e9813f`,emissive:`#000000`,emissiveIntensity:2}),l;if(t){let e=W(`#fffaf2`,{roughness:.9});Y(new $i(.2,.19,.2,18),e,0,1.36,0,n),Y(_g(.24,18,12),e,0,1.52,0,n,1,.62,1);for(let t=0;t<5;t++){let r=t/5*Math.PI*2;Y(_g(.1,10,8),e,Math.cos(r)*.15,1.53,Math.sin(r)*.15,n,1,.75,1).userData.noOutline=!0}l=Y(_g(.04,10,8),c,0,1.34,.2,n),Y(_g(.27,16,10),a,0,.55,.1,n,.92,.9,.75)}else Y(new $i(.014,.014,.26,6),i,0,1.4,0,n),l=Y(_g(.055,12,8),c,0,1.55,0,n);for(let e of[-1,1]){let r=Y(new Zi(.11,.36,4,12),i,e*.3,.13,0,n,.75,1,1);r.rotation.x=Math.PI/2;for(let t of[-.18,0,.18])Y(new $i(.06,.06,.02,10),a,e*.385,.13,t,n).rotation.z=Math.PI/2;let o=Y(new Zi(.04,.2,4,8),i,e*(t?.3:.36),.62,.12,n);o.rotation.x=t?-1.35:-1,Y(_g(.06,10,8),t?W(`#fffaf2`):a,e*(t?.3:.36),t?.61:.56,t?.3:.27,n)}let u=null,d=null;if(t){d=new B,d.position.set(0,.68,.42),n.add(d);let e=W(`#cfd6dc`,{roughness:.25,metalness:.6});Y(new $i(.21,.18,.025,20),e,0,0,0,d),Y(new Oo(.21,.012,6,22),e,0,.012,0,d).rotation.x=Math.PI/2}else u=Y(new $i(.2,.16,.26,16,1,!0),new Bo({color:`#b98a4e`,side:2,roughness:.9}),0,.72,-.38,n),Y(new Oo(.2,.02,6,16),W(`#8f6534`),0,.13,0,u).rotation.x=Math.PI/2;let f=Y(new Oo(.07,.02,6,14),a,.33,.78,-.12,n);return f.rotation.y=Math.PI/2,Id(n,.014),{root:n,tip:l,basket:u,tray:d}}var wg=(e,t,n)=>new z(e,t,n),Tg=(e,t,n,r)=>{let i=G(new ko(new da(e),14,t,6),n,0,0,0,r);return i.userData.noOutline=!0,i};function Eg(e){let t=e.map(([e,t,n])=>W(e,{roughness:.42,emissive:t,emissiveIntensity:.32,...n})),n=t.map(e=>e.emissive.clone()),r=!1;return{mats:t,flash(e){e!==r&&(r=e,t.forEach((t,r)=>{t.emissive.copy(e?Dg:n[r]),t.emissiveIntensity=e?1.6:.32}))}}}var Dg=new V(`#ffffff`);function Og(e,t,n,r,i,a){let o=new Bo({color:`#fff3a8`,emissive:`#ffc82e`,emissiveIntensity:2.6}),s=Y(_g(i,14,10),o,t,n,r,e);s.userData.noOutline=!0,s.castShadow=!1;let c=Y(_g(i*.45,8,6),new Jr({color:`#20101a`}),0,-i*.05,i*.72,s);c.castShadow=!1;let l=Y(new Xi(i*2.5,i*.8,i*1.6),new Jr({color:`#3a1410`}),-a*i*.1,i*.82,i*.35,s);return l.rotation.z=a*.5,l.castShadow=!1,s}function kg(e){let t=new B;Y(new $i(.02,.02,.36,6),e,0,0,0,t).rotation.z=Math.PI/2;for(let n of[-.17,0,.17])Y(new ea(.04,n?.26:.36,8),e,n,n?.14:.19,0,t);return t}function Ag(){let e=new B,t=new B;e.add(t);let n=Eg([[`#e2533a`,`#6a1608`],[`#f79a78`,`#6a2410`],[`#ffe2c8`,`#5a3020`],[`#38323a`,`#18141c`,{metalness:.5,roughness:.4}]]),[r,i,a,o]=n.mats,s=W(`#f0c45a`,{metalness:.55,roughness:.3,emissive:`#6a4a10`,emissiveIntensity:.4});[[.16,.34,.1],[.2,.12,.14],[.34,-.05,.18],[.54,-.13,.21],[.76,-.11,.235],[.98,-.02,.25]].forEach(([e,n,o],s)=>{Y(_g(o,16,12),s%2?i:r,0,e,n,t,.92,.82,1),s>1&&(Y(_g(o*.8,12,10),a,0,e-.02,n+o*.42,t,.8,.75,.7).userData.noOutline=!0)});for(let e of[-.55,0,.55]){let n=Y(new Do(.13,12,8),r,Math.sin(e)*.13,.15,.42+Math.cos(e)*.08,t,.7,.22,1.2);n.rotation.y=e}let c=new B;c.position.set(0,1.18,.1),t.add(c),Y(_g(.25,20,14),r,0,0,0,c,.95,.9,1.15);let l=Y(new ea(.05,.42,8),i,0,.12,.36,c);l.rotation.x=1.25,Y(new Do(.27,18,10,0,Math.PI*2,0,Math.PI*.46),o,0,.03,-.02,c,1,.9,1.1),Y(new Oo(.265,.025,6,22),s,0,.06,-.02,c,1,1.1,1).rotation.x=Math.PI/2;let u=Y(new Oo(.15,.028,6,16,Math.PI),s,0,.27,.1,c);u.rotation.x=-.2,u.rotation.z=Math.PI,u.position.y=.4;let d=[];for(let e of[-1,1])Y(new $i(.022,.03,.14,6),r,e*.13,-.03,.24,c).rotation.x=1.1,d.push(Og(c,e*.14,0,.31,.075,e));let f=[-1,1].map(e=>{let t=new B;return t.position.set(e*.08,.02,.26),c.add(t),Tg([wg(0,0,0),wg(e*.16,.34,.14),wg(e*.3,.62,-.2),wg(e*.36,.5,-.62)],.014,i,t),t}),p=[];for(let e=0;e<4;e++)for(let n of[-1,1]){let r=new B;r.position.set(n*.1,.4+e*.16,.06+e*.02),t.add(r),Y(new Zi(.022,.16,3,6),i,0,-.02,.1,r).rotation.x=1.25,p.push(r)}let m=new B;m.position.set(.2,.92,.08),t.add(m),Y(new Zi(.04,.2,4,8),r,.08,-.04,.1,m).rotation.set(1.2,0,-.5),Y(_g(.07,10,8),i,.16,-.08,.22,m);let h=new B;h.position.set(.16,-.08,.22),h.rotation.x=.22,m.add(h),Y(new $i(.02,.02,1.7,6),W(`#7a5236`),0,.25,0,h);let g=kg(s);g.position.y=1.1,h.add(g),Y(new Zi(.035,.16,4,8),r,-.26,.86,.2,t).rotation.set(1,0,.6);let _=new B;return _.position.set(0,1.85,.05),e.add(_),Id(e,.016),{root:e,body:t,carry:_,flash:n.flash,pose(e,n,r){t.position.y=Math.abs(Math.sin(e*7))*.1*n,t.rotation.x=.1*n+(r?Math.sin(e*22)*.1:0),t.rotation.z=Math.sin(e*7)*.05*n,p.forEach((t,n)=>t.rotation.x=Math.sin(e*13+n*.9)*.55),f.forEach((t,r)=>t.rotation.x=Math.sin(e*3.1+r*2)*.16-.1*n),m.rotation.x=r?-.5+Math.sin(e*18)*.5:Math.sin(e*7)*.12*n,c.rotation.y=Math.sin(e*1.7)*.2}}}function jg(){let e=new B,t=new B;e.add(t);let n=Eg([[`#b9382c`,`#5a0f08`],[`#e8795a`,`#6a2010`],[`#ffe6cc`,`#5a3020`],[`#3c2f5a`,`#1a1238`,{metalness:.35,roughness:.4}]]),[r,i,a,o]=n.mats,s=W(`#f0c45a`,{metalness:.55,roughness:.3,emissive:`#6a4a10`,emissiveIntensity:.4});Y(_g(.5,24,16),r,0,.72,0,t,1.5,.62,1.05),Y(_g(.46,20,12),a,0,.62,.06,t,1.4,.5,1).userData.noOutline=!0,Y(new Do(.5,20,10,0,Math.PI*2,0,Math.PI*.36),o,0,.75,-.04,t,1.42,.62,.98);for(let e of[-.56,-.3,.3,.56]){let n=Y(new ea(.06,.2,8),i,e,.9-Math.abs(e)*.16,-.3,t);n.rotation.x=-.7}for(let e of[-.42,-.14,.14,.42])Y(_g(.035,8,6),s,e,.97-Math.abs(e)*.13,.2,t).userData.noOutline=!0;let c=Y(new Oo(.26,.04,8,20,Math.PI),s,0,1.13,.1,t);c.rotation.z=Math.PI,c.position.y=1.36,Y(_g(.06,10,8),s,0,1.1,.1,t);let l=[],u=[-1,1].map(e=>{let n=new B;return n.position.set(e*.2,.9,.38),t.add(n),Y(new $i(.03,.04,.24,8),r,0,.1,0,n),l.push(Og(n,0,.26,.02,.095,e)),n}),d=Y(_g(.09,12,8),new Jr({color:`#2a0c0a`}),0,.62,.5,t,1.5,.4,.4);d.castShadow=!1,d.userData.noOutline=!0;let f=[];for(let e of[-1,1]){let n=e>0?1.35:.95,a=new B;a.position.set(e*.68,.72,.22),t.add(a),Y(new Zi(.075,.26,4,10),r,e*.12,.08,.1,a).rotation.set(.9,0,-e*.9),Y(_g(.09,10,8),i,e*.24,.2,.2,a);let o=new B;o.position.set(e*.26,.26,.3),o.scale.setScalar(n),a.add(o),Y(_g(.2,16,12),r,0,.06,.08,o,.8,1,1.15);let s=Y(new ea(.11,.36,10),i,0,.2,.34,o,.8,1,1);s.rotation.x=1.25;let c=new B;c.position.set(0,-.02,.2),o.add(c),Y(new ea(.08,.3,10),i,0,0,.14,c,.8,1,1).rotation.x=1.75,f.push({sh:a,jaw:c,s:e})}let p=[];for(let e of[-1,1])for(let n=0;n<3;n++){let a=new B;a.position.set(e*(.58+n*.04),.6,-.2+n*.2),a.rotation.y=e*(n-1)*-.45,t.add(a),Y(new Zi(.05,.3,4,8),r,e*.18,.06,0,a).rotation.z=e*-1,Y(new Zi(.038,.4,4,8),i,e*.42,-.2,0,a).rotation.z=e*.35,p.push({l:a,s:e,i:n})}let m=new B;return m.position.set(0,1.75,.1),e.add(m),e.scale.setScalar(1.12),Id(e,.016),{root:e,body:t,carry:m,flash:n.flash,pose(e,n,r){t.position.y=Math.abs(Math.sin(e*9))*.06*n,t.rotation.z=Math.sin(e*9)*.07*n+(r?Math.sin(e*24)*.06:0),p.forEach(({l:t,s:r,i})=>t.rotation.z=r*Math.sin(e*11+i*2.1+(r>0?0:Math.PI))*.3*(.3+n)),f.forEach(({sh:t,jaw:n,s:i},a)=>{n.rotation.x=.25+Math.max(0,Math.sin(e*(r?16:4)+a*1.7))*.5,t.rotation.z=i*(.1+Math.sin(e*2.3+a)*.12)+(r?i*.25:0),t.rotation.x=r?-.5+Math.sin(e*12+a)*.3:0}),u.forEach((t,n)=>t.rotation.z=Math.sin(e*2.2+n*1.4)*.14)}}}function Mg(e=`shrimp`){return e===`crab`?jg():Ag()}var Ng={speed:7,gravity:20,clear:.7},Pg={edge:Hd.spring.low-.4,wade:.25,float:.95,slow:.55},Fg=class{constructor(e){this.game=e,this.m=yg(),this.blinkT=0,e.scene.add(this.m.root),this.pos=new z(2,0,8.5),this.pos.y=cf(this.pos.x,this.pos.z),this.facing=Math.PI,this.speed=0,this.walkT=0,this.swingT=0,this.cooldown=0,this.jumpY=0,this.vy=0,this.air=!1,this.landT=0}forward(){return new z(Math.sin(this.facing),0,Math.cos(this.facing))}blocked(e,t){let n=this.game;if(Math.hypot(e,t)>60||cf(e,t)<Pg.edge&&!sf(e,t))return!0;let r=(e,t,n)=>e.r?Math.hypot(t-e.x,n-e.z)<e.r:Math.abs(t-e.x)<e.hw&&Math.abs(n-e.z)<e.hd,i=this.jumpY>Ng.clear;for(let a of n.obstacles())if(!(a.low&&i)&&r(a,e,t)&&!r(a,this.pos.x,this.pos.z))return!0;return!1}depth(){return Math.max(0,this.game.waterLevel-cf(this.pos.x,this.pos.z))}jump(){return this.air||this.depth()>.5?!1:(this.air=!0,this.vy=Ng.speed,!0)}attack(e=!1){return this.cooldown>0?!1:(this.cooldown=e?.42:this.game.params.hitCooldown,this.swingT=.35,this.chopping=e,this.axeT=e?.9:0,!0)}update(e,t,n,r){let i=t.keys,a=0,o=0;r&&((i.KeyW||i.ArrowUp)&&(o+=1),(i.KeyS||i.ArrowDown)&&--o,(i.KeyA||i.ArrowLeft)&&--a,(i.KeyD||i.ArrowRight)&&(a+=1));let s=new z(-Math.sin(n),0,-Math.cos(n)),c=new z(Math.cos(n),0,-Math.sin(n)),l=s.multiplyScalar(o).add(c.multiplyScalar(a)),u=l.lengthSq()>.01,d=i.ShiftLeft||i.ShiftRight,f=this.depth(),p=U((f-Pg.wade)/(Pg.float-Pg.wade),0,1),m=u?(d?7.2:4.6)*(1-p*(1-Pg.slow)):0;if(this.speed=Td(this.speed,m,12,e),u&&(l.normalize(),this.facing=jd(this.facing,Math.atan2(l.x,l.z),14,e),this.moveDir=l),this.speed>.05&&this.moveDir){let t=this.moveDir.clone().multiplyScalar(this.speed*e),n=this.pos.x+t.x,r=this.pos.z+t.z;this.blocked(n,r)?this.blocked(n,this.pos.z)?this.blocked(this.pos.x,r)||(this.pos.z=r):this.pos.x=n:(this.pos.x=n,this.pos.z=r)}let h=this.game,g=cf(this.pos.x,this.pos.z),_=h.waterLevel-g>Pg.float,v=_?Math.sin(h.t*2.4)*.04:0;this.pos.y=Td(this.pos.y,Math.max(g,h.waterLevel-Pg.float+v),_?8:20,e),this.wakeT=Math.max(0,(this.wakeT||0)-e),f>.12&&this.speed>.6&&!this.air&&this.wakeT<=0&&(this.wakeT=.42,h.fx.ring(new z(this.pos.x,h.waterLevel+.06,this.pos.z),.9+p*.5,`#dff4ff`),h.fx.puff(new z(this.pos.x,h.waterLevel+.1,this.pos.z),`#ffffff`,2,.9,.3)),this.air&&(this.vy-=Ng.gravity*e,this.jumpY+=this.vy*e,this.jumpY<=0&&(this.jumpY=0,this.vy=0,this.air=!1,this.landT=.2,this.game.fx.puff(this.pos.clone().setY(this.pos.y+.1),`#f4e6c8`,4,1.2,.35))),this.landT=Math.max(0,this.landT-e),this.cooldown=Math.max(0,this.cooldown-e),this.walkT+=e*(2+this.speed*1.7);let y=U(this.speed/4.6,0,1.4),b=this.m;b.root.position.set(this.pos.x,this.pos.y+this.jumpY,this.pos.z),b.root.rotation.y=this.facing;let x=this.landT/.2,S=this.air?U(this.vy/Ng.speed,0,1)*.07:0;b.root.scale.set(1+x*.1-S*.6,1-x*.16+S,1+x*.1-S*.6);let C=Math.sin(this.walkT);if(this.air?(b.legL.rotation.x=Td(b.legL.rotation.x,.75,18,e),b.legR.rotation.x=Td(b.legR.rotation.x,-.45,18,e),b.armL.rotation.x=Td(b.armL.rotation.x,-1.5,18,e)):(b.legL.rotation.x=C*.7*y,b.legR.rotation.x=-C*.7*y,b.armL.rotation.x=-C*.6*y),b.body.position.y=Math.abs(Math.cos(this.walkT))*.06*y+Math.sin(this.walkT*.3)*.01,b.body.rotation.x=y*.06,this.swingT>0){this.swingT-=e;let t=1-this.swingT/.35;b.armR.rotation.x=-2.6*Math.sin(t*Math.PI),b.armR.rotation.z=-.4*Math.sin(t*Math.PI)}else b.armR.rotation.x=Td(b.armR.rotation.x,C*.6*y-.15,12,e),b.armR.rotation.z=Td(b.armR.rotation.z,0,12,e);b.lantern.rotation.x=-b.armR.rotation.x*.8,this.axeT=Math.max(0,(this.axeT||0)-e);let w=this.axeT>0;if(b.axe.visible!==w){b.axe.visible=w;for(let e of b.lanternParts)e.visible=!w}b.headG.rotation.y=Math.sin(this.walkT*.21)*.08,b.headG.rotation.z=Math.sin(this.walkT)*.03*y,b.scarfTail.rotation.x=-.25-y*.7+Math.sin(this.walkT*.9)*.12,b.scarfTail.rotation.z=Math.sin(this.walkT*.6)*.15,this.blinkT+=e;let T=this.blinkT%3.4>3.28?.12:1;for(let e of b.face.eyes)e.scale.y=T}setNight(e,t){this.m.light.intensity=e*(t?14:5)}},Ig=class{constructor(e){this.game=e,this.m=bg(),e.scene.add(this.m.root),this.pos=new z(3,1.4,9),this.hop=0,this.queue=[],this.current=null}get busy(){return!!this.current||this.queue.length>0}sleepAt(e){this.asleep=!0,this.pos.copy(e),this.m.root.position.copy(e),this.m.root.rotation.set(0,.5,.12),this.m.flames.visible=!1,this.m.potGroup.visible=!1;for(let e of this.m.face.eyes)e.scale.y=.12}wake(){this.asleep=!1,this.m.root.rotation.set(0,this.m.root.rotation.y,0),this.m.body.scale.set(1,1,1),this.hopBurst=1.2}update(e,t,n){let r=this.m;if(this.asleep){let e=Math.sin(n*1.6);r.body.scale.set(1+e*.025,1-e*.03,1+e*.025);return}if(this.channel){let t=this.channel;t.t=(t.t||0)+e,this.pos.lerp(t.pos,1-Math.exp(-4*e)),r.root.position.set(this.pos.x,this.pos.y+Math.sin(n*5)*.12,this.pos.z),r.root.rotation.y+=e*(4+Math.sin(n*2)*2),r.flames.visible=!0,r.potGroup.visible=!1,r.flames.children.forEach((e,t)=>e.scale.y=1.5+Math.sin(n*24+t*2)*.5),r.body.rotation.z=Math.sin(n*22)*.06;for(let e of r.face.eyes)e.scale.y=1;return}this.hopBurst>0&&(this.hopBurst-=e,this.hop+=e*16);let i=new z(Math.cos(t.facing),0,-Math.sin(t.facing)),a=t.forward().multiplyScalar(-.9),o=t.pos.clone().add(i.multiplyScalar(-1)).add(a),s=o.clone().sub(this.pos);s.y=0;let c=s.length();if(c>.15){let t=Math.min(c*4,9);this.pos.addScaledVector(s.normalize(),t*e),this.hop+=e*12}else this.hop=Td(this.hop,Math.round(this.hop/Math.PI)*Math.PI,8,e);c>8&&this.pos.copy(o);let l=Math.max(cf(this.pos.x,this.pos.z),this.game.waterLevel+.12),u=this.m;u.root.position.set(this.pos.x,l+Math.abs(Math.sin(this.hop))*.15,this.pos.z),u.root.rotation.y=jd(u.root.rotation.y,t.facing,6,e),u.feet.forEach((e,t)=>e.position.y=.06+Math.max(0,Math.sin(this.hop+t*Math.PI))*.06);let d=(n*.27+.4)%1>.96?.12:1;for(let e of u.face.eyes)e.scale.y=d;let f=!!this.current;u.flames.visible=f,u.potGroup.visible=f,f?(u.flames.children.forEach((e,t)=>{e.scale.y=.8+Math.sin(n*20+t*2)*.3}),u.body.rotation.z=Math.sin(n*18)*.04):u.body.rotation.z=0}},Lg=(e,t=16,n=12)=>new Do(e,t,n),Rg=(e,t,n,r=12)=>new $i(e,t,n,r),zg=(e,t,n)=>new z(e,t,n);function X(e,t,n,r,i,a,o=1,s=o,c=o){let l=G(e,t,n,r,i,a);return l.scale.set(o,s,c),l}function Bg(e,t,n,r,i,a,o=1,s=o,c=o){let l=X(e,t,n,r,i,a,o,s,c);return l.userData.noOutline=!0,l.castShadow=!1,l}function Vg(e,t,n,r,i=0,a=0,o=0){let s=new _o(new Ma(e.map(([e,t])=>new R(e,t))),{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),G(s,n,i,a,o,r)}function Hg(e,t,n,r,i=20,a=8){return G(new ko(new da(e),i,t,a),n,0,0,0,r)}function Ug(e,t,n){let r=new Ma,i=-e/2,a=-t/2;return r.moveTo(i+n,a),r.lineTo(i+e-n,a),r.quadraticCurveTo(i+e,a,i+e,a+n),r.lineTo(i+e,a+t-n),r.quadraticCurveTo(i+e,a+t,i+e-n,a+t),r.lineTo(i+n,a+t),r.quadraticCurveTo(i,a+t,i,a+t-n),r.lineTo(i,a+n),r.quadraticCurveTo(i,a,i+n,a),r}function Wg(e,t,n,r=.06,i=.02){let a=new _o(Ug(e-i*2,t-i*2,r),{depth:n-i*2,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:8});return a.rotateX(-Math.PI/2),a.translate(0,i,0),a}function Gg(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new Ki(r);return i.colorSpace=Re,i.anisotropy=4,i}var Kg={},qg=(e,t)=>Kg[e]||(Kg[e]=t()),Jg=()=>qg(`ink`,()=>W(`#2a1c16`,{roughness:.35})),Yg=()=>qg(`white`,()=>W(`#fffaf0`,{roughness:.4}));function Xg(e,t,n,r,i=.03){Bg(Lg(i,10,8),Yg(),t,n,r,e),Bg(Lg(i*.62,8,6),Jg(),t+i*.25,n,r+Math.sign(r||1)*i*.5,e)}function Zg(e,t,n=!1){let r=new B,i=new B;r.add(i);let a=n?zf(W(e,{roughness:.3,emissive:`#9fc8ff`,emissiveIntensity:.5}),1.5,.45):W(e,{roughness:.32,metalness:.2}),o=n?zf(W(`#bfe0ff`,{emissive:`#9fc8ff`,emissiveIntensity:.6}),1.8,.5):W(new V(e).multiplyScalar(.72));return n?(X(Lg(.19,20,14),a,0,0,0,i,1.08,1,.34),Vg([[0,0],[-.2,.17],[-.13,0],[-.2,-.17]],.02,o,i,-.17,0,0),Vg([[-.1,0],[.07,0],[-.16,.2]],.02,o,i,0,.16,0),Vg([[-.1,0],[.07,0],[-.16,-.2]],.02,o,i,0,-.16,0),Bg(Lg(.07,12,8),W(`#ffffff`,{emissive:`#ffffff`,emissiveIntensity:.5}),-.02,.03,.045,i,1,1,.3),Xg(i,.13,.03,.05,.032),Xg(i,.13,.03,-.05,.032)):(X(Lg(.2,20,14),a,0,0,0,i,1.5,.72,.42),Bg(Lg(.19,18,12),W(t,{roughness:.4}),.01,-.035,0,i,1.42,.6,.45),Vg([[0,0],[-.17,.13],[-.11,0],[-.17,-.13]],.022,o,i,-.27,0,0),Vg([[-.1,0],[.09,0],[-.06,.09]],.02,o,i,-.02,.135,0),Vg([[0,0],[-.1,-.02],[-.06,-.09]],.016,o,i,.1,-.06,.085).rotation.x=.5,Xg(i,.2,.035,.062),Xg(i,.2,.035,-.062)),i.rotation.x=-Math.PI/2*.92,i.rotation.z=.12,i.position.y=.09,r}function Qg(e){let t=new Do(e,30,10,0,Math.PI*2,0,Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=Math.atan2(a,r),s=1-i/e,c=(1+.075*Math.cos(o*11)*s)*(1-.16*Math.max(0,-Math.cos(o))*s);n.setXYZ(t,r*c,i,a*c)}return t.computeVertexNormals(),t}function $g(){return Gg(256,128,(e,t,n)=>{e.fillStyle=`#f6e2c0`,e.fillRect(0,0,t,n),[[.52,10,`#d9a06a`],[.66,7,`#c98a58`],[.78,9,`#b9784a`],[.9,6,`#d9a06a`]].forEach(([r,i,a])=>{e.fillStyle=a,e.fillRect(0,n*r,t,i)}),e.strokeStyle=`rgba(150,96,56,0.35)`,e.lineWidth=2;for(let r=0;r<22;r++)e.beginPath(),e.moveTo((r+.5)*(t/22),n*.5),e.lineTo((r+.5)*(t/22),n),e.stroke()})}function e_(e,t,n,r){let i=new B;e.add(i),X(qg(`scallop${t}`,()=>Qg(t)),n,0,0,0,i,1,.42,1);let a=Bg(new Qi(t*.97,24),r,0,.002,0,i);return a.rotation.x=Math.PI/2,i}function t_(){return Gg(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#ffe2a8`),r.addColorStop(.5,`#f3b566`),r.addColorStop(1,`#d9823f`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(160,80,30,0.45)`,e.lineWidth=5;for(let n=0;n<7;n++)e.beginPath(),e.moveTo(0,20+n*36),e.lineTo(t,34+n*36),e.stroke();e.fillStyle=`#fffbe8`;for(let r=0;r<12;r++){let i=(r*71+20)%t,a=(r*47+30)%n,o=9+r%3*3;e.beginPath();for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=t%2?o*.32:o;e.lineTo(i+Math.cos(n)*r,a+Math.sin(n)*r)}e.fill()}})}var n_=[[0,.4],[.035,.36],[.03,.335],[.075,.28],[.065,.25],[.125,.18],[.11,.145],[.185,.05],[.19,0],[.15,-.07],[.07,-.12],[0,-.13]];function r_(e,t=1){let n=new B;e.add(n);let r=qg(`starShellMat`,()=>W(`#ffffff`,{map:t_(),roughness:.35}));X(qg(`spire`,()=>Nd(n_,24)),r,0,0,0,n);let i=X(Lg(.1,14,10),qg(`lip`,()=>W(`#ffd9c8`,{roughness:.3})),.12,-.04,.07,n,1,1.15,.7);return i.rotation.y=-.5,Bg(Lg(.07,12,8),qg(`mouth`,()=>W(`#c9605e`,{roughness:.5})),.15,-.045,.1,n,.9,1.1,.5).rotation.y=-.5,n.scale.setScalar(t),n}function i_(e=.17,t=.128,n=8,r=.055,i=.05){let a=new Ma,o=Math.PI*2/n;for(let r=0;r<n;r++)[[0,t],[.14,e],[.42,e],[.56,t]].forEach(([e,t],n)=>{let i=(r+e)*o,s=Math.cos(i)*t,c=Math.sin(i)*t;r===0&&n===0?a.moveTo(s,c):a.lineTo(s,c)});a.closePath();let s=new ja;s.absarc(0,0,r,0,Math.PI*2,!0),a.holes.push(s);let c=new _o(a,{depth:i,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});return c.translate(0,0,-i/2),c}function a_(){return Gg(128,128,(e,t,n)=>{e.fillStyle=`#b58f62`,e.fillRect(0,0,t,n);for(let r=0;r<46;r++){e.strokeStyle=r%3?`rgba(110,78,48,0.35)`:`rgba(236,214,176,0.4)`,e.lineWidth=1+r%3;let i=r*37%t;e.beginPath(),e.moveTo(i,0),e.bezierCurveTo(i+6,n*.3,i-6,n*.6,i+3,n),e.stroke()}})}function o_(){return Gg(64,64,e=>{e.fillStyle=`#ecd6ae`,e.fillRect(0,0,64,64),e.strokeStyle=`rgba(150,104,60,0.6)`,e.lineWidth=2;for(let t of[6,13,20,27])e.beginPath(),e.arc(33,31,t,0,Math.PI*2),e.stroke()})}var s_={fish:()=>Zg(Ip.fish.color,`#f4fbff`),moonfish:()=>Zg(Ip.moonfish.color,`#ffffff`,!0),kelp:()=>{let e=new B,t=[W(`#4f8f4a`,{roughness:.45}),W(`#6fae5a`,{roughness:.45}),W(`#3f7a44`,{roughness:.45})];for(let n=0;n<3;n++){let r=.62-n*.07,i=.1-n*.012,a=[],o=[];for(let e=0;e<=14;e++){let t=e/14,s=i*Math.sin(Math.PI*Math.min(1,t*.92+.08))**.55,c=Math.sin(t*3.2+n*1.7)*.06*t,l=Math.min(1,s/.03)*.014;a.push([t*r,c+s+.003+Math.sin(t*22+n)*l]),o.push([t*r,c-s-.003+Math.sin(t*19+n*2)*l])}let s=new _o(new Ma([...a,...o.reverse()].map(([e,t])=>new R(e,t))),{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2});s.rotateX(-Math.PI/2);let c=G(s,t[n],0,.02+n*.022,0,e);c.rotation.set(0,(n-1)*.85+.2,.06+n*.05),Bg(new Xi(r*.8,.006,.012),t[(n+1)%3],r*.45,.034,0,c)}return X(Lg(.075,12,10),t[2],0,.04,0,e,1,.6,1),e},clam:()=>{let e=new B,t=qg(`clamTex`,$g),n=qg(`clamA`,()=>W(`#ffffff`,{map:t,roughness:.45})),r=qg(`clamB`,()=>W(`#e8cfae`,{map:t,roughness:.45})),i=qg(`nacre`,()=>W(`#fff3ea`,{roughness:.2,metalness:.1})),a=e_(e,.17,r,i);a.rotation.x=Math.PI,a.position.y=.075;let o=e_(e,.17,n,i);return o.position.set(-.155,.085,0),o.children.forEach(e=>e.position.x+=.155),o.rotation.z=.5,X(Lg(.085,12,10),W(`#f6b99a`,{roughness:.6}),.02,.09,0,e,1.2,.5,1),e},shrimp:()=>{let e=new B,t=new B;e.add(t);let n=W(Ip.shrimp.color,{roughness:.4}),r=W(`#f7a184`,{roughness:.4}),i=null;for(let e=0;e<7;e++){let a=e/6,o=2.5-a*3.3,s=.15,c=.092-a*.05;i=zg(Math.cos(o)*s,Math.sin(o)*s,0),X(Lg(c,12,10),e%2?r:n,i.x,i.y,i.z,t,1,1,.8)}let a=zg(Math.cos(2.5)*.15,Math.sin(2.5)*.15,0);for(let e of[-1,1])Bg(Lg(.022,8,6),Jg(),a.x-.07,a.y+.045,e*.05,t),Hg([zg(a.x-.06,a.y+.02,e*.03),zg(a.x-.2,a.y+.12,e*.08),zg(a.x-.3,a.y+.06,e*.14)],.009,n,t,10,5).userData.noOutline=!0;for(let e of[-.5,0,.5]){let r=Vg([[0,-.03],[.11,-.045],[.13,0],[.11,.045],[0,.03]],.018,n,t,i.x,i.y,0);r.rotation.z=-.8+e*.9-Math.PI/2}return t.rotation.x=-Math.PI/2*.9,t.position.y=.075,e},grape:()=>{let e=new B,t=W(Ip.grape.color,{roughness:.12,emissive:`#2f7a2a`,emissiveIntensity:.35}),n=W(`#4f8a44`);for(let r=0;r<3;r++){let i=r*2.1+.3,a=.3-r*.04,o=zg(Math.cos(i)*a,.05,Math.sin(i)*a);Hg([zg(0,.04,0),zg(o.x*.5,.11,o.z*.5),o],.016,n,e,10,6);for(let n=0;n<7;n++){let r=.25+n/6*.75,a=n%2?1:-1,s=o.x*r-Math.sin(i)*a*.04,c=o.z*r+Math.cos(i)*a*.04,l=.05-n%3*.006;X(Lg(l,12,10),t,s,.06+Math.sin(r*Math.PI)*.06+n%3*.012,c,e),Bg(Lg(l*.28,6,5),Yg(),s-l*.4,.06+Math.sin(r*Math.PI)*.06+n%3*.012+l*.55,c+l*.3,e)}}return e},snail:()=>{let e=new B,t=r_(e,1);return t.rotation.z=1.25,t.rotation.y=.4,t.position.set(.08,.17,0),e},wood:()=>{let e=new B,t=qg(`bark`,()=>W(`#ffffff`,{map:a_(),roughness:.9})),n=qg(`cut`,()=>W(`#ffffff`,{map:o_(),roughness:.8})),r=X(Rg(.095,.115,.9,14),t,0,.115,0,e);r.rotation.z=Math.PI/2;for(let[t,r]of[[.452,.1],[-.452,.082]]){let i=Bg(new Qi(r,16),n,t,.115,0,e);i.rotation.y=Math.sign(t)*Math.PI/2}let i=X(Rg(.04,.055,.26,10),t,.12,.2,.1,e);return i.rotation.set(.9,0,-.4),Bg(new Qi(.038,12),n,0,.131,0,i).rotation.x=-Math.PI/2,X(Lg(.05,10,8),t,-.2,.2,.02,e,1,.5,1),Vg([[0,0],[.05,.035],[.11,0],[.05,-.035]],.012,W(`#7fbf6a`),e,-.2,.24,.02).rotation.set(0,.5,.9),e},iron:()=>{let e=new B,t=W(Ip.iron.color,{metalness:.65,roughness:.38}),n=W(`#a8643c`,{metalness:.35,roughness:.7});X(qg(`gear`,()=>i_()),t,0,.12,0,e).rotation.set(-1.15,0,.3);let r=X(new Oo(.085,.028,10,20),n,.17,.035,.12,e,1.25,1,1);return r.rotation.x=Math.PI/2,X(new Oo(.075,.026,10,20),n,.28,.08,.2,e,1.25,1,1).rotation.set(.5,.8,.4),X(Rg(.028,.028,.2,8),n,-.2,.03,.12,e).rotation.set(Math.PI/2,0,.6),X(Rg(.05,.05,.035,6),t,-.257,.03,.203,e).rotation.set(Math.PI/2,0,.6),e},algae:()=>{let e=new B,t=qg(`algaeMat`,()=>zf(W(Ip.algae.color,{emissive:`#5ff0c0`,emissiveIntensity:.6,roughness:.3}),2.4,.75)),n=qg(`algaeCore`,()=>zf(W(`#eafff8`,{emissive:`#bffff0`,emissiveIntensity:1}),3,1.1));for(let n=0;n<6;n++){let r=n*1.25,i=n?.08+n%2*.05:0,a=.1-n*.008;X(Lg(a,12,10),t,Math.cos(r)*i,a*.75,Math.sin(r)*i,e,1,.85,1)}for(let t=0;t<4;t++)Bg(Lg(.022,8,6),n,Math.cos(t*1.9)*.13,.2+t*.05,Math.sin(t*1.9)*.13,e);return e},gift:()=>{let e=new B,t=W(`#e06b86`,{roughness:.7}),n=W(`#f6a5b8`,{roughness:.7});X(Lg(.22,18,14),t,0,.17,0,e,1,.8,1);for(let t=0;t<6;t++)Bg(Lg(.03,8,6),n,Math.cos(t*1.05)*.2,.2+t%2*.05,Math.sin(t*1.05)*.2,e);X(Lg(.06,10,8),t,0,.36,0,e);for(let n of[-1,1]){let r=X(new ea(.07,.2,10),t,n*.1,.43,0,e,1,1,.5);r.rotation.z=-n*.75}return Vg([[-.07,-.045],[.07,-.045],[.07,.045],[-.07,.045]],.012,Yg(),e,.17,.3,.12).rotation.set(-.5,.6,.2),e},crate:()=>{let e=new B,t=W(`#b98d5c`,{roughness:.85}),n=W(`#7a5534`,{roughness:.85});X(Wg(.52,.42,.38,.03,.012),t,0,0,0,e);for(let t of[.04,.34])X(Wg(.56,.46,.06,.03,.01),n,0,t-.03,0,e);for(let[t,r]of[[-.26,-.21],[.26,-.21],[-.26,.21],[.26,.21]])X(new Xi(.05,.36,.05),n,t,.19,r,e);let r=X(new Oo(.1,.022,8,18),W(`#e2c891`),.05,.4,.02,e);return r.rotation.x=Math.PI/2,e}},c_=[null,`#ffd36a`,`#d79bff`];function l_(){let e=new $i(.03,.17,2.2,16,1,!0),t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)n.fill(+(t.getY(e)<0),e*3,e*3+3);return e.setAttribute(`color`,new tr(n,3)),e.translate(0,1.1,0),e}function u_(){let e=new wo(.3,.36,28);return e.rotateX(-Math.PI/2),e.translate(0,.03,0),e.setAttribute(`color`,new tr(new Float32Array(e.attributes.position.count*3).fill(1),3)),e}var d_={};function f_(e,t=0){let n=new B,r=s_[e]?e:`crate`,i=d_[`tide:${r}`]||(d_[`tide:${r}`]=Pf(Id(s_[r](),.011)));if(n.add(Lf(i)),t>0){let e=new Jr({color:c_[t],transparent:!0,opacity:.35,depthWrite:!1,blending:2,vertexColors:!0,side:2,fog:!1}),r=new oi(qg(`beamGeo`,l_),e);r.add(new oi(qg(`ringGeo`,u_),e)),n.add(r),n.userData.beam=r}return n}var p_=[[0,0],[.13,0],[.235,.04],[.245,.052],[.235,.058],[.13,.024],[0,.024]],m_=[[0,0],[.085,0],[.095,.022],[.115,.03],[.2,.135],[.205,.155],[.19,.155],[.17,.125],[.1,.05],[0,.05]];function h_(e,t=`#f6f1e6`,n=null){X(qg(`plateGeo`,()=>Nd(p_,28)),W(t,{roughness:.3}),0,0,0,e),n&&(Bg(new Oo(.236,.007,6,36),W(n,{roughness:.4}),0,.056,0,e).rotation.x=Math.PI/2)}function g_(e,t,n,r={}){X(qg(`bowlGeo`,()=>Nd(m_,28)),W(t,{roughness:.3}),0,0,0,e),Bg(new Oo(.197,.008,6,36),W(r.rim||`#e8c06a`,{roughness:.35,metalness:.3}),0,.155,0,e).rotation.x=Math.PI/2;let i=Bg(new Qi(.178,28),W(n,{roughness:.12,...r.liquid}),0,.128,0,e);i.rotation.x=-Math.PI/2}var __={skewer:e=>{h_(e,`#3f4a5a`,`#e8c06a`);let t=W(`#ecd9a8`),n=W(`#d99a5b`,{roughness:.45}),r=W(`#7a4a2a`,{roughness:.6});for(let[i,a]of[[-.07,.12],[.07,-.1]]){let o=new B;o.position.set(0,.07,i),o.rotation.y=a,e.add(o),X(Rg(.008,.008,.56,6),t,0,0,0,o).rotation.z=Math.PI/2,X(Lg(.085,14,10),n,0,.012,0,o,1.75,.55,.62),Vg([[0,0],[-.09,.07],[-.06,0],[-.09,-.07]],.014,r,o,-.14,.012,0).rotation.x=Math.PI/2;for(let e of[-.05,.01,.07])Bg(new Xi(.012,.01,.085),r,e,.058,0,o).rotation.y=.5;Bg(Lg(.012,6,5),Jg(),.11,.035,.03,o)}let i=X(Rg(.05,.05,.014,14),W(`#f6e27a`,{roughness:.4}),.14,.05,.13,e);i.rotation.x=.25},soup:e=>{g_(e,`#b23a2c`,`#e9e2b4`);let t=W(`#4f8f4a`,{roughness:.4});for(let[n,r,i]of[[-.07,.04,.4],[.05,-.08,1.6],[.09,.06,2.6]])X(new Oo(.035,.014,8,14),t,n,.135,r,e,1,1,.6).rotation.set(Math.PI/2,0,i);let n=W(`#e6cda8`,{roughness:.5}),r=qg(`nacre`,()=>W(`#fff3ea`,{roughness:.2,metalness:.1}));for(let[t,i,a]of[[-.02,-.06,.5],[0,.09,2.2],[-.11,-.03,4]]){let o=new B;o.position.set(t,.13,i),o.rotation.y=a,e.add(o);let s=e_(o,.05,n,r);s.rotation.x=Math.PI,s.position.y=.02;let c=e_(o,.05,n,r);c.rotation.z=.9,c.position.set(-.04,.03,0),X(Lg(.026,8,6),W(`#f6b99a`),0,.024,0,o,1,.6,1)}for(let[t,n]of[[.1,-.02],[-.06,.1],[.02,.01]])Bg(Rg(.012,.012,.006,8),W(`#7fbf6a`),t,.131,n,e)},tempura:e=>{h_(e,`#f6f1e6`,`#c8402f`);let t=X(new Xi(.3,.006,.3),W(`#fffdf6`),0,.045,0,e);t.rotation.y=.6;let n=W(`#f0c460`,{roughness:.75}),r=W(`#f8dc8c`,{roughness:.8}),i=W(`#ef6a4a`,{roughness:.4});[[-.05,.085,.03,.3,.12],[.04,.09,-.03,-.5,.2],[0,.135,.01,1.3,.3]].forEach(([t,a,o,s,c],l)=>{let u=new B;u.position.set(t,a,o),u.rotation.set(0,s,c),e.add(u),X(Lg(.05,12,10),n,0,0,0,u,2.5,.85,.95);for(let e=0;e<7;e++)Bg(Lg(.02,6,5),r,-.09+e*.03,.03*Math.sin(e*2+l),.035*Math.cos(e*2.6+l),u);for(let e of[-.45,.45])Vg([[0,-.015],[.07,-.035],[.085,0],[.07,.035],[0,.015]],.014,i,u,.115,0,0).rotation.set(Math.PI/2,0,e)}),X(Lg(.04,10,8),W(`#ffffff`,{roughness:.6}),-.15,.065,-.1,e,1,.75,1),Bg(Lg(.016,6,5),W(`#7fbf6a`),-.15,.095,-.1,e)},bowl:e=>{g_(e,`#2f5f8a`,`#fbf8ee`,{liquid:{roughness:.9}});let t=W(`#fffdf6`,{roughness:.9});X(Lg(.165,18,12),t,0,.115,0,e,1,.5,1);let n=W(`#f6a58a`,{roughness:.35}),r=W(`#fff0e6`);for(let t=0;t<3;t++){let i=X(Wg(.1,.055,.022,.02,.008),n,-.07+t*.035,.185-t*.008,.045+t*.012,e);i.rotation.set(.25,.5,.25),Bg(new Xi(.08,.004,.006),r,0,.024,0,i)}let i=W(`#86cf72`,{roughness:.12,emissive:`#2f7a2a`,emissiveIntensity:.35});for(let t=0;t<9;t++)X(Lg(.024,8,6),i,.07+Math.cos(t*2.4)*.04,.185+t%3*.014,-.05+Math.sin(t*2.4)*.04,e);let a=W(`#3f7a44`,{roughness:.5});for(let[t,n,r]of[[-.05,-.08,.3],[-.02,-.1,-.2]])X(new Xi(.1,.008,.022),a,t,.19,n,e).rotation.y=r;Bg(Lg(.022,8,6),W(`#c8402f`,{roughness:.4}),0,.2,0,e,1,.7,1)},snailyaki:e=>{h_(e,`#4a3a34`,`#e8c06a`);let t=zf(W(`#ffcf6a`,{roughness:.15,emissive:`#ff9a3a`,emissiveIntensity:.35}),.9,.3);for(let[n,r,i]of[[-.085,.03,.4],[.09,-.03,2.4]]){let a=r_(e,.62);a.position.set(n,.12,r),a.rotation.set(.2,i,.5),Bg(Lg(.045,10,8),t,.14,-.05,.1,a,1,1,.6).rotation.y=-.5}Vg([[0,0],[.07,.045],[.16,0],[.07,-.045]],.008,W(`#5f9a55`),e,-.05,.05,-.12).rotation.set(Math.PI/2,0,.4),X(Lg(.03,8,6),W(`#c8402f`,{roughness:.4}),.02,.07,.13,e)},chazuke:e=>{g_(e,`#e9eef8`,`#cfe6c0`,{rim:`#8fb0e6`,liquid:{emissive:`#bfe6ff`,emissiveIntensity:.25}}),X(Lg(.12,16,10),W(`#fffdf6`,{roughness:.9}),0,.12,0,e,1,.5,1);let t=zf(W(`#e6f1ff`,{roughness:.25,emissive:`#a8ccff`,emissiveIntensity:.6}),1.6,.5);for(let n=0;n<2;n++)X(Wg(.11,.06,.024,.02,.008),t,-.025+n*.045,.172-n*.006,.01+n*.02,e).rotation.set(.2,-.4,.2);let n=W(`#24352c`,{roughness:.6});for(let t=0;t<5;t++)Bg(new Xi(.05,.004,.008),n,Math.cos(t*1.7)*.03,.2,-.03+Math.sin(t*1.7)*.03,e).rotation.y=t*1.1;Bg(Lg(.02,8,6),W(`#f2a9bf`),.06,.19,-.05,e,1,.6,1);for(let[t,n]of[[.12,.05],[-.12,-.04],[-.05,.12]])Bg(Rg(.012,.012,.006,8),W(`#7fbf6a`),t,.131,n,e)}};function v_(e){let t=__[e]?e:`skewer`,n=d_[`dish:${t}`];n||(n=new B,__[t](n),Id(n,.008),d_[`dish:${t}`]=Pf(n));let r=Lf(n);return r.scale.setScalar(1.25),r}function y_(){return Gg(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#d8402c`),r.addColorStop(.5,`#f0603c`),r.addColorStop(1,`#c8341f`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(120,20,10,0.4)`,e.lineWidth=3;for(let r=14;r<n;r+=22)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.fillStyle=`#fff3d6`,e.font=`bold 84px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`食`,t*.25,n*.52),e.fillText(`灯`,t*.75,n*.52)})}var b_=[[.1,.3],[.17,.26],[.225,.15],[.24,0],[.225,-.15],[.17,-.26],[.1,-.3]],x_=[[0,.3],[.06,.27],[.16,.16],[.36,.05],[.47,.06],[.47,.02],[.3,-.02],[0,-.02]];function S_(){return qg(`buildMats`,()=>C_())}function C_(){let e=y_();return{wood:W(`#a06a40`,{roughness:.8}),woodTop:W(`#b98252`,{roughness:.6}),dark:W(`#4a2f1e`,{roughness:.8}),gold:W(`#e8c06a`,{roughness:.35,metalness:.5}),red:W(`#c8402f`,{roughness:.75}),stone:W(`#a6a39a`,{roughness:.95}),stone2:W(`#8f8c84`,{roughness:.95}),moss:W(`#7a9a5a`,{roughness:1}),paper:zf(W(`#ffffff`,{map:e,emissive:`#ffffff`,emissiveMap:e,roughness:.6}),1.7,.12),fire:zf(W(`#ffe2a0`,{emissive:`#ffb34d`,roughness:.5}),2.4,.05),ceramic:W(`#4a6a8a`,{roughness:.25}),leaf:W(`#3f7a4a`,{roughness:.9}),leaf2:W(`#5a9a58`,{roughness:.9}),trunk:W(`#6b4a32`,{roughness:.9}),cup:W(`#f6f1e6`,{roughness:.3}),vermilion:W(`#d2452f`,{roughness:.55}),soil:W(`#5a4636`,{roughness:1}),shoji:zf(W(`#fff3d2`,{emissive:`#ffc070`,roughness:.7}),2.1,.18),blossom:[W(`#ff9fc0`,{roughness:.9}),W(`#ffb9d2`,{roughness:.9}),W(`#ffd3e2`,{roughness:.9})],blooms:[W(`#5ea6ff`,{roughness:.6}),W(`#ff8fbc`,{roughness:.6}),W(`#ffffff`,{roughness:.6}),W(`#ffd84a`,{roughness:.6})]}}function w_(e){return Lf(d_[`build:${e}`]||(d_[`build:${e}`]=Pf(T_(e))))}function T_(e){let t=new B,n=S_();if(e===`table`){X(Wg(1.14,.8,.07,.08,.018),n.woodTop,0,.385,-.15,t),X(Wg(.98,.64,.07,.04,.012),n.dark,0,.32,-.15,t);for(let[e,r]of[[-.43,-.43],[.43,-.43],[-.43,.13],[.43,.13]])X(Rg(.05,.038,.33,10),n.dark,e,.165,r,t);let e=X(qg(`cupGeo`,()=>Nd([[0,0],[.035,0],[.05,.07],[.042,.07],[.03,.015],[0,.015]],14)),n.cup,.38,.455,-.3,t);Bg(new Qi(.04,12),W(`#9fbf6a`,{roughness:.2}),0,.055,0,e).rotation.x=-Math.PI/2;for(let e of[-.012,.012])X(Rg(.006,.004,.3,5),n.red,-.38,.47,-.02+e,t).rotation.set(Math.PI/2,0,.12);X(Wg(.05,.03,.02,.008,.006),n.cup,-.38,.455,-.13,t),X(Wg(.66,.6,.13,.12,.05),n.red,0,0,.5,t),Bg(Lg(.035,10,8),n.gold,0,.125,.5,t,1,.5,1);for(let[e,r]of[[-.3,.23],[.3,.23],[-.3,.77],[.3,.77]])X(Lg(.032,8,6),n.gold,e,.06,r,t);t.userData.seatOffset=new z(0,0,.5),t.userData.dishOffset=new z(0,.46,-.1)}else if(e===`lanternPost`){X(Wg(.42,.42,.14,.06,.02),n.stone,0,0,0,t),X(Rg(.055,.08,2.3,10),n.dark,0,1.25,0,t),X(Lg(.075,10,8),n.gold,0,2.42,0,t,1,.8,1),Hg([zg(0,2.12,0),zg(.22,2.3,0),zg(.45,2.33,0),zg(.56,2.24,0)],.032,n.dark,t,14,8),X(Lg(.034,8,6),n.dark,.56,2.24,0,t);let e=X(Rg(.022,.022,.34,6),n.dark,.13,2.02,0,t);e.rotation.z=-.85;let r=new B;r.position.set(.56,2.22,0),t.add(r),Bg(Rg(.006,.006,.14,4),n.dark,0,-.07,0,r),X(qg(`lanternGeo`,()=>Nd(b_,22)),n.paper,0,-.47,0,r);for(let e of[-.165,-.775])X(Rg(.105,.105,.05,14),n.dark,0,e,0,r);for(let e of[-.135,-.805])Bg(new Oo(.105,.012,6,20),n.gold,0,e,0,r).rotation.x=Math.PI/2;Bg(Rg(.005,.005,.1,4),n.gold,0,-.86,0,r),X(Rg(.022,.012,.12,8),n.gold,0,-.96,0,r),t.userData.swing=r}else if(e===`stoneLantern`){X(Wg(.66,.66,.14,.1,.03),n.stone2,0,0,0,t),X(qg(`toroShaft`,()=>Nd([[0,0],[.17,0],[.11,.12],[.095,.5],[.14,.62],[0,.62]],16)),n.stone,0,.13,0,t),X(Wg(.56,.56,.1,.12,.025),n.stone2,0,.74,0,t),X(new Xi(.26,.3,.26),n.fire,0,.99,0,t).userData.noOutline=!0;for(let[e,r]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])X(new Xi(.07,.32,.07),n.stone,e,.99,r,t);X(qg(`toroRoof`,()=>Nd(x_,24)),n.stone2,0,1.15,0,t),X(Lg(.075,10,8),n.stone,0,1.5,0,t,1,1.25,1),X(Lg(.12,10,6),n.moss,.12,1.3,.1,t,1,.35,1).userData.noOutline=!0,X(Lg(.1,10,6),n.moss,-.2,.14,.2,t,1,.4,1).userData.noOutline=!0}else if(e===`pine`)X(qg(`potGeo`,()=>Nd([[0,0],[.2,0],[.22,.03],[.3,.26],[.32,.3],[.29,.31],[.26,.27],[0,.27]],20)),n.ceramic,0,0,0,t),Bg(new Oo(.305,.014,6,28),n.cup,0,.3,0,t).rotation.x=Math.PI/2,Bg(Rg(.265,.265,.02,20),W(`#5a4636`,{roughness:1}),0,.275,0,t),X(Lg(.07,8,6),n.stone,-.14,.3,.1,t,1,.6,1),Hg([zg(0,.27,0),zg(.08,.52,.02),zg(-.07,.78,0),zg(.1,1.02,-.03),zg(.28,1.1,0)],.045,n.trunk,t,20,8),Hg([zg(-.05,.72,0),zg(-.22,.8,.05),zg(-.36,.78,.08)],.026,n.trunk,t,10,6),[[.28,1.14,0,.3],[.02,1.08,-.05,.22],[-.36,.83,.08,.24],[.2,.66,.06,.17]].forEach(([e,r,i,a],o)=>{X(Lg(a,14,10),o%2?n.leaf2:n.leaf,e,r,i,t,1,.48,.9),X(Lg(a*.6,12,8),o%2?n.leaf:n.leaf2,e+a*.35,r+a*.22,i+a*.2,t,1,.5,1)});else if(e===`chime`){for(let e of[-.34,.34])X(Rg(.035,.045,1.66,8),n.dark,e,.83,0,t),X(Wg(.2,.3,.07,.03,.012),n.stone,e,0,0,t);X(Wg(.98,.1,.07,.03,.012),n.dark,0,1.64,0,t),X(new Xi(.76,.045,.05),n.dark,0,1.46,0,t);let e=new B;e.position.set(0,1.44,0),t.add(e),Bg(Rg(.005,.005,.16,4),n.dark,0,-.08,0,e);let r=new Bo({color:`#cfeaff`,transparent:!0,opacity:.62,roughness:.08,side:2,emissive:`#9fd8ff`,emissiveIntensity:.15});G(new Do(.15,18,10,0,Math.PI*2,0,Math.PI*.62),r,0,-.3,0,e),Bg(new Oo(.133,.009,6,24),W(`#7fb8e6`),0,-.368,0,e).rotation.x=Math.PI/2;for(let t=0;t<3;t++)Bg(Lg(.022,8,6),W([`#f2a9bf`,`#ffd36a`,`#8fd0c8`][t]),Math.cos(t*2.1)*.1,-.24,Math.sin(t*2.1)*.1,e,1,1,.4);Bg(Rg(.004,.004,.26,4),n.dark,0,-.44,0,e),Bg(Lg(.024,8,6),qg(`nacre`,()=>W(`#fff3ea`,{roughness:.2,metalness:.1})),0,-.4,0,e);let i=G(new Co(.1,.34),W(`#f6c1d0`,{side:2}),0,-.73,0,e);i.castShadow=!1;for(let e of[-.22,.22])Bg(Rg(.004,.004,.3,4),n.dark,e,1.29,0,t),X(Lg(.045,10,8),W(`#f0dcc0`,{roughness:.4}),e,1.13,0,t,1,.8,.5);t.userData.swing=e}else if(e===`fence`){for(let e of[-.85,.85])X(new Xi(.1,.84,.1),n.vermilion,e,.42,0,t),X(qg(`giboshi`,()=>Nd([[0,.17],[.03,.15],[.075,.08],[.06,.03],[.085,0],[0,0]],12)),n.gold,e,.84,0,t);X(Wg(1.76,.12,.07,.02,.012),n.vermilion,0,.7,0,t),X(new Xi(1.5999999999999999,.05,.06),n.vermilion,0,.5,0,t),X(new Xi(1.5999999999999999,.06,.07),n.dark,0,.13,0,t);for(let e=0;e<6;e++)X(new Xi(.045,.34,.045),n.vermilion,-.64+e*.256,.32,0,t);for(let e of[-.42,.42])Bg(new Xi(.1,.09,.13),n.gold,e,.735,0,t)}else if(e===`flowerBox`){X(Wg(1.04,.42,.3,.04,.015),n.wood,0,.06,0,t),X(Wg(1.1,.48,.06,.04,.012),n.dark,0,.32,0,t);for(let e of[-.4,.4])X(new Xi(.14,.07,.44),n.dark,e,.035,0,t);Bg(new Xi(.96,.03,.34),n.soil,0,.37,0,t);for(let e=0;e<9;e++){let r=-.4+e%5*.2+(e>4?.1:0),i=e>4?.09:-.08,a=.2+e*7%4*.045;X(Lg(.1,8,6),e%2?n.leaf2:n.leaf,r+.03,.41,i+.02,t,1,.55,1).userData.noOutline=!0,Bg(Rg(.008,.01,a,5),n.leaf,r,.38+a/2,i,t);let o=n.blooms[e*3%n.blooms.length];for(let n=0;n<5;n++){let s=n/5*Math.PI*2+e;Bg(Lg(.045,8,6),o,r+Math.cos(s)*.045,.39+a,i+Math.sin(s)*.045,t,1,.45,1)}Bg(Lg(.03,8,6),n.gold,r,.405+a,i,t,1,.6,1)}}else if(e===`andon`){for(let[e,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])X(new Xi(.05,1.08,.05),n.dark,e*.2,.54,r*.2,t).rotation.set(r*.05,0,-e*.05);X(Wg(.5,.5,.05,.03,.012),n.dark,0,.3,0,t),X(new Xi(.36,.56,.36),n.shoji,0,.66,0,t).userData.noOutline=!0;for(let e of[.52,.8])Bg(new Xi(.39,.018,.39),n.dark,0,e,0,t);for(let e of[-1,1])Bg(new Xi(.018,.56,.39),n.dark,e*.06,.66,0,t),Bg(new Xi(.39,.56,.018),n.dark,0,.66,e*.06,t);X(Wg(.54,.54,.06,.03,.012),n.dark,0,.94,0,t),Hg([zg(-.17,.99,0),zg(-.12,1.2,0),zg(.12,1.2,0),zg(.17,.99,0)],.02,n.dark,t,14,6),Bg(Lg(.03,8,6),n.gold,0,1.21,0,t)}else if(e===`sakuraPot`){X(qg(`potGeo2`,()=>Nd([[0,0],[.22,0],[.25,.04],[.33,.3],[.36,.35],[.32,.36],[.29,.31],[0,.31]],20)),n.cup,0,0,0,t),Bg(new Oo(.335,.016,6,28),n.ceramic,0,.345,0,t).rotation.x=Math.PI/2,Bg(new Oo(.27,.012,6,28),n.ceramic,0,.1,0,t).rotation.x=Math.PI/2,Bg(Rg(.29,.29,.02,20),n.soil,0,.315,0,t),Hg([zg(0,.3,0),zg(-.07,.6,.02),zg(.06,.9,0),zg(-.02,1.2,-.02)],.055,n.trunk,t,20,8),Hg([zg(.03,.8,0),zg(.25,1,.06),zg(.4,1.22,.1)],.03,n.trunk,t,10,6),Hg([zg(-.04,.66,0),zg(-.26,.9,-.08),zg(-.4,1.06,-.12)],.028,n.trunk,t,10,6),[[-.02,1.36,-.02,.36],[.42,1.3,.1,.27],[-.42,1.14,-.12,.26],[.16,1.58,.06,.24],[-.2,1.52,.12,.22],[.12,1.2,-.26,.2]].forEach(([e,r,i,a],o)=>{X(Lg(a,14,10),n.blossom[o%3],e,r,i,t,1,.78,1)});for(let e=0;e<5;e++)Bg(Lg(.03,6,5),n.blossom[2],Math.cos(e*1.9)*.2,.33,Math.sin(e*1.9)*.2,t,1,.3,1)}else if(e===`kamado`){let e=qg(`kamadoClay`,()=>W(`#e2d0b2`,{roughness:.95})),r=qg(`kamadoSoot`,()=>W(`#2c2420`,{roughness:.9})),i=qg(`kamadoIron`,()=>W(`#3a3a40`,{roughness:.45,metalness:.5}));X(Wg(1.08,.84,.1,.06,.02),n.stone2,0,0,0,t),X(Wg(.98,.74,.5,.16,.05),e,0,.1,0,t),X(Wg(1.02,.78,.07,.1,.02),n.dark,0,.6,0,t),X(new Xi(.34,.24,.06),r,0,.3,.35,t).userData.noOutline=!0,X(new Xi(.24,.13,.05),n.fire,0,.26,.37,t).userData.noOutline=!0,X(qg(`hagama`,()=>Nd([[0,0],[.19,0],[.26,.07],[.27,.15],[.31,.16],[.31,.19],[.25,.19],[0,.19]],20)),i,-.14,.66,0,t),X(Rg(.235,.235,.045,20),n.woodTop,-.14,.875,0,t);for(let e of[-.09,.09])X(new Xi(.4,.04,.05),n.dark,-.14,.915,e,t);X(Rg(.07,.085,.72,10),n.stone,.32,1.02,-.18,t),X(Rg(.11,.11,.05,10),n.dark,.32,1.4,-.18,t),X(Lg(.1,12,8),n.gold,.3,.74,.12,t,1,.8,1);for(let e=0;e<3;e++){let r=X(Rg(.05,.05,.42,7),n.trunk,.62+(e===2?0:(e-.5)*.11),e===2?.14:.05,.02,t);r.rotation.x=Math.PI/2}t.userData.cookOffset=new z(-.1,0,.98),t.userData.potTop=new z(-.14,1,0)}return t.traverse(e=>{e.isMesh&&!e.userData.noOutline&&(e.castShadow=!0,e.receiveShadow=!0)}),Id(t,.014),t.userData.swing&&(t.userData.swing.userData.live=!0),t}var E_=`lighthouse-keeper-save-v2`;function D_(){return{day:1,phase:`day`,tut:`letter`,coins:0,favor:0,favorYesterday:0,oil:0,lhLevel:1,deckLevel:1,trees:{},items:{},dishes:{},furniture:{},treasures:{},tokens:{},tools:{robot:!1,chef:!1,pot:!1,net:!1,bell:!1},robotLv:1,chefLv:1,spring:!1,goal:null,bigServed:0,found:{},stockLv:1,buildings:[],gifts:[],stolen:[],flags:{stash:!1,repaired:!1,restaurant:!1,favorTold:!1,metWhale:!1,metMerchant:!1,tutorialDone:!1,finished:!1},stats:{served:0,favor:0},log:{favor:0,served:0,lost:[]}}}var O_=()=>[0,0,0];function k_(e,t){let n=e.items[t];return n?n[0]+n[1]+n[2]:0}function A_(e,t,n=0,r=1){(e.items[t]||=O_())[n]+=r,e.found&&e.found[t]===void 0&&(e.found[t]=e.day)}function j_(e,t,n,r=`high`){if(k_(e,t)<n)return null;let i=e.items[t],a=r===`high`?[2,1,0]:[0,1,2],o=[];for(let e of a)for(;i[e]>0&&o.length<n;)i[e]--,o.push(e);return o}function M_(e,t){let n=e.dishes[t];return n?n[0]+n[1]+n[2]:0}function N_(e,t,n){(e.dishes[t]||=O_())[n]+=1}function P_(e,t){let n=e.dishes[t];if(!n)return null;for(let e of[2,1,0])if(n[e]>0)return n[e]--,e;return null}function F_(e,t){for(let n in t)if(n===`coins`){if(e.coins<t.coins)return!1}else if(n===`token`){if(!e.tokens[t.token])return!1}else if(k_(e,n)<t[n])return!1;return!0}function I_(e,t){if(!F_(e,t))return!1;for(let n in t)n===`coins`?e.coins-=t.coins:n===`token`?e.tokens[t.token]--:j_(e,n,t[n],`low`);return!0}function L_(e){try{localStorage.setItem(E_,JSON.stringify(e))}catch{}}function R_(){try{let e=localStorage.getItem(E_);if(!e)return null;let t=JSON.parse(e);if(t.spring===void 0&&(t.spring=t.day%3==2),t.stockLv===void 0&&(t.stockLv=t.lhLevel||1),!t.found){t.found={};for(let e in Ip)(Ip[e].lv<=(t.menuLv||1)||k_(t,e)>0)&&(t.found[e]=-99)}let n=D_();return{...n,...t,flags:{...n.flags,...t.flags},tools:{...n.tools,...t.tools}}}catch{return null}}function z_(){try{localStorage.removeItem(E_)}catch{}}var B_=class{constructor(e){this.game=e,this.items=[]}rollQuality(e,t=0){let[n,r]=e?Gp.quality.big:Gp.quality.normal,i=Math.random();return i<r+t*.5?2:+(i<r+n+t)}place(e,t,n,r,i,a=null){return this.placeAt(e,t,n,df(r,i,this.low),a)}placeAt(e,t,n,r,i=null){r.y=af(r.x,r.z);let a=f_(e===`item`?t:e,n),o=e===`item`?Dd(1.25,1.6):1.3;a.scale.setScalar(o),a.position.copy(r),a.rotation.y=Dd(0,Math.PI*2),this.game.scene.add(a);let s={kind:e,id:t,q:n,pos:r,mesh:a,payload:i,phase:Dd(0,6),base:r.y};return this.items.push(s),s}clear(){for(let e of this.items)this.game.scene.remove(e.mesh);this.items=[]}spawnMorning(){let e=this.game,t=e.state;this.clear();let n=!!t.spring,r=e.tideLevels().high,i=Gp.morningLevel[n?`spring`:`neap`]+.12,a=Gp.morningCount+(t.lhLevel-1)*Gp.morningPerLevel;t.tools.net&&(a=Math.round(a*Gp.netMult));let o={...Wp[t.lhLevel]};for(let e in o)Ip[e].kind===`food`&&(o[e]*=Gp.morningFood);for(let e=0;e<a;e++)this.placeAt(`item`,kd(o),this.rollQuality(!1),df(Dd(0,Math.PI*2),Math.random(),i,r))}spawnEbb(){let e=this.game,t=e.state;this.clear();let n=!!t.spring;this.low=e.tideLevels().low;let r=Gp.baseCount+(t.lhLevel-1)*Gp.perLevel;n&&(r*=Gp.bigTideMult),t.tools.net&&(r*=Gp.netMult),this.bonus=Up(t.favorYesterday),r=Math.round(r)+this.bonus;let i=Wp[t.lhLevel];for(let e=0;e<r;e++){let e=kd(i),t=n?.25+.75*Math.sqrt(Math.random()):Math.random();this.place(`item`,e,this.rollQuality(n,n&&t>.55?.18:0),Dd(0,Math.PI*2),t)}if(n)for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4,n=Qd.clone().add(new z(Math.cos(t)*Dd(2.4,4),0,Math.sin(t)*Dd(2.4,4)));this.placeAt(`item`,e<3?`iron`:`algae`,e===0?2:1,n)}if(t.day===1){let e=Math.atan2(8.5,2);[`wood`,`wood`,`wood`,`fish`,`fish`,`fish`,`kelp`,`kelp`,`clam`,`clam`,`algae`,`wood`,`iron`,`algae`,`clam`,`kelp`].forEach((t,n)=>this.place(`item`,t,+(n===4),e+(n-7.5)*.07,.12+n%3*.3))}if(t.lhLevel>(t.stockLv||1)){let e=Object.keys(Ip).filter(e=>Ip[e].kind===`food`&&Ip[e].lv>(t.stockLv||1)&&Ip[e].lv<=t.lhLevel),n=Math.atan2(8.5,2),r=0;for(let t of e)for(let i=0;i<Gp.firstStock;i++,r++)this.place(`item`,t,+(i===0),n+(r-e.length*Gp.firstStock*.5)*.09,.1+r%3*.22)}t.stockLv=t.lhLevel;for(let e of t.gifts)this.place(`gift`,e.itemId,0,Dd(0,Math.PI*2),Dd(0,.5),e);t.gifts=[];let a=[];for(let e of t.stolen)Math.random()<Gp.stolenReturnChance?this.place(`crate`,null,0,Dd(0,Math.PI*2),Dd(.2,.8),e):a.push(e);t.stolen=a}pickup(e,t){e.flying||={t:0,collector:t,from:e.mesh.position.clone()}}grant(e){let t=this.game,n=t.state;if(e.kind===`item`){A_(n,e.id,e.q,1);let r=e.q>0?`${Fp[e.q].name} `:``;t.ui.floatText(e.pos,`+1 ${r}${Ip[e.id].name}`,e.q>0?Fp[e.q].color:`#fff8e8`,!1,e.id),t.audio.play(`pickup`),e.q===2&&t.fx.sparkle(e.pos.clone().setY(e.pos.y+.5),`#e0b0ff`,14)}else if(e.kind===`gift`){let r=e.payload;A_(n,r.itemId,r.q,1),n.coins+=r.coins,t.audio.play(`notify`),t.ui.banner(`${r.from}的回礼：${Fp[r.q].name} ${Ip[r.itemId].name}，还有 ${r.coins} 灵贝`,`gift`,r.note?`字条上写着：「${r.note}」`:``),t.fx.hearts(e.pos.clone().setY(e.pos.y+.6),4)}else if(e.kind===`crate`){let r=e.payload;r.kind===`items`?(r.items.forEach(e=>A_(n,e.id,e.q,e.n)),t.ui.banner(`潮水把昨晚被偷走的食材冲回来了！`,`info`)):r.kind===`building`?(n.furniture[r.type]=(n.furniture[r.type]||0)+1,t.ui.banner(`潮水把被偷走的「${om[r.type].name}」冲回来了`,`info`,`它回到了背包里，可以重新摆上`)):r.kind===`coins`&&(n.coins+=r.n,t.ui.banner(`潮水冲回了 ${r.n} 灵贝`,`info`)),t.audio.play(`pickup`)}t.markDirty()}nearest(e,t=1.9){let n=this.game.waterLevel,r=null,i=t*t;for(let t of this.items){if(t.flying||n>t.base+.12)continue;let a=e.x-t.pos.x,o=e.z-t.pos.z,s=a*a+o*o;s<i&&(i=s,r=t)}return r}update(e,t){let n=this.game,r=n.waterLevel,i=r>(this.prevLevel??r)+1e-6;this.prevLevel=r;for(let a=this.items.length-1;a>=0;a--){let o=this.items[a];if(o.flying){let t=o.flying;t.t+=e/.28;let r=t.collector.pos.clone();r.y+=1.1;let i=t.from.clone().lerp(r,Math.min(1,t.t));i.y+=Math.sin(Math.min(1,t.t)*Math.PI)*.8,o.mesh.position.copy(i),o.mesh.scale.multiplyScalar(.96),t.t>=1&&(n.scene.remove(o.mesh),this.items.splice(a,1),t.collector.stow?t.collector.stow(o):this.grant(o));continue}let s=r>o.base+.12;s&&!i?o.mesh.position.y=o.base:s?(o.washT=(o.washT||0)+e,o.mesh.position.y=r-.1+Math.sin(t*2+o.phase)*.05,o.mesh.position.x*=1+e*.04,o.mesh.position.z*=1+e*.04,o.mesh.scale.multiplyScalar(1-e*.5),o.washT>2.5&&(n.scene.remove(o.mesh),this.items.splice(a,1))):(o.mesh.position.y=o.base+.02+Math.max(0,Math.sin(t*2+o.phase))*.04,o.mesh.userData.beam&&(o.mesh.userData.beam.material.opacity=.3+Math.sin(t*3+o.phase)*.12),o.kind!==`item`&&(o.mesh.rotation.y+=e*.8))}}remaining(){return this.items.filter(e=>!e.flying).length}};function V_(e,t){return{from:e,itemId:Od(Object.keys(Ip).filter(e=>Ip[e].lv<=t&&(Ip[e].kind===`food`||e===`algae`))),q:Math.random()<.55?1:Math.random()<.5?2:0,coins:Math.floor(Dd(2,7)),note:Od([`昨天的饭很好吃。`,`灯很亮，路很好找。`,`下次还要来！`,`谢谢你，守塔人。`,`海底捡到的，送你。`])}}var H_=new z(0,1,0),U_=class{constructor(e){this.game=e,this.objs=[],this.mode=null,this.type=null,this.rot=2,this.ghost=null,this.hover=null,this.plane=new wr(new z(0,1,0),-K.h)}cellCenter(e,t){return new z(K.x0+(e+.5)*K.cell,K.h,K.z0+(t+.5)*K.cell)}edgeCenter(e,t,n){return e===`h`?new z(K.x0+(t+.5)*K.cell,K.h,K.z0+n*K.cell):new z(K.x0+t*K.cell,K.h,K.z0+(n+.5)*K.cell)}isGate(e,t,n){return e===`h`&&n===K.rows&&Math.abs(K.x0+(t+.5)*K.cell-K.cx)<1}rebuild(){for(let e of this.objs)this.game.scene.remove(e.mesh);this.objs=[];for(let e of this.game.state.buildings)this.spawnMesh(e)}spawnMesh(e){let t=w_(e.type);e.e?(t.position.copy(this.edgeCenter(e.e,e.col,e.row)),t.rotation.y=e.e===`v`?Math.PI/2:0):(t.position.copy(this.cellCenter(e.col,e.row)),t.rotation.y=e.rot*Math.PI/2),this.game.scene.add(t);let n={b:e,mesh:t,pop:0};return this.objs.push(n),n}occupied(e,t){return this.objs.find(n=>!n.b.e&&n.b.col===e&&n.b.row===t)}edgeTaken(e,t,n){return this.objs.find(r=>r.b.e===e&&r.b.col===t&&r.b.row===n)}seats(){let e=[];for(let t of this.objs){if(t.b.type!==`table`||t.hidden)continue;let n=t.b.rot*Math.PI/2,r=t.mesh.userData.seatOffset.clone().applyAxisAngle(H_,n).add(t.mesh.position),i=t.mesh.userData.dishOffset.clone().applyAxisAngle(H_,n).add(t.mesh.position);e.push({key:`${t.b.col},${t.b.row}`,obj:t,pos:r,dish:i,table:t.mesh.position.clone()})}return e}stealable(e=new Set){let t=this.objs.filter(t=>!t.hidden&&!t.b.e&&!e.has(t));return t.filter(e=>e.b.type===`table`).length>1?t:t.filter(e=>e.b.type!==`table`)}atmos(){return this.objs.reduce((e,t)=>e+(t.hidden?0:om[t.b.type].atmos),0)}obstacles(){let e=K.cell/2;return this.objs.filter(e=>!e.hidden).map(t=>{let n=t.mesh.position;return t.b.e===`h`?{x:n.x,z:n.z,hw:e,hd:.2,low:!0}:t.b.e===`v`?{x:n.x,z:n.z,hw:.2,hd:e,low:!0}:{x:n.x,z:n.z,r:t.b.type===`table`?.5:.35,low:t.b.type===`table`||t.b.type===`flowerBox`}})}stock(e){return this.game.state.furniture[e]||0}start(e){this.cancelGhost(),e!==`remove`&&!this.stock(e)?this.stop():(this.mode=e===`remove`?`remove`:`place`,this.type=e===`remove`?null:e,this.hover=null,this.mode===`place`&&(this.ghost=w_(e),this.ghost.traverse(e=>{e.userData.isOutline?e.visible=!1:e.isMesh&&(e.material=new Jr({color:`#7dff9a`,transparent:!0,opacity:.45,depthWrite:!1}),e.castShadow=!1)}),this.ghost.visible=!1,this.game.scene.add(this.ghost)),this.game.world.deck.grid.visible=!0)}cancelGhost(){this.ghost&&this.game.scene.remove(this.ghost),this.ghost=null,this.marked=null}stop(){this.cancelGhost(),this.mode=null,this.type=null,this.hover=null,this.game.world.deck.grid.visible=!1}rotate(){this.rot=(this.rot+1)%4}snapEdge(e){let t=(e.x-K.x0)/K.cell,n=(e.z-K.z0)/K.cell;if(t<-.7||t>K.cols+.7||n<-.7||n>K.rows+.7)return null;let r=Math.min(K.cols,Math.max(0,t)),i=Math.min(K.rows,Math.max(0,n)),a=Math.round(i),o=Math.round(r);return Math.abs(i-a)<=Math.abs(r-o)?{e:`h`,col:Math.min(K.cols-1,Math.floor(r)),row:a,d:Math.abs(n-a)}:{e:`v`,col:o,row:Math.min(K.rows-1,Math.floor(i)),d:Math.abs(t-o)}}pointer(e){if(!this.mode)return;let t=new z;if(!e.ray.intersectPlane(this.plane,t))return;let n=Math.floor((t.x-K.x0)/K.cell),r=Math.floor((t.z-K.z0)/K.cell),i=n>=0&&n<K.cols&&r>=0&&r<K.rows,a=this.snapEdge(t);if(this.mode===`place`&&om[this.type].edge){if(this.hover=a,this.ghost.visible=!!a,a){this.ghost.position.copy(this.edgeCenter(a.e,a.col,a.row)),this.ghost.rotation.y=a.e===`v`?Math.PI/2:0;let e=!this.edgeTaken(a.e,a.col,a.row)&&!this.isGate(a.e,a.col,a.row);this.tint(e)}return}if(this.mode===`place`){this.hover=i?{col:n,row:r}:null,this.ghost.visible=i,i&&(this.ghost.position.copy(this.cellCenter(n,r)),this.ghost.rotation.y=this.rot*Math.PI/2,this.tint(!this.occupied(n,r)&&this.stock(this.type)>0));return}let o=a&&a.d<.24?this.edgeTaken(a.e,a.col,a.row):null;!o&&i&&(o=this.occupied(n,r)),!o&&a&&a.d<.45&&(o=this.edgeTaken(a.e,a.col,a.row)),this.hover=o?{obj:o}:null,this.mark(o)}tint(e){this.ghost.traverse(t=>t.isMesh&&!t.userData.isOutline&&t.material.color.set(e?`#7dff9a`:`#ff6a6a`))}mark(e){this.marked!==e&&(this.marked&&this.objs.includes(this.marked)&&(this.marked.mesh.position.y=K.h),this.marked=e||null,e&&(e.mesh.position.y=K.h+.22))}click(){let e=this.game;if(this.mode&&this.hover){if(this.mode===`place`){let t=this.type,n=!!om[t].edge,{col:r,row:i,e:a}=this.hover;if(n){if(this.isGate(a,r,i))return e.ui.toast(`这里是台阶，留着给客人和你进出`);if(this.edgeTaken(a,r,i))return e.ui.toast(`这条边上已经有栏杆了`)}else if(this.occupied(r,i))return e.ui.toast(`这一格已经有东西了`);if(!this.stock(t))return e.audio.play(`error`),this.stop();e.state.furniture[t]--;let o=n?{type:t,e:a,col:r,row:i}:{type:t,col:r,row:i,rot:this.rot};e.state.buildings.push(o);let s=this.spawnMesh(o);s.pop=.001,e.audio.play(`build`),e.fx.puff(s.mesh.position.clone().setY(K.h+.3),`#f4e6c8`,n?6:10,1.6,.6),n&&this.nudgePlayer(s),this.stock(t)||this.stop(),e.markDirty(),e.tutorial.onPlace(t)}else{let t=this.hover.obj;if(!t||!this.objs.includes(t))return;if(!t.b.e&&e.restaurant.seatBusy(`${t.b.col},${t.b.row}`))return e.ui.toast(`有客人正坐在这里`);this.marked=null,this.hover=null,this.removeObj(t),e.state.furniture[t.b.type]=this.stock(t.b.type)+1,e.audio.play(`build`),e.ui.toast(`把${om[t.b.type].name}收回了背包`),this.objs.length||this.stop(),e.markDirty()}}}nudgePlayer(e){let t=this.game.player.pos,n=e.mesh.position,r=K.cell/2;e.b.e===`h`&&Math.abs(t.x-n.x)<r&&Math.abs(t.z-n.z)<.3&&(t.z=n.z+(t.z>=n.z?.34:-.34)),e.b.e===`v`&&Math.abs(t.z-n.z)<r&&Math.abs(t.x-n.x)<.3&&(t.x=n.x+(t.x>=n.x?.34:-.34))}onExpand(e,t){let n=this.game.state;for(let r of n.buildings)r.e===`v`&&r.col===e&&(r.col=K.cols),r.e===`h`&&r.row===t&&(r.row=K.rows);let r=new Set;n.buildings=n.buildings.filter(e=>{if(!e.e)return!0;let t=`${e.e},${e.col},${e.row}`;return r.has(t)||this.isGate(e.e,e.col,e.row)?(n.furniture[e.type]=(n.furniture[e.type]||0)+1,!1):(r.add(t),!0)}),this.rebuild()}removeObj(e){this.game.scene.remove(e.mesh),this.objs=this.objs.filter(t=>t!==e),this.game.state.buildings=this.game.state.buildings.filter(t=>t!==e.b)}update(e,t){for(let n of this.objs){if(n.pop>0){n.pop=Math.min(1,n.pop+e*3);let t=1+Math.sin(n.pop*Math.PI)*.25;n.mesh.scale.setScalar(n.pop<1?Math.min(1,n.pop*1.5)*t:1),n.pop>=1&&(n.pop=0)}let r=n.mesh.userData.swing;r&&(r.rotation.z=Math.sin(t*1.8+n.b.col)*.12)}}},W_=`#3b2a20`,Z=(e,t,n=2.4)=>`<path d="${e}" fill="${t}" stroke-width="${n}"/>`,G_=(e,t=`#fff`,n=.85)=>`<path d="${e}" fill="${t}" stroke="none" opacity="${n}"/>`,Q=(e,t=1.6,n=W_,r=1)=>`<path d="${e}" fill="none" stroke="${n}" stroke-width="${t}" opacity="${r}"/>`,K_=(e,t,n,r,i=2.4)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke-width="${i}"/>`,q_=(e,t,n,r,i,a=2.4)=>`<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}" fill="${i}" stroke-width="${a}"/>`,J_=(e,t,n=1.7,r=W_)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="none"/>`,Y_=(e,t,n,r,i=.4)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="none" opacity="${i}"/>`,X_=(e,t,n,r,i,a,o=2.4)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" fill="${a}" stroke-width="${o}"/>`,Z_=(e,t)=>`<g transform="rotate(${e} 24 24)">${t}</g>`;function Q_(e,t,n,r=`#fff`,i=1.4){let a=n*.3;return Z(`M${e} ${t-n}L${e+a} ${t-a}L${e+n} ${t}L${e+a} ${t+a}L${e} ${t+n}L${e-a} ${t+a}L${e-n} ${t}L${e-a} ${t-a}Z`,r,i)}function $_(e,t,n,r,i){let a=Math.PI*2/i,o=``;for(let s=0;s<i;s++)[[0,n],[.16,r],[.5,r],[.66,n]].forEach(([n,r],i)=>{let c=(s+n)*a-.3;o+=`${s===0&&i===0?`M`:`L`}${(e+Math.cos(c)*r).toFixed(1)} ${(t+Math.sin(c)*r).toFixed(1)}`});return`${o}Z`}function e1(e,t,n,r){let i=``;for(let a=0;a<10;a++){let o=a/10*Math.PI*2-Math.PI/2,s=a%2?r:n;i+=`${a?`L`:`M`}${(e+Math.cos(o)*s).toFixed(1)} ${(t+Math.sin(o)*s).toFixed(1)}`}return`${i}Z`}var t1=`M5 24C10 13 24 11 33 19L42 12C44 20 44 28 42 36L33 29C24 37 10 35 5 24Z`,n1=`M5 22H43C43 34 35 42 24 42C13 42 5 34 5 22Z`,r1=`M24 4C31 14 37 22 37 30C37 38 31 44 24 44C17 44 11 38 11 30C11 22 17 14 24 4Z`,i1={fish:Z(t1,`#8fc3e6`)+G_(`M8 26C14 33 25 34 32 29C24 31 14 30 8 26Z`,`#e4f3fc`)+G_(`M12 18C17 14 24 14 29 17C23 15.5 17 16 12 18Z`,`#fff`,.7)+Q(`M20 17.5C22 22 22 26 20 30.5`)+J_(13,22.5,1.9),kelp:Z(`M17 44C9 35 21 29 14 19C10 13 13 7 18 4C24 10 19 16 23 22C28 30 22 36 24 44Z`,`#5f9a55`)+Z(`M29 44C26 37 34 33 30 25C28 21 30 16 34 14C39 19 34 24 37 29C40 34 35 39 35 44Z`,`#7fb96a`)+Q(`M18 8C15 16 22 24 19 32C18 36 19 40 20 43`,1.4,`#2f6b3a`)+Q(`M33 18C31 24 36 30 33 36C32 39 32 41 32 43`,1.4,`#3f7f45`),clam:Z(`M6 29C6 16 15 8 24 8C33 8 42 16 42 29C42 36 35 40 24 40C13 40 6 36 6 29Z`,`#ecd3ae`)+G_(`M10 28C10 18 17 12 24 12C19 15 14 20 13 30Z`,`#fff3dc`,.8)+Q(`M24 39L24 9M24 39L15 11M24 39L33 11M24 39L8.5 20M24 39L39.5 20`,1.3,`#a9835a`)+Q(`M9 31C16 35 32 35 39 31`,1.6,`#c98f5e`)+Z(`M18 39C19 43.5 29 43.5 30 39Z`,`#c9a37a`),shrimp:Q(`M38 14C41 9 44 8 46 5M38 15C42 13 44 13 47 12`,1.5)+Z(`M35 15L41 13L36 19Z`,`#f08a68`)+Z(`M35 15C28 6 12 9 10 23C9 33 15 40 24 41L31 45L30 39L37 40L32 33C27 35 20 32 21 25C22 19 29 18 35 22Z`,`#f08a68`)+G_(`M14 20C16 13 24 11 30 13C23 13 18 16 16 23Z`,`#ffc2a8`,.9)+Q(`M15 15L22 20M11 23L21 24.5M12 31L21 28M18 37L24 32`,1.4,`#b9503a`)+Q(`M27 23V28M31 22.5V27`,1.6)+J_(31,17,1.7),grape:Q(`M24 10C22 5 26 3 29 5`,2.2,`#3f7f45`)+[[17,16,6],[28,14,6],[36,21,5.5],[13,26,5.5],[24,24,6.5],[33,31,5.5],[19,35,5.5],[27,39,4.5]].map(([e,t,n])=>K_(e,t,n,`#86cf72`,2)+J_(e-n*.35,t-n*.35,n*.26,`#eaffdc`)).join(``),snail:Z(`M9 31C9 19 17 9 28 9C37 9 42 16 41 24C40 31 35 35 28 35L17 41C12 40 9 36 9 31Z`,`#f3bd74`)+G_(`M13 28C13 20 19 13 27 12C20 16 16 21 16 30Z`,`#ffe2b0`,.9)+Q(`M28 35C20 34 17 27 21 21C25 16 33 17 34 23C35 28 29 30 27 26`,1.8,`#b9783a`)+Z(`M10 33C14 43 30 44 38 35C31 39 19 39 10 33Z`,`#fff1d8`)+Q_(37,9,3.4,`#fff7c8`),moonfish:Y_(24,24,22,`#fff6c8`,.6)+Z(t1,`#d6e8ff`)+G_(`M8 26C14 33 25 34 32 29C24 31 14 30 8 26Z`,`#ffffff`,.8)+Z(`M21 17.5A7 7 0 1 0 28.5 27.5A5.6 5.6 0 1 1 21 17.5Z`,`#ffe27a`,1.5)+J_(11.5,23,1.8)+Q_(40,7,3.4),wood:Z_(-22,Z(`M17 17L15 10L21 11L22 17`,`#b08a5e`)+Z(`M10 17H38C42 17 42 31 38 31H10C6 31 6 17 10 17Z`,`#b08a5e`)+G_(`M10 19H34V21.5H9.5Z`,`#d0ab7c`,.9)+q_(38,24,3.6,7,`#e6c898`)+`<ellipse cx="38" cy="24" rx="1.5" ry="3.3" fill="none" stroke="#a9835a" stroke-width="1.2"/>`+Q(`M12 25H27M17 28.5H30`,1.3,`#7e5f3c`)),iron:Z($_(21,23,11.5,16.5,8),`#9aa5b5`)+G_(`M12 18C14 13 19 11 23 11.5C18 13 15 16 14 21Z`,`#d5dde8`,.9)+K_(21,23,5,`#5c6675`)+Y_(29,30,3,`#c98f5e`,.75)+Z(`M33 31L39 31L42 36L39 41L33 41L30 36Z`,`#b38a5a`,2)+J_(36,36,1.6,`#5a3e26`),algae:Y_(24,22,21,`#a8f5df`,.35)+Q(`M24 44C24 36 22 30 24 22M24 32C18 28 14 24 13 17M24 28C30 24 34 20 35 13M24 22C22 16 24 11 24 8`,6.4)+Q(`M24 44C24 36 22 30 24 22M24 32C18 28 14 24 13 17M24 28C30 24 34 20 35 13M24 22C22 16 24 11 24 8`,3.2,`#49b89a`)+[[13,15,4.4],[35,11,4.4],[24,7,4.4],[17.5,27,2.8],[30.5,24,2.8]].map(([e,t,n])=>K_(e,t,n,`#c4fdec`,1.8)+J_(e-n*.3,t-n*.3,n*.3,`#fff`)).join(``),skewer:Z_(-40,X_(1,22.6,46,2.8,1.4,`#e8d2a0`,1.8)+Z(`M9 24C13 15 28 14 34 20.5L40 16C41.5 21 41.5 27 40 32L34 27.5C28 34 13 33 9 24Z`,`#d99a5b`)+G_(`M12 22C16 17 24 16 30 19C24 18 17 19 12 22Z`,`#f6cf9a`,.9)+Q(`M18 18L16 30M24 17L22 31M30 19L28 30`,1.8,`#8a4f22`)+J_(13.5,23,1.5)),soup:Q(`M16 13C14 10 18 8 16 5M24 12C22 9 26 7 24 4M32 13C30 10 34 8 32 5`,1.8,`#b9a58c`)+Z(n1,`#c8402f`)+Q(`M9 30C13 37 35 37 39 30`,1.5,`#ea8a7c`)+q_(24,22,19,6,`#e3e9b8`)+Z(`M13 21C16 18 20 19 21 22C18 24 15 24 13 21Z`,`#5f9a55`,1.4)+Z(`M26 22C26 18.5 34 18.5 34 22C33 24 27 24 26 22Z`,`#ecd3ae`,1.4)+Z(`M18 42H30V44.5H18Z`,`#a8321f`,2),tempura:q_(24,37,20,6.5,`#f3ede0`)+Z(`M24 9L26 3L29 6L32 4L30 10L27 13Z`,`#ef7d5e`,2)+Z(`M13 36C8 28 14 14 24 9C27 8 29 11 27 14C22 20 22 28 23 36Z`,`#f0c460`)+G_(`M14 30C13 22 17 15 22 12C19 17 17 23 17 32Z`,`#ffe6a0`,.9)+Z(`M37 15L39 9L41.5 12L44 10L43 16L40 19Z`,`#ef7d5e`,2)+Z(`M27 37C24 29 30 19 37 15C40 14 41 17 40 19C36 24 36 30 37 37Z`,`#f6d27a`)+J_(19,24,1,`#c98f2e`)+J_(18,30,1,`#c98f2e`)+J_(32,28,1,`#c98f2e`)+J_(33,33,1,`#c98f2e`),bowl:Z(`M8 24C8 13 16 9 24 9C32 9 40 13 40 24Z`,`#fffaf0`)+Z(`M12 19C16 13 23 13 27 17C23 22 16 22 12 19Z`,`#f59a6a`,1.6)+Q(`M16.5 16L18.5 20M20.5 15.5L22.5 19.5`,1.2,`#fff1e0`)+K_(31,15,3.2,`#86cf72`,1.6)+K_(35,19.5,3.2,`#86cf72`,1.6)+K_(30,20.5,3.2,`#86cf72`,1.6)+Z(`M5 23H43C43 35 35 43 24 43C13 43 5 35 5 23Z`,`#5b7fb5`)+Q(`M10 31C13 28 16 34 19 31C22 28 25 34 28 31C31 28 34 34 37 31`,1.5,`#dbe7f7`),snailyaki:Z(`M12 45C9 40 13 38 14 34C17 37 18 40 17 45Z`,`#f7a03c`,1.8)+Z(`M22 45C19 39 24 37 24 32C28 36 29 40 27 45Z`,`#f7b548`,1.8)+Z(`M32 45C30 41 33 39 34 35C37 38 38 41 36 45Z`,`#f7a03c`,1.8)+Z(`M8 27C8 16 16 7 27 7C36 7 41 13 40 21C39 28 34 32 27 32L15 36C11 35 8 32 8 27Z`,`#ee9c52`)+G_(`M12 25C12 17 18 11 26 10C19 14 15 19 15 27Z`,`#ffc98a`,.9)+Q(`M27 32C20 31 17 24 21 19C25 14 32 16 33 21C34 25 29 27 27 24`,1.7,`#a85a24`)+Z(`M10 29C15 37 28 38 36 31C29 34 18 34 10 29Z`,`#fff1c8`,1.8)+Q_(41,5.5,3,`#fff7c8`),chazuke:Z(`M36 3.5A6.5 6.5 0 1 0 43.5 12.5A5.2 5.2 0 1 1 36 3.5Z`,`#ffe27a`,1.6)+Q(`M14 13C12 10 16 8 14 5M22 12C20 9 24 7 22 4`,1.8,`#b9a58c`)+Z(n1,`#a9d3c2`)+Q(`M9 30C13 37 35 37 39 30`,1.5,`#dff3ea`)+q_(24,22,19,6,`#e6efc8`)+Z(`M15 22C16 16.5 32 16.5 33 22C30 24.5 18 24.5 15 22Z`,`#fffdf5`,1.4)+Z(`M19 19.5C21 17 26 17 28 19.5C26 21.5 21 21.5 19 19.5Z`,`#cfe2ff`,1.2)+Q(`M23.5 16L24.8 18.6`,2.4,`#2f4a3a`)+Z(`M18 42H30V44.5H18Z`,`#7fb3a0`,2),tr_bell:Q(`M40 13C43.5 18 43.5 25 41 30M8 13C4.5 18 4.5 25 7 30`,1.6,`#c9a15a`)+K_(24,7,3,`none`,2.2)+Z(`M24 9C16 10 13 17 13 26L9 34H39L35 26C35 17 32 10 24 9Z`,`#f2c14e`)+G_(`M17 27C17 20 19 15 23 12.5C20.5 17 20 22 20 30Z`,`#fff0b8`,.9)+K_(24,38.5,3.8,`#d9972b`,2.2)+Q_(37,6,3),tr_pearl:Z(`M6 32C10 43 38 43 42 32C35 37 13 37 6 32Z`,`#ecd3ae`)+Y_(24,22,19,`#e2ccff`,.4)+K_(24,22,13.5,`#f1e7ff`)+Q(`M16 24C17 17 25 14 30 18C34 22 30 28 25 27C22 26 22 22 25 21`,1.6,`#b89be0`)+J_(19,16,2.8,`#fff`)+Q_(41,9,3)+Q_(7,12,2.2),tr_mirage:Q(`M30 11C28 6 34 3 37 7C39 10 35 12 34 9M39 15C42 12 46 15 44 18`,1.7,`#7fc0e0`)+Z(`M5 30C5 19 14 12 25 13C36 14 43 22 41 30C39 38 30 42 21 41C12 40 5 37 5 30Z`,`#f6b6c8`)+G_(`M9 27C10 21 15 17 21 16C16 19 13 23 12 29Z`,`#ffe3ec`,.9)+Q(`M41 30C33 28 30 22 32 15M41 30C30 31 22 26 22 14M41 30C28 34 15 30 13 17M41 30C28 38 12 36 7 25`,1.4,`#c9788f`),tr_conch:Y_(24,25,21,`#9fe8e0`,.38)+Z(`M7 29C5 18 13 7 26 7C37 7 43 15 41 24C39.5 31 33 34 28 33L17 44C12 42 8 36 7 29Z`,`#f8cfb8`)+G_(`M10.5 27C10.5 19 15 13 21 11C16.5 16 14.5 22 15 30Z`,`#fff`,.75)+Q(`M26 7C21.5 14 22 23 28 33M34 9.5C29.5 15 29.5 24 33.5 31M17 10.5C14.5 18 16 28 21 36`,1.4,`#cf8f70`)+Q(`M3 15C5 13 5 10 3 8M44 34C46 36 46 39 44 41`,1.6,`#7fc0e0`)+Q_(41,8,3.2),whaleScale:Y_(24,24,22,`#bfe9f2`,.4)+Z(`M24 4C36 9 41 24 35 36C31 43 17 43 13 36C7 24 12 9 24 4Z`,`#bfe9f2`)+G_(`M17 12C13 20 13 28 16 34C15 26 17 18 22 10Z`,`#fff`,.85)+Q(`M15 30C20 34 28 34 33 30M14 23C20 28 28 28 34 23M17 16C21 20 27 20 31 16`,1.5,`#6fb3c9`)+Q_(39,8,3.2),dragonTear:Y_(24,26,21,`#7fe0c0`,.4)+Z(r1,`#7fe0c0`)+G_(`M17 30C17 25 20 20 23 15C21 22 20.5 27 21 34C19 34 17 32 17 30Z`,`#e6fff6`,.9)+Q(`M31 31C31 35 28 38.5 24 38.5`,1.6,`#3f9f84`)+Q_(39,10,3.2),tool_robot:Q(`M24 10V5`,2.2)+K_(24,4.5,2.4,`#e9813f`,1.8)+X_(14,30,20,10,3,`#d8dde3`)+X_(8,38.5,32,6.5,3.2,`#3d4250`)+X_(7,10,34,19.5,6,`#eef0ea`)+X_(11,14.5,26,10.5,4.5,`#1f2a38`,1.8)+J_(18,19.7,2.6,`#7af0ff`)+J_(30,19.7,2.6,`#7af0ff`),tool_chef:X_(14,36,20,8.5,3,`#d2452f`)+X_(8,19,32,19,6,`#eef0ea`)+X_(12,23.5,24,10,4.5,`#1f2a38`,1.8)+J_(18.5,28.5,2.5,`#7af0ff`)+J_(29.5,28.5,2.5,`#7af0ff`)+Z(`M14.5 20V15C8.5 14 8 6.5 13.5 5.5C15.5 1.5 22.5 1 24.5 4C27 1 33 2 34.5 6C40.5 7 39.5 14 33.5 15V20Z`,`#fffaf2`)+Q(`M20 15V11M28 15V11`,1.3,`#cdbfa8`),tool_pot:X_(4.5,24,6,4.5,1.5,`#8a5a36`,2)+X_(37.5,24,6,4.5,1.5,`#8a5a36`,2)+Z(`M9 22H39V32C39 38 34 42 24 42C14 42 9 38 9 32Z`,`#d0914a`)+G_(`M12 25V32C12 35 14 38 17 39.5C15 36 15 30 15 25Z`,`#f0c08a`,.9)+Z(`M7 22C9 13 39 13 41 22Z`,`#e0a860`)+K_(24,12,3,`#8a5a36`,2)+Q_(39,7,3),tool_net:Q(`M28 28L43 43`,6.4)+Q(`M28 28L43 43`,3,`#a5754a`)+K_(19,19,14,`#eaf4f7`,0)+`<g style="clip-path:circle(13.5px at 19px 19px)">`+Q(`M3 9L33 30M1 17L28 36M9 2L36 21M10 31L30 5M3 22L22 1M17 36L36 12`,1.1,`#7a9aa8`)+`</g><circle cx="19" cy="19" r="14" fill="none" stroke="${W_}" stroke-width="4.6"/><circle cx="19" cy="19" r="14" fill="none" stroke="#c9a15a" stroke-width="1.8"/>`,tool_bell:Q(`M40 17C43 21 43 27 41 31M8 17C5 21 5 27 7 31`,1.6,`#7fc0e0`)+X_(21,3.5,6,11,2,`#8a5a36`,2)+Z(`M24 13C17 14 14 20 14 27L11 33H37L34 27C34 20 31 14 24 13Z`,`#e8c06a`)+X_(20,19.5,8,10.5,1,`#fff8e8`,1.4)+Q(`M24 21.5V28M22 24H26`,1.2,`#c8402f`)+K_(24,36,3,`#c98f2e`,2)+Q(`M24 39V45`,2.6,`#c8402f`),table:X_(9,21,4,10.5,1,`#5b3a24`,2)+X_(35,21,4,10.5,1,`#5b3a24`,2)+Z(`M19 11H29C29 15 26 16.5 24 16.5C22 16.5 19 15 19 11Z`,`#f3ede0`,1.6)+Z(`M7 15H41L44 22H4Z`,`#a5754a`)+Q(`M9.5 17.5H38.5`,1.2,`#cfa276`)+Z(`M13 35C13 32 35 32 35 35V40C35 43.5 13 43.5 13 40Z`,`#c8402f`)+Q(`M17 38H31`,1.3,`#ea8a7c`),lanternPost:X_(8,42,12,3.5,1,W_,0)+X_(12,6,4,37,1,`#5b3a24`,2)+X_(12,8,22,3.5,1,`#5b3a24`,2)+Q(`M30 11.5V14`,1.6)+Y_(30,26,15,`#ffb37a`,.35)+Z(`M30 15C37 15 40 21 40 26C40 31 37 37 30 37C23 37 20 31 20 26C20 21 23 15 30 15Z`,`#e8553a`)+Q(`M21 22H39M20.5 28H39.5M23 33.5H37`,1.2,`#a8301f`)+G_(`M25 19C23.5 22 23.5 27 24.5 30C25.5 26 25.5 22 27 18.5Z`,`#ffd0a0`,.85)+X_(26,13.5,8,3,1,`#2a1c14`,1.6)+X_(26,35.5,8,3,1,`#2a1c14`,1.6)+Q(`M30 39V43.5`,2.2,`#e8c06a`),stoneLantern:X_(12,40,24,5,1.5,`#9a958c`)+X_(20,30,8,10,1,`#aaa59b`)+X_(13,26,22,4.5,1.5,`#9a958c`)+X_(16,14,16,12,1.5,`#b5b0a6`)+Y_(24,20.5,8,`#ffd77a`,.5)+X_(20,17,8,7,1,`#ffd77a`,1.5)+Z(`M8 15C14 13 20 9 24 4.5C28 9 34 13 40 15Z`,`#8a857c`)+K_(24,4.5,2,`#9a958c`,1.8),pine:Z(`M13 35H35L32 44.5H16Z`,`#4a6a8a`)+X_(11,31.5,26,4.5,1.5,`#5b7fa5`)+Q(`M24 31.5C24 26 20 24 22 19`,5.6)+Q(`M24 31.5C24 26 20 24 22 19`,2.8,`#7a5538`)+Z(`M8 20C8 15 14 13 18 15C19 10 28 9 30 13C36 11 41 15 40 20C40 23 36 24 33 23H13C10 23 8 22 8 20Z`,`#4c8a52`)+Z(`M22 12.5C22 7 30 5 33 9C37 8 40 11 39 14C36 15.5 26 15.5 22 12.5Z`,`#6fa653`)+G_(`M12 19C12 17 15 16 18 17C15 17.5 13.5 18.5 13 20.5Z`,`#8fc87a`,.9),chime:Q(`M24 2.5V9`,1.8)+Q(`M38 30C41 29 43 31 42 33M6 34C9 33 11 35 10 37`,1.5,`#7fc0e0`)+Z(`M12 22C12 13 17 8 24 8C31 8 36 13 36 22C36 24.5 12 24.5 12 22Z`,`#cfeaff`)+G_(`M16 19.5C16 14 19 11 23 10C19.5 13 19 16 19 20.5Z`,`#fff`,.9)+J_(22,17,1.7,`#f08a8a`)+J_(29,15,1.7,`#f08a8a`)+J_(27,20,1.4,`#7fc0e0`)+Q(`M24 23.5V30`,1.4)+X_(20,30,8,14,1,`#f8c4d2`,2)+Q(`M24 33V41`,1.2,`#c9788f`),fence:X_(6,10,6,34,1.2,`#d4452f`)+X_(36,10,6,34,1.2,`#d4452f`)+Z(`M5 10L9 4L13 10Z`,`#e8c06a`,1.8)+Z(`M35 10L39 4L43 10Z`,`#e8c06a`,1.8)+X_(3,15,42,5.5,1.5,`#e8553a`)+X_(12,25,24,3.6,1,`#d4452f`,2)+Q(`M17 28.6V38M22 28.6V38M27 28.6V38M32 28.6V38`,3,W_)+Q(`M17 28.6V38M22 28.6V38M27 28.6V38M32 28.6V38`,1.4,`#e8553a`)+X_(12,38,24,3.6,1,`#5b3a24`,2)+G_(`M6 16.5H40V18H6Z`,`#ffb09a`,.8),flowerBox:Q(`M13 30C13 24 12 21 11 18M24 30C24 24 24 20 24 15M35 30C35 24 36 21 37 18M18.5 30V24M29.5 30V24`,1.8,`#3f7f45`)+[[11,15,`#5ea6ff`],[24,11.5,`#ff8fbc`],[37,15,`#ffd84a`],[18.5,21.5,`#ffffff`],[29.5,21.5,`#5ea6ff`]].map(([e,t,n])=>[0,72,144,216,288].map(r=>`<circle cx="${(e+Math.cos(r*Math.PI/180)*3.3).toFixed(1)}" cy="${(t+Math.sin(r*Math.PI/180)*3.3).toFixed(1)}" r="2.9" fill="${n}" stroke-width="1.3"/>`).join(``)+J_(e,t,1.9,`#ffb63d`)).join(``)+Z(`M5 29H43L40 43H8Z`,`#b08a5e`)+X_(3,27,42,5,1.5,`#7a5534`,2.2)+Q(`M12 36H36`,1.3,`#7e5f3c`)+G_(`M9 33.5H22V35H9.4Z`,`#d0ab7c`,.8),andon:Y_(24,24,19,`#ffcf7a`,.45)+Q(`M15 38L12 45M33 38L36 45`,3.2)+`<path d="M18 10C18 3 30 3 30 10" fill="none" stroke="${W_}" stroke-width="2.4"/>`+X_(10,9.5,28,4.5,1.2,`#4a2f1e`,2)+X_(13,14,22,23,1,`#fff0c4`)+Q(`M24 14V37M13 25.5H35`,1.5,`#4a2f1e`)+Z(`M24 20C26.5 23.5 27.5 25 27.5 27.5C27.5 30 26 31.5 24 31.5C22 31.5 20.5 30 20.5 27.5C20.5 25 21.5 23.5 24 20Z`,`#f7a93c`,1.4)+X_(10,36.5,28,4,1.2,`#4a2f1e`,2),sakuraPot:Z(`M13 35H35L32 44.5H16Z`,`#f6f1e6`)+X_(11,31.5,26,4.5,1.5,`#5b7fa5`)+Q(`M15.5 40H32.5`,1.4,`#5b7fa5`)+Q(`M24 31.5C24 26 21 23 23 17M23.5 24C28 22 31 19 33 15`,5)+Q(`M24 31.5C24 26 21 23 23 17M23.5 24C28 22 31 19 33 15`,2.4,`#7a5538`)+K_(15,16,8,`#ff9fc0`,2)+K_(26,10,8.5,`#ffb9d2`,2)+K_(36,15,6.5,`#ff9fc0`,2)+K_(20,22,5,`#ffd3e2`,1.8)+J_(13,14,1.2,`#fff`)+J_(24,7.5,1.3,`#fff`)+J_(29,12,1.1,`#fff`)+J_(37,14,1.1,`#fff`)+J_(18,19,1,`#d4452f`)+J_(27,12.5,1,`#d4452f`)+J_(7,30,1.6,`#ffb9d2`)+J_(41,26,1.4,`#ffb9d2`),kamado:X_(33,4,6.5,15,1.5,`#a6a39a`,2)+Z(`M10 18C10 10.5 28 10.5 28 18Z`,`#4a4a52`)+X_(16,7,6,3.6,1.6,`#8a5a36`,1.8)+X_(5,21,38,23,6,`#e6d3b2`)+G_(`M8.5 27C8.5 25 10 24 12 24V40C10 40 8.5 39 8.5 37Z`,`#fff6e2`,.8)+X_(3,16.5,42,6.5,2.5,`#5b3a24`)+Z(`M16 44V35C16 29.5 32 29.5 32 35V44Z`,`#3b2a20`,2)+Z(`M24 43C19.5 43 19 38.5 22 35.5C22.5 37.5 23.5 37.5 24 34.5C27 36.5 29 39.5 28 41.5C27.4 42.7 25.8 43 24 43Z`,`#ff9a3a`,1.3),expand:Y_(24,24,21,`#8ff0e0`,.3)+Z(`M5 26L22 17L33 23L16 32Z`,`#b98252`)+Q(`M10.6 23L27.6 32M16.3 20L33.3 29`,1.1,`#7e5f3c`)+Z(`M16 32L33 23L43 28.5L26 38Z`,`#e6c898`,2)+Q(`M21.5 35L38.5 26`,1.1,`#b08a5e`)+Z(`M5 26L16 32L26 38V42L5 30Z`,`#7a5534`,2)+Z(`M26 38L43 28.5V32.5L26 42Z`,`#5b3a24`,2)+Z(`M22 17L24 5L33 9L28 12L33 23Z`,`#3c7564`,2)+Q(`M35 12L43 8M43 8H38M43 8V13`,2.6,`#49b89a`)+Q_(10,11,4,`#fff`),axe:Z_(-35,X_(21.5,9,5,36,2,`#b08a5e`,2.2)+Z(`M26 8H31C39 9 42 16 41 24C36 21 31 21 26 23Z`,`#c2cad6`)+G_(`M35 12C38 14 39.5 18 39.5 21C37 19 34 18.5 31.5 19Z`,`#ffffff`,.8)+X_(19,8,10,15,1.5,`#7b8698`,2))+Q_(9,13,3.6,`#fff3a8`),coin:Z(`M24 5C33 5 38 14 38 24C38 34 33 43 24 43C15 43 10 34 10 24C10 14 15 5 24 5Z`,`#f6d77a`)+G_(`M14.5 23C14.5 15 17.5 10 21.5 8.5C18.5 12.5 17.5 18 17.5 29Z`,`#fff3c0`,.9)+Z(`M24 10C26 16 26 32 24 38C22 32 22 16 24 10Z`,`#c98f2e`,1.5)+Q(`M19.6 15L22 16M19 20L21.6 20.5M19 25H21.6M19.6 30L22 29.5M28.4 15L26 16M29 20L26.4 20.5M29 25H26.4M28.4 30L26 29.5`,1.2,`#a9781e`),oil:Z(r1,`#f7a93c`)+Z(`M24 20C28 26 30 29 30 33C30 37 27.5 40 24 40C20.5 40 18 37 18 33C18 29 20 26 24 20Z`,`#ffe08a`,1.5)+G_(`M15.5 30C15.5 25 18 20.5 21 16C19.5 22 19 26 19.5 32Z`,`#ffd27a`,.9),lighthouse:G_(`M24 12.5L1 5V20Z`,`#ffe08a`,.75)+G_(`M24 12.5L47 5V20Z`,`#ffe08a`,.75)+Z(`M17.5 19H30.5L34 43H14Z`,`#f8f2e6`)+Z(`M16.6 26H31.4L32.4 32H15.6Z`,`#d4452f`,1.6)+Z(`M15.1 37H32.9L33.6 43H14.4Z`,`#d4452f`,1.6)+Z(`M21.5 43V39C21.5 36 26.5 36 26.5 39V43Z`,`#6b4630`,1.5)+X_(19,9,10,7.5,1,`#ffe9a8`)+X_(15,16,18,3.4,1,`#3b3a42`,1.8)+Z(`M17 9.5L24 2.5L31 9.5Z`,`#cc3f2c`)+X_(10,43,28,3.5,1,`#a39d92`,2),atmos:[0,72,144,216,288].map(e=>`<g transform="rotate(${e} 24 24)">${Z(`M24 24C18 18 18 10 22 5L24 8L26 5C30 10 30 18 24 24Z`,`#f9b8cc`,2)}</g>`).join(``)+K_(24,24,3.6,`#ffd77a`,1.8),seat:Z(`M9 30C9 26 39 26 39 30V36C39 41 9 41 9 36Z`,`#c8402f`)+Q(`M14 33.5H34`,1.4,`#ea8a7c`)+Z(`M19 14C19 9 29 9 29 14C29 19 19 19 19 14Z`,`#fff8e8`)+J_(22,13.5,1.2)+J_(26,13.5,1.2)+Z(`M14 28C14 22 34 22 34 28Z`,`#8fc3e6`),time:K_(24,24,17,`#fff8e8`)+Q(`M24 13.5V24L31 28.5`,2.6)+J_(24,24,2),lock:Q(`M17 22V16C17 7.5 31 7.5 31 16V22`,3.4)+X_(12,21,24,20,4,`#d9c8ac`)+J_(24,29.5,2.6)+Q(`M24 30V35`,2.4),barrel:Z(`M12 7H36C40.5 16 40.5 32 36 41H12C7.5 32 7.5 16 12 7Z`,`#b98a5a`)+G_(`M13 10C10.5 18 10.5 30 13 38C12.5 30 12.5 18 15 10Z`,`#d9b07c`,.9)+Q(`M9.6 15H38.4M9.6 33H38.4`,2.2,`#4a3a34`)+Z(`M24 17C27 21 29 23.5 29 26.5C29 29.5 27 31.5 24 31.5C21 31.5 19 29.5 19 26.5C19 23.5 21 21 24 17Z`,`#f7a93c`,1.5),q1:Z(e1(24,25,19,8.5),`#f2c14e`)+G_(e1(21,21,7,3.2),`#fff3c0`,.8),q2:Z(`M24 3L39 18L24 45L9 18Z`,`#d08cff`)+G_(`M24 7L14 18H21Z`,`#f0dcff`,.9)+Q(`M9 18H39M18 18L24 44M30 18L24 44M18 18L24 4L30 18`,1.3,`#8a4fc0`),check:K_(24,24,18,`#6fc27a`)+Q(`M15 24.5L21.5 31L33.5 18`,4.2,`#fff`),arrow:Q(`M8 24H38M28 13L39 24L28 35`,4.4),raider:Y_(24,27,22,`#ff8a5a`,.3)+Q(`M9 33L3 38M10 37L5 43M39 33L45 38M38 37L43 43`,2.6)+Z(`M8 20C3 19 1 13 4 8C6 11 9 11 11 9C12 13 12 17 8 20Z`,`#e8795a`,2)+Z(`M40 20C45 19 47 13 44 8C42 11 39 11 37 9C36 13 36 17 40 20Z`,`#e8795a`,2)+Q(`M18 20V14M30 20V14`,2.6)+Z(`M6 29C6 21 14 17 24 17C34 17 42 21 42 29C42 36 34 41 24 41C14 41 6 36 6 29Z`,`#c8402f`)+G_(`M10 28C10 23 15 20 21 19.5C16 22 13.5 25 13.5 30Z`,`#f08a68`,.9)+Z(`M16 9L24 15L32 9C31 14 28 17 24 17C20 17 17 14 16 9Z`,`#f2c14e`,1.8)+K_(18,13,3.6,`#ffe066`,1.8)+K_(30,13,3.6,`#ffe066`,1.8)+J_(18.5,13.5,1.4)+J_(29.5,13.5,1.4)+Q(`M13.5 9L21 12M34.5 9L27 12`,2.2)+Q(`M18 32C21 29.5 27 29.5 30 32`,2),lantern:Y_(24,28,20,`#ffcf7a`,.45)+`<path d="M17 14C17 5 31 5 31 14" fill="none" stroke="${W_}" stroke-width="2.6"/>`+Z(`M14 14H34L31 18H17Z`,`#3a3038`)+X_(16,18,16,19,3,`#ffe6a8`)+Z(`M24 22C27 26 28 28 28 30.5C28 33 26.3 34.5 24 34.5C21.7 34.5 20 33 20 30.5C20 28 21 26 24 22Z`,`#f7a93c`,1.5)+X_(13,37,22,5,1.5,`#3a3038`),sleep:Z(`M27 8A16 16 0 1 0 40 31A13 13 0 1 1 27 8Z`,`#ffe9a8`)+Q(`M30 9H37L30 17H37M39 19H44L39 25H44`,2,`#7a8fd0`),tide_neap:G_(`M4 33C8 28 13 28 17 33C21 28 26 28 30 33C34 28 39 28 44 33V44H4Z`,`#bfe6ee`,1)+Z(`M4 30C8 25 13 25 17 30C21 25 26 25 30 30C34 25 39 25 44 30V44H4Z`,`#7cc8d8`)+Q(`M9 37C12 34.5 15 34.5 18 37M26 39C29 36.5 32 36.5 35 39`,1.6,`#e6f7fa`),tide_spring:K_(37,10,6.5,`#fff3c0`,1.8)+Z(`M3 34C5 19 15 10 27 12C35 13.5 39 21 35 26C32 29.5 27 27.5 28 23.5C21 23.5 19 31 25 35C33 40 41 36 45 30V45H3Z`,`#3fa6c4`)+Q(`M27 12C35 13.5 39 21 35 26C32 29.5 27 27.5 28 23.5`,2.4,`#ffffff`)+Q(`M9 39C12 36.5 15 36.5 18 39M27 41C30 38.5 33 38.5 36 41`,1.6,`#d6f1f8`)+J_(40,24,1.4,`#fff`)+J_(43,20,1.1,`#fff`)+J_(14,15,1.2,`#fff`),ph_morning:Q(`M24 6V10M9 14L12 17M39 14L36 17M3 28H7M41 28H45`,2.2,`#f0a040`)+Z(`M11 30A13 13 0 0 1 37 30Z`,`#ffc46a`)+Q(`M3 30H45`,2.6)+Q(`M8 36C12 33.5 16 33.5 20 36M26 40C30 37.5 34 37.5 38 40`,2,`#7cc8d8`),ph_day:Q(`M24 3V8M24 40V45M3 24H8M40 24H45M9 9L12.5 12.5M35.5 35.5L39 39M39 9L35.5 12.5M12.5 35.5L9 39`,2.4,`#f0a040`)+K_(24,24,10,`#ffd45a`)+G_(`M17 23C17 19 20 16.5 23 16C20 18 19 20.5 19 24Z`,`#fff3c0`,.9),ph_dusk:Z(`M9 30A15 15 0 0 1 39 30Z`,`#f08a5c`)+G_(`M13 29C14 23 18 19 23 18C19 21 17 24.5 16.5 29Z`,`#ffc49a`,.9)+Q(`M3 30H45`,2.6)+Q(`M6 36H20M24 36H42M12 41H30`,2.2,`#f0a878`),ph_night:Z(`M28 6A17 17 0 1 0 42 31A14 14 0 1 1 28 6Z`,`#ffe9a8`)+Q_(36,12,4,`#fff`)+Q_(42,22,2.4,`#fff`),unknown:K_(24,24,16,`#e8dcc4`)+Q(`M19 19C19 13 29 13 29 19C29 23 24 23 24 28`,3)+J_(24,34,2),copper:Z(`M11 20H33L39 26V34H5V26Z`,`#e89a5a`)+Z(`M11 20H33L30 15H14Z`,`#f6bf8a`,2)+G_(`M8.5 27.5H35V29.5H8.5Z`,`#ffd9b0`,.8)+Z(`M22 34H44V41H16V37Z`,`#d98548`,2)+G_(`M20 37H41V38.6H19.4Z`,`#ffcfa0`,.7)+Q_(38,12,4,`#fff7c8`),stone:Z(`M6 30L10 17L22 12L30 18L28 34L10 37Z`,`#c9c4b8`)+G_(`M11 19L21 15L20 20L12 24Z`,`#eeeae0`,.9)+Z(`M26 28L33 22L42 26L43 37L30 40Z`,`#aaa598`,2.2)+Q(`M15 27L22 24M33 30L38 29`,1.4,`#8a8578`),favor:Y_(24,25,21,`#ff9ab0`,.3)+Z(`M24 41C12 32 6 25 6 17C6 10 11 6 16 6C20 6 23 8 24 11C25 8 28 6 32 6C37 6 42 10 42 17C42 25 36 32 24 41Z`,`#ff7d98`)+G_(`M11 17C11 12 14 10 17 10C14 12.5 13.5 16 14 20Z`,`#ffd0da`,.95),letter:Z_(-6,X_(6,12,36,25,2.5,`#fff6e0`)+Q(`M7 14L24 27L41 14`,2.2)+K_(24,29,4.6,`#d4452f`,1.8)+J_(24,29,1.4,`#ffd0c0`)),chest:Z(`M7 22C7 12 41 12 41 22V24H7Z`,`#b98a5a`)+X_(7,23,34,18,2,`#a5754a`)+Q(`M15 14.5V41M33 14.5V41`,2.4,`#4a3a34`)+G_(`M10 20C11 16 16 15 22 14.6C17 16.5 14 18.5 13 22Z`,`#e0b888`,.8)+X_(20,21,8,9,2,`#e0b04a`,2)+J_(24,26,1.6),hall:Z(`M3 22C12 20 17 12 24 6C31 12 36 20 45 22L42 25H6Z`,`#3c7564`)+X_(9,25,30,16,1,`#f1e6d0`)+X_(18,28,12,13,1,`#5a3020`,2)+Z(`M18 28H30V33.5H18Z`,`#2e3f6e`,1.6)+Q(`M22 28V33.5M26 28V33.5`,1.2,`#f4ead5`)+X_(3,41,42,4,1,`#a5754a`,2)+Y_(13,31,3.4,`#ffb347`,.9)+Y_(35,31,3.4,`#ffb347`,.9),hammer:Z_(38,X_(21.5,14,5,30,2,`#b08a5e`,2.2)+Z(`M12 6H33C36 6 38 9 38 12V16H12Z`,`#9aa5b5`)+G_(`M14 8.5H31V10.5H14Z`,`#dfe6ee`,.8))+Q_(9,34,4.5,`#fff3a8`)+Q_(40,38,3,`#fff3a8`),magic:Y_(24,24,21,`#8ff0e0`,.35)+Q_(24,22,15,`#c4fdec`,2)+Q_(39,10,5,`#fff`)+Q_(10,37,4,`#fff`)+J_(24,22,2.4,`#49b89a`),hand:Z(`M15 26V13C15 9 21 9 21 13V22V8C21 4 27 4 27 8V22V11C27 7 33 7 33 11V25V18C33 14 38.5 14 38.5 18V31C38.5 39 33 44 25 44C19 44 15 41 12 36L7 27C5 23 10 20 13 24Z`,`#ffe2c4`),spirit:Y_(24,26,22,`#ffb347`,.28)+Z(`M19 9C17 5 21 3.5 20 1C25 3 26 6 24 9C27 7.5 29 5 28 2.5C32 5 32 9 29 11Z`,`#ffb347`,1.8)+Z(`M9 16C9 11 39 11 39 16V34C39 41 33 44 24 44C15 44 9 41 9 34Z`,`#d9603f`)+G_(`M12.5 31C12 24 12.5 18 14 15.5C16 14.5 18 14.2 20 14C16.5 17 15.5 23 15.5 33Z`,`#f39a78`,.9)+X_(6,12.5,36,5.5,2.5,`#4a3a38`,2.2)+Z(`M16 31H32C32 37 29 40 24 40C19 40 16 37 16 31Z`,`#3a2420`,2)+G_(`M19 36C20 33.5 22 34 24 36C26 33.5 28 34 29 36C28 38.5 26.5 39 24 39C21.5 39 20 38.5 19 36Z`,`#ffb347`,1)+K_(17,24.5,3.1,`#fff8e8`,1.8)+K_(31,24.5,3.1,`#fff8e8`,1.8)+J_(17.6,25,1.5)+J_(31.6,25,1.5)+Y_(12.5,29,2.3,`#ffb0a0`,.9)+Y_(35.5,29,2.3,`#ffb0a0`,.9)},a1={};function o1(e){return a1[e]||(a1[e]=`<svg class="ico" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${W_}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${i1[e]||i1.unknown}</g></svg>`),a1[e]}function $(e,t=``){return`<i class="ic ${t}">${o1(e)}</i>`}function s1(e,t){let n=e===1,r=n?`#cfc8b8`:`#f8f2e6`,i=n?`#b9b09e`:`#d4452f`,a=e>=3?`#3c8f7a`:n?`#8a6a4e`:`#d4452f`,o=[0,.74,.88,1][e]||1,s=t?1:.25,c=`<path d="M60 34L-10 12V60Z" fill="#ffe08a" opacity="${.55*s}" stroke="none"/><path d="M60 34L130 12V60Z" fill="#ffe08a" opacity="${.55*s}" stroke="none"/>`,l=n?Q(`M48 92L52 100L49 108M70 132L66 140L70 147M56 160L59 168`,1.4,`#8a7f70`)+G_(`M44 150C47 146 52 147 53 152C50 156 45 155 44 150Z`,`#a8a08e`,.7)+G_(`M66 84C69 81 73 83 73 87C70 90 67 89 66 84Z`,`#a8a08e`,.7):``,u=e>=3?Q(`M46.7 82H73.3M45.3 102H74.7M44 122H76M42.7 142H77.3M41.3 162H78.7`,2.6,`#e0b04a`)+Z(`M34 100C44 96 52 96 60 96C68 96 76 96 86 100L82 106H38Z`,`#3c8f7a`,2)+Z(`M30 142C42 137 52 137 60 137C68 137 78 137 90 142L86 148H34Z`,`#3c8f7a`,2)+[34,86].map(e=>Z(`M${e-4} 62V84L${e} 80L${e+4} 84V62Z`,`#d4452f`,1.6)).join(``)+K_(60,3,3.4,`#e0b04a`,1.8)+Q_(96,20,5,`#fff7c8`)+Q_(22,26,4,`#fff7c8`)+Q_(100,70,3,`#fff7c8`):``,d=e>=2?G_(`M51 66C49 100 46 140 44 176L50 176C52 140 54 100 55 66Z`,`#ffffff`,.5):``;return`<svg class="lh-art" viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${W_}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    ${Z(`M28 184C40 176 80 176 92 184V194H28Z`,`#8cbc62`)}
    <g transform="translate(60 188) scale(${o}) translate(-60 -188)">
    <circle cx="60" cy="34" r="30" fill="#ffd27a" opacity="${.4*s}" stroke="none"/>
    ${c}
    ${Z(`M36 178H84V188H36Z`,`#a39d92`)}
    ${Z(`M48 62H72L80 178H40Z`,r)}
    ${Z(`M46.7 82H73.3L74.7 102H45.3Z`,i,1.8)}
    ${Z(`M44 122H76L77.3 142H42.7Z`,i,1.8)}
    ${Z(`M41.3 162H78.7L80 178H40Z`,i,1.8)}
    ${d}${l}
    ${Z(`M54 178V166C54 158 66 158 66 166V178Z`,`#6b4630`,2)}
    ${J_(63,170,1.4,`#e0b04a`)}
    ${Z(`M56 108H64V118H56Z`,t?`#ffd77a`:`#46557e`,1.8)}
    ${Z(`M56 146H64V156H56Z`,t?`#ffd77a`:`#46557e`,1.8)}
    ${Z(`M40 54H80V62H40Z`,`#3b3a42`)}
    ${Q(`M42 54V46M50 54V46M60 54V46M70 54V46M78 54V46M40 46H80`,2,`#3b3a42`)}
    ${Z(`M50 22H70V54H50Z`,t?`#ffe9a8`:`#cfd3d6`)}
    ${Q(`M56.5 22V54M63.5 22V54`,1.6)}
    <circle cx="60" cy="38" r="6" fill="${t?`#fff7dc`:`#9aa0a6`}" stroke-width="1.8"/>
    ${Z(`M44 22C50 18 56 10 60 4C64 10 70 18 76 22Z`,a)}
    ${Q(`M60 4V0`,2.2)}
    ${u}
    </g>
  </g></svg>`}var c1=(e,t)=>Kp[t].lv<=e.lhLevel?um(e,t):0;function l1(e,t){let n=e.map(t),r=Math.random()*n.reduce((e,t)=>e+t,0);for(let t=0;t<e.length;t++)if(r-=n[t],r<=0)return e[t];return e[e.length-1]}var u1=(e,t)=>!e.tools[Xp[t].trade]&&!e.treasures[t],d1=e=>pm(e)?`今天`:pm(e+1)?`明天`:pm(e+2)?`后天`:`过两天`,f1=()=>new z(K.cx,K.h+3.3,K.z0+K.d+2.2),p1=class{constructor(e,t,n,r={}){this.game=e,this.typeId=t,this.def=qp[t],this.big=this.def.kind===`big`,this.special=this.def.kind===`special`,this.seat=n,this.model=gg(this.def.model),this.big||this.model.root.scale.setScalar(1.3),e.scene.add(this.model.root),this.scripted=!!r.scripted,this.gift=r.gift||null;let i=Dd(.2,Math.PI-.2),a=r.dist||46;this.pos=new z(Math.cos(i)*a,e.waterLevel+1.6,Math.sin(i)*a),this.model.root.position.copy(this.pos),this.target=this.big?f1():n.pos.clone().setY(n.pos.y+.35+this.model.hover),this.state=`arrive`,this.t=Dd(0,10),this.orders=r.orders||(this.big?[...this.def.orders]:[this.pickOrder()]),this.patienceMax=r.patience||(this.big?lm.bigPatience:lm.patience),this.patience=this.patienceMax,this.yaw=0,this.bubble=e.ui.makeBubble(),this.dish=null,this.eatT=0,this.earned=0,this.leaveDir=new z(Math.cos(i),0,Math.sin(i))}pickOrder(){let e=this.game,t=e.state,n=this.def.orders.filter(e=>c1(t,e)>0);if(!n.length)return`skewer`;let r=e.restaurant.larder();return l1(n,n=>{let i=e.restaurant.spare(n,r);return i>0?lm.orderBySpare[Math.min(i,lm.orderBySpare.length)-1]:um(t,n)<1?lm.newDishShort:lm.shortDish})}get order(){return this.orders[0]}get waiting(){return this.state===`wait`}interactPos(){return this.big?new z(this.target.x,K.h,this.target.z-.8):this.pos}serve(e=null){let t=this.game,n=e===null?P_(t.state,this.order):e;if(n===null)return!1;this.servedQ=n,this.state=`eat`,this.eatT=lm.eatTime,this.dish=v_(this.order);let r=this.big?this.pos.clone().add(new z(0,-.6,2.4)):this.seat.dish;return this.dish.position.copy(r),this.big&&this.dish.scale.setScalar(2.2),t.scene.add(this.dish),t.audio.play(`serve`),t.markDirty(),!0}finishDish(){let e=this.game,t=e.state,n=Kp[this.order],r=Math.min(lm.atmosCap,e.build.atmos()),i=this.patience/this.patienceMax>.5?1.1:1,a=Math.round(n.price*Fp[this.servedQ].mult*(this.def.tip||1)*(1+r*lm.atmosTipBonus)*i);t.favor+=a,t.log.favor+=a,t.log.served+=1,t.stats.served+=1,t.stats.favor+=a,this.earned+=a,e.ui.floatText(this.pos.clone().setY(this.pos.y+(this.big?2.4:.8)),`+${a} 好感`,`#ffc0cf`,!0,`favor`),e.audio.play(`favor`),e.fx.hearts(this.pos.clone().setY(this.pos.y+.5),this.servedQ+3),this.dish&&e.scene.remove(this.dish),this.dish=null,this.orders.shift(),e.markDirty(),e.tutorial.onServed(this),this.orders.length?(this.state=`wait`,this.patience=Math.max(this.patience,this.patienceMax*.6)):this.onAllDone()}onAllDone(){let e=this.game,t=e.state;if(this.say(Od(this.def.thanks||[`谢谢款待。`])),this.big){let n=this.reward;if(t.favor+=n.favor,t.log.favor+=n.favor,t.stats.favor+=n.favor,n.token&&(t.tokens[n.token]=(t.tokens[n.token]||0)+1),e.fx.hearts(this.pos.clone().setY(this.pos.y+1.5),8),t.bigServed=(t.bigServed||0)+1,t.goal=zp(t.favor,t.bigServed),!e.tutorial.onBigDone(this,n)){let r=this.def.thanks.map(e=>({name:this.def.name,text:e}));n.token?r.push({name:``,text:`获得了「${Yp[n.token].name}」和 ${n.favor} 点好感。攒够材料，就去灯塔把它升上去。`}):r.push({name:``,text:`${this.def.name}吃得很满足，留下了 ${n.favor} 点好感。明天退潮，沙滩上会热闹得多。`}),r.push({name:`炭炭`,text:`下一位大妖的眼光更高：好感要攒到 ${t.goal.favor}。氛围要摆到 ${t.goal.atmos}。两样都够了，第二天一早就是大潮；没够之前，天天都是小潮。目标就写在右上角的数字旁边。`}),e.audio.play(`upgrade`),e.ui.dialog(r)}e.markDirty()}else if(this.special){if(this.typeId===`xiaoxi`&&(this.gift||`bell`)===`bell`){t.treasures.bell=(t.treasures.bell||0)+1;let n=[{name:`小汐`,text:`好好吃！……灯真的又亮起来了呢。`},{name:`小汐`,text:`这个给你，「醒神铃」，是我们妖怪的小宝贝。我们留着没什么用，人类却稀罕得很。`}];n.push({name:`小汐`,text:`${d1(t.day)}会有人类的商船靠岸。你拿去给行商看看，说不定能换到好东西。`}),e.ui.dialog(n)}else{let n=Object.keys(Xp),r=n.filter(e=>u1(t,e)),i=this.gift||(r.length?r[0]:Od(n));if(t.treasures[i]=(t.treasures[i]||0)+1,this.scripted&&i===`conch`){let n=[{name:this.def.name,text:`呼……好、好吃！背着它走了这么远，值了。`},{name:this.def.name,text:`这个给你，「潮音螺」。贴在耳朵上，能听见别人心里正想吃什么……我用不上，我只想吃。`}];n.push(t.treasures.bell?{name:`炭炭`,text:`两件宝贝啦！${d1(t.day)}商船靠岸，都拿去给行商看看——听说人类的工坊能拿它们换会干活的机器人：一个替你赶海，一个替你掌勺。`}:{name:`炭炭`,text:`${d1(t.day)}商船靠岸，拿去给行商看看——听说人类的工坊肯拿一个会掌勺的机器人来换它。`}),e.ui.dialog(n)}else e.ui.banner(`${this.def.name}送给你一件宝贝：「${Xp[i].name}」`,`gift`,Xp[i].hint);e.audio.play(`notify`)}e.markDirty()}else Math.random()<Gp.giftChance&&t.gifts.push(V_(this.def.name,t.lhLevel));this.leave(!0)}say(e,t=3){this.speech={text:e,t}}leave(e){this.state!==`leave`&&(this.state=`leave`,e||(this.game.fx.sad(this.pos.clone().setY(this.pos.y+.9)),this.say(`……不等了。`,2)),this.dish&&this.game.scene.remove(this.dish),this.dish=null,this.seatFree=!0)}update(e){let t=this.game;this.t+=e;let n={eating:this.state===`eat`,moving:this.state===`arrive`||this.state===`leave`};this.model.update(this.t,n);let r=this.model.body;if(this.state===`arrive`){let n=this.target.clone().sub(this.pos),r=Math.hypot(n.x,n.z),i=this.big?3:3.6;if(r>.05){let t=Math.min(r,i*e);this.pos.x+=n.x/r*t,this.pos.z+=n.z/r*t,this.yaw=jd(this.yaw,Math.atan2(n.x,n.z),5,e)}let a=Math.max(cf(this.pos.x,this.pos.z),t.waterLevel)+(this.big?3.5:1.7),o=r<3?this.target.y:Math.max(a,this.target.y);this.pos.y=Td(this.pos.y,o,3,e),r<.08&&Math.abs(this.pos.y-this.target.y)<.08&&(this.state=`wait`,this.big&&this.scripted||this.say(Od(this.def.hello||[`你好。`]),3.5),t.audio.play(`click`),t.tutorial.onGuestArrive(this))}else if(this.state===`wait`||this.state===`eat`){this.pos.lerp(this.target,1-Math.exp(-6*e));let n;if(n=this.big?Math.atan2(t.player.pos.x-this.pos.x,t.player.pos.z-this.pos.z):Math.atan2(this.seat.table.x-this.pos.x,this.seat.table.z-this.pos.z),this.yaw=jd(this.yaw,n,6,e),this.state===`wait`)this.patience-=e,this.patience<=0&&this.leave(!1);else{this.eatT-=e;let n=this.model.face?.mouth;n&&(n.scale.y=.3+Math.abs(Math.sin(this.t*11))*1.1),r.position.y=-Math.abs(Math.sin(this.t*5.5))*.06,this.dish&&this.dish.scale.multiplyScalar(1-e*.12),Math.floor(this.eatT*2)!==Math.floor((this.eatT+e)*2)&&t.audio.play(`eat`),this.eatT<=0&&(n&&(n.scale.y=.45),r.position.y=0,this.finishDish())}}else if(this.state===`leave`){let n=this.leaveDir.clone().multiplyScalar(60).sub(this.pos),r=Math.hypot(n.x,n.z);this.pos.x+=n.x/r*4.2*e,this.pos.z+=n.z/r*4.2*e,this.pos.y=Td(this.pos.y,Math.max(cf(this.pos.x,this.pos.z),t.waterLevel)+2.2,2,e),this.yaw=jd(this.yaw,Math.atan2(n.x,n.z),4,e),Math.hypot(this.pos.x,this.pos.z)>50&&(this.dead=!0)}this.state!==`eat`&&(r.position.y=Td(r.position.y,0,8,e)+Math.sin(this.t*2.2)*.004),this.model.root.position.copy(this.pos),this.model.root.position.y+=Math.sin(this.t*2.2)*.07,this.model.root.rotation.y=this.yaw,this.speech&&(this.speech.t-=e,this.speech.t<=0&&(this.speech=null)),this.updateBubble()}updateBubble(){let e=this.game,t=this.pos.clone();t.y+=this.big?3:1.15;let n=this.state===`wait`,r=Kp[this.order],i=``;if(this.speech&&(i+=`<div class="say">${this.speech.text}</div>`),n&&r){let t=M_(e.state,this.order)>0,n=Math.max(0,this.patience/this.patienceMax),a=this.big&&this.orders.length>1?`<span class="more">还要 ${this.orders.length-1} 道</span>`:``;i+=`<div class="order ${t?`ready`:``} ${n<.3?`urgent`:``}">
        <span class="dish-icon" style="--tint:${r.color}">${$(this.order)}</span>
        <span class="dish-name">${r.name}</span>${a}
        <div class="pat"><div style="width:${n*100}%"></div></div></div>`}(this.state===`arrive`||this.state===`wait`)&&(i=`<div class="who ${this.big?`big`:this.special?`special`:``}">${this.def.name}</div>`+i),e.cine&&e.ui.dialogOpen&&(i=``),e.ui.placeBubble(this.bubble,t,i)}dispose(){this.game.scene.remove(this.model.root),this.dish&&this.game.scene.remove(this.dish),this.game.ui.removeBubble(this.bubble)}},m1=class{constructor(e){this.game=e,this.guests=[],this.open=!1}seatBusy(e){return this.guests.some(t=>!t.big&&!t.seatFree&&t.seat.key===e)}freeSeats(){return this.game.build.seats().filter(e=>!this.seatBusy(e.key))}larder(){let e=this.game,t=e.state,n={},r={};for(let e in Kp)n[e]=M_(t,e);for(let e in Ip)r[e]=k_(t,e);for(let t of[e.stove.current,...e.stove.queue])t&&n[t.id]++;e.chef.held&&e.chef.job&&n[e.chef.job.id]++;for(let e of this.guests)if(e.state===`arrive`||e.state===`wait`)for(let t of e.orders)if(n[t]>0)n[t]--;else for(let e in Kp[t].need)r[e]-=Kp[t].need[e];return{ready:n,left:r}}spare(e,t=this.larder()){let n=Kp[e].need,r=1/0;for(let e in n)r=Math.min(r,Math.floor(Math.max(0,t.left[e])/n[e]));return t.ready[e]+r}stock(){let e=this.game.state,t=this.larder(),n=0;for(let r in Kp){if(c1(e,r)<=0)continue;let i=this.spare(r,t),a=i-t.ready[r];for(let e in Kp[r].need)t.left[e]-=Kp[r].need[e]*a;n+=i}return n}pace(e){if(this.paceT=(this.paceT||0)-e,this.paceT<=0){this.paceT=.5;let e=lm.leanPace[this.stock()];this.paceK=this.queue.length||e===void 0?1:e}return this.paceK}startDay(){let e=this.game,t=e.state;this.open=!e.tutorial.day1,this.spawnT=lm.firstSpawn,this.paceT=0,this.queue=[],t.day>=2&&(u1(t,`bell`)&&this.queue.push(`xiaoxi`),u1(t,`conch`)&&this.queue.push(`hermit`)),this.spawned=0,this.specialAt=t.day>2&&!this.queue.length&&!t.spring&&Math.random()<lm.specialChance?Dd(25,90):-1,this.bigAt=t.spring?12:-1,this.bigGuest=null,this.dayT=0}get bigBusy(){if(this.bigAt>0)return!0;let e=this.bigGuest;return!!e&&!e.dead&&e.state!==`leave`}stop(){this.open=!1}sendAllHome(){for(let e of this.guests)e.state!==`leave`&&e.leave(e.state===`eat`)}handOver(){let e=this.game.state;if(e.day<2)return[];let t=[`bell`,`conch`].filter(t=>u1(e,t));for(let n of t)e.treasures[n]=1;return t.map(e=>Xp[e].name)}spawn(e,t={}){let n=this.game,r=qp[e],i=null;if(r.kind!==`big`){let e=this.freeSeats();if(!e.length)return null;i=Od(e)}let a=new p1(n,e,i,t);if(r.kind===`big`){let t=n.state.lhLevel;a.reward={...r.reward},(!(e===`whale`&&t===1||e===`dragon`&&t===2)||n.state.tokens[r.reward.token])&&(a.reward={favor:Math.round(r.reward.favor*1.5)}),this.bigGuest=a}return this.guests.push(a),this.spawned++,a}guestWeight(e){let t=this.game.state,n=qp[e];return n.lv<=1?1:n.lv>t.lhLevel?0:Math.max(0,...n.orders.filter(e=>Kp[e].lv===n.lv).map(e=>c1(t,e)))*(n.lv===t.lhLevel?1.6:1)}pickNormal(){let e=Jp.filter(e=>this.guestWeight(e)>0);return e.length?l1(e,e=>this.guestWeight(e)):Jp[0]}pickBig(){let e=this.game.state,t=e.lhLevel>=2&&(t=>qp[t].orders.every(t=>c1(e,t)>0))(`dragon`);return e.lhLevel===1||!t?`whale`:e.lhLevel===2?`dragon`:Od([`whale`,`dragon`])}update(e){let t=this.game;if(this.open){this.dayT+=e;let n=this.bigBusy;if(n||(this.spawnT-=e*this.pace(e)),!n&&this.spawnT<=0&&this.freeSeats().length){let e=this.queue.length>0,n=e?this.queue.shift():this.pickNormal(),r={};if(e){let e=this.larder();r.orders=[this.spare(`skewer`,e)>this.spare(`soup`,e)?`skewer`:`soup`],r.patience=9999,r.scripted=!0,r.gift=n===`xiaoxi`?`bell`:`conch`}let i=this.spawn(n,r);i&&i.special&&this.announceSpecial(i);let a=t.build.atmos(),o=lm.earlyPace[t.state.day]||1;this.spawnT=this.queue.length?5:lm.spawnInterval*o*(1-Math.min(.4,a*lm.atmosSpawnBonus))*Dd(.75,1.2)}if(!n&&this.specialAt>0&&this.dayT>this.specialAt&&this.freeSeats().length){this.specialAt=-1;let e=this.spawn(`hermit`);e&&this.announceSpecial(e)}if(this.bigAt>0&&this.dayT>this.bigAt){this.bigAt=-1;let e=this.pickBig(),n=t.tutorial.step===`whale`;this.spawn(e,n?{patience:9999,scripted:!0,dist:34}:{}),this.spawnT=2.5,t.ui.banner(`大妖「${qp[e].name}」顺着大潮上岛了！`,`big`,n?``:`它想吃：${qp[e].orders.map(e=>Kp[e].name).join(`、`)}`),t.audio.play(`big`)}}for(let t=this.guests.length-1;t>=0;t--){let n=this.guests[t];n.update(e),n.dead&&(n.dispose(),this.guests.splice(t,1))}}announceSpecial(e){let t=this.game;t.ui.banner(`有特殊的妖怪上岛了：${e.def.name}`,`special`,`特殊的妖怪会带着宝贝，好好招待它吧`),t.audio.play(`notify`)}nearestWaiting(e){let t=null,n=1/0;for(let r of this.guests){if(!r.waiting)continue;let i=r.interactPos(),a=Math.hypot(i.x-e.x,i.z-e.z);a<(r.big?4.2:1.9)&&a<n&&(n=a,t=r)}return t}clearAll(){for(let e of this.guests)e.dispose();this.guests=[]}},h1=class{constructor(e,t,n=`shrimp`){this.game=e,this.kind=n,this.def=dm.kinds[n],this.m=Mg(n),this.delay=t;let r=df(Dd(0,Math.PI*2),0,void 0,e.waterLevel-.25);this.spawn=r.clone(),this.pos=r.clone(),this.pos.y=e.waterLevel-1.2,this.hp=this.def.hp,this.state=`wait`,this.t=Dd(0,5),this.stun=0,this.knock=new z,this.yaw=0,this.m.root.visible=!1,e.scene.add(this.m.root)}chooseTarget(){let e=this.game,t=new Set(e.night.raiders.filter(e=>e!==this&&e.targetObj).map(e=>e.targetObj)),n=e.build.stealable(t);n.length&&Math.random()<this.def.furniture?(this.targetObj=Od(n),this.target=this.targetObj.mesh.position.clone()):(this.targetObj=null,this.target=e.world.shop.pantry.clone().add(new z(Dd(-2,2),0,Dd(-.3,.6))))}hit(e,t){return this.state===`gone`||this.state===`poof`||this.state===`wait`?!1:(this.hp-=e,this.stun=.6,this.knock.copy(this.pos).sub(t).setY(0).normalize().multiplyScalar(5),this.flash=.15,this.hp<=0&&this.disperse(),!0)}disperse(){let e=this.game;this.state=`poof`,this.poofT=.5,e.audio.play(`poof`),e.fx.puff(this.pos.clone().setY(this.pos.y+.6),this.kind===`crab`?`#ffb89a`:`#ffd0b8`,16,2.4,.7,!0),e.fx.sparkle(this.pos.clone().setY(this.pos.y+.6),`#fff0a0`,8),this.carrying&&this.dropCarry(!0);let t=Math.floor(Dd(this.def.coins[0],this.def.coins[1]));e.state.coins+=t;let n=``;Math.random()<.35?(A_(e.state,`algae`,1,1),n=` · 优质萤藻`):Math.random()<.25&&(A_(e.state,`iron`,0,1),n=` · 沉船铁件`),e.night.defeated++,e.ui.floatText(this.pos.clone().setY(this.pos.y+1),`+${t}${n}`,`#ffe08a`,!0,`coin`),e.markDirty()}dropCarry(e){let t=this.game,n=this.carrying;this.m.carry.clear(),e&&(n.kind===`building`?(n.obj.hidden=!1,n.obj.mesh.visible=!0,n.obj.pop=.001):n.kind===`items`?n.items.forEach(e=>A_(t.state,e.id,e.q,e.n)):n.kind===`coins`&&(t.state.coins+=n.n),t.ui.toast(`抢回来了！`)),this.carrying=null}grab(){let e=this.game,t=e.state;if(e.audio.play(`steal`),this.targetObj&&!this.targetObj.hidden&&e.build.objs.includes(this.targetObj)){let e=this.targetObj;e.hidden=!0,e.mesh.visible=!1;let t=w_(e.b.type);t.scale.setScalar(.45),this.m.carry.add(t),this.carrying={kind:`building`,obj:e,type:e.b.type}}else{let n=Object.keys(t.items).filter(e=>k_(t,e)>0&&Ip[e].kind===`food`);if(n.length){let e=[];for(let r=0;r<2&&n.length;r++){let r=Od(n),i=j_(t,r,1,`high`);i&&e.push({id:r,q:i[0],n:1}),k_(t,r)||n.splice(n.indexOf(r),1)}this.carrying={kind:`items`,items:e};let r=new oi(new Do(.25,8,6),new Bo({color:`#c9a56a`}));this.m.carry.add(r)}else{let e=Math.min(t.coins,5);t.coins-=e,this.carrying={kind:`coins`,n:e};let n=new oi(new Do(.22,8,6),new Bo({color:`#ffd76a`,emissive:`#aa8000`,emissiveIntensity:.4}));this.m.carry.add(n)}e.markDirty()}this.state=`flee`}escape(){let e=this.game,t=this.carrying;t&&(t.kind===`building`?(e.build.removeObj(t.obj),e.state.stolen.push({kind:`building`,type:t.type}),e.state.log.lost.push(om[t.type].name)):t.kind===`items`?(e.state.stolen.push({kind:`items`,items:t.items}),t.items.forEach(t=>e.state.log.lost.push(`${Fp[t.q].name}${Ip[t.id].name}`))):t.kind===`coins`&&(e.state.stolen.push({kind:`coins`,n:t.n}),e.state.log.lost.push(`${t.n} 灵贝`))),this.carrying=null,this.state=`gone`,e.markDirty()}update(e){let t=this.game;this.t+=e;let n=this.m;if(this.state===`wait`){this.delay-=e,this.delay<=0&&(this.state=`rise`,n.root.visible=!0,this.chooseTarget());return}if(this.state===`gone`){n.root.visible=!1;return}if(this.state===`poof`){this.poofT-=e,n.root.scale.setScalar(Math.max(.01,this.poofT*2)),this.poofT<=0&&(this.state=`gone`,n.root.visible=!1);return}let r=cf(this.pos.x,this.pos.z);if(this.state===`rise`&&(this.pos.y=Td(this.pos.y,Math.max(r,t.waterLevel-.2),2,e),this.pos.y>Math.max(r,t.waterLevel-.2)-.1&&(this.state=`go`)),this.stun>0)this.stun-=e,this.pos.addScaledVector(this.knock,e),this.knock.multiplyScalar(1-e*6);else if(this.state===`go`||this.state===`flee`){let n;this.state===`go`?(this.targetObj&&(this.targetObj.hidden||!t.build.objs.includes(this.targetObj))&&this.chooseTarget(),n=this.target):n=this.spawn.clone().multiplyScalar(1.25);let r=n.clone().sub(this.pos);r.y=0;let i=r.length(),a=this.state===`go`?this.def.speed:dm.fleeSpeed*(this.kind===`crab`?.8:1);this.moving=i>.01,i>.01&&(this.pos.addScaledVector(r.normalize(),Math.min(i,a*e)),this.yaw=jd(this.yaw,Math.atan2(r.x,r.z),6,e)),this.state===`go`&&i<.9&&(this.state=`grab`,this.grabT=dm.grabTime),this.state===`flee`&&Math.hypot(this.pos.x,this.pos.z)>Math.hypot(this.spawn.x,this.spawn.z)*1.15&&(this.sink=!0)}else this.state===`grab`&&(this.grabT-=e,this.grabT<=0&&this.grab());this.sink?(this.pos.y-=e*1.5,this.pos.y<t.waterLevel-1.4&&this.escape()):this.state!==`rise`&&(this.pos.y=Td(this.pos.y,Math.max(cf(this.pos.x,this.pos.z),t.waterLevel-.25),10,e)),n.root.position.copy(this.pos),n.root.rotation.y=this.yaw;let i=this.stun<=0&&(this.state===`go`||this.state===`flee`);this.gait=Td(this.gait||0,i?1:.15,8,e),n.pose(this.t,this.gait,this.state===`grab`),this.flash>0&&(this.flash-=e),n.flash(this.flash>0)}get active(){return this.state!==`gone`&&this.state!==`poof`}dispose(){this.game.scene.remove(this.m.root)}},g1=class{constructor(e){this.game=e,this.raiders=[],this.mode=null,this.power=1}need(){return am[this.game.state.lhLevel].need}begin(){let e=this.game.state,t=this.need();return e.oil>=t?(e.oil-=t,this.power=1,this.mode=`quiet`,this.timer=cm.night.dur,`quiet`):`choice`}reset(){for(let e of this.raiders)e.dispose();this.raiders=[],this.mode=null,this.power=1}raiderCount(){let e=this.need()-this.game.state.oil;return Math.max(2,Math.min(10,Math.ceil(e*1.6)+1+Math.floor(this.game.state.day/3)))}startRaid(){let e=this.game.state;this.power=e.oil/this.need();let t=this.raiderCount();e.oil=0,this.mode=`raid`,this.timer=dm.raidDuration,this.defeated=0,this.total=t;let n=e.day>=3?Math.max(1,Math.floor(t/3)):+(t>=5);for(let e=0;e<t;e++){let t=e>0&&e%3==2&&Math.floor(e/3)<n?`crab`:`shrimp`;this.raiders.push(new h1(this.game,1.5+e*Dd(1.2,2.6),t))}this.game.markDirty()}sleep(){let e=this.game,t=e.state;this.power=t.oil/this.need();let n=this.raiderCount();t.oil=0;for(let r=0;r<n;r++){let n=e.build.stealable();if(n.length&&Math.random()<.35){let r=Od(n);e.build.removeObj(r),t.stolen.push({kind:`building`,type:r.b.type}),t.log.lost.push(om[r.b.type].name)}else{let e=Object.keys(t.items).filter(e=>k_(t,e)>0&&Ip[e].kind===`food`);if(e.length){let n=Od(e),r=j_(t,n,Math.min(2,k_(t,n)),`high`);t.stolen.push({kind:`items`,items:r.map(e=>({id:n,q:e,n:1}))}),t.log.lost.push(`${Ip[n].name} ×${r.length}`)}else if(t.coins>0){let e=Math.min(t.coins,6);t.coins-=e,t.stolen.push({kind:`coins`,n:e}),t.log.lost.push(`${e} 灵贝`)}}}this.mode=`sleep`,this.timer=4,e.markDirty()}playerAttack(){let e=this.game;if(this.mode!==`raid`||!e.player.attack())return;let t=e.state.tools.bell?dm.bellRadius:dm.radius,n=e.state.tools.bell?2:1,r=e.player.pos.clone();e.fx.ring(r.clone().setY(r.y+.15),t,`#ffe6a0`),e.fx.sparkle(r.clone().add(e.player.forward().multiplyScalar(.8)).setY(r.y+1.2),`#fff2b0`,6),e.audio.play(`swing`);let i=!1;for(let e of this.raiders)e.active&&Math.hypot(e.pos.x-r.x,e.pos.z-r.z)<t&&e.hit(n,r)&&(i=!0);i&&(e.audio.play(`hit`),e.shake=.18)}activeCount(){return this.raiders.filter(e=>e.active).length}update(e){if(!this.mode)return null;if(this.timer-=e,this.mode===`raid`){for(let t of this.raiders)t.update(e);if(!this.raiders.some(e=>e.state!==`gone`)||this.timer<=0){for(let e of this.raiders)e.carrying&&e.escape();return this.finish()}return null}return this.timer<=0?this.finish():null}finish(){let e=this.mode;for(let e of this.raiders)e.dispose();return this.raiders=[],this.mode=null,{mode:e,defeated:this.defeated||0,total:this.total||0}}},_1=new z(Yd.x1-3.2,0,Yd.z+3),v1=new z(90,0,40),y1=class{constructor(e){this.game=e,this.boat=Sg(),this.boat.visible=!1,e.scene.add(this.boat),this.human=xg(`#6a4a8a`).root,this.human.visible=!1,e.scene.add(this.human),this.state=`away`,this.boatPos=v1.clone(),this.standPos=new z(Yd.x1-1.2,Yd.h,Yd.z),this.t=0}get present(){return this.state===`docked`}arrive(){this.state===`away`&&(this.state=`arriving`,this.boatPos.copy(v1),this.boat.visible=!0,this.human.visible=!1)}leave(){this.state!==`away`&&(this.state=`leaving`,this.human.visible=!1)}depart(){this.boatPos.copy(_1),this.boat.position.set(_1.x,this.game.waterLevel+.35,_1.z),this.boat.rotation.set(0,Math.PI,0),this.boat.visible=!0,this.human.visible=!1,this.state=`leaving`}reset(){this.state=`away`,this.boat.visible=!1,this.human.visible=!1}trade(e){let t=this.game,n=t.state;if(!n.treasures[e])return;let r=Xp[e].trade;n.treasures[e]--,n.tools[r]?(n.coins+=35,t.ui.toast(`你已经有${Zp[r].name}了，行商用 35 灵贝收下了「${Xp[e].name}」`)):(n.tools[r]=!0,t.ui.banner(`换到了「${Zp[r].name}」`,`gift`,`${Zp[r].from}的东西：${Zp[r].desc}`),r===`robot`&&(t.robot.enable(),t.ui.dialog([{name:`行商`,text:`工坊的赶海机器人。退潮了它自己下沙滩，捡到东西就送回木台西边那只货箱里。`},{name:`行商`,text:`就是背篓小了点，一趟只装得下一件。灵贝攒够了来找我，我给它换大的——一趟两件、四件，都行。`}])),r===`chef`&&(t.chef.enable(),t.ui.dialog([{name:`行商`,text:`工坊新出的掌勺机器人。客人想吃什么它看一眼就懂，食材够就自己开火，做好了自己端上桌。`},{name:`行商`,text:`没灶的时候它会去找你那位炉灵搭伙。要是在木台上给它砌一座「灶台」，它就自己掌勺，两口锅一起开，快得多。`},{name:`行商`,text:`刚出厂的还是个学徒，走得慢、火也小。灵贝攒够了来找我改装，熟手、主厨，一级一级往上换。`}]))),t.audio.play(`upgrade`),t.markDirty()}buy(e){let t=this.game,n=t.state,r=im.find(t=>t.id===e);if(r&&!(r.once&&n.tools[r.id])){if(e===`robotUp`)return this.upgradeRobot();if(e===`chefUp`)return this.upgradeChef();if(n.coins<r.cost)return t.audio.play(`error`),t.ui.toast(`灵贝不够`);n.coins-=r.cost,e===`oil`?n.oil=Math.min(t.lhCap(),n.oil+4):e===`wood`?A_(n,`wood`,0,3):e===`iron`?A_(n,`iron`,0,2):e===`bell`&&(n.tools.bell=!0),t.audio.play(`coin`),t.ui.toast(`买下了${r.name}`),t.markDirty()}}upgradeRobot(){let e=this.game,t=e.state,n=t.robotLv||1,r=Qp.upgrades[n-1];if(t.tools.robot&&r){if(t.coins<r.cost)return e.audio.play(`error`),e.ui.toast(`灵贝不够`);t.coins-=r.cost,t.robotLv=n+1,e.audio.play(`upgrade`),e.ui.banner(`赶海机器人换上了「${r.name}」`,`gift`,`一趟能带回 ${$p(t.robotLv)} 件东西了`),e.markDirty()}}upgradeChef(){let e=this.game,t=e.state,n=t.chefLv||1,r=em.upgrades[n-1];if(t.tools.chef&&r){if(t.coins<r.cost)return e.audio.play(`error`),e.ui.toast(`灵贝不够`);t.coins-=r.cost,t.chefLv=n+1,e.audio.play(`upgrade`),e.ui.banner(`掌勺机器人换上了「${r.name}」`,`gift`,`升为${em.grades[t.chefLv-1]}：走得更快，灶台上出菜也更快`),e.markDirty()}}update(e){this.t+=e;let t=this.game.waterLevel;this.state===`arriving`?(this.boatPos.x=Td(this.boatPos.x,_1.x,.7,e),this.boatPos.z=Td(this.boatPos.z,_1.z,.7,e),this.boatPos.distanceTo(_1.clone().setY(this.boatPos.y))<.3&&(this.state=`docked`,this.human.visible=!0,this.game.ui.banner(`有人类上岛了：跑这条航线的行商`,`human`,`去码头尽头找他，妖怪的宝贝他什么都收`),this.game.audio.play(`notify`))):this.state===`leaving`&&(this.boatPos.x+=e*6,this.boatPos.z+=e*3,this.boatPos.x>85&&this.reset());let n=af(this.boatPos.x,this.boatPos.z)+.55,r=t+.35+Math.sin(this.t*1.3)*.08,i=n>r;if(this.boat.position.set(this.boatPos.x,Math.max(r,n),this.boatPos.z),this.boat.rotation.z=Td(this.boat.rotation.z,i?.14:Math.sin(this.t*1.1)*.03,2,e),this.boat.rotation.y=Td(this.boat.rotation.y,this.state===`leaving`?-.4:Math.PI,1.5,e),this.human.visible){let e=this.game.player.pos;this.human.position.copy(this.standPos),this.human.rotation.y=Math.atan2(e.x-this.standPos.x,e.z-this.standPos.z),this.human.position.y+=Math.abs(Math.sin(this.t*2))*.02}}},b1=new z(K.x0-1.5,0,K.z0+4.6),x1=new z(b1.x-.1,0,b1.z+1.15),S1=new z(b1.x-.9,0,b1.z+1.9),C1=.38;function w1(){let e=new B,t=W(`#b98d5e`,{roughness:.85}),n=W(`#6e4a2c`,{roughness:.85});G(new Xi(1.14,.08,.84),n,0,.07,0,e);for(let r of[-1,1])G(new Xi(1.14,.5,.06),t,0,.34,r*.39,e),G(new Xi(.06,.5,.84),t,r*.54,.34,0,e),G(new Xi(1.22,.07,.1),n,0,.59,r*.39,e),G(new Xi(.1,.07,.9),n,r*.54,.59,0,e);return G(new Xi(.34,.22,.02),W(`#e9813f`),0,.33,.43,e).userData.noOutline=!0,e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Id(e,.014),e}function T1(e,t,n){let r=0,i=1,a=(e,t)=>{if(Math.abs(e)<1e-9)return t>0;let n=t/e;if(e<0){if(n>i)return!1;n>r&&(r=n)}else{if(n<r)return!1;n<i&&(i=n)}return!0},o=t.x-e.x,s=t.z-e.z;return a(-o,e.x-n.x0)&&a(o,n.x1-e.x)&&a(-s,e.z-n.z0)&&a(s,n.z1-e.z)&&i-r>1e-6}var E1=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function D1(e,t,n){if(!n||!T1(e,t,n))return t;let r=.2,i=[new z(n.x0-r,0,n.z0-r),new z(n.x1+r,0,n.z0-r),new z(n.x1+r,0,n.z1+r),new z(n.x0-r,0,n.z1+r)],a=null,o=1/0;for(let r=0;r<4;r++){if(T1(e,i[r],n))continue;let s=1/0;if(!T1(i[r],t,n))s=E1(i[r],t);else for(let e of[(r+1)%4,(r+3)%4])T1(i[e],t,n)||(s=Math.min(s,E1(i[r],i[e])+E1(i[e],t)));let c=E1(e,i[r])+s;c<o&&(o=c,a=i[r])}return a||t}function O1(e,t,n,r,i=C1){for(let a of n){if(a.r===void 0)continue;let n=e.x-a.x,o=e.z-a.z,s=a.r+i,c=Math.hypot(n,o);if(c>=s||c<1e-4||Math.hypot(t.x-a.x,t.z-a.z)<s)continue;let l=n/c,u=o/c;e.x=a.x+l*s,e.z=a.z+u*s;let d=(t.x-e.x)*-u+(t.z-e.z)*l>=0?1:-1;e.x+=-u*d*r*.8,e.z+=l*d*r*.8}}var k1=class{constructor(e){this.game=e,this.m=Cg(),this.m.root.visible=!1,e.scene.add(this.m.root),this.depot=w1(),this.depot.visible=!1,e.scene.add(this.depot),this.pos=S1.clone(),this.yaw=0,this.t=0,this.target=null,this.load=[],this.incoming=0,this.unloadT=0}get cap(){return $p(this.game.state.robotLv)}enable(){this.m.root.visible=!0,this.pos.copy(S1),this.reset()}reset(){for(let e of this.load)this.m.root.remove(e.mesh);this.load=[],this.incoming=0,this.target=null,this.unloadT=0}stow(e){this.incoming=Math.max(0,this.incoming-1);let t=this.load.length;this.load.push(e),e.mesh.scale.setScalar(.5),e.mesh.position.set((t%2?.07:-.07)*Math.min(1,t),.84+Math.floor(t/2)*.16,-.38),e.mesh.rotation.set(0,t*1.3,.25),this.m.root.add(e.mesh),this.game.audio.play(`pickup`)}flush(){for(let e of this.load)this.m.root.remove(e.mesh),e.pos=b1.clone().setY(cf(b1.x,b1.z)+.6),this.game.tide.grant(e);this.load=[],this.incoming=0}noGo(){if(!K.built)return null;let e=K.x0,t=K.x0+K.w,n=K.z0,r=K.z0+K.d;for(let i of this.game.world.shop.obstacles)e=Math.min(e,i.x-i.hw),t=Math.max(t,i.x+i.hw),n=Math.min(n,i.z-i.hd),r=Math.max(r,i.z+i.hd);let i=.45;return{x0:e-i,x1:t+i,z0:n-i,z1:r+i}}update(e){let t=this.game,n=t.state,r=!!n.tools.robot;if(this.m.root.visible=r,this.depot.visible=r,!r)return;this.depotSet||(this.depotSet=!0,this.depot.position.set(b1.x,cf(b1.x,b1.z)-.02,b1.z),this.depot.rotation.y=.12),this.t+=e;let i=n.phase===`ebb`,a=this.load.length+this.incoming;i&&a<this.cap?this.target&&!this.target.flying&&t.tide.items.includes(this.target)||(this.target=t.tide.nearest(this.pos,200)):this.target=null;let o=this.load.length>0&&!this.incoming&&!this.target,s=this.target?this.target.pos:o?x1:S1,c=new z(s.x-this.pos.x,0,s.z-this.pos.z).length(),l=!1;if(this.unloadT>0){if(this.unloadT-=e,this.yaw=jd(this.yaw,Math.atan2(b1.x-this.pos.x,b1.z-this.pos.z),8,e),this.unloadT<=0&&this.load.length){let e=this.load.pop();this.m.root.remove(e.mesh),e.pos=b1.clone().setY(cf(b1.x,b1.z)+.7+this.load.length*.25),t.tide.grant(e),t.fx.puff(e.pos,`#f4e6c8`,4,.9,.35),this.load.length&&(this.unloadT=.22)}}else if(o&&c<.35)this.unloadT=.3;else if(c>(this.target?.9:.3)){let n=Math.min(c,Qp.speed*e),r=D1(this.pos,s,this.noGo()),i=new z(r.x-this.pos.x,0,r.z-this.pos.z),a=i.length();a>1e-4&&(this.pos.addScaledVector(i.multiplyScalar(1/a),Math.min(a,n)),O1(this.pos,r,t.staticObstacles,n),this.yaw=jd(this.yaw,Math.atan2(i.x,i.z),7,e),l=!0)}else this.target&&=(t.tide.pickup(this.target,this),this.incoming++,null);this.pos.y=cf(this.pos.x,this.pos.z),this.m.root.position.copy(this.pos),this.m.root.position.y+=Math.abs(Math.sin(this.t*10))*.03*!!l,this.m.root.rotation.y=this.yaw;let u=this.load.length>=this.cap?Math.sin(this.t*9)>0:Math.sin(this.t*4)>0;this.m.tip.material.emissive?.set(u?this.load.length>=this.cap?`#3ad8ff`:`#ff7a3a`:`#000000`)}},A1=new z(0,1,0),j1=class{constructor(e){this.game=e,this.m=Cg(`chef`),this.m.root.visible=!1,e.scene.add(this.m.root),this.pos=new z(Zd.x-1.4,K.h,K.z0+.55),this.yaw=Math.PI,this.t=0,this.state=`idle`,this.job=null,this.think=0,this.held=null,this.bubble=e.ui.makeBubble()}enable(){this.m.root.visible=!0,this.pos.copy(this.home()),this.reset()}reset(){this.drop(),this.job=null,this.state=`idle`,this.think=0,this.speech=null}range(){let e=this.game.build.objs.find(e=>e.b.type===`kamado`&&!e.hidden);if(!e)return null;let t=e.b.rot*Math.PI/2;return{obj:e,at:e.mesh.position,stand:e.mesh.userData.cookOffset.clone().applyAxisAngle(A1,t).add(e.mesh.position),pot:e.mesh.userData.potTop.clone().applyAxisAngle(A1,t).add(e.mesh.position)}}home(){let e=this.range();return e?e.stand:new z(Zd.x-1.4,K.h,K.z0+.55)}onDeck(e){return new z(U(e.x,K.x0+.45,K.x0+K.w-.45),K.h,U(e.z,K.z0+.45,K.z0+K.d-.45))}say(e,t=2.4){this.speech={text:e,t}}hold(e,t){this.drop(),this.held=v_(e),this.held.scale.setScalar(.95),this.held.position.set(0,.02,0),this.m.tray.add(this.held),this.job.q=t}drop(){this.held&&this.m.tray.remove(this.held),this.held=null}wants(e,t){return!!e&&!e.dead&&e.waiting&&e.order===t}another(e){return this.game.restaurant.guests.find(t=>this.wants(t,e))||null}keeperCooking(e){let t=this.game.stove;return t.current&&t.current.id===e&&!t.current.chef||t.queue.some(t=>t.id===e&&!t.chef)}pickJob(){let e=this.game,t=e.state,n=e.restaurant.guests.filter(e=>e.waiting);n.sort((e,t)=>+!!t.big-!!e.big||e.patience/e.patienceMax-t.patience/t.patienceMax);for(let e of n){let n=e.order,r=Kp[n];if(r){if(M_(t,n)>0)return{gu:e,id:n,bag:!0};if(r.lv<=t.lhLevel&&F_(t,r.need)&&!this.keeperCooking(n))return{gu:e,id:n}}}return null}receive(e){return this.state!==`waitSpirit`||!this.job||this.job.id!==e.id?!1:(this.hold(e.id,e.q),this.state=`carry`,!0)}moveTo(e,t,n=.2){let r=this.game,i=new z(e.x-this.pos.x,0,e.z-this.pos.z),a=i.length();if(a<=n)return a;let o=Math.min(a-n+.02,nm(r.state.chefLv)*t);return this.pos.addScaledVector(i.multiplyScalar(1/a),o),O1(this.pos,e,r.build.obstacles(),o,.34),this.pos.copy(this.onDeck(this.pos)),this.yaw=jd(this.yaw,Math.atan2(i.x,i.z),8,t),this.moving=!0,Math.hypot(e.x-this.pos.x,e.z-this.pos.z)}face(e,t){this.yaw=jd(this.yaw,Math.atan2(e.x-this.pos.x,e.z-this.pos.z),8,t)}settle(){let e=this.game,t=this.job;this.wants(t.gu,t.id)||(t.gu=this.another(t.id)),t.gu?this.state=`carry`:(N_(e.state,t.id,t.q),e.ui.floatText(this.pos.clone().setY(this.pos.y+1.7),`${Kp[t.id].name} 收进了背包`,`#fff8e8`,!1,t.id),this.drop(),this.job=null,this.state=`idle`,e.markDirty())}update(e){let t=this.game,n=t.state,r=!!n.tools.chef&&K.built;if(this.m.root.visible=r,!r){t.ui.placeBubble(this.bubble,this.pos,``);return}this.t+=e,this.moving=!1;let i=t.stove,a=this.job,o=a&&Kp[a.id];switch(this.state){case`idle`:if(this.think-=e,n.phase!==`night`&&!t.construct.active&&this.think<=0){this.think=.35;let e=this.pickJob();if(e){if(this.job=e,e.bag){let r=P_(n,e.id);r===null?this.job=null:(this.hold(e.id,r),this.state=`carry`,t.markDirty())}else this.state=this.range()?`toRange`:`toSpirit`}}if(this.state===`idle`){let t=this.home();if(this.moveTo(t,e,.15)<=.2){let t=this.range();t&&this.face(t.at,e)}}break;case`toRange`:{let r=this.range();if(!this.wants(a.gu,a.id)||!r){this.job=null,this.state=`idle`;break}if(this.moveTo(r.stand,e,.12)>.2)break;let i=t.takeIngredients(a.id);if(i===null){this.job=null,this.state=`idle`;break}a.q=i,a.t=0,a.dur=o.time*(n.tools.pot?.5:1)*rm(n.chefLv),a.puff=0,this.state=`cook`,t.audio.play(`cookStart`),t.markDirty();break}case`cook`:{let n=this.range();if(n&&(this.moveTo(n.stand,e,.12),this.moving||this.face(n.at,e),a.puff-=e,a.puff<=0&&(a.puff=.45,t.fx.puff(n.pot,`#ffffff`,2,.55,.3))),a.t+=e,a.t>=a.dur){this.hold(a.id,a.q),t.audio.play(`cookDone`);let e=a.q>0?Fp[a.q].name:``;t.ui.floatText(this.pos.clone().setY(this.pos.y+1.8),`${e}${o.name} 出锅`,a.q?`#ffd36a`:`#fff8e8`,!1,a.id),this.settle()}break}case`toSpirit`:{if(!this.wants(a.gu,a.id)){this.job=null,this.state=`idle`;break}if(this.range()){this.state=`toRange`;break}let r=i.pos,s=this.onDeck(r),c=this.moveTo(s,e,1.25),l=Math.hypot(r.x-this.pos.x,r.z-this.pos.z);if(l>2.2&&c>1.3||(a.wait=(a.wait||0)-e,a.wait>0))break;t.cook(a.id,!0)?(this.state=`waitSpirit`,this.say(l>2.6?`炭炭——来一份「${o.name}」！`:`一份「${o.name}」。`)):F_(n,o.need)?a.wait=1:(this.job=null,this.state=`idle`);break}case`waitSpirit`:{let t=this.onDeck(i.pos);this.moveTo(t,e,1.25),this.moving||this.face(i.pos,e),i.current&&i.current.chef&&i.current.id===a.id||i.queue.some(e=>e.chef&&e.id===a.id)||(this.job=null,this.state=`idle`);break}case`carry`:{if(!this.wants(a.gu,a.id)){this.settle();break}let t=a.gu,n=t.interactPos(),r=t.big?2.9:1.35,i=this.moveTo(this.onDeck(n),e,.9);(Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<=r||i<=.95)&&(this.face(t.pos,e),t.serve(a.q),this.drop(),this.job=null,this.state=`idle`,this.think=.5);break}}this.m.root.position.copy(this.pos),this.m.root.position.y+=Math.abs(Math.sin(this.t*10))*.03*!!this.moving,this.m.root.rotation.y=this.yaw;let s=this.state!==`idle`;this.m.tip.material.emissive?.set(s&&Math.sin(this.t*6)>0?`#ffd27a`:`#000000`),this.speech&&(this.speech.t-=e,this.speech.t<=0&&(this.speech=null)),this.updateBubble()}updateBubble(){let e=this.game,t=this.job,n=``;if(this.speech&&(n+=`<div class="say">${this.speech.text}</div>`),t&&(this.state===`cook`||this.state===`waitSpirit`)){let r=Kp[t.id],i=0;if(this.state===`cook`)i=t.t/t.dur;else{let n=e.stove.current;n&&n.chef&&n.id===t.id&&(i=n.t/n.dur)}n+=`<div class="order chef">
        <span class="dish-icon" style="--tint:${r.color}">${$(t.id)}</span>
        <span class="dish-name">${this.state===`cook`?`灶台上做着`:`等炭炭出菜`}</span>
        <div class="pat"><div style="width:${U(i,0,1)*100}%"></div></div></div>`}e.cine&&e.ui.dialogOpen&&(n=``),e.ui.placeBubble(this.bubble,this.pos.clone().setY(this.pos.y+1.95),n)}},M1=[`letter`,`stash`,`waking`,`repair`,`hall`,`craft`,`place`,`decor`,`decor2`,`guest1`,`guests`,`wrap`],N1={letter:.262,stash:.262,waking:.268,repair:.285,hall:.32,craft:.37,place:.405,decor:.43,decor2:.45,guest1:.47,guests:.53,wrap:.6},P1=[`fence`,`flowerBox`],F1=e=>`${Math.round(e*10)/10}`,I1=e=>({name:`炭炭`,text:e}),L1=e=>({name:`白鲸灵`,text:e}),R1=new z(Zd.x,K.h+1.9,Zd.z+3.1),z1=class{constructor(e){this.game=e,this.pending=[],this.checkT=0}get step(){return this.game.state.tut}set(e){this.game.state.tut=e,this.game.markDirty()}get day1(){return this.game.state.day===1&&M1.includes(this.step)}holdDay(){return this.day1||this.step===`whale`}dayClock(){return this.day1?N1[this.step]:null}dayProgress(){return this.day1?M1.indexOf(this.step)/M1.length:this.step===`whale`&&this.game.state.phase===`day`?0:null}phaseName(){if(!this.day1)return``;let e=M1.indexOf(this.step);return e<=3?`清晨 · 上岛`:e<=M1.indexOf(`decor2`)?`上午 · 开张准备`:`白天 · 涨潮营业`}atmosGoal(){return this.step===`decor2`?5:null}craftLocked(e){return this.step===`craft`&&e!==`table`?`炭炭：先做食台！客人来了得有地方坐。`:this.step===`place`&&e!==`table`?`炭炭：先把两张食台摆上去再说！`:this.step===`decor`&&!P1.includes(e)&&e!==`table`?`炭炭：先做一段栏杆和一盆花箱，学学怎么摆！别的等会儿随你挑。`:``}fuelLocked(){return[`hall`,`craft`,`place`,`decor`,`decor2`].includes(this.step)}owned(e){return(this.game.state.furniture[e]||0)+this.placed(e)}placed(e){return this.game.state.buildings.filter(t=>t.type===e).length}tablesOwned(){return(this.game.state.furniture.table||0)+this.tablesPlaced()}tablesPlaced(){return this.game.state.buildings.filter(e=>e.type===`table`).length}begin(){let e=this.game;this.pending=[],this.set(`letter`),e.audio.play(`page`),e.ui.modal(`<div class="seal-dot">${$(`lighthouse`)}</div>
      <div class="to">小五：</div>
      <p>岛上的灯塔下面，我给你留了一些作为守塔人需要的东西。</p>
      <p>你去找到它们，然后你就知道，你需要做些什么了。</p>
      <div class="from">——妈妈</div>
      <div class="btns"><button class="primary" data-act="letter">把信收好</button></div>`,`letter`)}onLetterClosed(){this.set(`stash`)}onStash(){let e=this.game,t=e.state;(this.step===`stash`||this.step===`letter`)&&(this.set(`waking`),e.audio.play(`yawn`),e.world.stash.open(),e.stove.wake(),e.ui.dialog([I1(`呼啊——谁呀，一大早的，吵我睡觉……`),I1(`等等。这条红围巾……这副呆呆的表情……小五？！`),I1(`你终于来啦！我在这只箱子上，都快睡成一块真的炭了！`),I1(`我是炭炭，住在炉子里的炉灵。你妈妈让我在这儿等你——往后做饭、盖房子，都包在我身上。`),I1(`箱子里是她留给你的家当：木头、铁、铜、石头，还有一点吃的。喏，都拿好。`)],()=>{for(let e in Lp)A_(t,e,0,Lp[e]);t.flags.stash=!0,e.audio.play(`notify`);let n=e.player.pos.clone().setY(e.player.pos.y+1.6);[`wood`,`iron`,`copper`,`stone`].forEach((t,r)=>setTimeout(()=>e.ui.floatText(n,`+${Lp[t]} ${Ip[t].name}`,`#fff8e8`,!1,t),r*260)),e.ui.banner(`收下了妈妈留下的家当`,`gift`,`木头、铁、铜、石头，还有一点食材`,4.5),e.ui.dialog([I1(`那就先干正事——这座灯塔的灯，灭了太久啦。去塔门口，把它修好！`)],()=>this.set(`repair`)),e.markDirty()}))}onRepair(){this.game.ui.dialog([I1(`亮了亮了！你看——海那边的家伙们，肯定也看见了。`),I1(`灯一亮，妖怪们就知道这里又有人守着了，它们会来做客的。可你瞧瞧这岛上，光秃秃的，连个坐的地方都没有！`),I1(`按 B 打开「建造」页，把交界食堂盖起来。放心，力气活儿我来。`)],()=>this.set(`hall`))}onHallBuilt(){this.game.ui.dialog([I1(`锵锵——！怎么样，这可是炉灵的看家本事～`),I1(`不过食堂里还空着呢。再按 B 打开「建造」页，做两张食台，做好的东西会先放进你的背包。`)],()=>{this.set(`craft`),this.onCraft()})}onCraft(){this.step===`craft`&&this.tablesOwned()>=2&&(this.set(`place`),this.onPlace())}onPlace(){let e=this.game;if(this.step===`place`&&this.tablesPlaced()>=2)this.set(`decor`),e.build.stop(),e.ui.dialog([I1(`像模像样了嘛！不过——光有桌子，可算不上馆子。`),I1(`妖怪们讲究着呢：馆子越好看，它们越爱来，吃完留下的好感也越多。这叫「氛围」。`),I1(`再按 B 到「建造」页，做一段「朱漆栏杆」和一盆「花箱」。栏杆是装在格子的边线上的，不占地方，凑近哪条边，它就自己贴过去。`),I1(`木头不够用的时候，岛上的树可以砍：走到树跟前按空格，砍倒了第二天还会再长出来。`)]);else if(this.step===`decor`&&P1.every(e=>this.placed(e)>=1)){e.build.stop();let t=e.build.atmos();if(t>=5)return this.openDoors();this.set(`decor2`),e.ui.dialog([I1(`好看！你瞧右上角那朵小花——「氛围」已经有 ${F1(t)} 了。`),I1(`氛围可不是摆着好看的：每高 1 点，客人上门就快一分，每道菜留下的好感也多一分。花一点木头，天天都赚回来。`),I1(`你妈妈留的木头还多着呢。再挑几样喜欢的摆上去，把氛围凑到 5——花箱、盆栽、灯笼、栏杆，哪样都行，我就开门迎客！`)])}else this.step===`decor2`&&e.build.atmos()>=5&&(e.build.stop(),this.openDoors())}openDoors(){let e=this.game;this.set(`guest1`),e.ui.dialog([I1(`这才像样嘛！往后攒了木头就接着摆，氛围越高越好。地方不够了，「建造」页最上面还能把木台扩大。`),I1(`嘘——你闻，潮水的味道变了。有客人循着灯光来了！`)],()=>this.queueGuest(`jelly`,[`skewer`],.5))}queueGuest(e,t,n){this.pending.push({type:e,orders:t,delay:n})}onGuestArrive(e){let t=this.game;e.typeId===`whale`&&this.step===`whale`&&(t.state.flags.metWhale=!0,t.audio.play(`big`),this.whaleShot(e),t.ui.dialog([L1(`哇——小五！是小五吧？你来啦！`),L1(`还记得我吗？小时候我们见过的。那时候你才那么小一只，站在礁石上冲我挥手，还没有我的一片鳍高呢。`),L1(`现在都长这么大啦……灯塔也重新亮了。真好，真好。`),L1(`那就像从前一样——给我来一碗海带花蛤汤，再加一串烤鱼吧。`)],()=>t.cine=null))}whaleShot(e){let t=this.game,n=t.player.pos;t.player.facing=Math.atan2(e.target.x-n.x,e.target.z-n.z),t.cine={target:new z(e.target.x,e.target.y-1.1,e.target.z-.6),yaw:Math.PI-.66,pitch:.17,dist:12.8,orbit:-.01}}onServed(){let e=this.game,t=e.state;this.step===`guest1`?(this.set(`guests`),t.flags.favorTold=!0,e.ui.dialog([I1(`看到那颗爱心了吗？妖怪吃开心了，可不给钱——它们给的是「好感」。`),I1(`钱在这片海上没什么用。好感才是好东西：今天攒的好感越多，明天退潮的时候，潮水给你留下的东西就越多。`),I1(`又有客人来了，后面还跟着一位。招待完它们，今天就收工！`)],()=>{this.queueGuest(`puffer`,[`soup`],.5),this.queueGuest(`jelly`,[`skewer`],7)})):this.step===`guests`&&t.stats.served>=3&&(this.set(`wrap`),e.ui.dialog([I1(`收工——才怪！你看海那边，退潮啦！`),I1(`赶在天黑之前，去沙滩上把有用的东西都捡回来。走到东西旁边按 E 就行，按住不放能一路捡过去。`),I1(`捡到的木头和萤藻还能拿去灯塔添灯油。今晚的油是够的，明后天就得靠你自己攒啦。`)],()=>{this.set(`ebb1`),e.startPhase(`ebb`)}))}onBigDone(e,t){let n=this.game;if(this.step!==`whale`||e.typeId!==`whale`)return!1;n.audio.play(`upgrade`),this.whaleShot(e),n.ui.dialog([L1(`嗯——就是这个味道。和你妈妈做的，一模一样。`),L1(`这个你收好：「${Yp[t.token].name}」。它很珍贵，只有我们大妖身上才有。`),L1(`用它可以让灯塔进化。灯照得更远，就会有更多妖怪知道你这里开张了，愿意过来坐一坐。`),L1(`而且，更亮的灯会把更深处的东西引上岸。退潮之后，你能捡到以前见不到的稀罕东西。`),L1(`灯要一直亮着啊，小五。等这座岛再热闹些，我还来。`)],()=>n.cine=null);let r=n.state.goal;return n.ui.dialog([{name:``,text:`获得了「${Yp[t.token].name}」，还有白鲸灵的 ${t.favor} 点好感。`},I1(`记住咯，就两件事——`),I1(`好感，决定退潮后东西的「多少」；灯塔的等级，决定东西的「稀有」。灯塔没升级之前，稀罕货是不会上岸的。`),I1(`等木头和铁件攒够了，就带着鳞片去灯塔把它升上去！`),I1(`还有一件要紧事。白鲸灵是看着你长大的，今天的大潮才把它头一个送来捧场。往后可没有白来的大潮——岛上得够热闹、够好看，大潮才会再来，把下一位大妖送上岸。`),I1(`要看两个数：好感要攒到 ${r.favor}。氛围要摆到 ${r.atmos}。目标我写在右上角了，就在好感和氛围的数字旁边。`),I1(`好感不难，把今天上门的小客人一位位招待好，就差不多了。氛围得靠你自己摆：灯笼、行灯、盆栽、栏杆，按 B 多做几样，木头不够就去砍树。`),I1(`两样都够的那天，第二天一早就是大潮；没够之前，天天都是小潮。好啦，小客人们也该到了——听说今天还有两位带着宝贝的稀客，开张！`)],()=>{this.set(`done`),n.state.flags.tutorialDone=!0}),!0}onDayStart(){let e=this.game,t=e.state;return t.day===2&&[`ebb1`,`night1`,`whale`].includes(this.step)?(this.set(`whale`),e.ui.banner(`第 2 天 · 大潮`,`big`,`潮水正在涨上来，到中午会比平时高得多`,5),e.ui.dialog([I1(`早上好，小五！你看海——今天是大潮，到了中午，水会涨得比昨天高得多。`),I1(`每天一早，潮水都还没涨满，沙滩上会留着一小批东西。手快就去捡，水一漫上来可就没了。`),I1(`大潮的日子，会有「大妖怪」顺着潮水来做客。它们可不是普通客人，得好好招待，听见没？`)]),!0):(t.day>2&&this.step!==`done`&&this.set(`done`),!1)}onNight(e){let t=this.game;return this.step===`ebb1`&&(this.set(`night1`),e&&t.ui.dialog([I1(`天黑啦。灯油够用，今晚会很太平。`),I1(`回小屋睡觉吧，走到门口按 E。要是不困……陪我看会儿海也行，天总会亮的。`)]),!0)}rescue(e){let t=this.game,n=t.state,r=e.order,i=Kp[r];if(!(!i||M_(n,r)>0||F_(n,i.need))&&!(t.stove.current?.id===r||t.stove.queue.some(e=>e.id===r))){if(this.step===`done`){if(e.rescued)return;e.rescued=!0}for(let e in i.need)A_(n,e,0,i.need[e]);t.markDirty(),t.ui.dialog([I1(`哎呀，做「${i.name}」的食材不够了？……好吧好吧，我肚子里还藏着一点私货，先拿去用！`)])}}update(e){let t=this.game;for(let n=this.pending.length-1;n>=0;n--){let r=this.pending[n];r.delay-=e,r.delay>0||(t.restaurant.spawn(r.type,{orders:r.orders,patience:9999,dist:30,scripted:!0})?this.pending.splice(n,1):r.delay=1)}if(this.checkT-=e,this.checkT<=0){this.checkT=1.5;for(let e of t.restaurant.guests)e.scripted&&e.waiting&&this.rescue(e)}}objective(){let e=this.game,t=e.state,n=e.world.lighthouse,r=this._door||=n.doorWorld.clone().setY(n.doorWorld.y+2.2);switch(this.step){case`letter`:case`stash`:return{who:`letter`,text:`去岛上的灯塔下面，找到妈妈留下的东西。`,target:e.world.stash.anchor};case`waking`:return{who:`spirit`,text:``};case`repair`:return{who:`spirit`,text:`灯塔的灯灭太久啦。去塔门口，按 E 把它修好！`,target:r};case`hall`:return{who:`spirit`,text:`按 B 打开「建造」页，把交界食堂盖起来！`};case`craft`:return{who:`spirit`,text:`按 B 打开「建造」页，做两张食台。（${Math.min(2,this.tablesOwned())}/2）`};case`place`:return e.build.mode?{who:`spirit`,text:`在木台的格子上点左键放下，R 可以转方向。（${this.tablesPlaced()}/2）`}:{who:`spirit`,voiced:!0,text:`做好啦！点一下背包里的食台，把它们摆到木台上。`,tail:`（${this.tablesPlaced()}/2）`};case`decor`:{let t=P1.filter(e=>this.owned(e)>=1).length,n=P1.filter(e=>this.placed(e)>=1).length;return t<P1.length?{who:`spirit`,text:`按 B 打开「建造」页，做一段朱漆栏杆和一盆花箱。（${t}/2）`}:e.build.mode?e.build.type===`fence`?{who:`spirit`,text:`栏杆装在格子的边线上：鼠标凑近哪条边，它就贴到哪条边。（${n}/2）`}:{who:`spirit`,text:`在木台的格子上点左键放下。（${n}/2）`}:{who:`spirit`,voiced:!0,text:`做好啦！点背包里的栏杆和花箱，把它们摆上去。`,tail:`（${n}/2）`}}case`decor2`:{let n=F1(e.build.atmos()),r=Object.keys(t.furniture).some(e=>t.furniture[e]>0&&om[e]&&!om[e].seat);return e.build.mode?{who:`spirit`,text:`放下它，氛围就涨上去了。（氛围 ${n}/5）`}:r?{who:`spirit`,text:`做好的装饰在背包里，点一下，再摆到木台上。（氛围 ${n}/5）`}:{who:`spirit`,voiced:!0,text:`再做几样装饰摆上去，把氛围凑到 5：花箱、盆栽、灯笼、栏杆都行。`,tail:`（氛围 ${n}/5）`}}case`guest1`:case`guests`:{if(this.pending.length&&!e.build.seats().length)return{who:`spirit`,text:`食台都收起来啦？客人没地方坐，快摆一张回去！`};let n=e.restaurant.guests.filter(e=>e.waiting),r=n.find(e=>M_(t,e.order)>0)||n[0];if(r){let n=Kp[r.order],i=r.pos.clone().setY(r.pos.y+1.2);return M_(t,r.order)>0?{who:`spirit`,voiced:!0,text:`「${n.name}」做好啦！走到${r.def.name}身边，按 E 端给它。`,target:i,near:13}:e.stove.current||e.stove.queue.length?{who:`spirit`,text:`火候正好，再等一小会儿……`}:{who:`spirit`,voiced:!0,text:`${r.def.name}想吃「${n.name}」。按 C 打开我，在「做菜」页开火。`,target:i,near:13}}return e.restaurant.guests.some(e=>e.state===`eat`)?{who:`spirit`,text:`嘘，让它慢慢吃。`}:{who:`spirit`,text:this.step===`guest1`?`客人正往这边来呢。`:`下一位客人马上就到。`}}case`wrap`:return{who:`spirit`,text:``};case`ebb1`:{let t=e.tide.nearest(e.player.pos,200);return{who:`spirit`,text:`退潮啦！天黑前把沙滩上的东西捡回来。走到旁边按 E，按住能一路捡。`,target:t?t.pos.clone().setY(t.pos.y+1):null}}case`night1`:return{who:`spirit`,text:`天黑了。回小屋睡觉吧，走到门口按 E。`,target:R1};case`whale`:{let n=e.restaurant.guests.find(e=>e.big);if(!n)return{who:`spirit`,text:`今天是大潮，大妖怪就要到了。`};if(n.waiting){let e=Kp[n.order];return M_(t,n.order)>0?{who:`spirit`,text:`「${e.name}」做好了，走到白鲸灵跟前，按 E 端给它。`,target:n.interactPos().clone().setY(K.h+1.4),near:5}:{who:`spirit`,text:`白鲸灵想吃「${e.name}」。按 C 开炉。`}}return n.state===`arrive`?{who:`spirit`,text:`快看海上——有个大家伙顺着潮水过来了！`}:{who:`spirit`,text:`好好招待白鲸灵，它可是看着你长大的。`}}default:return this.idleHint(r)}}idleHint(e){let t=this.game,n=t.state,r=am[n.lhLevel],i=am[n.lhLevel+1];if(n.phase===`night`)return t.night.mode===`raid`?{who:`spirit`,text:`${fm}上岸了！靠近它们，挥灯把它们赶回海里！`}:t.night.mode===`quiet`?{who:`spirit`,text:`今夜平安。回小屋睡一觉，或者等天亮。`,target:R1}:t.night.mode===`sleep`?{who:`spirit`,text:`灯暗着呢……但愿那些${fm}手下留情。`}:{who:`spirit`,text:`灯油不够！今晚还差 ${Math.max(0,r.need-n.oil)}。`};if(i&&n.tokens[i.cost.token]&&F_(n,i.cost))return{who:`spirit`,voiced:!0,text:`材料齐啦！快去灯塔，把它升上去！`,target:e};let a=Object.keys(Ip).filter(e=>Ip[e].kind===`food`&&Ip[e].lv>1&&Ip[e].lv<=n.lhLevel&&n.found[e]===void 0).map(e=>Ip[e].name).join(`和`);if(n.phase===`ebb`)return n.oil<r.need?{who:`spirit`,voiced:!0,text:`今晚的灯油还差 ${r.need-n.oil}！把木头或萤藻拿去灯塔添上，不然${fm}要摸上岸了。`,target:e}:a?{who:`spirit`,text:`退潮啦！灯塔亮了，潮水会送来${a}。捡到了，想吃新菜的客人才会上门。`}:{who:`spirit`,text:`退潮啦，天黑前把沙滩上的东西捡回来。`};let o=t.restaurant.guests.find(e=>e.big&&e.state!==`leave`);if(o)return{who:`spirit`,text:`${o.def.name}来了！先把它招待好，小客人们会等一等的。`};if(n.spring&&t.restaurant.bigAt>0)return{who:`spirit`,text:`今天是大潮，大妖怪就要到了。`};let s=t.restaurant.guests.find(e=>e.gift&&e.waiting);if(s)return{who:`spirit`,voiced:!0,text:`${s.def.name}是带着宝贝来的稀客！把它想吃的菜端上去，宝贝就是你的——那是换机器人用的。`};let c=t.goalLack();return t.merchant.present?{who:`spirit`,text:`人类的商船靠岸了，行商在码头尽头等着呢。`}:pm(n.day)&&t.merchantAt>0?{who:`spirit`,text:`听说今天会有人类的商船经过。`}:t.morning&&t.tide.remaining()>0?{who:`spirit`,text:`潮水还没涨满，沙滩上还留着些东西。趁水漫上来之前去捡！`}:a?{who:`spirit`,text:`${a}还没捡到过。等退潮去沙滩上找找——捡到了，想吃新菜的客人才会上门。`}:!t.restaurant.guests.length&&k_(n,`wood`)<4?{who:`spirit`,text:`木头不多了。走到树跟前按空格，可以砍树。`}:c?{who:`spirit`,text:`想引来大潮和下一位大妖：${c}。${this.lackTip()}够了，第二天就是大潮。`}:!n.spring&&t.springTomorrow()?{who:`spirit`,text:`好感和氛围都够啦！明天一早就是大潮，备好食材等大妖上岛。`}:{who:`spirit`,text:`涨潮营业中。客人头上是它想吃的菜，按 C 开炉。`}}lackTip(){let e=this.game.goalView();return!e||e.met?``:!e.atmosOk&&!e.favorOk?`多招待客人，再按 B 多摆些装饰。`:e.atmosOk?`把上门的客人都招待好就够了。`:`按 B 再做几样装饰摆上去。`}},B1=`#8ff0e0`,V1=`#ffe9a8`,H1=e=>{let t=e-1;return 1+2.9*t*t*t+1.9*t*t},U1=[0,3.1,6.4,9.3];function W1(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.translate(256,256),t.strokeStyle=`#ffffff`,t.lineCap=`round`;for(let[e,n]of[[244,5],[226,2],[150,3],[142,1.5]])t.lineWidth=n,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.lineWidth=3;for(let e=0;e<24;e++)t.save(),t.rotate(e/24*Math.PI*2),t.beginPath(),e%3==0?t.arc(0,-188,13,0,Math.PI*2):e%3==1?(t.moveTo(-12,-180),t.quadraticCurveTo(-4,-200,0,-186),t.quadraticCurveTo(4,-172,12,-192)):(t.moveTo(0,-204),t.lineTo(9,-186),t.lineTo(0,-172),t.lineTo(-9,-186),t.closePath()),t.stroke(),t.restore();t.lineWidth=2.5,t.beginPath();for(let e=0;e<=7;e++){let n=e*3/7*Math.PI*2-Math.PI/2;t[e?`lineTo`:`moveTo`](Math.cos(n)*142,Math.sin(n)*142)}t.stroke();let n=new Ki(e);return n.colorSpace=Re,n}function G1(e){return e.updateWorldMatrix(!0,!0),e.children.filter(e=>!e.isLight&&!e.userData.baked).map(e=>{let t=new Ln().setFromObject(e);return{o:e,y:(t.min.y+t.max.y)/2,h:t.max.y-t.min.y,c:t.getCenter(new z),pos:e.position.clone(),scale:e.scale.clone(),rotY:e.rotation.y}}).filter(e=>Number.isFinite(e.y)).sort((e,t)=>e.y-t.y)}function K1(e){for(let t of e)t.o.visible=!0,t.o.position.copy(t.pos),t.o.scale.copy(t.scale),t.o.rotation.y=t.rotY}var q1=class{constructor(e){this.game=e,this.run=null;let t=e.world;this.setBaked(!1),this.tierParts=t.shop.tiers.map(e=>e?G1(e):null),this.towerParts=t.lighthouse.models.map(e=>e?G1(e.group):null),this.setBaked(!0);let n=W1();this.circle=new oi(new Co(1,1),new Jr({map:n,color:B1,transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2})),this.circle.rotation.x=-Math.PI/2,this.circle.visible=!1,e.scene.add(this.circle),this.circle2=this.circle.clone(),this.circle2.material=this.circle.material.clone(),e.scene.add(this.circle2),this.tileGroup=new B,e.scene.add(this.tileGroup)}get active(){return!!this.run}setBaked(e){let t=this.game.world;t.shop.setBaked(e),t.lighthouse.setBaked(e)}apply(e,t=1){let n=this.game,r=n.world;Jd(t),r.deck.rebuild(),K.built=e,r.deck.group.visible=e,r.shop.group.visible=e,r.shop.setLevel(t),r.scenery.setCleared(e?t:0);for(let e of[...this.tierParts,...this.towerParts])e&&K1(e);this.setBaked(!0),this.clearTiles(),this.circle.visible=this.circle2.visible=!1,this.run=null,n.buildView=null}clearTiles(){for(let e of[...this.tileGroup.children])this.tileGroup.remove(e),e.userData.shared||e.material.dispose()}start(e){this.raise(0,1,e)}expand(e,t){this.raise(e-1,e,t)}raise(e,t,n){let r=this.game,i=r.world,a=Ad(7+t),o=e>0?qd(e):{cols:0,rows:0,w:0,d:0};this.apply(e>0,t),this.setBaked(!1),i.deck.group.visible=!0,i.shop.group.visible=!0;let s=i.deck.top;if(s.visible=!1,e>0){let e=new oi(new Xi(o.w,.3,o.d),s.material);e.position.set(K.x0+o.w/2,K.h-.15,K.z0+o.d/2),e.receiveShadow=!0,e.userData.shared=!0,this.tileGroup.add(e)}let c=s.material.map.clone();c.needsUpdate=!0,c.repeat.set(.5,.5);let l=new Xi(K.cell-.05,.3,K.cell-.05),u=[];for(let e=0;e<K.cols;e++)for(let t=0;t<K.rows;t++){if(e<o.cols&&t<o.rows)continue;let n=new oi(l,new Bo({map:c,roughness:.9,emissive:B1,emissiveIntensity:0}));n.receiveShadow=!0;let r=K.x0+(e+.5)*K.cell,i=K.z0+(t+.5)*K.cell;n.position.set(r,zd-1.2,i),n.visible=!1,this.tileGroup.add(n),u.push({m:n,x:r,z:i,key:e+(K.rows-1-t)+a()*.9,spin:(a()-.5)*2.4})}u.sort((e,t)=>e.key-t.key);let d=.085;u.forEach((e,t)=>e.at=1+t*d);let f=1+u.length*d+.5,p=i.deck.group.children.filter(e=>e!==i.deck.grid&&e!==s);p.forEach((e,t)=>{e.userData.cScale=e.scale.clone(),e.visible=!1,e.userData.at=f+t*.07});let m=f+p.length*.07+.4,h=this.tierParts[t],g=h.length,_=U(g*.075,3.2,6.4),v=Zd.y+U1[t];h.forEach((e,t)=>{e.o.visible=!1,e.at=m+t/g*_+a()*.12,e.fromAbove=e.y>v,e.spin=(a()-.5)*1.6,e.done=!1});let y=new z(K.cx,zd,K.cz-1.4);this.begin({tiles:u,trim:p,top:s,parts:h,old:[],deckEnd:f,trimEnd:m,end:m+_+1.1,onDone:n,center:y,size:17+(t-1)*3,spread:13+(t-1)*3,total:u.length+g,level:t,fx:new z(Zd.x,Zd.y+2.5+(t-1)*2.6,Zd.z),fxSpread:new z(7,3,3),finish:()=>this.apply(!0,t)}),r.stove.channel={pos:new z(K.cx,K.h+2.3,K.z0+K.d+1.2)}}raiseTower(e,t){let n=this.game,r=n.world.lighthouse,i=r.level,a=Ad(31+e),o=this.towerParts[i],s=this.towerParts[e];for(let e of this.towerParts)e&&K1(e);this.setBaked(!1),[...o].reverse().forEach((e,t)=>{e.at=.9+t/o.length*1.7,e.gone=!1});let c=2.6+.8,l=s.length,u=3.4+e*.9,d=r.models[e],f=Xd.y+.45+d.H+.9;d.group.visible=!0,s.forEach((e,t)=>{e.o.visible=!1,e.at=c+t/l*u+a()*.1,e.fromAbove=e.y>f,e.spin=(a()-.5)*1.2,e.done=!1});let p=new z(Xd.x,zd,Xd.z);this.begin({tiles:[],trim:[],top:null,parts:s,old:o,deckEnd:0,trimEnd:-1,end:c+u+1,onDone:t,center:p,size:11,spread:7.5,total:l,level:e,swapAt:3.1000000000000005,swap:()=>r.setLevel(e),fx:new z(Xd.x,Xd.y+d.H*.55,Xd.z),fxSpread:new z(4,d.H*.9,4),finish:()=>{for(let e of this.towerParts)e&&K1(e);this.setBaked(!0),r.setLevel(e),this.circle.visible=this.circle2.visible=!1,this.run=null}});let m=r.doorWorld;n.stove.channel={pos:new z(m.x+(m.x-Xd.x)*.5,zd+2.6,m.z+(m.z-Xd.z)*.5)}}begin(e){this.circle.visible=this.circle2.visible=!0,this.circle.position.set(e.center.x,zd+.06,e.center.z),this.circle2.position.set(e.center.x,zd+.08,e.center.z),this.run={t:0,wispT:0,swapped:!1,...e},this.game.audio.play(`magic`)}update(e,t){let n=this.run;if(!n)return;let r=this.game;n.t+=e;let i=U(n.t/n.end,0,1),a=Math.min(1,n.t/.9)*(1-U((n.t-n.end+.8)/.8,0,1)),o=n.size+Math.sin(t*2)*.3;if(this.circle.scale.setScalar(o*Math.min(1,.4+n.t*.8)),this.circle2.scale.setScalar(o*.62),this.circle.rotation.z=t*.35,this.circle2.rotation.z=-t*.6,this.circle.material.opacity=a*.75,this.circle2.material.opacity=a*.6,n.wispT-=e,n.wispT<=0){n.wispT=.07;let e=new z(n.center.x+(Math.random()-.5)*n.spread,zd+.1,n.center.z+(Math.random()-.5)*n.spread);r.fx.sprite(r.fx.tex.soft,e,{color:Math.random()<.3?V1:B1,size:.22,vel:new z(0,1.6+Math.random()*1.6,0),life:1.3,additive:!0})}let s=0;for(let e of n.tiles){let t=U((n.t-e.at)/.5,0,1);if(t<=0)continue;s++,e.m.visible||(e.m.visible=!0,r.audio.play(`tick`,s/n.total));let i=H1(t);e.m.position.y=zd-1.2+(K.h-.15-(zd-1.2))*i,e.m.rotation.y=e.spin*(1-t)**2,e.m.scale.setScalar(.3+.7*Math.min(1,t*1.6)),e.m.material.emissiveIntensity=(1-U((n.t-e.at)/1.1,0,1))*1.6,t>=1&&!e.landed&&(e.landed=!0,s%4==0&&r.fx.ring(new z(e.x,K.h+.03,e.z),1.1,B1))}for(let e of n.trim){let t=U((n.t-e.userData.at)/.4,0,1);if(t<=0)continue;e.visible||(e.visible=!0,r.audio.play(`tick`,.5+Math.random()*.2));let i=e.userData.cScale,a=H1(t);e.scale.set(i.x*a,i.y*a,i.z*a)}!n.swapped&&n.top&&n.t>n.trimEnd&&(n.swapped=!0,this.clearTiles(),n.top.visible=!0,K.built=!0,r.fx.ring(new z(K.cx,K.h+.05,K.cz),8+n.level,`#ffffff`),r.audio.play(`build`),r.shake=.15);for(let e of n.old){let t=U((n.t-e.at)/.55,0,1);if(t<=0||e.gone)continue;let i=t*t;e.o.position.set(e.pos.x,e.pos.y+i*1.8,e.pos.z);let a=1-i*.9;e.o.scale.set(e.scale.x*a,e.scale.y*a,e.scale.z*a),e.o.rotation.y=e.rotY+i*1.4,t>=1&&(e.gone=!0,e.o.visible=!1,r.fx.sparkle(e.c,Math.random()<.5?V1:B1,4),r.audio.play(`tick`,1-Math.random()*.4))}n.swap&&!n.swapDone&&n.t>n.swapAt&&(n.swapDone=!0,n.swap(),r.fx.ring(new z(n.center.x,zd+.5,n.center.z),6,`#ffffff`),r.audio.play(`build`));let c=0;for(let e of n.parts){c++;let t=U((n.t-e.at)/.55,0,1);if(t<=0||e.done)continue;e.o.visible||(e.o.visible=!0,c%2==0&&r.audio.play(`tick`,(n.tiles.length+c)/n.total),c%5==0&&r.fx.sparkle(e.c,B1,5));let i=H1(t),a=(e.fromAbove?4.5:-(1.2+Math.min(e.h,2.5)*.6))*(1-i);e.o.position.set(e.pos.x,e.pos.y+a,e.pos.z);let o=.15+.85*Math.min(1,i);e.o.scale.set(e.scale.x*o,e.scale.y*o,e.scale.z*o),e.o.rotation.y=e.rotY+e.spin*(1-t)**2,t>=1&&(e.done=!0,e.o.position.copy(e.pos),e.o.scale.copy(e.scale),e.o.rotation.y=e.rotY)}if(i>=1){let e=n.onDone;n.finish(),r.stove.channel=null;for(let e=0;e<6;e++){let t=new z((Math.random()-.5)*n.fxSpread.x,(Math.random()-.5)*n.fxSpread.y,(Math.random()-.5)*n.fxSpread.z);r.fx.sparkle(n.fx.clone().add(t),e%2?V1:B1,14)}r.fx.ring(new z(n.center.x,K.h+.05,n.center.z),n.size*.65,V1),r.audio.play(`upgrade`),r.shake=.25,e?.()}}},J1=12,Y1=21,X1=(e,t,n)=>new z(e,t,n),Z1=e=>Ed(0,1,e),Q1=(e,t=0,n=0)=>X1(4.2+.185*e+.983*t,n,21.5+.983*e-.185*t),$1=e=>{let t=U(e,0,1)-1;return 1+2.7*t*t*t+1.7*t*t},e0=`
uniform float uTime; uniform float uGlow; uniform float uRing; uniform float uR; uniform float uDread; uniform vec2 uDreadAt;
varying vec2 vP;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main(){
  float r = length(vP);
  float n = noise(vP * 0.16 + uTime * 0.05) * 0.6 + noise(vP * 0.55 - uTime * 0.08) * 0.4;
  vec3 col = vec3(0.005, 0.012, 0.04) + vec3(0.006, 0.016, 0.035) * n;
  // Human-side swell
  col += vec3(0.008, 0.016, 0.03) * smoothstep(0.5, 0.95, noise(vec2(vP.x * 0.07 + uTime * 0.06, vP.y * 0.32)));
  // The yokai sea glows from below
  float inside = smoothstep(uR + 1.5, uR - 6.0, r);
  float ang = atan(vP.y, vP.x);
  vec3 yk = mix(vec3(0.08, 0.5, 0.56), vec3(0.5, 0.26, 0.74), 0.5 + 0.5 * sin(ang * 3.0 + r * 0.22 - uTime * 0.25));
  float swirl = 0.5 + 0.5 * sin(r * 0.85 - uTime * 0.7 + n * 5.0 + ang * 2.0);
  col += yk * inside * uGlow * (0.22 + 0.6 * swirl * n);
  col += vec3(0.8, 1.0, 0.95) * smoothstep(0.86, 0.97, noise(vP * 2.2 + uTime * 0.15)) * inside * uGlow * 0.3;
  // The line of light the lamps draw between them
  float dr = (r - uR) * 2.4;
  float line = exp(-dr * dr);
  col += vec3(1.0, 0.74, 0.36) * line * uRing * (0.42 + 0.16 * sin(ang * 24.0 - uTime * 2.0));
  // Where something hateful is rising, the glow goes out of the water and a red light comes up in its place.
  float dd = length(vP - uDreadAt);
  float pool = uDread * smoothstep(15.0, 3.0, dd);
  col = mix(col, vec3(0.012, 0.002, 0.02), pool * 0.88);
  col += vec3(0.6, 0.05, 0.08) * pool * (0.1 + 0.5 * swirl * n);
  col = mix(col, vec3(0.0018, 0.003, 0.0144), smoothstep(50.0, 140.0, r));
  gl_FragColor = vec4(col, 1.0);
}`;function t0(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Ki(e)}function n0(){let e=new Sn;e.background=new V(`#060a20`),e.fog=new xn(`#060a20`,.009),e.add(new us(`#a8bcff`,`#1c2448`,1.25));let t=new Ds(`#dfe6ff`,1.6);t.position.set(-24,40,18),e.add(t);let n=new Ss(42,window.innerWidth/window.innerHeight,.1,600),r={uTime:{value:0},uGlow:{value:0},uRing:{value:0},uR:{value:Y1},uDread:{value:0},uDreadAt:{value:new R}},i=new oi(new Qi(170,96),new Ro({uniforms:r,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:e0}));i.rotation.x=-Math.PI/2,e.add(i);let a=[];for(let e=0;e<500;e++){let e=Math.random()*Math.PI*2,t=.08+Math.random()*1.2;a.push(Math.cos(e)*Math.cos(t)*320,Math.sin(t)*320,Math.sin(e)*Math.cos(t)*320)}let o=new gr;o.setAttribute(`position`,new ir(a,3)),e.add(new Ui(o,new Ri({color:`#dfe8ff`,size:1.5,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));let s=W(`#e6d6a6`),c=W(`#7fb464`),l=W(`#f6f0e2`),u=W(`#d4452f`),d=W(`#3b3a42`),f=Nd([[.001,.7],[1.1,.6],[2,.28],[2.6,0],[2.9,-.9],[.001,-.9]],24),p=new Do(1.25,18,10),m=Nd([[.001,0],[.4,0],[.27,1.8],[.001,1.8]],18),h=new $i(.325,.36,.5,18),g=new $i(.4,.34,.1,18),_=new Do(.22,14,10),v=new ea(.34,.4,14),y=new ea(.95,9,16,1,!0);y.translate(0,-4.5,0),y.rotateX(-Math.PI/2);let b={vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uOpacity; varying vec2 vUv; void main(){ gl_FragColor = vec4(1.0, 0.84, 0.56, uOpacity * pow(clamp(vUv.y, 0.0, 1.0), 1.7)); }`},x=new Do(.34,10,8),S=W(`#5c9a52`),C=new wo(.86,1,48);C.rotateX(-Math.PI/2);let w=t0(),T=[];for(let t=0;t<J1;t++){let n=t/J1*Math.PI*2,r=new B;r.position.set(Math.cos(n)*Y1,-3.2,Math.sin(n)*Y1),r.rotation.y=t*1.7,e.add(r);let i=new oi(f,s);i.scale.set(1,1,.82+t%3*.1),r.add(i);let a=new oi(p,c);a.position.y=.42,a.scale.set(1,.32,.85),r.add(a);let o=new B;o.position.y=.72,o.scale.setScalar(.001),r.add(o),o.add(new oi(m,l));let E=new oi(h,u);E.position.y=.7,o.add(E);let D=new oi(g,d);D.position.y=1.84,o.add(D);let O=new Bo({color:`#fff7dc`,emissive:`#ffd27a`,emissiveIntensity:0}),k=new oi(_,O);k.position.y=2.08,o.add(k);let A=new oi(v,u);A.position.y=2.48,o.add(A);let ee=new Vr(new Dr({map:w,color:`#ffd27a`,transparent:!0,opacity:0,depthWrite:!1,blending:2}));ee.position.y=2.08,o.add(ee);let j=new Ro({...b,uniforms:{uOpacity:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2}),te=new B;te.position.y=2.08,o.add(te);let M=new oi(y,j),N=new oi(y,j);N.rotation.y=Math.PI,te.add(M,N);for(let e=0;e<3;e++){let n=new oi(x,S),i=t*2.1+e*2.2;n.position.set(Math.cos(i)*(.75+e*.12),.72,Math.sin(i)*(.6+e*.1)),n.scale.set(1,.7+e%2*.3,1),r.add(n)}let P=new oi(C,new Jr({color:`#bff6ee`,transparent:!0,opacity:0,depthWrite:!1,blending:2}));P.position.set(r.position.x,.04,r.position.z),e.add(P),T.push({g:r,lh:o,lampMat:O,glow:ee,beam:te,beamMat:j,ripple:P,a:n})}let E=[{id:`whale`,r:7,y:2.2,sp:.16,ph:0,s:1.25},{id:`dragon`,r:12.5,y:2.6,sp:-.14,ph:2.4,s:1},{id:`jelly`,r:4,y:1.5,sp:.5,ph:1,s:2.2},{id:`puffer`,r:10,y:1.3,sp:.36,ph:4,s:2.2},{id:`seahorse`,r:15,y:1.2,sp:.3,ph:5.2,s:2.2},{id:`octo`,r:16,y:1.2,sp:-.26,ph:.6,s:2.2},{id:`angler`,r:9,y:1.4,sp:-.4,ph:3.2,s:2.2},{id:`seabunny`,r:13.5,y:1.2,sp:.42,ph:1.9,s:2.2}].map(t=>{let n=gg(t.id);return n.root.scale.setScalar(t.s),e.add(n.root),{...t,m:n}}),D=Sg();D.scale.setScalar(.5),e.add(D);let O=Sg(),k=Sg();for(let t of[O,k])t.scale.setScalar(.5),t.visible=!1,e.add(t);let A=new Bo({color:`#0b0f2c`,roughness:.45,emissive:`#121a52`,emissiveIntensity:.55}),ee=new B,j=new oi(new Do(4.2,40,28),A);j.scale.set(1,1.12,1),ee.add(j);let te=new Bo({color:`#ff5a3a`,emissive:`#ff3a1c`,emissiveIntensity:0}),M=[];for(let e of[-1,1]){let t=new oi(new Do(.62,20,14),te);t.position.set(e*1.45,1.5,3.6),t.scale.set(1,.48,.35),t.rotation.z=e*.4,ee.add(t);let n=new Vr(new Dr({map:w,color:`#ff4326`,transparent:!0,opacity:0,depthWrite:!1,blending:2}));n.position.set(e*1.5,1.5,4),n.scale.setScalar(2.6),ee.add(n),M.push(n)}ee.visible=!1,e.add(ee);let N=new da([X1(0,-2,0),X1(.15,1.2,0),X1(.7,3.1,0),X1(1.9,4.2,0),X1(3,3.9,0),X1(3.5,3,0)]),P=new ko(N,28,1,10,!1),ne=P.attributes.position;for(let e=0;e<=28;e++){let t=N.getPointAt(e/28),n=wd(.6,.09,(e/28)**.8);for(let r=0;r<=10;r++){let i=e*11+r;ne.setXYZ(i,t.x+(ne.getX(i)-t.x)*n,t.y+(ne.getY(i)-t.y)*n,t.z+(ne.getZ(i)-t.z)*n)}}P.computeVertexNormals();let re=[];for(let t=0;t<5;t++){let t=new oi(P,A);t.visible=!1,e.add(t),re.push(t)}return{scene:e,camera:n,uniforms:r,islands:T,yokai:E,ship:D,stray:O,doomed:k,umi:ee,eyeMat:te,eyeGlows:M,arms:re,wreckRings:[0,1].map(()=>{let t=new oi(C,new Jr({color:`#bff6ee`,transparent:!0,opacity:0,depthWrite:!1,blending:2}));return e.add(t),t})}}var r0=class{constructor(e){this.game=e,this.active=!1,this.time=0,this.legend=null,this.fadeEl=null}build(){if(this.legend)return;this.game,this.legend=n0(),this.kid=yg(),this.kid.root.scale.setScalar(.62),this.friends=[`jelly`,`puffer`,`seahorse`].map(e=>{let t=gg(e);return t.root.scale.setScalar(1.05),t}),this.whale=gg(`whale`),this.boat=Sg(),this.actors=new B,this.actors.add(this.kid.root,this.whale.root,this.boat,...this.friends.map(e=>e.root)),this.buildMarket(),this.actors.visible=!1;let e=this.legend,t=[{stage:`legend`,dur:6.2,lines:[`在世界尽头的外海，有一片不属于人类的海。`],cam:e=>[X1(0,wd(46,34,Z1(e)),wd(60,47,Z1(e))),X1(0,0,3)]},{stage:`legend`,dur:6.4,lines:[`那里住着妖怪——有的比船还大，有的比贝壳还小。`],cam:(t,n)=>{let r=e.yokai[0].m.root.position,i=n*.16+1.9+t*.5;return[X1(r.x+Math.cos(i)*11,4.2+t*1.2,r.z+Math.sin(i)*11),X1(r.x*.8,2,r.z*.8)]}},{stage:`legend`,dur:12.5,lines:[`很久以前，为了不再互相惊扰，人与妖怪立下了一个约定。`,`妖怪们沿着自家海域的边界，从海底托起了一座座小岛。`],cam:e=>{let t=.5+Z1(e)*.75;return[X1(Math.cos(t)*41,wd(7.5,12,e),Math.sin(t)*41),X1(Math.cos(t+.5)*12,.5,Math.sin(t+.5)*12)]}},{stage:`legend`,dur:6.6,lines:[`人类则在每一座岛上，建起一座灯塔。`],cam:e=>[X1(wd(29.5,28,e),wd(2.6,3.8,e),wd(6.5,8.5,e)),X1(Y1,2.3,0)]},{stage:`legend`,dur:7.2,lines:[`灯塔连成一圈，圈住的，就是妖怪的海。`],cam:e=>[X1(0,wd(40,62,Z1(e)),wd(36,30,Z1(e))),X1(0,0,1)]},{stage:`legend`,dur:12,lines:[`从那以后，出海的人都记得一句话——`,`看见灯塔，就该掉头了。再往前，是妖怪的家。`],cam:()=>{let t=e.ship.position,n=X1(Math.cos(this.shipA),0,Math.sin(this.shipA)),r=X1(-n.z,0,n.x);return[t.clone().addScaledVector(n,13).addScaledVector(r,-5.5).setY(5.4),t.clone().addScaledVector(n,-9).setY(.2)]}},{stage:`legend`,dur:13.5,fov:34,lines:[`可总有些运气不好的船，没看见灯光，一头闯了进来。`,`运气好的，会遇上对人类友善的大妖——它护着船，一路把人送出这片海。`],cam:t=>{let n=e.stray.position,r=X1(Math.cos(this.strayA),0,Math.sin(this.strayA)),i=X1(-r.z,0,r.x),a=e.yokai[0].m.root.position;return[r.clone().multiplyScalar(wd(34,46,Z1(U((t-.5)/.5,0,1)))).addScaledVector(i,-7.5).setY(wd(7.6,5,Z1(t))),n.clone().lerp(a,.4*Z1(U(t/.4,0,1))).setY(1.3)]}},{stage:`legend`,dur:13.5,fov:31,lines:[`运气不好的，碰上的是讨厌人类的那一些……`,`船沉进了海底，再也没有回去。它们，也成了传说的一部分。`],cam:e=>{let t=X1(Math.cos(this.doomA),0,Math.sin(this.doomA)),n=X1(-t.z,0,t.x);return[t.clone().multiplyScalar(wd(30,27,Z1(e))).addScaledVector(n,wd(-2.4,-1.2,e)).setY(wd(3,5,Z1(e))),t.clone().multiplyScalar(7.5).setY(wd(3.3,1,Ed(.55,1,e)))]}},{stage:`trade`,id:`approach`,dur:7.6,lines:[`不过，灯光也引来了好奇的妖怪。对人类友善的它们，会主动游到灯塔下面来。`],cam:e=>[Q1(wd(34,29.5,Z1(e)),.9,wd(2.3,3,e)),X1(-1.5,5,2)]},{stage:`trade`,id:`market`,dur:12,lines:[`有的带着海里的宝贝，来换一些陆地上才有的东西。`,`有的只是想尝一尝——人类用火做出来的饭，到底是什么味道。`],cam:e=>{let t=Z1(e);return[X1(wd(2.6,.2,t),wd(4.5,4.2,t),wd(-4,-3.4,t)),X1(wd(2.5,0,t),1.15,3.6)]}},{stage:`raid`,dur:12.6,lines:[`但并不是所有妖怪，都这么友善。`,`夜里灯一暗，不怀好意的家伙就会摸上岸——偷走看上的东西，甚至拆掉人类的房子……`],cam:e=>{let t=Z1(U(e*12.6/7.2,0,1));return[X1(wd(2.9,2.5,t),wd(1.7,3.3,t),wd(27.5,10.6,t)),X1(wd(2.6,1.7,t),wd(1,1.1,t),wd(16,2.6,t))]}},{stage:`memory`,dur:12.5,lines:[`我的家族，世世代代守着其中的一座。`,`小时候，我在这座岛上住过一个夏天。我见过世人没见过的妖怪，还和其中几只成了朋友。`],cam:e=>{let t=Z1(e),n=Z1(U((e-.2)/.5,0,1));return[X1(wd(5.5,3.8,t),wd(2.7,3.1,t),wd(22.5,17.6,t)),X1(wd(-6.2,.2,n),wd(9.6,2.2,n),wd(0,9.6,n))]}},{stage:`arrival`,dur:11,lines:[`后来，守塔的家人一个个离开了。灯，也跟着熄了。`,`现在，轮到我了。`],cam:()=>{let e=this.boat.position;return[X1(e.x+5.5,5.6,e.z+14.5),X1(wd(e.x,-6,.3),2.4,wd(e.z,-2,.3))]}}],n=0;this.marks=[];for(let e of t){e.start=n;let t=e.dur/e.lines.length;e.lines.forEach((r,i)=>this.marks.push({t:n+i*t,text:r,shot:e})),n+=e.dur}this.shots=t,this.total=n,this.shipA=.262,this.strayA=3.403,this.doomA=2.356}buildMarket(){let e=(e,t,n,r=0,i=0,a=this.stall)=>(e.position.set(t,cf(t,n)+r,n),e.rotation.set(0,i,0),e.userData.home={p:e.position.clone(),r:i},a.add(e),e);this.stall=new B,this.tables=[e(w_(`table`),-1.2,2.2),e(w_(`table`),.9,2.25),e(w_(`table`),3.2,2.4)],this.posts=[e(w_(`lanternPost`),-2.7,1.3),e(w_(`lanternPost`),4.8,1.5)],this.dishes=[e(v_(`skewer`),-1.2,2.1,.46),e(v_(`soup`),.9,2.15,.46)],this.crate=e(f_(`crate`),-2.45,2.35,0,.5),this.crate.scale.setScalar(1.3),this.goods=[e(f_(`wood`),3,2.3,.47,.5),e(f_(`iron`),3.42,2.42,.47,1.3)],this.traders=new B,this.elder=yg(),this.elder.lantern.remove(this.elder.light),this.elder.root.scale.setScalar(1.06),e(this.elder.root,-.15,2.1,0,1.25,this.traders),this.pedlar=xg(`#5b6f8a`),e(this.pedlar.root,4.4,2.65,0,-1.35,this.traders),this.patrons=[{id:`jelly`,spot:[-1.2,3.1],look:[-1.2,2.2],sea:[0,-1.2],eat:!0},{id:`puffer`,spot:[.9,3.15],look:[.9,2.2],sea:[1.9,.4],eat:!0},{id:`octo`,spot:[2.7,3.45],look:[3.2,2.4],sea:[.7,1.35]},{id:`seahorse`,spot:[3.85,3.8],look:[4.4,2.65],sea:[3.4,-.5]},{id:`angler`,spot:[-3.3,3.9],look:[-1.2,2.2],sea:[4.7,1],from:[-5.6,7.4]},{id:`seabunny`,spot:[1.85,4.4],look:[.9,2.2],sea:[5.9,-1.1],from:[2.4,9.5]}].map(e=>{let t=gg(e.id);return t.root.scale.setScalar(1.1),this.traders.add(t.root),{...e,m:t}}),this.pearl=f_(`snail`,2),this.pearl.scale.setScalar(1.25),this.pearl.userData.beam&&(this.pearl.userData.beam.visible=!1),this.gift=f_(`gift`),this.traders.add(this.pearl,this.gift);let t=(e,t)=>(e.scale.setScalar(t),e.visible=!1,e);this.raidGroup=new B,this.raiders=[{kind:`shrimp`,from:[1,21.5],to:[-1.2,3.1],delay:0,loot:t(w_(`table`),.5)},{kind:`shrimp`,from:[3,23],to:[.9,3.15],delay:.5,loot:t(v_(`soup`),1.3)},{kind:`shrimp`,from:[-.6,21],to:[-2.45,3.3],delay:.25,loot:t(f_(`crate`),.95)},{kind:`crab`,from:[3.4,24.5],to:[3.2,3.45],delay:.8}].map(e=>{let t=Mg(e.kind);return e.loot&&t.carry.add(e.loot),this.raidGroup.add(t.root),{...e,m:t}}),this.actors.add(this.stall,this.traders,this.raidGroup)}resetMarket(){for(let e of[...this.tables,...this.posts,...this.dishes,...this.goods,this.crate])e.visible=!0,e.position.copy(e.userData.home.p),e.rotation.set(0,e.userData.home.r,0);for(let e of this.raiders)e.loot&&(e.loot.visible=!1);this.beat={},this.kick=0,this.heartT=1.2}start(e){let t=this.game;this.build(),this.onDone=e,this.active=!0,this.time=0,this.stage=null,this.ending=0,this.beat={},this.whaleYaw=null,t.ui.cine(!0),t.ui.setWaypoint(null),this.fadeEl||(this.fadeEl=document.createElement(`div`),this.fadeEl.className=`cine-fade`,t.ui.$(`cine`).prepend(this.fadeEl)),this.saved={fov:t.camera.fov}}next(){if(!this.active||this.ending)return;let e=this.marks.find(e=>e.t>this.time+.05);e?this.time=e.t:this.ending=.001}skip(){this.active&&!this.ending&&(this.ending=.001)}setStage(e){if(this.stage===e)return;this.stage=e;let t=this.game,n=document.getElementById(`app`);n.classList.toggle(`memory`,e===`memory`),n.classList.toggle(`legend`,e===`legend`);let r=e!==`legend`;t.renderPass.scene=r?t.scene:this.legend.scene,t.renderPass.camera=r?t.camera:this.legend.camera,this.actors.visible=r,r&&!this.actors.parent&&t.scene.add(this.actors);let i=e===`memory`,a=e===`trade`,o=e===`raid`,s=e===`arrival`;this.kid.root.visible=i,this.whale.root.visible=i,this.friends.forEach(e=>e.root.visible=i),this.stall.visible=a||o,this.traders.visible=a,this.raidGroup.visible=o,(a||o)&&this.resetMarket(),this.boat.visible=s,t.player.m.root.visible=s,t.world.stash.group.visible=s,t.stove.m.root.visible=s,r&&t.world.lighthouse.setLevel(s?t.state.lhLevel:2),t.lhFlare=a?.9:i?.6:0,t.lhForce=a||i?1:o?.06:null,t.clockVal=a?.34:o?.925:i?.25:.212,t.camera.fov=i?46:this.saved.fov,t.camera.updateProjectionMatrix()}resize(){this.legend&&(this.legend.camera.aspect=window.innerWidth/window.innerHeight,this.legend.camera.updateProjectionMatrix())}update(e,t){if(!this.active)return;let n=this.game;if(this.ending){if(this.ending+=e,this.fadeEl.style.opacity=U(this.ending/.9,0,1),this.ending>1.1)return this.finish()}else this.time+=e,this.time>=this.total-1&&(this.ending=.001);let r=Math.min(this.time,this.total-.01),i=this.shots[0];for(let e of this.shots)e.start<=r&&(i=e);let a=r-i.start,o=U(a/i.dur,0,1);this.setStage(i.stage);let s=``;for(let e of this.marks)e.t<=r&&(s=e.text);if(n.ui.subtitle(s),!this.ending){let e=this.shots[this.shots.indexOf(i)+1],t=this.shots[this.shots.indexOf(i)-1],n=0;e&&e.stage!==i.stage&&(n=Math.max(n,U((a-(i.dur-.6))/.6,0,1))),t&&t.stage===i.stage||(n=Math.max(n,1-U(a/.8,0,1))),this.fadeEl.style.opacity=n}i.stage===`legend`?this.updateLegend(r,t,e):i.stage===`trade`?this.updateTrade(i,o,t,e):i.stage===`raid`?this.updateRaid(a,t,e):i.stage===`memory`?this.updateMemory(t,e):this.updateArrival(o,t);let c=i.stage===`legend`?this.legend.camera:n.camera;i.stage===`legend`&&c.fov!==(i.fov??42)&&(c.fov=i.fov??42,c.updateProjectionMatrix());let[l,u]=i.cam(o,t);this.kick>0&&(this.kick=Math.max(0,this.kick-e),l.x+=(Math.random()-.5)*this.kick*.7,l.y+=(Math.random()-.5)*this.kick*.7),c.position.copy(l),c.lookAt(u)}updateTrade(e,t,n,r){let i=this.game;i.waterLevel=Wd;let a=e.id===`approach`;if(this.elder.root.visible=this.pedlar.root.visible=this.pearl.visible=this.gift.visible=!a,this.patrons.forEach((e,r)=>{let o=e.m,s,c,l,u,d=!0;if(a){let a=Q1(wd(22,10.5,t)+e.sea[0],e.sea[1]+Math.sin(n*.5+r*1.7)*.2);s=a.x,c=a.z,l=i.waterLevel+.5+o.hover+Math.sin(n*1.6+r*1.3)*.16,u=Math.atan2(-.185,-.983)+Math.sin(n*.7+r)*.16}else{let i=e.from?Z1(U(t/.55,0,1)):1;s=e.from?wd(e.from[0],e.spot[0],i):e.spot[0],c=e.from?wd(e.from[1],e.spot[1],i):e.spot[1],l=cf(s,c)+.42+o.hover+Math.sin(n*2.1+r*1.3)*.07,u=Math.atan2(e.look[0]-s,e.look[1]-c),d=i<1}o.root.position.set(s,l,c),o.root.rotation.y=u,o.update(n+r*1.3,{eating:!a&&!!e.eat,moving:d})}),a)return;let o=this.elder;o.body.position.y=Math.sin(n*2.2)*.012,o.armL.rotation.x=-1.15+Math.sin(n*2.6)*.28,o.armR.rotation.x=-.35,o.headG.rotation.y=Math.sin(n*.8)*.3,o.root.rotation.y=1.25+Math.sin(n*.5)*.12,this.pedlar.root.rotation.y=-1.35+Math.sin(n*.7)*.08;let s=this.patrons[2].m.root.position,c=Z1(U((t-.3)/.25,0,1)),l=this.tables[2].position;this.pearl.position.set(wd(s.x+.1,l.x+.05,c),wd(s.y+.25,l.y+.5,c)+Math.sin(c*Math.PI)*.5+Math.sin(n*2.4)*.03*(1-c),wd(s.z-.5,l.z+.12,c)),this.pearl.rotation.y=n*.9;let u=this.patrons[3].m.root.position;if(this.gift.position.set(u.x-.25,u.y-.25+Math.sin(n*2.1)*.04,u.z-.55),this.gift.rotation.y=n*.8,this.heartT-=r,this.heartT<=0){this.heartT=1.5;let e=this.patrons[Math.random()<.5?0:1].m.root.position;i.fx.hearts(e.clone().setY(e.y+.9),1)}}updateRaid(e,t,n){let r=this.game;r.waterLevel=Wd;let i=(t,n,r)=>{e>=n&&!this.beat[t]&&(this.beat[t]=!0,r())};this.raiders.forEach((n,i)=>{let a=n.m,o=Z1(U((e-n.delay)/4.7,0,1)),s=wd(n.from[0],n.to[0],o),c=wd(n.from[1],n.to[1],o),l=Math.atan2(n.to[0]-n.from[0],n.to[1]-n.from[1]),u=+(o<1),d=o>=1;if(n.kind===`crab`){let t=Z1(U((e-7.1)/.55,0,1));s=wd(s,4.2,t),c=wd(c,2.6,t),t>0&&(l=wd(l,Math.atan2(4.8-4.2,-1.1),t)),t>0&&t<1&&(u=1)}else{let t=Z1(U((e-8.4-i*.3)/3.4,0,1));t>0&&(s=wd(n.to[0],n.from[0],t),c=wd(n.to[1],n.from[1],t),l+=Math.PI,u=1,d=!1)}a.root.visible=e>n.delay-.1,a.root.position.set(s,Math.max(cf(s,c),r.waterLevel-.55),c),a.root.rotation.y=l,a.pose(t+i*.9,u,d)}),i(`grab`,6.3,()=>{this.tables[0].visible=this.dishes[0].visible=this.dishes[1].visible=this.crate.visible=!1;for(let e of this.raiders)e.loot&&(e.loot.visible=!0);r.audio.play(`steal`);for(let e of[this.tables[0],this.dishes[1],this.crate])r.fx.puff(e.userData.home.p.clone().setY(e.userData.home.p.y+.4),`#f4e6c8`,6,1.6,.5)});let a=this.tables[2],o=U((e-6.8)/.3,0,1);a.rotation.z=o*.62,a.rotation.x=o*-.22,a.position.y=a.userData.home.p.y+Math.sin(o*Math.PI)*.25-o*.06,i(`smash`,6.8,()=>{for(let e of this.goods)e.visible=!1;r.audio.play(`hit`),this.kick=.35;let e=a.userData.home.p;r.fx.puff(e.clone().setY(e.y+.5),`#e9d6b0`,14,3.2,.7),r.fx.sparkle(e.clone().setY(e.y+.6),`#ffd27a`,8)});let s=this.posts[1],c=U((e-7.7)/.75,0,1)**2;s.rotation.z=-c*1.47,i(`timber`,8.45,()=>{r.audio.play(`timber`),this.kick=.3;let e=s.userData.home.p;r.fx.puff(X1(e.x+2.2,e.y+.3,e.z),`#e9d6b0`,12,2.6,.7)})}updateLegend(e,t,n){let r=this.legend,i=this.shots;r.uniforms.uTime.value=t,r.uniforms.uGlow.value=U(e/2.5,0,1);let a=i[2].start+6.4,o=i[3].start+.5,s=i[4].start+.7;r.uniforms.uRing.value=U((e-s-1.2)/3.5,0,1),r.islands.forEach((n,r)=>{let c=U((e-a-r*.36)/1.5,0,1);n.g.position.y=-3.2+3.2*$1(c)+Math.sin(t*.8+r)*.03;let l=U((e-a-r*.36-.25)/2.2,0,1);n.ripple.scale.setScalar(2.4+l*5),n.ripple.material.opacity=Math.sin(l*Math.PI)*.5;let u=U((e-o-r*.28)/.7,0,1);n.lh.scale.setScalar(Math.max(.001,$1(u)*1.45));let d=U((e-s-r*.26)/.5,0,1);n.lampMat.emissiveIntensity=d*4.5,n.glow.material.opacity=d*.7,n.glow.scale.setScalar(.5+d*2.3+Math.sin(t*3+r)*.15),n.beamMat.uniforms.uOpacity.value=d*.34*(1-.72*U((e-i[7].start)/1.5,0,1)),n.beam.rotation.y=t*.9+r*.7});let c=e-i[6].start,l=U(c/i[6].dur,0,1),u=X1(Math.cos(this.strayA),0,Math.sin(this.strayA)),d=X1(-u.z,0,u.x),f=Z1(U((l-.42)/.16,0,1)),p=wd(14,11.5,Z1(U(l/.42,0,1)))+Z1(U((l-.5)/.5,0,1))*20,m=u.clone().multiplyScalar(p).addScaledVector(d,Math.sin(c*.7)*1.2*(1-f)-2*f);r.stray.visible=c>-.2&&e<i[7].start,r.stray.position.copy(m).setY(.25+Math.sin(t*1.4+1)*.08),r.stray.rotation.y=Math.atan2(u.z,-u.x)+Math.sin(c*.9)*.7*(1-f)+f*Math.PI,r.stray.rotation.z=Math.sin(t*1.2+2)*(.05+.05*(1-f));let h=Z1(U((c-2.4)/4.4,0,1)),g=e-i[7].start,_=X1(Math.cos(this.doomA),0,Math.sin(this.doomA)),v=Z1(U((g-4.8)/1.8,0,1)),y=Z1(U((g-7)/3.6,0,1)),b=v*(1-y*.5),x=_.clone().multiplyScalar(wd(17,9.5,Z1(U(g/4.2,0,1))));r.doomed.visible=g>=0,r.doomed.position.copy(x).setY(.25+Math.sin(t*1.4)*.08*(1-y)-y*2.45),r.doomed.rotation.set(y*.3+Math.sin(t*5.1)*.05*b,Math.atan2(_.z,-_.x),Math.sin(t*1.2)*.04+Math.sin(t*6.3)*.09*b+y*.55);let S=Z1(U((g-2.2)/3.2,0,1))*(1-Z1(U((g-10)/2.6,0,1)));r.umi.visible=g>=0&&S>.001,r.umi.position.copy(_).multiplyScalar(4.4).setY(-5.7+S*6.7+Math.sin(t*.9)*.12),r.umi.rotation.y=Math.atan2(_.x,_.z);let C=U((g-4.3)/.6,0,1)*(1-U((g-11)/1.2,0,1));r.eyeMat.emissiveIntensity=C*(2.3+Math.sin(t*7)*.4);for(let e of r.eyeGlows)e.material.opacity=C*.4;r.arms.forEach((e,n)=>{let r=n/5*Math.PI*2+.5,i=Z1(U((g-4.8-n*.22)/1.3,0,1))*(1-Z1(U((g-8.4-n*.1)/2.4,0,1)));e.visible=g>=0&&i>.001,e.position.set(x.x+Math.cos(r)*2.9,-6.3+i*6,x.z+Math.sin(r)*2.9),e.rotation.set(0,Math.PI-r,-.1-v*.22+Math.sin(t*2.3+n*1.7)*.1)}),r.wreckRings.forEach((e,t)=>{let n=(Math.max(0,g-7.2)*.35+t*.5)%1;e.position.set(x.x,.05,x.z),e.scale.setScalar(1.2+n*5),e.material.opacity=g>7.2?Math.sin(n*Math.PI)*.45:0}),r.uniforms.uDread.value=g<0?0:Z1(U((g-1.2)/3,0,1))*(1-Z1(U((g-10.6)/2.6,0,1))),r.uniforms.uDreadAt.value.set(_.x*7,-_.z*7),g>=6.6&&!this.beat.seize&&(this.beat.seize=!0,this.kick=.4,this.game.audio.play(`hit`));let w=g<0?0:Z1(U((g-1)/1.6,0,1));for(let e of r.yokai){let r=e.ph+t*e.sp,i=e.m.root,a=i.position.x,o=i.position.z;if(i.position.set(Math.cos(r)*e.r,e.y+Math.sin(t*1.3+e.ph)*.25,Math.sin(r)*e.r),i.rotation.y=-r+(e.sp>0?0:Math.PI),e.id===`whale`){if(h>0){let e=m.clone().addScaledVector(d,3.7).addScaledVector(u,-.8).setY(2+Math.sin(t*1.3)*.2);i.position.lerp(e,h);let r=i.position.x-a,s=i.position.z-o;this.whaleYaw===null&&(this.whaleYaw=i.rotation.y),r*r+s*s>1e-5&&r*r+s*s<4&&(this.whaleYaw=jd(this.whaleYaw,Math.atan2(r,s),3.2,n)),i.rotation.y=this.whaleYaw}}else i.scale.setScalar(Math.max(.001,e.s*(1-w)));e.m.update(t+e.ph,{eating:!1,moving:!0})}let T=U((e-i[5].start)/i[5].dur,0,1),E=this.shipA,D=X1(Math.cos(E),0,Math.sin(E)),O=X1(-D.z,0,D.x),k,A=0,ee=0;if(T<.5)k=wd(52,30,Z1(T/.5));else if(T<.72){let e=(T-.5)/.22;k=30-Math.sin(e*Math.PI)*1.6,A=(1-Math.cos(e*Math.PI))*2.2,ee=e*Math.PI}else k=wd(30,50,Z1((T-.72)/.28)),A=4.4,ee=Math.PI;r.ship.visible=e>i[5].start-.5&&e<i[6].start,r.ship.position.copy(D).multiplyScalar(k).addScaledVector(O,A).setY(.25+Math.sin(t*1.4)*.08),r.ship.rotation.y=Math.atan2(D.z,-D.x)+ee,r.ship.rotation.z=Math.sin(t*1.2)*.04+Math.sin(ee)*-.12}updateMemory(e,t){let n=this.game;n.waterLevel=Wd;let r=X1(.4,0,9.8),i=e*1.25,a=this.kid,o=r.x+Math.cos(i)*2.3,s=r.z+Math.sin(i)*1.7;a.root.position.set(o,cf(o,s)+Math.abs(Math.sin(e*9))*.07,s),a.root.rotation.y=Math.atan2(-Math.sin(i)*2.3,Math.cos(i)*1.7),a.lantern.visible=!1;let c=Math.sin(e*11);a.legL.rotation.x=c*.9,a.legR.rotation.x=-c*.9,a.armL.rotation.x=-c*.8,a.armR.rotation.x=-2.4,a.armR.rotation.z=-.5+Math.sin(e*6)*.3,this.friends.forEach((t,n)=>{let a=i-.75-n*.7,o=1+Math.sin(e*.9+n*2)*.12,s=r.x+Math.cos(a)*2.3*o,c=r.z+Math.sin(a)*1.7*o;t.root.position.set(s,cf(s,c)+.75+t.hover+Math.sin(e*3+n*2)*.18,c),t.root.rotation.y=Math.atan2(-Math.sin(a)*2.3,Math.cos(a)*1.7),t.update(e+n,{eating:!1,moving:!0})}),this.whale.root.position.set(5.4,5+Math.sin(e*.9)*.3,3.6),this.whale.root.rotation.y=-.35+Math.sin(e*.5)*.15,this.whale.update(e,{eating:!1,moving:!1})}updateArrival(e,t){let n=this.game;n.waterLevel=Wd;let r=1-(1-e)**2.2,i=X1(60,0,22),a=X1(Yd.x1-3.2,0,Yd.z+3),o=a.x-i.x,s=a.z-i.z,c=i.clone().lerp(a,r),l=this.boat;l.position.set(c.x,n.waterLevel+.35+Math.sin(t*1.3)*.08,c.z),l.rotation.set(0,wd(Math.atan2(-s,o),Math.PI,Ed(.7,1,e)),Math.sin(t*1.1)*.03),l.updateMatrixWorld(!0);let u=n.player.m;u.root.position.copy(l.localToWorld(X1(3.55,.66,0))),u.root.rotation.set(0,Math.atan2(o,s),0),u.armR.rotation.x=-.9,u.scarfTail.rotation.x=-.9+Math.sin(t*5)*.15}finish(){let e=this.game;this.active=!1,this.setStage(`arrival`),this.stage=null,this.actors.visible=!1,e.scene.remove(this.actors),e.player.m.root.visible=!0,e.player.m.armR.rotation.x=0,e.world.lighthouse.setLevel(e.state.lhLevel),this.kick=0,e.lhFlare=0,e.lhForce=null,e.camera.fov=this.saved.fov,e.camera.updateProjectionMatrix(),e.renderPass.scene=e.scene,e.renderPass.camera=e.camera,document.getElementById(`app`).classList.remove(`memory`,`legend`),e.ui.cine(!1),this.fadeEl.style.opacity=0;let t=this.onDone;this.onDone=null,t?.()}},i0=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},a0=[`fish`,`kelp`,`clam`,`shrimp`,`grape`,`snail`,`moonfish`,`wood`,`iron`,`copper`,`stone`,`algae`],o0={oil:`barrel`,wood:`wood`,iron:`iron`,bell:`tool_bell`,robotUp:`tool_robot`},s0={table:`#f0d9b8`,lanternPost:`#ffd6c8`,stoneLantern:`#e2e0d8`,pine:`#d4e8cc`,chime:`#d6ecf8`,fence:`#ffd9cc`,flowerBox:`#dff0d0`,andon:`#fff0c8`,sakuraPot:`#ffe0ea`,kamado:`#f4e2c4`},c0=Array.from({length:12},(e,t)=>{let n=t/12*Math.PI*2,r=t%3?33.5:31,i=e=>`${(42+Math.sin(n)*e).toFixed(1)} ${(42-Math.cos(n)*e).toFixed(1)}`;return`<path d="M${i(r)}L${i(37)}" stroke-width="${t%3?1.6:2.6}"/>`}).join(``),l0=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,u0=e=>`${Math.round(e*10)/10}`,d0={big:`tide_spring`,human:`coin`,gift:`q1`,special:`q2`,favor:`favor`,ebb:`tide_neap`},f0={炭炭:{who:`spirit`,portrait:`spirit`,blip:880},白鲸灵:{who:`whale`,blip:240},龙之子:{who:`dragon`,blip:420},小汐:{who:`xiaoxi`,blip:760},行商:{who:`merchant`,blip:360}},p0=Hd.spring.high-Hd.spring.low,m0=e=>U((e-Hd.spring.low)/p0,0,1)*100,h0=30,g0=class{constructor(e){this.game=e,this.root=document.getElementById(`ui`),this.panel=null,this.tab=`cook`,this.dialogQueue=[],this.root.innerHTML=`
      <div class="layer" id="bubbles"></div>
      <div class="layer" id="floaters"></div>
      <div class="layer" id="marks">
        <div class="way hidden" id="way"><i class="way-arrow"></i><span id="way-d"></span></div>
        <button class="ibtn hidden" id="ibtn"></button>
      </div>
      <div class="hud hidden" id="hud">
        <div class="hud-tl">
          <div class="card clock">
            <div class="clock-top">
              <div class="phase-ic" id="h-phaseic"></div>
              <div class="clock-txt"><div class="day" id="h-day"></div><div class="phase" id="h-phase"></div></div>
            </div>
            <div class="timebar"><div id="h-time"></div></div>
            <div class="tide" id="h-tide">
              <div class="tide-ic" id="h-tideic"></div>
              <div class="tide-body">
                <div class="tide-name"><b id="h-tidename"></b><span id="h-tidedir"></span></div>
                <div class="tide-gauge">
                  <div class="tide-fill" id="h-tidefill"></div>
                  <i class="band" style="left:${m0(Hd.neap.low)}%;width:${m0(Hd.neap.high)-m0(Hd.neap.low)}%"></i>
                </div>
                <div class="tide-scale"><span>远滩</span><span>平日潮线</span><span>岸</span></div>
              </div>
            </div>
          </div>
          <div class="ctrls interactive">
            <button data-act="speed" data-arg="1">1×</button><button data-act="speed" data-arg="2">2×</button>
            <button data-act="mute" id="h-mute">声音 开</button>
          </div>
          <div class="guide" id="h-guide">
            <div class="g-face" id="h-gface"></div>
            <div class="card g-bubble"><b id="h-gname"></b><span id="h-obj"></span></div>
          </div>
        </div>
        <div class="dial" id="h-dial">
          <div class="dial-body">
            <i class="dial-bell l"></i><i class="dial-bell r"></i><i class="dial-foot l"></i><i class="dial-foot r"></i>
            <div class="dial-face">
              <div class="dial-sweep" id="h-dialsweep"></div>
              <svg viewBox="0 0 84 84" class="dial-ticks">${c0}</svg>
              <div class="dial-ic" id="h-dialic"></div>
              <i class="dial-hand" id="h-dialhand"></i>
              <i class="dial-sec" id="h-dialsec"></i>
              <i class="dial-pin"></i>
            </div>
          </div>
          <div class="dial-cap" id="h-dialcap"></div>
        </div>
        <div class="hud-tr">
          <div class="card stats" id="h-stats">
            <div class="stat">${$(`favor`)}<div class="sv"><div class="v"><span id="h-favor">0</span><small class="goal" id="h-favorgoal"></small></div><div class="k" id="h-favork">好感</div></div></div>
            <div class="stat" id="h-coinstat">${$(`coin`)}<div class="sv"><div class="v" id="h-coins">0</div><div class="k">灵贝</div></div></div>
            <div class="stat">${$(`oil`)}<div class="sv"><div class="v"><span id="h-oil">0</span><small id="h-oilcap"></small></div><div class="oilbar"><div id="h-oilbar"></div><i id="h-oilneed"></i></div><div class="k" id="h-oilk">灯油</div></div></div>
            <div class="stat">${$(`lighthouse`)}<div class="sv"><div class="v" id="h-lv">1</div><div class="k" id="h-lvk">灯塔</div></div></div>
            <div class="stat">${$(`atmos`)}<div class="sv"><div class="v"><span id="h-atmos">0</span><small class="goal" id="h-atmosgoal"></small></div><div class="k">氛围</div></div></div>
          </div>
          <div class="goalchip hidden" id="h-goalchip"></div>
          <button class="stovebtn interactive" id="h-stovebtn" data-act="stove">${$(`spirit`)}<span>炉灵</span><kbd>C</kbd></button>
        </div>
        <div class="keys" id="h-keys">
          <div><b>WASD</b>移动<b>Shift</b>跑<b>拖动</b>视角<b>滚轮</b>缩放</div>
          <div><b>E</b>互动<b>空格</b>跳 · 砍树<b>C</b>做菜<b>B</b>建造<b>X</b>收回<b>Esc</b>暂停</div>
        </div>
        <div class="card inv interactive" id="h-inv"></div>
        <div class="prompt" id="h-prompt"></div>
        <div class="raid hidden" id="h-raid"></div>
      </div>
      <div class="banners" id="banners"></div>
      <div class="toasts" id="toasts"></div>
      <div id="panelHost"></div>
      <div id="dialogHost"></div>
      <div id="modalHost"></div>
      <div class="cine hidden" id="cine">
        <div class="bar top"></div><div class="bar bottom"></div>
        <div class="cine-sub" id="cine-sub"></div>
        <button class="cine-skip" data-act="skipcut">跳过 ▸</button>
        <div class="cine-next">点击 / 空格 继续</div>
      </div>
      <div class="fade" id="fade"></div>
    `,this.$=e=>this.root.querySelector(`#${e}`),this.bubbles=this.$(`bubbles`),this.floaters=this.$(`floaters`),this.root.addEventListener(`click`,t=>{let n=t.target.closest(`[data-act]`);n&&!n.disabled&&(t.stopPropagation(),e.audio.play(`click`),e.action(n.dataset.act,n.dataset.arg))}),this.root.addEventListener(`pointerdown`,e=>{e.target.closest(`.interactive, .panel, .pveil, .modal, .dialog-wrap, .title, button, .veil, .cine`)&&e.stopPropagation()}),this.$(`ibtn`).addEventListener(`click`,t=>{t.stopPropagation(),e.interact()}),this.$(`cine`).addEventListener(`click`,t=>{t.target.closest(`[data-act]`)||e.cutscene.next()}),this.tmp=new z}showHUD(e){this.$(`hud`).classList.toggle(`hidden`,!e)}showTitle(e,t){let n=i0(`<div class="title">
      <div class="mark"><h1>守塔人</h1><div class="seal">交界食堂</div></div>
      <div class="sub">人与妖怪的边境</div>
      <div class="tagline">灯塔连成一圈，圈住的是妖怪的海。<br>家里世代守着其中一座。现在，轮到你了。</div>
      <div class="btns">
        ${e?`<button class="primary" data-act="continue">继续（第 ${t} 天）</button>`:``}
        <button class="${e?``:`primary`}" data-act="newgame">${e?`重新开始`:`开始`}</button>
      </div>
      <div class="help"><b>WASD</b>移动<b>拖动</b>转视角<b>E</b>互动<b>C</b>做菜<b>B</b>建造<b>空格</b>跳 · 砍树 · 守夜挥灯</div>
      <div class="credit">一个 3D 模拟经营原型</div>
    </div>`);this.titleEl=n,this.$(`modalHost`).appendChild(n)}hideTitle(){this.titleEl?.remove(),this.titleEl=null}fade(e,t=!1){let n=this.$(`fade`);t&&(n.style.transition=`none`),n.classList.toggle(`on`,e),t&&(n.offsetWidth,n.style.transition=``)}setHTML(e,t){let n=`_h_${e}`;this[n]!==t&&(this[n]=t,this.$(e).innerHTML=t)}cine(e){this.$(`cine`).classList.toggle(`hidden`,!e),e||this.subtitle(``)}subtitle(e){if(this._sub===e)return;this._sub=e;let t=this.$(`cine-sub`);t.classList.remove(`show`),e?(t.textContent=e,t.offsetWidth,t.classList.add(`show`)):t.textContent=``}updateHUD(){let e=this.game,t=e.state,n=am[t.lhLevel],r=this.$(`hud`);r.classList.toggle(`pre-stash`,!t.flags.stash),r.classList.toggle(`pre-repair`,!t.flags.repaired),r.classList.toggle(`cinematic`,!!e.cine),this.$(`h-day`).textContent=`第 ${t.day} 天`;let i=[];pm(t.day)&&i.push(`<span class="tag merchant">商船</span>`);let a=e.tutorial.phaseName()||cm[t.phase]?.name||``;t.phase===`day`&&e.morning&&!e.tutorial.day1&&(a=cm.day.morning),t.phase===`night`&&e.night.mode===`raid`&&(a=`夜晚 · 守夜`),this.setHTML(`h-phase`,`${a} ${i.join(``)}`);let o=t.phase===`night`?`ph_night`:t.phase===`ebb`?`ph_dusk`:e.clockVal<.34?`ph_morning`:`ph_day`;this.setHTML(`h-phaseic`,$(o));let s=e.tutorial.dayProgress()??e.phaseT/e.phaseDur;this.$(`h-time`).style.width=`${Math.min(100,s*100)}%`,this.updateDial(U(s,0,1),o);let c=!!t.spring,l=e.waterLevel,u=this._tidePrev??l;e.morning?this._tideDir=1:Math.abs(l-u)>.2?this._tideDir=0:Math.abs(l-u)>4e-4?this._tideDir=l>u?1:-1:e.waterAnim||(this._tideDir=0),this._tidePrev=l;let d=m0(l);this.$(`h-tidefill`).style.width=`${d}%`,this.$(`h-tide`).classList.toggle(`spring`,c),this.setHTML(`h-tideic`,$(c?`tide_spring`:`tide_neap`)),this.setHTML(`h-tidename`,c?`大潮`:`小潮`);let f=this._tideDir>0?`涨潮中`:this._tideDir<0?`退潮中`:d>60?`满潮`:`低潮`;this.setHTML(`h-tidedir`,e.morning&&this._tideDir>0?`涨潮中 · 趁早去沙滩捡东西`:c&&this._tideDir<0?`退潮中 · 远滩露出来了`:c&&d>90?`满潮 · 沙滩被淹没`:f),this.$(`h-favor`).textContent=t.favor;let p=Up(t.log.favor);this.$(`h-favork`).textContent=p>0?`好感 · 明日潮获 +${p}`:`好感`,this.$(`h-coins`).textContent=t.coins,this.$(`h-coinstat`).classList.toggle(`hidden`,t.coins<=0&&!t.flags.metMerchant);let m=this.$(`h-oil`);m.textContent=`${t.oil}`,m.classList.toggle(`warn`,t.oil<n.need),this.$(`h-oilcap`).textContent=`/${n.cap}`,this.$(`h-oilbar`).style.width=`${t.oil/n.cap*100}%`,this.$(`h-oilneed`).style.left=`${n.need/n.cap*100}%`,this.$(`h-oilk`).textContent=`灯油 · 今晚需 ${n.need}`,this.$(`h-lv`).textContent=t.flags.repaired?`Lv${t.lhLevel}`:`—`,this.$(`h-lvk`).textContent=t.flags.repaired?`灯塔 · ${n.name}`:`灯塔 · 熄灭`;let h=e.build.atmos();this.$(`h-atmos`).textContent=u0(h);let g=e.goalView(),_=(e,t,n)=>{this.$(e).classList.toggle(`met`,!!n),this.setHTML(e,t==null?``:`/ ${t}${n?$(`check`,`xs`):``}`)};_(`h-favorgoal`,g?.favor,g?.favorOk),_(`h-atmosgoal`,g?.atmos,g?.atmosOk);let v=this.$(`h-goalchip`);if(v.classList.toggle(`hidden`,!g),g){v.classList.toggle(`met`,g.met);let n;n=g.day1?`${$(`spirit`,`xs`)}炭炭：氛围摆到 <b>${g.atmos}</b> 就开门迎客`:g.met?`${$(`tide_spring`,`xs`)}${c&&t.phase===`day`&&e.restaurant.bigBusy?`今天大潮：先招待好大妖`:`好感、氛围都够了：<b>明天就是大潮</b>`}`:`${$(`tide_spring`,`xs`)}引来大潮和大妖：<b>${e.goalLack()}</b>`,this.setHTML(`h-goalchip`,n)}let y=e.tutorial.objective(),b=`${y.who}|${y.text}|${y.tail||``}`;if(this._obj!==b){let t=this._objText!==y.text;this._obj=b,this._objText=y.text;let n=this.$(`h-guide`);n.classList.toggle(`hidden`,!y.text),this.$(`h-gface`).innerHTML=$(y.who===`letter`?`letter`:`spirit`),this.$(`h-gname`).textContent=y.who===`letter`?`妈妈的信`:`炭炭`,this.$(`h-obj`).textContent=y.text+(y.tail||``),t&&(n.classList.remove(`pop`),n.offsetWidth,n.classList.add(`pop`),y.text&&y.voiced&&!this.dialogOpen&&!this.modalOpen&&e.voice.speak(y.text))}this.setWaypoint(y.target||null,y.near);let x=this.$(`h-raid`);r.classList.toggle(`raiding`,t.phase===`night`&&e.night.mode===`raid`),t.phase===`night`&&e.night.mode===`raid`?(x.classList.remove(`hidden`),this.setHTML(`h-raid`,`${$(`raider`)}<div><b>守夜中</b> · ${fm}还剩 ${e.night.activeCount()} 只 · ${Math.ceil(e.night.timer)} 秒后天亮<small>靠近它们按 <kbd>空格</kbd> 或鼠标左键挥灯驱散，被抢走的东西能抢回来</small></div>`)):x.classList.add(`hidden`),this.root.querySelectorAll(`[data-act="speed"]`).forEach(t=>t.classList.toggle(`on`,Number(t.dataset.arg)===e.timeScale)),this.$(`h-mute`).textContent=e.audio.muted?`声音 关`:`声音 开`}updateDial(e,t){let n=this.game,r=n.state,i=this.$(`h-dial`),a=r.phase===`day`&&n.tutorial.holdDay(),o=r.phase===`night`&&!n.night.mode,s=Math.max(0,n.phaseDur-n.phaseT),c=!a&&!o;i.dataset.phase=r.phase,i.classList.toggle(`held`,!c),i.classList.toggle(`urgent`,c&&r.phase!==`night`&&s<=15),this.$(`h-dialhand`).style.transform=`rotate(${(e*360).toFixed(1)}deg)`,this.$(`h-dialsweep`).style.setProperty(`--p`,`${(e*360).toFixed(1)}deg`);let l=Math.floor(n.phaseT);this._dialTick!==l&&(this._dialTick=l,this.$(`h-dialsec`).style.transform=`rotate(${l*6}deg)`),this.setHTML(`h-dialic`,$(t));let u;if(a)u=n.tutorial.day1?`<span>不限时 · 跟着炭炭慢慢来</span>`:`<span>时间暂停 · 先招待好大妖</span>`;else if(o)u=`<span>入夜了</span>`;else{let e=r.phase===`day`?`后退潮`:r.phase===`ebb`?`后天黑`:`后天亮`;u=`<b>${l0(Math.ceil(s))}</b><span>${e}</span>`}this.setHTML(`h-dialcap`,u)}qualityLine(e){if(!e)return``;let t=[];return e[0]&&t.push(`<em>普通 ×${e[0]}</em>`),e[1]&&t.push(`<em class="q1">${$(`q1`,`xs`)}优质 ×${e[1]}</em>`),e[2]&&t.push(`<em class="q2">${$(`q2`,`xs`)}异彩 ×${e[2]}</em>`),t.length?`<div class="tip-q">${t.join(``)}</div>`:``}slot(e,t,n,r,i,a=null,o=!1,s=``){let c=a&&(a[1]||a[2])?`<span class="q">${a[1]?$(`q1`,`pip`):``}${a[2]?$(`q2`,`pip`):``}</span>`:``;return`<div class="slot ${o?`empty`:``} ${s?`act`:``}" style="--tint:${t}" ${s}>${$(e)}<span class="n">${n}</span>${c}
      <div class="tip"><b>${r}</b>${this.qualityLine(a)}<span>${i}</span></div></div>`}renderInventory(){let e=this.game,t=e.state,n=a0.filter(e=>Ip[e].lv<=t.lhLevel||k_(t,e)>0),r=n.filter(e=>Ip[e].kind===`food`),i=n.filter(e=>Ip[e].kind!==`food`),a=e=>e.map(e=>{let n=k_(t,e);return this.slot(e,Ip[e].color,n||``,Ip[e].name,Ip[e].desc,t.items[e],!n)}).join(``),o=Object.keys(Kp).filter(e=>M_(t,e)>0),s=o.length?o.map(e=>this.slot(e,Kp[e].color,M_(t,e),Kp[e].name,`走到点了这道菜的客人身边，按 E 端给它`,t.dishes[e])).join(``):`<div class="slot-hint" data-act="stove" data-arg="cook"><b>C</b>开炉做菜</div>`,c=sm.filter(e=>t.furniture[e]>0),l=c.map(n=>{let r=e.build.mode===`place`&&e.build.type===n,i=om[n].edge?`点一下，然后贴到木台格子的边线上`:`点一下，然后在木台的格子上摆放`;return this.slot(n,s0[n],t.furniture[n],om[n].name,i,null,!1,`data-act="place" data-arg="${n}"`).replace(`class="slot `,`class="slot ${r?`sel `:``}`)}).join(``),u=e.build.objs.length?`<div class="slot-hint ${e.build.mode===`remove`?`sel`:``}" data-act="place" data-arg="remove"><b>X</b>收回家具</div>`:``,d=[];for(let e in t.treasures)t.treasures[e]>0&&d.push(this.slot(`tr_${e}`,`#f6d6a8`,t.treasures[e],Xp[e].name,Xp[e].hint));for(let e in t.tokens)t.tokens[e]>0&&d.push(this.slot(e,`#cfeef0`,t.tokens[e],Yp[e].name,Yp[e].desc));for(let e in t.tools){if(!t.tools[e]||!Zp[e])continue;let n=e===`robot`,r=$p(t.robotLv),i=``,a=Zp[e].desc;if(n)i=`×${r}`,a=`${a}现在一趟能带 ${r} 件；行商那里能换更大的背篓。`;else if(e===`chef`){let e=em.grades[Math.min(em.grades.length,t.chefLv||1)-1];i=e,a=`${a}现在是「${e}」；行商那里能改装得更快。`}d.push(this.slot(`tool_${e}`,`#d4e4f0`,i,Zp[e].name,a))}this.$(`h-inv`).innerHTML=`
      <div class="inv-group"><div class="label">食材</div><div class="inv-row">${a(r)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">材料</div><div class="inv-row">${a(i)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">菜品</div><div class="inv-row">${s}</div></div>
      ${c.length||u?`<div class="inv-sep"></div><div class="inv-group"><div class="label">${c.length?`家具 · 点击摆放`:`家具`}</div><div class="inv-row">${u}${l}</div></div>`:``}
      ${d.length?`<div class="inv-sep"></div><div class="inv-group"><div class="label">珍藏</div><div class="inv-row">${d.join(``)}</div></div>`:``}
    `}prompt(e){let t=this.$(`h-prompt`);this._prompt!==e&&(this._prompt=e,t.innerHTML=e||``)}setInteract(e){let t=this.$(`ibtn`);if(!e){this._ibtn&&(this._ibtn=null,t.classList.add(`hidden`));return}let n=this.project(e.pos);if(!n.visible){t.classList.add(`hidden`),this._ibtn=null;return}t.style.left=`${Math.round(n.x)}px`,t.style.top=`${Math.round(n.y)}px`;let r=`${e.id}|${e.label}|${+!!e.warn}|${e.sub||``}`;if(this._ibtn!==r){let n=!this._ibtn||this._ibtn.split(`|`)[0]!==String(e.id);this._ibtn=r,t.className=`ibtn ${e.warn?`warn`:``} ${e.below?`below`:``} ${n?`pop`:`float`}`,t.innerHTML=`<kbd>${e.key||`E`}</kbd><span class="ib-ic" style="--tint:${e.tint||`#fff3d6`}">${$(e.icon)}</span><span class="ib-txt"><b>${e.label}</b>${e.sub?`<small>${e.sub}</small>`:``}</span>`}}setWaypoint(e,t=3.2){let n=this.$(`way`),r=this.game;if(!e||r.cine||r.build.mode||this.dialogOpen||this.modalOpen||this.panel){n.classList.add(`hidden`);return}let i=Math.hypot(e.x-r.player.pos.x,e.z-r.player.pos.z);if(i<t){n.classList.add(`hidden`);return}this.tmp.copy(e).project(r.camera);let a=this.tmp.x,o=this.tmp.y,s=this.tmp.z>1;s&&(a=-a,o=-o);let c=Math.max(Math.abs(a)/.9,Math.abs(o)/.8),l=s||c>1;if(l){let e=Math.max(c,.001);a/=e,o/=e}n.classList.remove(`hidden`),n.classList.toggle(`off`,l),n.style.left=`${(a*.5+.5)*window.innerWidth}px`,n.style.top=`${(-o*.5+.5)*window.innerHeight}px`,n.style.setProperty(`--rot`,`${Math.atan2(-o,a)}rad`),this.$(`way-d`).textContent=`${Math.round(i)} 米`}banner(e,t=`info`,n=``,r=5){let i=i0(`<div class="card banner ${t}" style="--life:${r}s">${d0[t]?$(d0[t],`bn`):``}<div>${e}${n?`<div class="sub">${n}</div>`:``}</div></div>`),a=this.$(`banners`);for(a.appendChild(i);a.children.length>3;)a.firstChild.remove();setTimeout(()=>i.remove(),(r+.7)*1e3)}toast(e){let t=i0(`<div class="toast">${e}</div>`),n=this.$(`toasts`);for(n.appendChild(t);n.children.length>3;)n.firstChild.remove();setTimeout(()=>t.remove(),2800)}project(e){let t=this.game.camera;this.tmp.copy(e).project(t);let n=this.tmp.z<1&&Math.abs(this.tmp.x)<1.2&&Math.abs(this.tmp.y)<1.2;return{x:(this.tmp.x*.5+.5)*window.innerWidth,y:(-this.tmp.y*.5+.5)*window.innerHeight,visible:n}}floatText(e,t,n=`#fff`,r=!1,i=null){let a=this.project(e);if(!a.visible)return;let o=i0(`<div class="floater ${r?`big`:``}" style="left:${a.x}px;top:${a.y}px;color:${n}">${i?$(i,`fl`):``}${t}</div>`);this.floaters.appendChild(o),setTimeout(()=>o.remove(),1500)}makeBubble(){let e=i0(`<div class="bubble"></div>`);return this.bubbles.appendChild(e),e}placeBubble(e,t,n){let r=this.project(t);e.style.display=r.visible&&n?`flex`:`none`,r.visible&&(e.style.left=`${r.x}px`,e.style.top=`${r.y}px`,e._html!==n&&(e.innerHTML=n,e._html=n))}removeBubble(e){e.remove()}dialog(e,t){this.dialogQueue.push(...e.map(e=>({...e})));for(let t of e)f0[t.name]?.who===`spirit`&&this.game.voice.warm(t.text);t&&(this.dialogQueue[this.dialogQueue.length-1].onDone=t),this.dialogEl||this.nextDialog()}get dialogOpen(){return!!this.dialogEl}nextDialog(){let e=this._typing;if(e&&e.n<e.text.length){e.n=e.text.length,e.el.textContent=e.text,this.dialogEl.classList.add(`done`);return}let t=this._curLine;this._curLine=null,this._typing=null,this.game.voice.stop(),t?.onDone&&t.onDone();let n=this.dialogQueue.shift();if(!n){this.dialogEl?.remove(),this.dialogEl=null;return}if(this._curLine=n,!this.dialogEl){let e=i0(`<div class="dialog-wrap"><div class="card dialog">
        <div class="portrait"></div><div class="nm"></div><div class="tx"></div><div class="next">点击 / 空格 继续 ▸</div></div></div>`);e.addEventListener(`click`,e=>{e.stopPropagation(),this.nextDialog()}),this.dialogEl=e,this.$(`dialogHost`).appendChild(e)}let r=f0[n.name]||{},i=this.dialogEl;i.classList.remove(`done`),i.classList.toggle(`narr`,!n.name),i.classList.toggle(`has-portrait`,!!r.portrait),i.querySelector(`.portrait`).innerHTML=r.portrait?$(r.portrait):``,i.querySelector(`.nm`).textContent=n.name||``;let a=i.querySelector(`.tx`);a.textContent=``;let o=r.who===`spirit`&&this.game.voice.speak(n.text);if(this._typing={el:a,text:n.text,n:0,acc:0,blip:o?0:r.blip||(n.name?520:0)},r.portrait){let e=i.querySelector(`.portrait`);e.classList.remove(`hop`),e.offsetWidth,e.classList.add(`hop`)}}tick(e){let t=this._typing;if(!t||t.n>=t.text.length)return;t.acc+=e*h0;let n=Math.floor(t.acc);if(!n)return;t.acc-=n;let r=t.n;t.n=Math.min(t.text.length,t.n+n),t.el.textContent=t.text.slice(0,t.n),t.blip&&Math.floor(r/2)!==Math.floor(t.n/2)&&this.game.audio.play(`blip`,t.blip),t.n>=t.text.length&&this.dialogEl?.classList.add(`done`)}modal(e,t=``){this.closeModal();let n=i0(`<div class="veil"><div class="card modal ${t}">${e}</div></div>`);this.modalEl=n,this.$(`modalHost`).appendChild(n)}closeModal(){this.modalEl?.remove(),this.modalEl=null}get modalOpen(){return!!this.modalEl}openPanel(e,t){t&&(this.tab=t),this.panel!==e&&this.closePanel(),this.panel=e,this._panelHTML=null,this.renderPanel()}closePanel(){this.panel=null,this._panelHTML=null,this.panelEl=null,this.$(`panelHost`).innerHTML=``}renderPanel(){if(!this.panel)return;let e={stove:this.stoveHTML,lighthouse:this.lighthouseHTML,merchant:this.merchantHTML}[this.panel].call(this);if(e===this._panelHTML)return;if(this._panelHTML=e,!this.panelEl){let e=i0(`<div class="pveil"><div class="card panel p-${this.panel}"></div></div>`);e.addEventListener(`click`,t=>{t.target===e&&this.game.action(`close`)}),this.$(`panelHost`).appendChild(e),this.panelEl=e.firstElementChild}let t=this.panelEl.scrollTop;this.panelEl.innerHTML=e,this.panelEl.scrollTop=t,this.tickPanel()}tickPanel(){if(this.panel!==`stove`||!this.panelEl)return;let e=this.game.stove.current,t=this.panelEl.querySelector(`.qprog > div`);t&&e&&(t.style.width=`${Math.min(100,e.t/e.dur*100)}%`)}chips(e){let t=this.game.state;return Object.entries(e).map(([e,n])=>{if(e===`coins`)return`<span class="chip ${t.coins>=n?`ok`:`lack`}" title="灵贝">${$(`coin`)}<b>${Math.min(t.coins,999)}</b>/${n}</span>`;if(e===`token`){let e=!!t.tokens[n];return`<span class="chip token ${e?`ok`:`lack`}" title="${Yp[n].desc}">${$(n)}${Yp[n].name}${e?$(`check`,`xs`):``}</span>`}let r=k_(t,e);return`<span class="chip ${r>=n?`ok`:`lack`}" title="${Ip[e].name}">${$(e)}<b>${r}</b>/${n}</span>`}).join(``)}stoveHTML(){let e=this.tab;return`<h2><span>${$(`spirit`,`hd`)}炉灵 · 炭炭</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="tabs">
        <button class="tab ${e===`cook`?`on`:``}" data-act="tab" data-arg="cook">${$(`soup`,`sm`)}做菜<kbd>C</kbd></button>
        <button class="tab ${e===`build`?`on`:``}" data-act="tab" data-arg="build">${$(`hammer`,`sm`)}建造<kbd>B</kbd></button>
      </div>
      ${e===`cook`?this.cookHTML():this.buildHTML()}`}cookHTML(){let e=this.game,t=e.state,n=e.stove,r=Object.entries(Kp).map(([e,n],r)=>{let i=n.lv>t.lhLevel,a=!i&&F_(t,n.need),o=(n.time*(t.tools.pot?.5:1)).toFixed(1),s=M_(t,e);return`<div class="rcard ${i?`locked`:``} ${a?``:`short`}">
        <div class="rc-art" style="--tint:${n.color}">${$(e)}${i?`<div class="rc-lock">${$(`lock`)}</div>`:`<span class="rc-key">${r+1}</span>`}${s?`<span class="rc-have">已有 ${s}</span>`:``}</div>
        <div class="rc-name">${n.name}</div>
        <div class="rc-meta"><span>${$(`favor`,`xs`)}${n.price}</span><span>${$(`time`,`xs`)}${o} 秒</span></div>
        <div class="chips">${i?`<span class="chip note">${$(`lighthouse`)}灯塔 Lv${n.lv} 解锁</span>`:this.chips(n.need)}</div>
        <button class="primary sm" ${a?``:`disabled`} data-act="cook" data-arg="${e}">${i?`未解锁`:a?`开火`:`食材不够`}</button>
      </div>`}).join(``),i=[];return n.current&&i.push(`<div class="qi cur">${$(n.current.id)}<div class="qprog"><div></div></div></div>`),n.queue.forEach(e=>i.push(`<div class="qi">${$(e.id)}</div>`)),`<div class="stoveq">${i.length?`<span class="lbl">炉上</span>${i.join(``)}`:`<span class="lbl">炉子空着。选一道菜开火，关掉面板它也会接着做。</span>`}</div>
      <div class="rgrid">${r}</div>
      <div class="hint">客人吃得开心会留下${$(`favor`,`xs`)}好感。食材越好，好感越多：${$(`q1`,`xs`)}优质 1.6 倍，${$(`q2`,`xs`)}异彩 3 倍。</div>`}buildHTML(){let e=this.game,t=e.state,n=t.flags.restaurant,r=``;if(!n){let e=t.flags.repaired&&F_(t,Bp.cost);r=`<div class="hallcard">
        <div class="hall-art">${$(`hall`)}</div>
        <div class="hall-body">
          <div class="name">${Bp.name}<em>木台 + 小屋</em></div>
          <div class="need">${Bp.desc}</div>
          <div class="chips lg">${this.chips(Bp.cost)}</div>
        </div>
        <button class="primary" ${e?``:`disabled`} data-act="hall">${$(`magic`,`sm`)}${t.flags.repaired?`施法建造`:`先修好灯塔`}</button>
      </div>`}let i=Vp[(t.deckLevel||1)+1];if(n&&i){let n=e.tutorial.step===`done`,a=n&&F_(t,i.cost)&&!e.construct.active;r=`<div class="hallcard expand">
        <div class="hall-art">${$(`expand`)}</div>
        <div class="hall-body">
          <div class="name">${i.name}<em>木台扩到 ${i.size} 格</em></div>
          <div class="need">${i.desc}</div>
          <div class="chips lg">${this.chips(i.cost)}</div>
        </div>
        <button class="primary" ${a?``:`disabled`} data-act="expand">${$(`magic`,`sm`)}${a?`施法扩建`:n?`木头不够`:`招待过大妖再说`}</button>
      </div>`}else n&&(r=`<div class="hallcard expand done"><div class="hall-art">${$(`hall`)}</div><div class="hall-body"><div class="name">汤屋楼阁<em>木台 9 × 7 格</em></div><div class="need">食堂已经扩到最大了：三层金顶，东厢起楼。</div></div></div>`);let a=sm.map(e=>{let r=om[e],i=n&&F_(t,r.cost),a=t.furniture[e]||0;return`<div class="bcard ${n?``:`locked`}" title="${r.desc}">
        <div class="tile" style="--tint:${s0[e]}">${$(e)}${a?`<span class="n">${a}</span>`:``}</div>
        <div class="bc-body"><div class="name">${r.name}${r.edge?`<em class="edge">贴边 · 不占格</em>`:``}</div>
          <div class="badge">${r.seat?`${$(`seat`,`xs`)}座位 +1`:`${$(`atmos`,`xs`)}氛围 +${r.atmos}`}${r.stove?`<em class="edge">${t.tools.chef?`掌勺机器人的灶`:`要有掌勺机器人`}</em>`:``}</div>
          <div class="chips">${this.chips(r.cost)}</div>
        </div>
        <div class="bc-btns">
          <button class="primary sm" ${i?``:`disabled`} data-act="craft" data-arg="${e}">制作</button>
          <button class="sm" ${a&&n?``:`disabled`} data-act="place" data-arg="${e}">摆放</button>
        </div>
      </div>`}).join(``);return`${r}
      <h3>家具${n?``:` · 建好食堂后解锁`}</h3>
      <div class="bgrid">${a}</div>
      <div class="btools"><button class="sm" ${n&&e.build.objs.length?``:`disabled`} data-act="place" data-arg="remove">收回摆好的家具</button></div>
      <div class="hint">做好的家具会先放进背包。点「摆放」或背包里的图标，再到木台的格子上放下；栏杆贴在格子的边线上，不占格子。食台越多，能同时招待的客人越多；装饰提高${$(`atmos`,`xs`)}氛围（最多算到 ${lm.atmosCap}），客人来得更勤，好感也更多。木头不够，就去砍树。</div>`}lighthouseHTML(){let e=this.game.state,t=am[e.lhLevel];if(!e.flags.repaired){let n=F_(e,t.repair);return`<h2><span>${$(`lighthouse`,`hd`)}灯塔</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
        <div class="lh-top">
          <div class="lh-pic dark">${s1(1,!1)}<div class="lh-lv">熄灭的灯塔</div></div>
          <div class="lh-side repair">
            <p>灯座锈住了，灯芯断了，油箱也是空的。<br>这盏灯已经很久没有亮过。</p>
            <div class="lbl">修好它需要</div>
            <div class="chips lg">${this.chips(t.repair)}</div>
            <button class="primary bigbtn" ${n?``:`disabled`} data-act="repair">${$(`hammer`,`sm`)}${n?`修复灯塔`:`材料不够`}</button>
            ${n?``:`<div class="up-note">妈妈在灯塔脚下留了一只箱子，材料都在里面。</div>`}
          </div>
        </div>
        <div class="hint">灯亮起来，海那边的妖怪才知道，这里又有人守着了。</div>`}let n=am[e.lhLevel+1],r=k_(e,`wood`),i=k_(e,`algae`),a=e.oil>=t.cap,o=e.oil>=t.need,s=[1,2,3].map(t=>`<div class="step ${t===e.lhLevel?`cur`:t<e.lhLevel?`done`:``}"><i>${t<e.lhLevel?$(`check`):t}</i><span>${am[t].name}</span></div>`).join(`<div class="step-line"></div>`),c=Array.from({length:t.cap},(n,r)=>`<i class="${r<e.oil?`on`:``} ${r<t.need?`req`:``}"></i>`).join(``),l=`<div class="up-card max">${$(`lighthouse`,`lg`)}<div>灯塔已经是最亮的「明灯」了。<br>远处，似乎有另一座灯塔也在闪烁。</div></div>`;if(n){let t=F_(e,n.cost),r=e.lhLevel+1,i=[...Object.keys(Ip).filter(e=>Ip[e].lv===r).map(e=>`<span class="unl" title="${Ip[e].name}">${$(e)}</span>`),...Object.keys(Kp).filter(e=>Kp[e].lv===r).map(e=>`<span class="unl dish" title="${Kp[e].name}">${$(e)}</span>`)].join(``);l=`<div class="up-card">
        <div class="up-head"><b>Lv${r} · ${n.name}</b><span>每晚耗油 ${n.need} · 油箱 ${n.cap}</span></div>
        <div class="up-unlock"><span class="lbl">退潮后会出现</span>${i}</div>
        <div class="chips lg">${this.chips(n.cost)}</div>
        <button class="primary" ${t?``:`disabled`} data-act="upgrade">${$(`lighthouse`,`sm`)}升级灯塔</button>
        ${e.tokens[n.cost.token]?``:`<div class="up-note">${$(n.cost.token,`xs`)}信物只有大妖才有。大潮的日子，大妖会顺着潮水上岛。</div>`}
      </div>`}return`<h2><span>${$(`lighthouse`,`hd`)}灯塔</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="lh-top">
        <div class="lh-pic">${s1(e.lhLevel,o)}<div class="lh-lv">Lv${e.lhLevel} · ${t.name}</div></div>
        <div class="lh-side">
          <div class="steps">${s}</div>
          <div class="tank-head">${$(`oil`)}<b>${e.oil}</b><span>/ ${t.cap}</span><em class="${o?`ok`:`lack`}">${o?`今晚够用`:`今晚还差 ${t.need-e.oil}`}</em></div>
          <div class="tank">${c}<u style="left:${t.need/t.cap*100}%"><span>今晚需 ${t.need}</span></u></div>
          <div class="fuel">
            <button class="tile-btn" ${r&&!a?``:`disabled`} data-act="fuel" data-arg="wood">${$(`wood`)}<span class="cnt">×${r}</span><span class="gain">${$(`oil`,`xs`)}+1</span></button>
            <button class="tile-btn" ${i&&!a?``:`disabled`} data-act="fuel" data-arg="algae">${$(`algae`)}<span class="cnt">×${i}</span><span class="gain">${$(`oil`,`xs`)}+3</span></button>
            <button class="tile-btn auto" ${!o&&(r||i)?``:`disabled`} data-act="fuel" data-arg="auto">${$(`lantern`)}<span class="cnt">一键</span><span class="gain">补到够用</span></button>
          </div>
        </div>
      </div>
      <div class="hint">${$(`favor`,`xs`)}好感决定退潮后东西的<b>多少</b>，灯塔的等级决定东西的<b>稀有</b>。油不够的夜里灯会变暗，不怀好意的${fm}会趁黑摸上岸偷东西。</div>
      <h3>升级</h3>${l}`}merchantHTML(){let e=this.game.state,t=Object.keys(Xp).map(t=>{let n=e.treasures[t]||0,r=Xp[t],i=Zp[r.trade],a=e.tools[r.trade];return`<div class="trade ${n?``:`locked`}">
        <div class="tile" style="--tint:#f6d6a8" title="${r.hint}">${$(`tr_${t}`)}<span class="n">${n}</span></div>
        <div class="tr-arrow">${$(`arrow`)}</div>
        <div class="tile" style="--tint:#d4e4f0">${$(`tool_${r.trade}`)}${a?`<span class="own">${$(`check`)}</span>`:``}</div>
        <div class="tr-body"><div class="name">${i.name}</div><div class="need">${i.desc}</div><div class="src">用「${r.name}」换${a?` · 已拥有`:``}</div></div>
        <button class="sm" ${n?``:`disabled`} data-act="trade" data-arg="${t}">交换</button></div>`}).join(``),n=im.filter(e=>!e.workshop).map(t=>{let n=t.once&&e.tools[t.id],r=!n&&e.coins>=t.cost;return`<div class="good ${n?`locked`:``}">
        <div class="tile" style="--tint:#efe4cc">${$(o0[t.id])}</div>
        <div class="name">${t.name}</div><div class="need">${t.desc}</div>
        <button class="sm price ${r?``:`short`}" ${r?``:`disabled`} data-act="buy" data-arg="${t.id}">${n?`已有`:`${$(`coin`,`xs`)}${t.cost}`}</button></div>`}).join(``),r=t=>{let n=t.ups[t.lv-1],r=t.pips.map((e,n)=>`<i class="${n<t.lv?`on`:``}">${e}</i>`).join(``),i=n?n.name:t.maxName,a=n?t.next:t.max,o=n?`${$(`coin`,`xs`)}${n.cost}`:`已是最高`;t.owned||(i=t.title,a=t.pitch,o=`先换到它`);let s=t.owned&&n&&e.coins>=n.cost;return`<div class="upg ${t.owned?``:`locked`}">
        <div class="tile" style="--tint:#d4e4f0">${$(t.icon)}</div>
        <div class="tr-body"><div class="name">${i}</div><div class="need">${a}</div><div class="src sizes ${t.wide?`wide`:``}">${r}</div></div>
        <button class="sm price ${s?``:`short`}" ${s?``:`disabled`} data-act="buy" data-arg="${t.id}">${o}</button></div>`},i=e.robotLv||1,a=e.chefLv||1,o=`<div class="upgs">${r({id:`robotUp`,icon:`tool_robot`,owned:e.tools.robot,lv:i,ups:Qp.upgrades,pips:Qp.carry,title:`背篓改装`,pitch:`给赶海机器人换大背篓，一趟带回更多`,maxName:`背篓已是最大`,next:`赶海一趟 ${$p(i)} 件 → <b>${$p(i+1)} 件</b>`,max:`赶海一趟能带回 ${$p(i)} 件`})}${r({id:`chefUp`,icon:`tool_chef`,owned:e.tools.chef,lv:a,ups:em.upgrades,pips:em.grades,wide:!0,title:`掌勺改装`,pitch:`给掌勺机器人换机芯，走得快、出菜快`,maxName:`已经是主厨了`,next:`${em.grades[a-1]} → <b>${em.grades[a]||``}</b>：走得更快，出菜更快`,max:`走得最快，灶台上出菜也最快`})}</div>`;return`<h2><span>${$(`coin`,`hd`)}行商的货摊</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="hint quote">「妖怪的宝贝我都收。灵贝嘛……妖怪们不稀罕，我们人可稀罕得很。」</div>
      <h3>以物易物</h3>${t}
      <h3>工坊改装 · 你有 ${$(`coin`,`xs`)}${e.coins}</h3>${o}
      <h3>灵贝购买</h3><div class="ggrid">${n}</div>
      <div class="hint">灵贝是妖怪回礼里夹带的小玩意儿，赶走${fm}也会掉。在妖怪那儿不值钱，只有人类行商收。</div>`}},_0=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880],v0=[220,246.94,293.66,329.63,369.99,440,493.88],y0=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880,987.77,1174.66,1318.5],b0=class{constructor(){this.ctx=null,this.muted=!1,this.musicT=2,this.night=0}init(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(t.destination),this.delay=t.createDelay(1.2),this.delay.delayTime.value=.42;let n=t.createGain();n.gain.value=.38;let r=t.createGain();r.gain.value=.35,this.delay.connect(n),n.connect(this.delay),this.delay.connect(r),r.connect(this.master),this.startOcean()}startOcean(){let e=this.ctx,t=e.sampleRate*3,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e++)i=(i+.02*(Math.random()*2-1))/1.02,r[e]=i*3.5;let a=e.createBufferSource();a.buffer=n,a.loop=!0;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=600;let s=e.createOscillator();s.frequency.value=.09;let c=e.createGain();c.gain.value=380,s.connect(c),c.connect(o.frequency);let l=e.createGain();l.gain.value=.22;let u=e.createOscillator();u.frequency.value=.09;let d=e.createGain();d.gain.value=.1,u.connect(d),d.connect(l.gain),a.connect(o),o.connect(l),l.connect(this.master),a.start(),s.start(),u.start()}tone(e,t=.4,n=`sine`,r=.12,i=0,a=!0){if(!this.ctx)return;let o=this.ctx,s=o.currentTime+i,c=o.createOscillator();c.type=n,c.frequency.setValueAtTime(e,s);let l=o.createGain();l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l),l.connect(this.master),a&&l.connect(this.delay),c.start(s),c.stop(s+t+.05)}noise(e=.2,t=.2,n=900){if(!this.ctx)return;let r=this.ctx,i=Math.floor(r.sampleRate*e),a=r.createBuffer(1,i,r.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=(Math.random()*2-1)*(1-e/i);let s=r.createBufferSource();s.buffer=a;let c=r.createBiquadFilter();c.type=`bandpass`,c.frequency.value=n;let l=r.createGain();l.gain.value=t,s.connect(c),c.connect(l),l.connect(this.master),s.start()}play(e,t){switch(e){case`pickup`:this.tone(880,.12,`triangle`,.07,0,!1),this.tone(1318,.14,`sine`,.05,.05,!1);break;case`coin`:this.tone(1046,.12,`square`,.03,0,!1),this.tone(1568,.25,`square`,.03,.07,!1);break;case`cookStart`:this.noise(.5,.06,2500);break;case`cookDone`:this.tone(784,.3,`sine`,.1),this.tone(1175,.4,`sine`,.08,.1);break;case`serve`:this.tone(659,.2,`triangle`,.08),this.tone(988,.3,`triangle`,.06,.08);break;case`eat`:this.tone(330,.08,`sine`,.06,0,!1),this.tone(392,.08,`sine`,.06,.12,!1);break;case`notify`:[784,988,1175].forEach((e,t)=>this.tone(e,.6,`sine`,.08,t*.12));break;case`big`:[147,220,294].forEach((e,t)=>this.tone(e,2.2,`sine`,.12,t*.25));break;case`build`:this.tone(180,.12,`triangle`,.15,0,!1),this.tone(140,.15,`triangle`,.12,.08,!1);break;case`error`:this.tone(196,.18,`square`,.04,0,!1);break;case`upgrade`:[523,659,784,1046,1318].forEach((e,t)=>this.tone(e,.9,`sine`,.09,t*.1));break;case`hit`:this.noise(.18,.25,700),this.tone(520,.15,`sine`,.06,0,!1);break;case`chop`:this.noise(.09,.22,1500),this.tone(150+Math.random()*30,.1,`triangle`,.16,0,!1),this.tone(96,.14,`sine`,.12,.02,!1);break;case`timber`:this.noise(.55,.1,2600),this.tone(74,.5,`sine`,.2,.05,!1),this.noise(.3,.2,380);break;case`swing`:this.noise(.12,.08,3e3);break;case`poof`:this.tone(880,.3,`sine`,.06),this.noise(.3,.12,1200);break;case`steal`:this.tone(160,.4,`sawtooth`,.04,0,!1);break;case`click`:this.tone(1200,.05,`sine`,.04,0,!1);break;case`blip`:this.tone((t||620)*(.94+Math.random()*.14),.05,`triangle`,.035,0,!1);break;case`tick`:this.tone(y0[Math.min(y0.length-1,Math.floor((t||0)*y0.length))],.16,`triangle`,.06,0,!1),this.tone(90,.07,`sine`,.1,0,!1);break;case`magic`:[392,523,659,784,988].forEach((e,t)=>this.tone(e,1.4,`sine`,.05,t*.07)),this.noise(.9,.04,5200);break;case`ignite`:this.noise(.7,.16,500),[196,294,392,587].forEach((e,t)=>this.tone(e,2.4,`sine`,.1,.15+t*.16));break;case`page`:this.noise(.22,.07,3800);break;case`favor`:this.tone(988,.16,`sine`,.07,0,!1),this.tone(1319,.3,`sine`,.07,.09);break;case`yawn`:this.tone(520,.5,`sine`,.05,0,!1),this.tone(390,.6,`sine`,.05,.25,!1)}}update(e,t){if(this.ctx&&!this.muted&&(this.musicT-=e,this.musicT<=0)){let e=t>.5?v0:_0,n=e[Math.floor(Math.random()*e.length)],r=t>.5?.035:.045;this.tone(n,2.4,`sine`,r),Math.random()<.35&&this.tone(n*1.5,2,`sine`,r*.6,.18),this.musicT=1.4+Math.random()*2.4}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.8)}},x0=`1055rj01cbr4.108rrce3vv3p.10uyevrwvi77.119shzcrguxl.11fgtfo1scfo.127liyvcjqfw.12xfwqmyngw5.150ys1ghouwv.157k81017qa4.15ygtos763u0.16fevrmzdnv3.16nclcq1idpn.16r5yeirl6j8.172i99t1dtcg.178afptic9ki.1798vxd11mq0.17pmxfoha953.1872z2jx00zl.187zixzhyazh.18a8d0pj94fe.18ekyxj1ls3o.1930scd1m2vg.198yldua3lq9.19fu3sqn9j0i.19jx3o35ch64.19kllyo1tvuf.1a8esr81u712.1a9q0clf6zcp.1abmhyg1vadn.1asubaf1a5d5.1awnoc71jmdv.1aynvwcanfy0.1az9bzleetx9.1azifzlzslkf.1azkhij18038.1b1xjr61sffw.1b21v191cgi0.1b6stk9117i1.1bpgyo01fhz5.1c0hnoq1rzjl.1ccqanow0vjj.1cuizattv5k9.1cxuw27r4nvk.1dlbtqf38t68.1dq7e9n76qy0.1dv6fhl1gskl.1e0200tjxkbf.1e1lfqz1rinp.1e2rj5w1ldkh.1easiga87e85.1el1xke8vnjz.1f3d7es1t94p.1f4wgj210ilz.1fbw1o11bg2j.1fkeu7pl2n48.1fs4f8zsvxgo.1fu6f5d1hgqn.1g23osuyo79u.1g9pnbeqdix3.1h1ff7eysgwe.1hitald18aan.1hl343p13gvd.1hncg62d0uke.1hs1ct01846p.1hvi4tv15f4l.1hxg4vq8qp4l.1i03b9l196vk.1i6byiq12huj.1icd8knfby4p.1il5sx71vhvd.1iytrq51o1ew.1jforka1a0pk.1jyxau8g5db4.1k4edcc1egbn.1kjvmf11ljd4.1kl5gzm1pqed.1ljyo9n17265.1lwzimu1sdnc.1lymefa2p3uc.1mpmbn51djhn.1mz8t6p1mu1f.1ne7o1ei1n6x.1nmrbxeqj7ya.1nmudsvxk60p.1nv13pwhyjw5.1o8nme1vzb77.1ocp771ws4dv.1okhos97bysm.1p6ofidfubdx.1pacsjn1aqjz.1pb59ijo1vc3.1phga491odp4.1pl9n614eo2b.1ridpuskqjni.1rkim8w1whdk.1rlhz5fy7jhv.1robzao11kfb.1rvijer1je25.1ry6l1u1v78r.1rz5xydjb5rf.1s4s11e1bujc.1s9xsk9hlphv.1sqyr0b1thg8.1su7keb1ngtq.1szx83o1s83h.1t25l9iitrgo.1tapsly131g3.1tsr69d1ghzs.1u5rdgkc1v66.1u6hhqf1furc.1u96rn4c8nf7.1ud04ow333t7.1uiwsi0edvin.1uj1dea1b0ro.1umuqg21d3v8.1uv3u7j1mwnn.1v10b3xu3hbm.1v4s0km1dy9x.1v5vwa31mk75.1vn0dly1bhza.1vssi0m61kdw.1vwh3sg8u0iq.1wai6pcyreyu.1wcrqzrdqbqn.1wcwti11mqjx.1wjefm810ijj.1wm4kdn1ipw1.1wx15s91cz1k.1x8aw2b1rna8.1xbivua1xiuj.1yhgneu5sdzw.27daaegsx5cx.2cu0l43mtdlh.2sbg04pl56h.2yulk91938vy.3tqikw13ugrr.4cd38r1lkrmq.4f1d1r1nhvcu.5axo7jqtvhsy.5dyj1e2mk850.5er19b1im7uy.5sgy781xrmql.611mpz1803n1.6ewof74a48ry.6hmwf31a8jtm.6iq1gzmcwe7z.6wmblx23ed2.70fonpv1w638.7dc2pb1ppoiz.7oqasykcygo.7t0dm7757fwc.86p288u3amt.8sotlk1vy2cy.8wzdtv8jtlim.8zonqkmnhxbz.90i1no1h28tp.92lgww1vlh9f.93i0sc177mpc.9j7jz9w770vn.9o4h5evw8a4q.acirhk1w9ret.ahoj0f1wyiz8.ald5451svbkd.bd01ml1gp5ai.bli8teu0ktuz.bm9w3w3wu6x3.boct4s1195kb.bx0uvq16whyd.bx1qps1tqjw0.cxta7u1hwivu.cydlb3w26btb.dgaxc0gk9tuh.dkd77vyzhyws.e4bcvng0su68.e7qxi51og97m.eay1i4145p53.ebb32oy7246z.ee5ymtjlvn6j.ei9qxa5k1y3t.esnooutjuprc.evkhv61wm80c.f4rw8fj9wbhb.g9dava1ylqzd.ggihwa1jsc3c.gikp8j13k4cq.gme2abudytfs.h2u411cx3rpq.hlit8x1cdvg4.htg1mn107ied.iikday1vmi84.iq0mxq31eknr.itqq0115pxo0.j78umr1hix46.jgoarkj6lmu6.jhctaf1qjq4s.jri9f918unzb.jrrzg5dywbif.juc9kipud2g9.k2ar0rrf4mxl.k6dm1hd7ac95.kuf78to1itqw.kvo30y11tlfw.lc1ovs1y6l0g.lcg1og1pzpza.m0cytd1s5u92.m8dp3f1n8bqd.mk0k91116gx.na4t4boo0dn7.nh895mas1za9.nl4thimwc5hj.nqldjg1arf8l.o2m3u516jpqe.o577wc14jldb.o7y2lwykw01o.oewk60ag78a7.oipx7s1b80li.oq1z031kd0gj.q26xcq1y513h.qcyrymazug9q.qgs50e1xtrkl.qko39e1w7j5v.qvsrkr3tsc0a.qyipkh15jpxk.r9ctywlzguo5.rlxb2j1dm94a.rpqo4blw3weg.ryh0xwlhc99.s85h7x1oeakf.sbyu9p1sqkcv.smgtzq192cld.sn6fxqh2x4c3.squj14qn1gla.suofsq1ojqta.svqna61op03h.te1oqfu3l1z.tjziv5mu859m.tmelfdwvqg9o.tnsvwxoxpfvr.ualggr8qxpcu.uc6x4k1seknp.ueetij1x8hr5.uo9f9pf1b41l.uwtmm51ncg56.v3yqxoiuawe7.vjvl10hksbjh.vu76u91xloy8.vwg76w1gqlvh.w8no9dx21j23.wfugi7ojsdqp.wqzofk8yqr5e.x51q9n4mxvmc.x8a8u43qq4lj.xewc0tmweh8k.xl417l1p3qlu.xu6yyn1fer6f.xuiezi2fqveh.y2p0mdjgfyph.yivc8hmhcswf.yl4cl45bt84r.yoxpmwmj2o1h.yungav1sho8f`.split(`.`);function S0(e){return e.replace(/<[^>]+>/g,``).replace(/[「」『』]/g,``).replace(/——|—|……|…/g,`，`).replace(/[（(]/g,`，`).replace(/[）)]/g,``).replace(/[～~·]/g,``).replace(/\s+/g,` `).replace(/ ?([^\x00-\x7f]) ?/g,`$1`).replace(/，+/g,`，`).replace(/，([。！？：；])/g,`$1`).replace(/^[，、。！？：； ]+/,``).replace(/[，、 ]+$/,``).trim()}function C0(e){let t=[];for(let n of e.replace(/<[^>]+>/g,``).matchAll(/[^。！？!?：]+[。！？!?：…—～~」』）)]*/g)){let e=S0(n[0]);e&&t.push(e)}return t}function w0(e){let t=0x811c9dc5,n=0x9747b28c;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t=Math.imul(t^i,16777619),n=Math.imul(n^i,0x5bd1e995)^n>>>13}return((t>>>0).toString(36)+(n>>>0).toString(36)).padStart(10,`0`).slice(0,12)}var T0=new Set(x0),E0=`./voice/`,D0=1.07,O0=.95,k0=.16,A0=48,j0=class{constructor(e){this.game=e,this.cache=new Map,this.playing=[],this.seq=0,this.out=null}plan(e){let t=w0(S0(e));if(T0.has(t))return[t];let n=C0(e).map(w0);return n.length&&n.every(e=>T0.has(e))?n:null}load(e){let t=this.game.audio.ctx;if(!t)return Promise.resolve(null);let n=this.cache.get(e);return n?(this.cache.delete(e),this.cache.set(e,n),n):(n=fetch(`${E0}${e}.mp3`).then(e=>e.ok?e.arrayBuffer():Promise.reject(Error(e.status))).then(e=>t.decodeAudioData(e)).then(e=>{let t=e.getChannelData(0),n=0,r=t.length-1;for(;n<r&&Math.abs(t[n])<.01;)n++;for(;r>n&&Math.abs(t[r])<.01;)r--;let i=Math.floor(e.sampleRate*.03);return n=Math.max(0,n-i),r=Math.min(t.length-1,r+i*2),{buffer:e,from:n/e.sampleRate,len:(r-n)/e.sampleRate}}).catch(()=>(this.cache.delete(e),null)),this.cache.set(e,n),this.cache.size>A0&&this.cache.delete(this.cache.keys().next().value),n)}warm(e){let t=this.plan(e);if(t)for(let e of t)this.load(e)}speak(e){let t=this.game.audio;if(t.muted||!t.ctx)return!1;let n=this.plan(e);if(!n)return!1;this.stop();let r=this.seq;return Promise.all(n.map(e=>this.load(e))).then(e=>{if(r!==this.seq||t.muted)return;let n=t.ctx;this.out||(this.out=n.createGain(),this.out.gain.value=O0,this.out.connect(t.master));let i=n.currentTime+.04;for(let t of e){if(!t)continue;let e=n.createBufferSource();e.buffer=t.buffer,e.playbackRate.value=D0,e.connect(this.out),e.start(i,t.from,t.len),i+=t.len/D0+k0,this.playing.push(e)}}),!0}stop(){this.seq++;for(let e of this.playing)try{e.stop(),e.disconnect()}catch{}this.playing=[]}};function M0(e,t){let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`);r.font=`bold 52px sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=t,r.fillText(e,32,36);let i=new Ki(n);return i.colorSpace=Re,i}function N0(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.5)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ki(e);return r.colorSpace=Re,r}var P0=class{constructor(e){this.scene=e,this.parts=[],this.tex={heart:M0(`♥`,`#ff7aa0`),note:M0(`♪`,`#fff0b0`),drop:M0(`…`,`#9ab0d0`),soft:N0()};let t=new wo(.85,1,40);t.rotateX(-Math.PI/2),this.ringGeo=t}sprite(e,t,{color:n=`#ffffff`,size:r=.5,vel:i=new z(0,1,0),life:a=1.2,additive:o=!1,grow:s=0}={}){let c=new Dr({map:e,color:n,transparent:!0,depthWrite:!1,blending:o?2:1}),l=new Vr(c);l.position.copy(t),l.scale.setScalar(r),this.scene.add(l),this.parts.push({obj:l,mat:c,vel:i,life:a,max:a,size:r,grow:s})}hearts(e,t=3){for(let n=0;n<t;n++)this.sprite(this.tex.heart,e.clone().add(new z((Math.random()-.5)*.6,Math.random()*.3,(Math.random()-.5)*.6)),{size:.35+Math.random()*.2,vel:new z((Math.random()-.5)*.3,.9+Math.random()*.4,0),life:1.4})}sad(e){this.sprite(this.tex.drop,e,{size:.6,vel:new z(0,.4,0),life:1.6})}puff(e,t=`#ffffff`,n=8,r=1.5,i=.5,a=!1){for(let o=0;o<n;o++){let n=new z(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(r*(.5+Math.random()*.6));this.sprite(this.tex.soft,e,{color:t,size:i*(.6+Math.random()*.6),vel:n,life:.6+Math.random()*.4,additive:a,grow:.8})}}sparkle(e,t=`#fff2a0`,n=10){this.puff(e,t,n,2.2,.3,!0)}ring(e,t=2.5,n=`#ffe6a0`){let r=new Jr({color:n,transparent:!0,opacity:.9,depthWrite:!1,blending:2,side:2}),i=new oi(this.ringGeo,r);i.position.copy(e),i.scale.setScalar(.3),this.scene.add(i),this.parts.push({obj:i,mat:r,ring:t,life:.35,max:.35})}update(e){for(let t=this.parts.length-1;t>=0;t--){let n=this.parts[t];n.life-=e;let r=Math.max(0,n.life/n.max);n.ring?(n.obj.scale.setScalar(.3+(1-r)*n.ring),n.mat.opacity=r*.9):(n.obj.position.addScaledVector(n.vel,e),n.vel.multiplyScalar(1-e*1.5),n.mat.opacity=Math.min(1,r*2),n.grow&&n.obj.scale.setScalar(n.size*(1+(1-r)*n.grow))),n.life<=0&&(this.scene.remove(n.obj),n.mat.dispose(),this.parts.splice(t,1))}}},F0=new z(Zd.x,K.h,Zd.z+2.9);window.game=new class{constructor(){this.recipes=Kp,this.params=dm,this.state=D_(),this.mode=`title`,this.timeScale=1,this.paused=!0,this.phaseT=0,this.phaseDur=60,this.waterLevel=Wd,this.waterAnim=null,this.clockVal=.42,this.t=0,this.shake=0,this.dirty=!0,this.backCount=0,this.cine=null,this.cineK=0,this.lhFlare=0,this.lhForce=null,this.seq=[],this.focus=null,this.holdE=0;let e=new ld({antialias:!0,powerPreference:`high-performance`});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=2,e.toneMapping=7,e.outputColorSpace=Re,document.getElementById(`app`).appendChild(e.domElement),this.renderer=e,this.scene=new Sn,this.camera=new Ss(50,window.innerWidth/window.innerHeight,.1,1200),this.cam={yaw:.25,pitch:.5,dist:14,tyaw:.25,tpitch:.5,tdist:14,target:new z};let t=new vd(e);this.renderPass=new yd(this.scene,this.camera),t.addPass(this.renderPass),t.addPass(new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){
          vec4 c = texture2D(tDiffuse, vUv);
          // min/max hand back the other operand when one of them is a NaN.
          vec3 rgb = min(max(c.rgb, vec3(0.0)), vec3(40.0));
          if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) rgb = vec3(0.0);
          gl_FragColor = vec4(rgb, 1.0);
        }`})),this.bloom=new xd(new R(window.innerWidth,window.innerHeight),.4,.55,1.6),t.addPass(this.bloom),t.addPass(new Cd),this.composer=t,this.buildWorld(),this.audio=new b0,this.voice=new j0(this),this.fx=new P0(this.scene),this.ui=new g0(this),this.player=new Fg(this),this.stove=new Ig(this),this.tide=new B_(this),this.build=new U_(this),this.restaurant=new m1(this),this.night=new g1(this),this.merchant=new y1(this),this.robot=new k1(this),this.chef=new j1(this),this.tutorial=new z1(this),this.construct=new q1(this),this.cutscene=new r0(this),this.showcase(),this.input={keys:{},drag:null},this.raycaster=new qs,this.mouse=new R,this.bindInput(),window.addEventListener(`resize`,()=>this.resize());let n=R_();this.savedState=n,this.ui.showTitle(!!n,n?.day),this.clock=new Xs,this.loop()}buildWorld(){let e=this.scene,t=ff();e.add(t);let n=hf();e.add(n.mesh);let r=Cf(n);e.add(r.mesh),this.world={terrain:t,water:n,sky:r},this.env=sp(e,this.renderer),this.world.lighthouse=Cp(),e.add(this.world.lighthouse.group),this.world.shop=Ap(),e.add(this.world.shop.group),this.world.deck=jp(),e.add(this.world.deck.group),this.world.dock=Mp(),e.add(this.world.dock.group),this.world.stash=ch(),e.add(this.world.stash.group),this.world.scenery=ah(e,this.world.shop.wingRect),this.world.scenery.onFell=(e,t)=>this.onTreeFell(e,t),this.world.town=Wf(e),this.world.fireflies=Kf(e),this.world.seaLanterns=qf(e),this.world.lighthouse.setLevel(1),this.staticObstacles=[{x:Xd.x,z:Xd.z,r:3},this.world.stash.obstacle,...this.world.scenery.obstacles]}obstacles(){let e=[...this.staticObstacles,...this.build.obstacles()];return K.built&&e.push(...this.world.shop.obstacles),e}showcase(){let e=this.state,t=(e,t,n,r=0)=>({type:e,col:t,row:n,rot:r}),n=(e,t,n)=>({type:`fence`,e,col:t,row:n});e.buildings=[t(`table`,1,4),t(`table`,3,4),t(`table`,5,4),t(`table`,7,4),t(`table`,2,2),t(`table`,6,2),t(`sakuraPot`,0,6),t(`sakuraPot`,8,6),t(`pine`,0,1),t(`pine`,8,1),t(`andon`,2,6),t(`andon`,6,6),t(`lanternPost`,0,3),t(`lanternPost`,8,3),t(`flowerBox`,1,6),t(`flowerBox`,7,6),t(`stoneLantern`,4,2),t(`chime`,4,5)];for(let t=0;t<9;t++)(t<3||t>5)&&e.buildings.push(n(`h`,t,7));for(let t=2;t<7;t++)e.buildings.push(n(`v`,0,t),n(`v`,9,t));this.construct.apply(!0,3),this.world.lighthouse.setLevel(3),this.build.rebuild()}tideLevels(){return this.state.spring?Hd.spring:Hd.neap}springTomorrow(){let e=this.state;return e.day===1||!!(e.goal&&e.goal.due)}lhCap(){return am[this.state.lhLevel].cap}canMake(e){let t=Kp[e];return!!t&&t.lv<=this.state.lhLevel&&(M_(this.state,e)>0||F_(this.state,t.need))}markDirty(){this.dirty=!0}goalView(){let e=this.state,t=this.build.atmos(),n=this.tutorial.atmosGoal();if(n)return{favor:null,atmos:n,haveAtmos:t,atmosOk:t>=n,favorOk:!0,met:t>=n,day1:!0};let r=e.goal;if(!r)return null;let i=!!r.due,a=i||e.favor>=r.favor,o=i||t>=r.atmos;return{favor:r.favor,atmos:r.atmos,haveAtmos:t,favorOk:a,atmosOk:o,met:a&&o,due:i}}checkGoal(){let e=this.state,t=e.goal;t&&!t.due&&e.tut===`done`&&this.mode===`play`&&(e.favor<t.favor||this.build.atmos()<t.atmos||(t.due=!0,this.ui.banner(`好感和氛围都够了！`,`big`,`明天一早就是大潮，大妖会顺着潮水上岛。记得备好食材`,7),this.audio.play(`big`),this.markDirty()))}goalLack(){let e=this.goalView();if(!e||e.met)return``;let t=[];return e.favorOk||t.push(`好感还差 ${e.favor-this.state.favor}`),e.atmosOk||t.push(`氛围还差 ${Math.round((e.atmos-e.haveAtmos)*10)/10}`),t.join(`、`)}after(e,t){this.seq.push({t:e,fn:t})}newGame(){z_(),this.savedState=null,this.state=D_(),this.enterWorld(),this.mode=`cutscene`,this.ui.showHUD(!1),this.cutscene.start(()=>{this.ui.fade(!0,!0),this.mode=`play`,this.placePlayer(Yd.x1-4.5,Yd.z,-Math.PI/2,1.95),this.cam.tpitch=this.cam.pitch=.36,this.cam.tdist=this.cam.dist=15,this.clockVal=.25,this.merchant.depart(),this.startPhase(`day`),this.ui.showHUD(!0),this.markDirty(),setTimeout(()=>{this.ui.fade(!1),this.tutorial.begin()},450)})}continueGame(){this.state=this.savedState||D_(),this.enterWorld(),this.mode=`play`,this.ui.showHUD(!0),this.placePlayer(2,8.5,Math.PI,.25),this.clockVal=.24,this.startPhase(`day`)}enterWorld(){let e=this.state,t=this.ui;t.hideTitle(),t.closeModal(),t.closePanel(),this.voice.stop(),this.audio.init(),this.restaurant.clearAll(),this.merchant.reset(),this.night.reset(),this.tide.clear(),this.build.stop(),this.build.rebuild(),this.construct.apply(!!e.flags.restaurant,e.deckLevel||1),this.world.lighthouse.setLevel(e.lhLevel);let n=this.world.scenery;n.reset();for(let t in e.trees)n.setTree(t,!0);this.morning=!1,this.chopT=0,this.world.stash.setOpened(!!e.flags.stash);let r=this.stove;if(r.queue=[],r.current=null,r.channel=null,r.asleep=!1,r.m.root.rotation.set(0,0,0),r.m.body.scale.set(1,1,1),e.flags.stash||r.sleepAt(this.world.stash.seat),this.robot.reset(),this.robot.m.root.visible=!!e.tools.robot,e.tools.robot&&this.robot.enable(),this.chef.reset(),e.tools.chef&&this.chef.enable(),!e.goal&&e.tut===`done`&&e.day>=3&&(e.bigServed=Math.max(1,e.bigServed||0),e.goal=zp(e.favor,1)),e.goal&&!e.goal.v){let t=e.goal,n=Math.max(1,e.bigServed||1);e.goal=zp(Math.max(0,t.favor-[100,180,280][Math.min(2,n-1)]),n),t.due&&(e.goal.due=!0)}this.cine=null,this.cineK=0,this.seq=[],this.lhFlare=0,this.lhForce=null,this.pauseOpen=!1,this.paused=!1,this.timeScale=1,this.waterAnim=null,this.waterLevel=this.dawnLevel(),this.markDirty()}dawnLevel(){let e=this.state;return e.day<2?this.tideLevels().high:Gp.morningLevel[e.spring?`spring`:`neap`]}placePlayer(e,t,n,r=null){let i=this.player;i.pos.set(e,cf(e,t),t),i.facing=n,i.speed=0,i.m.root.position.copy(i.pos),i.m.root.rotation.set(0,n,0);let a=this.stove;a.asleep||(a.pos.set(e+1.1,cf(e+1.1,t+.7),t+.7),a.m.root.position.copy(a.pos)),r!==null&&(this.cam.tyaw=this.cam.yaw=r),this.cam.target.set(e,i.pos.y+1.4,t)}startPhase(e){let t=this.state,n=this.ui;t.phase=e,this.phaseT=0,this.phaseDur=cm[e].dur;let r=!!t.spring,i=this.tideLevels();if(e===`day`)this.backCount=0,this.morning=t.day>1,this.morning?(this.waterLevel=Math.min(this.waterLevel,this.dawnLevel()),this.animateWater(this.waterLevel,i.high,cm.day.dur*Gp.morningRise),this.tide.spawnMorning()):this.animateWater(this.waterLevel,i.high,8),this.restaurant.startDay(),this.merchantAt=pm(t.day)?10:-1,!this.tutorial.onDayStart()&&t.day>1&&(n.banner(`第 ${t.day} 天 · 清晨`,`day`,`潮水还没涨满：沙滩上留着不少食材，客人也陆续上岛了`,4.5),r&&this.after(1.2,()=>{n.banner(`今天是大潮！`,`big`,`大妖会最先上岛。招待好它，小客人们才会跟着来`,7),this.audio.play(`big`)}),pm(t.day)&&this.after(r?9:2.4,()=>n.banner(`听说今天会有人类商船经过`,`human`,`它会停在码头尽头，一直待到天黑`,5)));else if(e===`ebb`){this.morning=!1,this.restaurant.stop(),r&&(this.phaseDur=cm.ebb.springDur),this.tide.spawnEbb(),this.animateWater(this.waterLevel,i.low,r?14:9),this.audio.play(`notify`);let e=this.tide.bonus;this.tutorial.step!==`ebb1`&&n.banner(`退潮了 · 赶海`,`ebb`,e>0?`昨天攒下的好感，让潮水多留下了 ${e} 件东西`:`赶在天黑之前，把沙滩上的东西捡回来`,5.5),r&&this.after(1.5,()=>n.banner(`大潮退得很远`,`big`,`远滩和沉船都露出来了，越远的东西越好`,6))}else if(e===`night`){let e=this.restaurant.handOver();e.length&&this.after(6.5,()=>{n.banner(`炭炭替稀客转交了宝贝：${e.map(e=>`「${e}」`).join(`、`)}`,`gift`,`没吃上饭的稀客临走把它留下了。商船靠岸那天拿给行商，能换到会干活的机器人`,7),this.audio.play(`notify`)}),this.restaurant.sendAllHome(),this.merchant.leave(),this.build.stop(),n.closePanel(),this.animateWater(this.waterLevel,i.high,30),this.night.begin()===`quiet`?(this.phaseDur=this.night.timer,this.tutorial.onNight(!0)||n.banner(`灯塔照亮了海面`,`info`,`今夜平安无事。回小屋睡一觉，或者等天亮`,5)):(this.tutorial.onNight(!1),this.showNightChoice())}this.markDirty()}showNightChoice(){let e=this.state,t=this.night.need(),n=this.night.raiderCount(),r=this.backCount<2;this.paused=!0,this.ui.modal(`<h2>灯油不够</h2>
      <div class="oilneed">
        ${$(`oil`)}
        <div class="gap">今晚需要 ${t}，只剩 ${e.oil}<br>还差 <b>${t-e.oil}</b></div>
        ${$(`raider`)}
        <div class="gap">${fm}<br><b>×${n}</b></div>
      </div>
      <p>灯光会变暗，不怀好意的${fm}会趁黑摸上岸，偷走食台、装饰和食材。</p>
      <div class="choices">
        <button class="choice primary" data-act="defend">${$(`lantern`)}<b>守夜</b><span>提灯把它们赶回海里，打散了还能捡到灵贝和萤藻</span></button>
        <button class="choice" data-act="sleep">${$(`sleep`)}<b>睡觉</b><span>什么都不管，明早再看看少了什么</span></button>
      </div>
      ${r?`<button class="back" data-act="back">再等等，先去灯塔添灯油</button>`:``}`)}sleepNow(){this.state.phase!==`night`||this.night.mode!==`quiet`||this.paused||(this.paused=!0,this.ui.fade(!0),setTimeout(()=>{this.ui.fade(!1),this.endNight(this.night.finish())},900))}restTillDark(){this.state.phase!==`ebb`||this.paused||(this.paused=!0,this.ui.fade(!0),setTimeout(()=>{this.paused=!1,this.clockVal=.8,this.startPhase(`night`),this.ui.fade(!1)},850))}endNight(e){let t=this.state;this.paused=!0;let n=t.day+1,r=this.springTomorrow(),i=pm(n),a=Up(t.log.favor),o=this.goalView(),s=this.goalLack(),c=`<b>明天会有人类商船靠岸。</b>带着宝贝去码头找行商吧。`,l=s?`明天还是小潮。<b>${s}</b>——够了，第二天就是大潮。`:`明天是普通的小潮。`;r?l=`<b>明天是大潮！</b>大妖会最先上岛，记得备好食材。${i?`<br>${c}`:``}`:i&&(l=`${c}${s?`<br>想引来大潮：${s}。`:``}`);let u=e=>e?$(`check`,`xs`):``,d=o&&!o.day1?`<p class="rule goal">${$(`tide_spring`,`xs`)}引来大潮和下一位大妖：${$(`favor`,`xs`)}好感 <b>${t.favor} / ${o.favor}</b>${u(o.favorOk)}　${$(`atmos`,`xs`)}氛围 <b>${Math.round(o.haveAtmos*10)/10} / ${o.atmos}</b>${u(o.atmosOk)}</p>`:``,f=`灯塔整夜亮着，海面很安静。`;e.mode===`raid`&&(f=`你提着灯守了一夜，赶跑了 ${e.defeated}/${e.total} 只${fm}。`),e.mode===`sleep`&&(f=`灯光暗了一整夜。早上醒来，有些东西不见了。`);let p=t.log.lost.length?`<p>被偷走的：${t.log.lost.join(`、`)}<br><small>潮水有时会把被偷的东西冲回来。</small></p>`:``;this.ui.modal(`<h2>第 ${t.day} 天 · 结束</h2>
      <div class="sumgrid four">
        <div>${$(`favor`)}<b>${t.log.favor}</b><span>今日好感</span></div>
        <div>${$(`bowl`)}<b>${t.log.served}</b><span>招待的菜</span></div>
        <div>${$(`tide_neap`)}<b>+${a}</b><span>明日退潮多留</span></div>
        <div>${$(`lighthouse`)}<b>${t.flags.repaired?`Lv${t.lhLevel}`:`—`}</b><span>灯塔 · ${am[t.lhLevel].name}</span></div>
      </div>
      <p>${f}</p>${p}
      <p class="rule">${$(`favor`,`xs`)}好感决定明天退潮后东西的<b>多少</b>　${$(`lighthouse`,`xs`)}灯塔等级决定东西的<b>稀有</b></p>
      ${d}
      <div class="forecast ${r?`big`:``}">${$(r?`tide_spring`:i?`coin`:`tide_neap`)}<div>${l}</div></div>
      <div class="btns"><button class="primary" data-act="nextday">迎接第 ${n} 天</button></div>`)}nextDay(){let e=this.state;this.ui.closeModal(),this.ui.fade(!0),setTimeout(()=>{this.robot.flush(),this.tide.clear(),this.restaurant.clearAll(),this.waterAnim=null,this.ui._tideDir=0,e.favorYesterday=e.log.favor,e.spring=this.springTomorrow(),e.day+=1,this.waterLevel=this.dawnLevel(),e.log={favor:0,served:0,lost:[]},e.phase=`day`;for(let t in e.trees)--e.trees[t]<=0&&(delete e.trees[t],this.world.scenery.regrow(t));L_(e),this.savedState=e,this.paused=!1,this.clockVal=.2,this.startPhase(`day`),this.ui.fade(!1)},850)}animateWater(e,t,n){this.waterAnim={from:e,to:t,dur:n,t:0}}action(e,t){let n=this.state;switch(e){case`newgame`:return this.newGame();case`continue`:return this.continueGame();case`speed`:this.timeScale=Number(t);return;case`mute`:this.audio.setMuted(!this.audio.muted),this.audio.muted&&this.voice.stop();return;case`close`:return this.ui.closePanel();case`stove`:return this.openStove(t||this.ui.tab);case`tab`:return this.openStove(t);case`cook`:return this.cook(t);case`fuel`:return this.fuel(t);case`upgrade`:return this.upgrade();case`repair`:return this.repair();case`hall`:return this.buildHall();case`expand`:return this.expand();case`craft`:return this.craft(t);case`place`:return this.place(t);case`trade`:return this.merchant.trade(t),this.markDirty();case`buy`:return this.merchant.buy(t),this.markDirty();case`rotate`:this.build.rotate();return;case`letter`:return this.ui.closeModal(),this.audio.play(`page`),this.tutorial.onLetterClosed();case`skipcut`:return this.cutscene.skip();case`defend`:this.ui.closeModal(),this.paused=!1,this.night.startRaid(),this.phaseT=0,this.phaseDur=this.night.timer,this.ui.banner(`守夜开始`,`big`,`靠近${fm}，按空格或鼠标左键挥灯，把它们赶回海里`,4);return;case`sleep`:this.ui.closeModal(),this.paused=!1,this.night.sleep(),this.phaseT=0,this.phaseDur=this.night.timer,this.ui.fade(!0),setTimeout(()=>this.ui.fade(!1),3e3);return;case`back`:this.ui.closeModal(),this.paused=!1,this.backCount++,n.phase=`ebb`,this.phaseDur=cm.ebb.dur,this.phaseT=this.phaseDur-20,this.animateWater(this.waterLevel,this.tideLevels(n.day).low,2),this.ui.banner(`还有一点时间`,`info`,`去灯塔添油吧：木头 +1，萤藻 +3`,3.5);return;case`nextday`:return this.nextDay();case`resume`:this.ui.closeModal(),this.pauseOpen=!1,this.paused=!1;return;case`restart`:return this.ui.closeModal(),this.newGame()}}openStove(e=`cook`){let t=this.state;this.mode!==`play`||!t.flags.stash||this.cine||this.construct.active||(t.phase!==`night`||this.night.mode===`quiet`)&&(this.build.stop(),this.ui.openPanel(`stove`,e),this.markDirty())}takeIngredients(e){let t=this.state,n=Kp[e];if(!n||n.lv>t.lhLevel||!F_(t,n.need))return null;let r=[];for(let e in n.need)r.push(...j_(t,e,n.need[e],`high`));let i=r.reduce((e,t)=>e+t,0)/r.length;return Math.floor(i+.49)}cook(e,t=!1){let n=this.state,r=Kp[e];if(!r||r.lv>n.lhLevel)return!1;if(!F_(n,r.need))return t||(this.audio.play(`error`),this.ui.toast(`食材不够`)),!1;if(this.stove.queue.length+ +!!this.stove.current>=5)return t||this.ui.toast(`炉子忙不过来了`),!1;let i=this.takeIngredients(e);return this.stove.queue.push({id:e,q:i,dur:r.time*(n.tools.pot?.5:1),t:0,chef:t}),this.markDirty(),!0}updateStove(e){let t=this.stove;if(!t.current&&t.queue.length&&(t.current=t.queue.shift(),this.audio.play(`cookStart`),this.markDirty()),t.current&&(t.current.t+=e,t.current.t>=t.current.dur)){let e=t.current,n=e.chef&&this.chef.receive(e);n||N_(this.state,e.id,e.q),t.current=null,this.audio.play(`cookDone`);let r=e.q>0?Fp[e.q].name:``,i=t.m.root.position;this.ui.floatText(i.clone().setY(i.y+1.3),`${r}${Kp[e.id].name} ${n?`交给机器人了`:`做好了`}`,e.q?`#ffd36a`:`#fff8e8`,!1,e.id),this.fx.puff(i.clone().setY(i.y+.9),`#ffffff`,6,.8,.4),this.markDirty()}}fuel(e){let t=this.state;if(!t.flags.repaired)return;if(e!==`algae`&&this.tutorial.fuelLocked())return this.audio.play(`error`),this.ui.toast(`炭炭：木头先留着盖房子！今晚的灯油是够的。`);let n=this.lhCap(),r=am[t.lhLevel].need,i=(e,r)=>t.oil>=n||!j_(t,e,1,`low`)?!1:(t.oil=Math.min(n,t.oil+r),!0);if(e===`wood`)i(`wood`,1);else if(e===`algae`)i(`algae`,3);else if(e===`auto`)for(;t.oil<r&&(k_(t,`wood`)&&i(`wood`,1)||k_(t,`algae`)&&i(`algae`,3)););this.audio.play(`pickup`),this.fx.sparkle(this.world.lighthouse.lampWorld,`#ffe08a`,10),this.markDirty()}repair(){let e=this.state;if(e.flags.repaired)return;if(!I_(e,am[1].repair))return this.audio.play(`error`),this.ui.toast(`材料不够`);this.ui.closePanel();let t=this.world.lighthouse.lampWorld,n=Xd;this.cine={target:new z(t.x,wd(n.y,t.y,.62),t.z),yaw:.85,pitch:.07,dist:25,orbit:.09},this.audio.play(`build`);for(let e=0;e<7;e++)this.after(.5+e*.3,()=>{let r=Math.random()*Math.PI*2,i=new z(n.x+Math.cos(r)*1.9,wd(n.y+1.5,t.y-.5,e/6),n.z+Math.sin(r)*1.9);this.fx.sparkle(i,`#ffd27a`,9),this.audio.play(`tick`,e/7)});this.after(3,()=>{e.flags.repaired=!0,e.oil=am[1].repairOil,this.lhFlare=1.6,this.audio.play(`ignite`),this.shake=.22,this.fx.ring(t.clone(),7,`#ffe9a8`);for(let e=0;e<4;e++)this.fx.sparkle(t.clone().add(new z(0,-e*2.4,0)),`#ffe08a`,16);this.ui.banner(`灯塔重新亮了`,`gift`,`海那边的妖怪，都会看见这道光`,4.5),this.markDirty()}),this.after(6.6,()=>{this.cine=null,this.tutorial.onRepair()}),this.markDirty()}buildHall(){let e=this.state;if(!(e.flags.restaurant||this.construct.active||!e.flags.repaired)){if(!I_(e,Bp.cost))return this.audio.play(`error`),this.ui.toast(`材料不够`);this.ui.closePanel(),this.build.stop(),this.placePlayer(K.cx-1.6,K.z0+K.d+3.6,Math.PI),this.cine={target:new z(K.cx,K.h+1.5,K.cz-1.6),yaw:.6,pitch:.4,dist:25,orbit:-.08},this.construct.start(()=>{e.flags.restaurant=!0,this.markDirty(),this.after(1.8,()=>{this.cine=null,this.tutorial.onHallBuilt()})}),this.markDirty()}}craft(e){let t=this.state,n=om[e];if(!n||!t.flags.restaurant)return;let r=this.tutorial.craftLocked(e);if(r)return this.audio.play(`error`),this.ui.toast(r);if(!I_(t,n.cost))return this.audio.play(`error`),this.ui.toast(`材料不够`);t.furniture[e]=(t.furniture[e]||0)+1,this.audio.play(`build`),this.ui.toast(`做好了「${n.name}」，已经放进背包`),this.markDirty(),this.tutorial.onCraft()}place(e){let t=this.state;if(!(!t.flags.restaurant||this.cine||t.phase===`night`&&this.night.mode!==`quiet`)){if(e===`remove`&&this.build.mode!==`remove`&&!this.build.objs.length)return this.ui.toast(`木台上还没有摆东西`);this.ui.closePanel(),(e===`remove`?this.build.mode===`remove`:this.build.mode===`place`&&this.build.type===e)?this.build.stop():this.build.start(e),this.markDirty()}}expand(){let e=this.state,t=(e.deckLevel||1)+1,n=Vp[t];if(!n||!e.flags.restaurant||this.construct.active||this.cine)return;let r=e=>{this.audio.play(`error`),this.ui.toast(e)};if(this.tutorial.step!==`done`)return r(`炭炭：先把眼前的事忙完，再扩建也不迟！`);if(this.restaurant.guests.some(e=>e.big))return r(`炭炭：大妖怪还在呢！等它吃完再施法。`);if(!I_(e,n.cost))return r(`木头不够。岛上的树可以砍：走到树跟前按空格`);e.deckLevel=t;let i=K.cols,a=K.rows;this.ui.closePanel(),this.build.stop();let o=qd(t),s=K.x0+o.w/2;this.placePlayer(s-1.6,K.z0+o.d+3.4,Math.PI,.3),this.cine={target:new z(s,K.h+1.6+t*1.1,K.z0+o.d/2-2.4),yaw:.6,pitch:.36,dist:24+t*3.5,orbit:-.07},this.construct.expand(t,()=>{this.build.onExpand(i,a),this.markDirty(),this.after(2,()=>{this.cine=null;let e=e=>({name:`炭炭`,text:e});this.ui.dialog(t===2?[e(`锵锵——二层楼！木台也宽出了一圈，能多摆好几张桌子。`),e(`原来贴着东边和南边的栏杆，我顺手给你挪到新的边上去啦。`)]:[e(`看！这才叫「汤屋」——三层金顶，东厢起楼，整片海上找不出第二家！`),e(`妖怪们老远就能看见这片屋顶。往后的客人，只会越来越多。`)])})}),this.markDirty()}upgrade(){let e=this.state,t=e.lhLevel+1,n=am[t];if(!n||this.construct.active||this.cine)return;if(!I_(e,n.cost)){this.audio.play(`error`);return}this.ui.closePanel(),this.build.stop();let r=this.world.lighthouse,i=Xd,a=r.models[t].H,o=r.doorWorld,s=new z(o.x-i.x,0,o.z-i.z).normalize();this.placePlayer(o.x+s.x*3,o.z+s.z*3,Math.atan2(-s.x,-s.z),.7),this.cine={target:new z(i.x,i.y+a*.5,i.z),yaw:.55,pitch:.2,dist:14+a*1.2,orbit:-.035},this.lhForce=0,this.construct.raiseTower(t,()=>{e.lhLevel=t,e.oil=Math.min(e.oil+2,n.cap),this.lhForce=null,this.lhFlare=1.6,this.audio.play(`ignite`);let i=r.lampWorld;this.fx.ring(i.clone(),7+t,`#ffe9a8`);for(let e=0;e<5;e++)this.fx.sparkle(i.clone().add(new z(0,-e*2.4,0)),`#ffe08a`,16);this.ui.banner(`灯塔 Lv${t} ·「${n.name}」`,`gift`,`灯光比以前照得更远了`,4.5),this.markDirty(),this.after(3.2,()=>{this.cine=null;let r=[{name:`炭炭`,text:`妖怪的伟力，很神奇吧～`},{name:``,text:`灯塔升到了 Lv${t}「${n.name}」。灯光比以前照得更远了。`},{name:`炭炭`,text:n.unlock},{name:`炭炭`,text:`别急，新客人不会今天就来——${n.foods}得先被潮水送上岸。下一次傍晚退潮沙滩上就有，等你捡到了材料，想吃新菜的客人第二天才会循着光过来。`}];t===3&&(e.flags.finished=!0,r.push({name:``,text:`那一晚，交界的海面被照得通亮。`},{name:``,text:`远处海平线上，另一座熄灭多年的灯塔，似乎也轻轻闪了一下。`},{name:``,text:`（原型的主线到这里结束。你可以继续经营这座岛，招待更多的妖怪。）`})),this.ui.dialog(r)})}),this.markDirty()}chop(){let e=this.state;if(this.busy||this.ui.panel||this.cine||this.build.mode||this.construct.active||!e.flags.stash||e.phase===`night`&&this.night.mode!==`quiet`)return!1;let t=this.world.scenery,n=this.player.pos,r=t.nearestTree(n);return r?(this.player.attack(!0)&&(this.player.facing=Math.atan2(r.x-n.x,r.z-n.z),this.audio.play(`swing`),this.after(.15,()=>{if(r.down||r.fall)return;let i=t.hitTree(r,n),a=Hp.woodPerHit+(i?Hp.fellBonus:0);A_(e,`wood`,0,a),i&&(e.trees[r.id]=Hp.regrowDays),this.audio.play(`chop`);let o=new z(r.x,r.y+1.1,r.z).lerp(new z(n.x,r.y+1.1,n.z),.35);this.fx.puff(o,`#e9cf9c`,5,1.1,.4),this.ui.floatText(o.clone().setY(o.y+.9),`+${a} ${Ip.wood.name}`,`#fff8e8`,!1,`wood`),this.shake=Math.max(this.shake,.05),this.markDirty()})),!0):!1}onTreeFell(e,t){this.audio.play(`timber`),this.shake=Math.max(this.shake,.16),this.fx.puff(t,`#cfe8a0`,12,2.2,.7),this.fx.puff(t.clone().setY(t.y-.2),`#f0e2c0`,8,1.8,.5)}findInteract(){let e=this.state;if(this.mode!==`play`||this.cine||this.build.mode||this.construct.active||e.phase===`night`&&this.night.mode!==`quiet`)return null;let t=this.player.pos,n=null,r=(e,r,i,a,o=0)=>{let s=Math.hypot(t.x-e,t.z-r);if(s>=i)return;let c=s/i+o;(!n||c<n.score)&&(n={...a,score:c})},i=this.world;if(!e.flags.stash){let e=i.stash;r(e.pos.x,e.pos.z,3,{id:`stash`,pos:e.anchor,label:`打开箱子`,sub:`妈妈留下的东西`,icon:`chest`,act:()=>this.tutorial.onStash()})}for(let t of this.restaurant.guests){if(!t.waiting)continue;let n=t.interactPos(),i=Kp[t.order],a=M_(e,t.order)>0,o=t.big?new z(n.x,K.h+1.9,n.z):t.pos.clone().setY(t.pos.y-.45);r(n.x,n.z,t.big?4.4:2.2,a?{id:`g${t.t0||=Math.random()}`,pos:o,below:!t.big,label:`上菜 · ${i.name}`,sub:`端给${t.def.name}`,icon:t.order,tint:i.color,act:()=>t.serve()}:{id:`g${t.t0||=Math.random()}`,pos:o,below:!t.big,warn:!0,label:`还没有「${i.name}」`,sub:`打开炉灵去做`,icon:t.order,tint:i.color,act:()=>this.openStove(`cook`)},-.15)}let a=i.lighthouse.doorWorld,o=this._doorPos||=a.clone().setY(a.y+2.5);if(!e.flags.repaired)e.flags.stash&&r(a.x,a.z,3,{id:`lh`,pos:o,label:`修复灯塔`,sub:`灯已经灭了很久`,icon:`hammer`,act:()=>this.ui.openPanel(`lighthouse`)});else{let t=am[e.lhLevel],n=am[e.lhLevel+1],i=n&&F_(e,n.cost)?`可以升级了！`:e.oil<t.need?`今晚灯油还差 ${t.need-e.oil}`:`添灯油 · 升级`;r(a.x,a.z,3,{id:`lh`,pos:o,label:`灯塔`,sub:i,icon:`lighthouse`,act:()=>this.ui.openPanel(`lighthouse`)})}if(this.merchant.present){let e=this.merchant.standPos;r(e.x,e.z,3.2,{id:`merchant`,pos:e.clone().setY(e.y+2.2),label:`行商`,sub:`用宝贝和灵贝换东西`,icon:`coin`,act:()=>this.talkMerchant()})}if(K.built){let t=this._hutPos||=F0.clone().setY(K.h+2.3);e.phase===`night`?r(F0.x,F0.z,3.5,{id:`bed`,pos:t,label:`睡觉`,sub:`一觉睡到天亮`,icon:`sleep`,act:()=>this.sleepNow()}):e.phase===`ebb`&&this.tutorial.step===`done`&&r(F0.x,F0.z,3.5,{id:`rest`,pos:t,label:`休息到天黑`,sub:`不捡了，直接入夜`,icon:`sleep`,act:()=>this.restTillDark()})}let s=this.tide.nearest(t,2.1);if(s){let e=`拾取`,t=``,n=s.id,i=`#fff3d6`;s.kind===`item`?(t=`${s.q>0?`${Fp[s.q].name} `:``}${Ip[s.id].name}`,i=Ip[s.id].color):s.kind===`gift`?(e=`打开回礼`,t=`${s.payload.from}留下的`,n=`favor`):(e=`打开木箱`,t=`好像是被偷走的东西`,n=`chest`),r(s.pos.x,s.pos.z,2.1,{id:`t${s.phase}`,pos:s.pos.clone().setY(s.base+.95),label:e,sub:t,icon:n,tint:i,act:()=>this.tide.pickup(s,this.player)},.12)}if(!n&&e.flags.stash){let e=i.scenery.nearestTree(t);e&&(n={id:`tree${e.id}`,key:`空格`,pos:new z(e.x,e.y+2.3,e.z),label:`砍树`,sub:`还要 ${e.hp} 下 · 明天会再长出来`,icon:`axe`,tint:`#e4f0c8`,act:()=>this.chop(),score:1})}return n}get busy(){return this.mode!==`play`||this.paused||this.ui.dialogOpen||this.ui.modalOpen}interact(){if(this.busy||this.ui.panel)return;let e=this.findInteract();e&&e.act()}talkMerchant(){let e=this.state;if(e.flags.metMerchant)return this.ui.openPanel(`merchant`);e.flags.metMerchant=!0,this.ui.dialog([{name:`行商`,text:`哟，灯又亮了？我就说嘛，这座岛不会一直黑着。我是跑这条航线的行商。`},{name:`行商`,text:`妖怪的宝贝我都收。每样宝贝都有识货的行当：做机器的、开馆子的、打渔的……我替他们捎来了好东西。`},{name:`行商`,text:`还有妖怪回礼里夹的「灵贝」——它们不稀罕，我们人可稀罕得很。攒着，拿来跟我换灯油和材料。`}],()=>this.ui.openPanel(`merchant`)),this.markDirty()}updatePrompt(){let e=this.ui,t=this.build;if(t.mode===`place`){let n=om[t.type],r=n.edge?`<kbd>左键</kbd>装在最近的边线上`:`<kbd>左键</kbd>放下　<kbd>R</kbd>旋转`;return e.prompt(`<em>摆放 · ${n.name} ×${t.stock(t.type)}</em>${r}　<kbd>右键</kbd>结束`)}if(t.mode===`remove`)return e.prompt(`<em>收回家具</em><kbd>左键</kbd>点哪件，哪件就回背包　<kbd>X</kbd> / <kbd>右键</kbd>结束`);if(this.state.phase===`night`&&this.night.mode===`raid`)return e.prompt(`<kbd>空格</kbd>挥灯驱赶${fm}`);e.prompt(``)}bindInput(){let e=this.renderer.domElement;window.addEventListener(`keydown`,e=>{e.repeat||(this.input.keys[e.code]=!0,this.onKey(e))}),window.addEventListener(`keyup`,e=>{this.input.keys[e.code]=!1}),window.addEventListener(`blur`,()=>{this.input.keys={}}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{this.input.drag={x:t.clientX,y:t.clientY,moved:0,button:t.button},e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{this.mouse.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);let t=this.input.drag;if(t){let n=e.clientX-t.x,r=e.clientY-t.y;t.moved+=Math.abs(n)+Math.abs(r),t.x=e.clientX,t.y=e.clientY,t.moved>4&&!this.cine&&(this.cam.tyaw-=n*.006,this.cam.tpitch=U(this.cam.tpitch+r*.004,.12,1.2))}}),e.addEventListener(`pointerup`,e=>{let t=this.input.drag;this.input.drag=null,!t||t.moved>6||(this.mode===`play`&&this.ui.dialogOpen&&!this.ui.modalOpen?t.button===0&&this.ui.nextDialog():this.busy||this.cine||(t.button===0?this.build.mode?this.build.click():this.state.phase===`night`&&this.night.playerAttack():t.button===2&&this.build.mode&&(this.build.stop(),this.markDirty())))}),e.addEventListener(`wheel`,e=>{this.cam.tdist=U(this.cam.tdist+e.deltaY*.012,6,34)},{passive:!0})}onKey(e){let t=this.ui,n=e.code;if(this.mode===`cutscene`)n===`Space`||n===`Enter`?(e.preventDefault(),this.cutscene.next()):n===`Escape`&&this.cutscene.skip();else if(this.mode===`play`){if(t.dialogOpen)[`Space`,`Enter`,`KeyE`,`KeyF`].includes(n)&&t.nextDialog(),e.preventDefault();else if(t.modalOpen)n===`Escape`&&this.pauseOpen?this.action(`resume`):[`Space`,`Enter`,`KeyE`].includes(n)&&this.tutorial.step===`letter`&&(e.preventDefault(),this.action(`letter`));else if(!this.cine){if(t.panel){if([`Escape`,`KeyE`,`KeyF`].includes(n))t.closePanel();else if(n===`KeyC`||n===`KeyB`){let e=n===`KeyC`?`cook`:`build`;t.panel===`stove`&&t.tab===e?t.closePanel():this.openStove(e)}else t.panel===`stove`&&t.tab===`cook`&&/^Digit[1-6]$/.test(n)&&this.cook(Object.keys(Kp)[Number(n.slice(5))-1])}else switch(n){case`KeyE`:case`KeyF`:this.interact();break;case`KeyC`:this.openStove(`cook`);break;case`KeyB`:this.openStove(`build`);break;case`KeyR`:this.build.mode&&this.build.rotate();break;case`KeyX`:this.place(`remove`);break;case`Space`:e.preventDefault(),this.state.phase===`night`&&this.night.mode===`raid`?(this.night.playerAttack(),this.player.jump()):!this.chop()&&this.night.mode!==`sleep`&&this.player.jump();break;case`Escape`:this.build.mode?(this.build.stop(),this.markDirty()):this.openPause()}}}}openPause(){this.paused=!0,this.pauseOpen=!0,this.ui.modal(`<h2>暂停</h2>
      <p>每天结束时会自动存档。</p>
      <div class="btns"><button class="primary" data-act="resume">继续</button><button data-act="restart">从头开始</button></div>`)}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.cutscene.resize()}targetClock(){let e=this.state,t=U(this.phaseT/this.phaseDur,0,1);if(this.mode===`title`)return .42;switch(e.phase){case`day`:return this.tutorial.dayClock()??.3+.34*t;case`ebb`:return .66+.125*t;case`night`:return this.night.mode===`raid`?.92:.87+.1*t;default:return .5}}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(this.clock.getDelta(),.05),t=this.mode===`play`,n=this.busy,r=n?0:e*this.timeScale;this.t+=e;let i=this.state,a=this.mode===`cutscene`;if(!n)this.updateSim(r);else if(t){for(let e of this.restaurant.guests)e.updateBubble();i.tools.chef&&this.chef.updateBubble()}a?this.cutscene.update(e,this.t):this.clockVal=Td(this.clockVal,this.targetClock(),2.5,e);let o=this.env.update(this.clockVal,this.world,this.camera.position,this.t),s=this.world.lighthouse,c=am[i.lhLevel].need,l=i.flags.repaired?Math.max(.08,U(i.oil/c,0,1)):0;i.flags.repaired&&i.phase===`night`&&this.night.mode&&(l=this.night.mode===`quiet`?1:Math.max(.08,this.night.power)),this.mode===`title`&&(l=1),this.lhForce!==null&&(l=this.lhForce),a||(this.lhFlare=Math.max(0,this.lhFlare-e*.14));let u=Math.max(o,Math.min(1,this.lhFlare));s.setLight(l,u,this.t),s.beams.rotation.y+=e*.55;let d=s.beams.rotation.y;this.world.water.uniforms.uBeamDir.value.set(Math.sin(d),0,Math.cos(d)),this.world.water.uniforms.uBeam.value=o*l,this.world.water.uniforms.uTime.value=this.t,this.world.water.uniforms.uLevel.value=this.waterLevel,this.wetLevel=Math.max(this.waterLevel,(this.wetLevel??this.waterLevel)-e*.03),this.world.terrain.userData.wet.value=this.wetLevel;let f=this.mode!==`title`&&!!i.spring;this.wave=Td(this.wave??1,f?Hd.spring.wave:1,.6,e),this.world.water.uniforms.uWave.value=this.wave;let p=this.world.sky.uniforms;p.uMoonSize.value=Td(p.uMoonSize.value,f?2.7:1,1.5,e),p.uMoonDay.value=Td(p.uMoonDay.value,f?.85:0,1.5,e),this.world.shop.update(this.t,o),this.world.town.update(o),this.world.sky.renderPano(this.renderer),this.world.fireflies.update(this.t,o),this.world.scenery.update(this.t,r),this.world.seaLanterns.update(this.t,e,o,this.waterLevel),this.player.setNight(o,this.night.mode===`raid`);let m=a&&this.cutscene.stage===`legend`;this.bloom.strength=m?.55:wd(.22,.85,o),this.bloom.threshold=m?.85:wd(1.6,.75,o),this.audio.update(e,o),this.fx.update(r||(a?e:e*.3)),a||this.updateCamera(e),t&&(this.ui.updateHUD(),this.dirty&&=(this.ui.renderInventory(),this.ui.renderPanel(),!1),this.ui.tickPanel(),this.focus=n||this.ui.panel?null:this.findInteract(),this.ui.setInteract(this.focus),n?this.ui.prompt(``):this.updatePrompt()),this.ui.tick(e),this.frame=(this.frame||0)+1,this.renderer.shadowMap.autoUpdate=!1,this.frame&1&&(this.renderer.shadowMap.needsUpdate=!0),this.composer.render(),this.governRes(e)}governRes(e){if(!document.hasFocus()||document.visibilityState!==`visible`||this.t<6){this.resT=0,this.resN=0,this.resSlow=0;return}if(this.resT=(this.resT||0)+e,this.resN=(this.resN||0)+1,this.resT<2.5)return;let t=this.resT/this.resN;this.resT=0,this.resN=0,this.resSlow=t>.031?(this.resSlow||0)+1:0;let n=this.renderer.getPixelRatio();if(this.resSlow<2||n<=.7)return;this.resSlow=0;let r=Math.max(.7,n*.82);this.renderer.setPixelRatio(r),this.composer.setPixelRatio(r)}updateSim(e){let t=this.state;if(this.waterAnim){let t=this.waterAnim;t.t+=e;let n=Ed(0,1,t.t/t.dur);this.waterLevel=wd(t.from,t.to,n),t.t>=t.dur&&(this.waterAnim=null)}if(this.seq.length){let t=[];this.seq=this.seq.filter(n=>(n.t-=e,n.t<=0&&t.push(n),n.t>0));for(let e of t)e.fn()}if(t.phase===`day`)this.tutorial.holdDay()||(this.phaseT+=e),this.phaseT>=this.phaseDur&&this.startPhase(`ebb`);else if(t.phase===`ebb`)this.phaseT+=e,this.phaseT>=this.phaseDur&&this.startPhase(`night`);else if(this.night.mode){this.phaseT+=e;let t=this.night.update(e);t&&this.endNight(t)}this.merchantAt>0&&t.phase===`day`&&this.phaseT>this.merchantAt&&(this.merchantAt=-1,this.merchant.arrive());let n=this.night.mode!==`sleep`&&!this.cine&&!this.ui.panel;if(this.player.update(e,this.input,this.cam.yaw,n),(this.input.keys.KeyE||this.input.keys.KeyF)&&n&&!this.build.mode){if(this.holdE+=e,this.holdE>.2){let e=this.tide.nearest(this.player.pos,2.1);e&&this.tide.pickup(e,this.player)}}else this.holdE=0;this.input.keys.Space&&n&&this.night.mode!==`raid`&&this.player.cooldown<=0&&this.chop(),this.morning&&!this.waterAnim&&(this.morning=!1),this.stove.update(e,this.player,this.t),this.updateStove(e),this.tide.update(e,this.t),this.restaurant.update(e),this.merchant.update(e),this.robot.update(e),this.chef.update(e),this.checkGoal(),this.build.update(e,this.t),this.tutorial.update(e),this.construct.update(e,this.t),this.world.stash.update(e),this.build.mode&&(this.raycaster.setFromCamera(this.mouse,this.camera),this.build.pointer(this.raycaster))}pose(e,t,n,r,i){return i.set(e.x+Math.sin(t)*Math.cos(n)*r,e.y+Math.sin(n)*r,e.z+Math.cos(t)*Math.cos(n)*r)}cameraBlockers(){let e=this.world.lighthouse,t=[{x:Xd.x,z:Xd.z,hw:2.9,hd:2.9,top:Xd.y+e.models[e.level].H+4.5}];if(K.built){let e=this.world.shop,n=Zd.y+[0,5.6,9.2,12.6][e.level];e.obstacles.forEach((e,r)=>t.push({x:e.x,z:e.z,hw:e.hw+.9,hd:e.hd+.9,top:r?n-3:n}))}return t}inBlocker(e,t){return t.y<e.top&&Math.abs(t.x-e.x)<e.hw&&Math.abs(t.z-e.z)<e.hd}updateCamera(e){let t=this.cam;t.yaw=Td(t.yaw,t.tyaw,10,e),t.pitch=Td(t.pitch,t.tpitch,10,e),t.dist=Td(t.dist,t.tdist,8,e);let n;this.mode===`title`?(t.tyaw+=e*.04,n=new z(-2,4,0),t.dist=44,t.pitch=.32):n=this.player.pos.clone().add(new z(0,1.4,0)),t.target.lerp(n,1-Math.exp(-8*e));let r=this.pose(t.target,t.yaw,t.pitch,t.dist,new z),i=t.target.clone();if(this.mode===`play`){let n=this.cameraBlockers().filter(e=>!this.inBlocker(e,t.target)),i=new z,a=1;for(let e=.12;e<=1.0001&&a===1;e+=.04)i.lerpVectors(t.target,r,e),n.some(e=>this.inBlocker(e,i))&&(a=Math.max(.1,e-.08));this.camPull=Td(this.camPull??1,a,a<(this.camPull??1)?16:2.5,e),r.lerpVectors(t.target,r,this.camPull)}let a=this.cine;if(!a&&this.build.mode&&this.mode===`play`&&(a=this.buildView||={target:new z(K.cx,K.h+.4,K.cz+.6),pitch:.92,dist:19+(K.level-1)*2.6},a.yaw=t.yaw),a&&(a.orbit&&(a.yaw+=a.orbit*e),this.shot=a),this.cineK=Td(this.cineK,+!!a,a?3.2:4.5,e),this.cineK>.002&&this.shot){let e=this.shot,t=Ed(0,1,this.cineK);r.lerp(this.pose(e.target,e.yaw,e.pitch,e.dist,new z),t),i.lerp(e.target,t)}if(this.mode===`title`){let e=9.5;r.x-=Math.cos(t.yaw)*e,r.z+=Math.sin(t.yaw)*e,i.x-=Math.cos(t.yaw)*e,i.z+=Math.sin(t.yaw)*e}let o=Math.max(cf(r.x,r.z),this.waterLevel)+.6;r.y<o&&(r.y=o),this.shake>0&&(this.shake-=e,r.x+=(Math.random()-.5)*this.shake*.6,r.y+=(Math.random()-.5)*this.shake*.6),this.camera.position.copy(r),this.camera.lookAt(i)}};