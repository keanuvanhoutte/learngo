import{f as U,s as D,d as nt,j as pt,p as K,u as J,m as rt,k as it,a5 as mt,J as wt,cz as st}from"./worker-CoUMOgSn.js";function Et(e,t){return t.forEach(function(n){n&&typeof n!="string"&&!Array.isArray(n)&&Object.keys(n).forEach(function(r){if(r!=="default"&&!(r in e)){var s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(e,r,s.get?s:{enumerable:!0,get:function(){return n[r]}})}})}),Object.freeze(e)}var Wt=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Ft(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function Dt(e){if(Object.prototype.hasOwnProperty.call(e,"__esModule"))return e;var t=e.default;if(typeof t=="function"){var n=function r(){return this instanceof r?Reflect.construct(t,arguments,this.constructor):t.apply(this,arguments)};n.prototype=t.prototype}else n={};return Object.defineProperty(n,"__esModule",{value:!0}),Object.keys(e).forEach(function(r){var s=Object.getOwnPropertyDescriptor(e,r);Object.defineProperty(n,r,s.get?s:{enumerable:!0,get:function(){return e[r]}})}),n}var Q,ot;function St(){if(ot)return Q;ot=1,Q=t;var e=null;try{e=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function t(f,i,p){this.low=f|0,this.high=i|0,this.unsigned=!!p}t.prototype.__isLong__,Object.defineProperty(t.prototype,"__isLong__",{value:!0});function n(f){return(f&&f.__isLong__)===!0}t.isLong=n;var r={},s={};function o(f,i){var p,y,$;return i?(f>>>=0,($=0<=f&&f<256)&&(y=s[f],y)?y:(p=u(f,(f|0)<0?-1:0,!0),$&&(s[f]=p),p)):(f|=0,($=-128<=f&&f<128)&&(y=r[f],y)?y:(p=u(f,f<0?-1:0,!1),$&&(r[f]=p),p))}t.fromInt=o;function a(f,i){if(isNaN(f))return i?b:E;if(i){if(f<0)return b;if(f>=F)return C}else{if(f<=-_)return O;if(f+1>=_)return j}return f<0?a(-f,i).neg():u(f%S|0,f/S|0,i)}t.fromNumber=a;function u(f,i,p){return new t(f,i,p)}t.fromBits=u;var c=Math.pow;function d(f,i,p){if(f.length===0)throw Error("empty string");if(f==="NaN"||f==="Infinity"||f==="+Infinity"||f==="-Infinity")return E;if(typeof i=="number"?(p=i,i=!1):i=!!i,p=p||10,p<2||36<p)throw RangeError("radix");var y;if((y=f.indexOf("-"))>0)throw Error("interior hyphen");if(y===0)return d(f.substring(1),i,p).neg();for(var $=a(c(p,8)),N=E,v=0;v<f.length;v+=8){var q=Math.min(8,f.length-v),B=parseInt(f.substring(v,v+q),p);if(q<8){var k=a(c(p,q));N=N.mul(k).add(a(B))}else N=N.mul($),N=N.add(a(B))}return N.unsigned=i,N}t.fromString=d;function w(f,i){return typeof f=="number"?a(f,i):typeof f=="string"?d(f,i):u(f.low,f.high,typeof i=="boolean"?i:f.unsigned)}t.fromValue=w;var h=65536,g=1<<24,S=h*h,F=S*S,_=F/2,L=o(g),E=o(0);t.ZERO=E;var b=o(0,!0);t.UZERO=b;var m=o(1);t.ONE=m;var G=o(1,!0);t.UONE=G;var P=o(-1);t.NEG_ONE=P;var j=u(-1,2147483647,!1);t.MAX_VALUE=j;var C=u(-1,-1,!0);t.MAX_UNSIGNED_VALUE=C;var O=u(0,-2147483648,!1);t.MIN_VALUE=O;var l=t.prototype;return l.toInt=function(){return this.unsigned?this.low>>>0:this.low},l.toNumber=function(){return this.unsigned?(this.high>>>0)*S+(this.low>>>0):this.high*S+(this.low>>>0)},l.toString=function(i){if(i=i||10,i<2||36<i)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(O)){var p=a(i),y=this.div(p),$=y.mul(p).sub(this);return y.toString(i)+$.toInt().toString(i)}else return"-"+this.neg().toString(i);for(var N=a(c(i,6),this.unsigned),v=this,q="";;){var B=v.div(N),k=v.sub(B.mul(N)).toInt()>>>0,x=k.toString(i);if(v=B,v.isZero())return x+q;for(;x.length<6;)x="0"+x;q=""+x+q}},l.getHighBits=function(){return this.high},l.getHighBitsUnsigned=function(){return this.high>>>0},l.getLowBits=function(){return this.low},l.getLowBitsUnsigned=function(){return this.low>>>0},l.getNumBitsAbs=function(){if(this.isNegative())return this.eq(O)?64:this.neg().getNumBitsAbs();for(var i=this.high!=0?this.high:this.low,p=31;p>0&&(i&1<<p)==0;p--);return this.high!=0?p+33:p+1},l.isZero=function(){return this.high===0&&this.low===0},l.eqz=l.isZero,l.isNegative=function(){return!this.unsigned&&this.high<0},l.isPositive=function(){return this.unsigned||this.high>=0},l.isOdd=function(){return(this.low&1)===1},l.isEven=function(){return(this.low&1)===0},l.equals=function(i){return n(i)||(i=w(i)),this.unsigned!==i.unsigned&&this.high>>>31===1&&i.high>>>31===1?!1:this.high===i.high&&this.low===i.low},l.eq=l.equals,l.notEquals=function(i){return!this.eq(i)},l.neq=l.notEquals,l.ne=l.notEquals,l.lessThan=function(i){return this.comp(i)<0},l.lt=l.lessThan,l.lessThanOrEqual=function(i){return this.comp(i)<=0},l.lte=l.lessThanOrEqual,l.le=l.lessThanOrEqual,l.greaterThan=function(i){return this.comp(i)>0},l.gt=l.greaterThan,l.greaterThanOrEqual=function(i){return this.comp(i)>=0},l.gte=l.greaterThanOrEqual,l.ge=l.greaterThanOrEqual,l.compare=function(i){if(n(i)||(i=w(i)),this.eq(i))return 0;var p=this.isNegative(),y=i.isNegative();return p&&!y?-1:!p&&y?1:this.unsigned?i.high>>>0>this.high>>>0||i.high===this.high&&i.low>>>0>this.low>>>0?-1:1:this.sub(i).isNegative()?-1:1},l.comp=l.compare,l.negate=function(){return!this.unsigned&&this.eq(O)?O:this.not().add(m)},l.neg=l.negate,l.add=function(i){n(i)||(i=w(i));var p=this.high>>>16,y=this.high&65535,$=this.low>>>16,N=this.low&65535,v=i.high>>>16,q=i.high&65535,B=i.low>>>16,k=i.low&65535,x=0,W=0,M=0,R=0;return R+=N+k,M+=R>>>16,R&=65535,M+=$+B,W+=M>>>16,M&=65535,W+=y+q,x+=W>>>16,W&=65535,x+=p+v,x&=65535,u(M<<16|R,x<<16|W,this.unsigned)},l.subtract=function(i){return n(i)||(i=w(i)),this.add(i.neg())},l.sub=l.subtract,l.multiply=function(i){if(this.isZero())return E;if(n(i)||(i=w(i)),e){var p=e.mul(this.low,this.high,i.low,i.high);return u(p,e.get_high(),this.unsigned)}if(i.isZero())return E;if(this.eq(O))return i.isOdd()?O:E;if(i.eq(O))return this.isOdd()?O:E;if(this.isNegative())return i.isNegative()?this.neg().mul(i.neg()):this.neg().mul(i).neg();if(i.isNegative())return this.mul(i.neg()).neg();if(this.lt(L)&&i.lt(L))return a(this.toNumber()*i.toNumber(),this.unsigned);var y=this.high>>>16,$=this.high&65535,N=this.low>>>16,v=this.low&65535,q=i.high>>>16,B=i.high&65535,k=i.low>>>16,x=i.low&65535,W=0,M=0,R=0,H=0;return H+=v*x,R+=H>>>16,H&=65535,R+=N*x,M+=R>>>16,R&=65535,R+=v*k,M+=R>>>16,R&=65535,M+=$*x,W+=M>>>16,M&=65535,M+=N*k,W+=M>>>16,M&=65535,M+=v*B,W+=M>>>16,M&=65535,W+=y*x+$*k+N*B+v*q,W&=65535,u(R<<16|H,W<<16|M,this.unsigned)},l.mul=l.multiply,l.divide=function(i){if(n(i)||(i=w(i)),i.isZero())throw Error("division by zero");if(e){if(!this.unsigned&&this.high===-2147483648&&i.low===-1&&i.high===-1)return this;var p=(this.unsigned?e.div_u:e.div_s)(this.low,this.high,i.low,i.high);return u(p,e.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?b:E;var y,$,N;if(this.unsigned){if(i.unsigned||(i=i.toUnsigned()),i.gt(this))return b;if(i.gt(this.shru(1)))return G;N=b}else{if(this.eq(O)){if(i.eq(m)||i.eq(P))return O;if(i.eq(O))return m;var v=this.shr(1);return y=v.div(i).shl(1),y.eq(E)?i.isNegative()?m:P:($=this.sub(i.mul(y)),N=y.add($.div(i)),N)}else if(i.eq(O))return this.unsigned?b:E;if(this.isNegative())return i.isNegative()?this.neg().div(i.neg()):this.neg().div(i).neg();if(i.isNegative())return this.div(i.neg()).neg();N=E}for($=this;$.gte(i);){y=Math.max(1,Math.floor($.toNumber()/i.toNumber()));for(var q=Math.ceil(Math.log(y)/Math.LN2),B=q<=48?1:c(2,q-48),k=a(y),x=k.mul(i);x.isNegative()||x.gt($);)y-=B,k=a(y,this.unsigned),x=k.mul(i);k.isZero()&&(k=m),N=N.add(k),$=$.sub(x)}return N},l.div=l.divide,l.modulo=function(i){if(n(i)||(i=w(i)),e){var p=(this.unsigned?e.rem_u:e.rem_s)(this.low,this.high,i.low,i.high);return u(p,e.get_high(),this.unsigned)}return this.sub(this.div(i).mul(i))},l.mod=l.modulo,l.rem=l.modulo,l.not=function(){return u(~this.low,~this.high,this.unsigned)},l.and=function(i){return n(i)||(i=w(i)),u(this.low&i.low,this.high&i.high,this.unsigned)},l.or=function(i){return n(i)||(i=w(i)),u(this.low|i.low,this.high|i.high,this.unsigned)},l.xor=function(i){return n(i)||(i=w(i)),u(this.low^i.low,this.high^i.high,this.unsigned)},l.shiftLeft=function(i){return n(i)&&(i=i.toInt()),(i&=63)===0?this:i<32?u(this.low<<i,this.high<<i|this.low>>>32-i,this.unsigned):u(0,this.low<<i-32,this.unsigned)},l.shl=l.shiftLeft,l.shiftRight=function(i){return n(i)&&(i=i.toInt()),(i&=63)===0?this:i<32?u(this.low>>>i|this.high<<32-i,this.high>>i,this.unsigned):u(this.high>>i-32,this.high>=0?0:-1,this.unsigned)},l.shr=l.shiftRight,l.shiftRightUnsigned=function(i){if(n(i)&&(i=i.toInt()),i&=63,i===0)return this;var p=this.high;if(i<32){var y=this.low;return u(y>>>i|p<<32-i,p>>>i,this.unsigned)}else return i===32?u(p,0,this.unsigned):u(p>>>i-32,0,this.unsigned)},l.shru=l.shiftRightUnsigned,l.shr_u=l.shiftRightUnsigned,l.toSigned=function(){return this.unsigned?u(this.low,this.high,!1):this},l.toUnsigned=function(){return this.unsigned?this:u(this.low,this.high,!0)},l.toBytes=function(i){return i?this.toBytesLE():this.toBytesBE()},l.toBytesLE=function(){var i=this.high,p=this.low;return[p&255,p>>>8&255,p>>>16&255,p>>>24,i&255,i>>>8&255,i>>>16&255,i>>>24]},l.toBytesBE=function(){var i=this.high,p=this.low;return[i>>>24,i>>>16&255,i>>>8&255,i&255,p>>>24,p>>>16&255,p>>>8&255,p&255]},t.fromBytes=function(i,p,y){return y?t.fromBytesLE(i,p):t.fromBytesBE(i,p)},t.fromBytesLE=function(i,p){return new t(i[0]|i[1]<<8|i[2]<<16|i[3]<<24,i[4]|i[5]<<8|i[6]<<16|i[7]<<24,p)},t.fromBytesBE=function(i,p){return new t(i[4]<<24|i[5]<<16|i[6]<<8|i[7],i[0]<<24|i[1]<<16|i[2]<<8|i[3],p)},Q}var ht=St(),ft=Ft(ht),yt=Et({__proto__:null,default:ft},[ht]);/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Z=ft||yt;function Y(e){return Z.fromString(e,!0,16)}const lt=Y("c3a5c85c97cb3127"),V=Y("b492b66fbe98f273"),T=Y("9ae16a3b2f90404f");function tt(e){return e.xor(e.shru(47))}function ct(e,t,n){const r=e.slice(t,t+n);return Z.fromBytes(Array.from(r),!0,!0)}function I(e,t){return ct(e,t,8)}function at(e,t){return ct(e,t,4)}function A(e,t){return t===0?e:e.shru(t).or(e.shl(64-t))}function z(e,t,n=Y("9ddfea08eb382d69")){let r=e.xor(t).mul(n);r=r.xor(r.shru(47));let s=t.xor(r).mul(n);return s=s.xor(s.shru(47)),s=s.mul(n),s}function bt(e,t,n,r,s,o){s=s.add(e),o=A(o.add(s).add(r),21);const a=s;return s=s.add(t),s=s.add(n),o=o.add(A(s,44)),[s.add(r),o.add(a)]}function X(e,t,n,r){return bt(I(e,t),I(e,t+8),I(e,t+16),I(e,t+24),n,r)}function It(e,t=e.length){if(t>=8){const n=T.add(t*2),r=I(e,0).add(T),s=I(e,t-8),o=A(s,37).mul(n).add(r),a=A(r,25).add(s).mul(n);return z(o,a,n)}if(t>=4){const n=T.add(t*2),r=at(e,0);return z(r.shl(3).add(t),at(e,t-4),n)}if(t>0){const n=e[0],r=e[t>>1],s=e[t-1],o=n+(r<<8),a=t+(s<<2);return tt(T.mul(o).xor(lt.mul(a))).mul(T)}return T}function Nt(e,t=e.length){const n=T.add(t*2),r=I(e,0).mul(V),s=I(e,8),o=I(e,t-8).mul(n),a=I(e,t-16).mul(T);return z(A(r.add(s),43).add(A(o,30)).add(a),r.add(A(s.add(T),18)).add(o),n)}function $t(e,t=e.length){const n=T.add(t*2),r=I(e,0).mul(T),s=I(e,8),o=I(e,t-8).mul(n),a=I(e,t-16).mul(T),u=A(r.add(s),43).add(A(o,30)).add(a),c=z(u,r.add(A(s.add(T),18)).add(o),n),d=I(e,16).mul(n),w=I(e,24),h=u.add(I(e,t-32)).mul(n),g=c.add(I(e,t-24)).mul(n);return z(A(d.add(w),43).add(A(h,30)).add(g),d.add(A(w.add(r),18)).add(h),n)}function xt(e,t=e.length){const n=Z.fromNumber(81,!0);if(t<=32)return t<=16?It(e,t):Nt(e,t);if(t<=64)return $t(e,t);let r=n,s=n.mul(V).add(113),o=tt(s.mul(T).add(113)).mul(T),a=[Z.UZERO,Z.UZERO],u=[Z.UZERO,Z.UZERO];r=r.mul(T).add(I(e,0));let c=0;const d=(t-1>>6)*64,w=d+(t-1&63)-63;do r=A(r.add(s).add(a[0]).add(I(e,c+8)),37).mul(V),s=A(s.add(a[1]).add(I(e,c+48)),42).mul(V),r=r.xor(u[1]),s=s.add(a[0]).add(I(e,c+40)),o=A(o.add(u[0]),33).mul(V),a=X(e,c,a[1].mul(V),r.add(u[0])),u=X(e,c+32,o.add(u[1]),s.add(I(e,c+16))),[o,r]=[r,o],c+=64;while(c!==d);const h=V.add(o.and(255).shl(1));return c=w,u[0]=u[0].add(t-1&63),a[0]=a[0].add(u[0]),u[0]=u[0].add(a[0]),r=A(r.add(s).add(a[0]).add(I(e,c+8)),37).mul(h),s=A(s.add(a[1]).add(I(e,c+48)),42).mul(h),r=r.xor(u[1].mul(9)),s=s.add(a[0].mul(9).add(I(e,c+40))),o=A(o.add(u[0]),33).mul(h),a=X(e,c,a[1].mul(h),r.add(u[0])),u=X(e,c+32,o.add(u[1]),s.add(I(e,c+16))),[o,r]=[r,o],z(z(a[0],u[0],h).add(tt(s).mul(lt)).add(o),z(a[1],u[1],h).add(r),h)}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function gt(e,t){for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0}function vt(e,t,n){const r=e.length+t.length,s=[];let o=0,a=0;for(let u=0;u<r;u++)n.indexOf(u)===-1?s.push(e[o++]):s.push(t[a++]);return s}function zt(e,t){const n=[],r=e.length;for(let o=0;o<r;o++)t.indexOf(o)===-1&&n.push(e[o]);const s=t.map(o=>e[o]);return[n,s]}function Vt(e,t){const n=t.map(r=>1);return vt(e,n,t)}function Zt(e,t,n){U(gt(t,n),()=>`${e} supports only inner-most axes for now. Got axes ${t} and rank-${n} input.`)}function jt(e,t){if(gt(e,t))return null;const n=[];for(let r=0;r<t;++r)e.indexOf(r)===-1&&n.push(r);return e.forEach(r=>n.push(r)),n}function Ct(e){return e.map((t,n)=>[n,t]).sort((t,n)=>t[1]-n[1]).map(t=>t[0])}function Ht(e,t){const n=[];for(let r=t-e;r<t;++r)n.push(r);return n}function Xt(e,t,n){const r=t.shape.length,s=r>1?t.shape[r-1]:1,o=n.length;let a=1;for(let h=s;h<o;++h)a*=n[h];const u=s<1?1:s,c=D(t.shape)/u,d=[...nt(n.slice(0,s)),1],w=D(n);return{sliceRank:s,numUpdates:c,sliceSize:a,strides:d,outputSize:w}}function Kt(e,t){const n=e.shape.length,r=t.shape.length;if(n<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${n}.`);if(r<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${r}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[r-1]>n)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[r-1]} vs. ${n}`);if(D(e.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${e.shape}.`);const s=t.shape,o=s[s.length-1];let a=1;for(let h=0;h<s.length-1;++h)a*=s[h];const u=e.shape,c=s.slice();c.pop();let d=1;for(let h=o;h<n;++h)d*=u[h],c.push(u[h]);const w=[...nt(e.shape).map(h=>h/d),1].slice(0,o);return[c,a,d,w]}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const et=-2,At=-1;function Ot(e,t,n){const r=e.shape.length;U(r===t.length,()=>`Error in slice${r}D: Length of begin ${t} must match the rank of the array (${r}).`),U(r===n.length,()=>`Error in slice${r}D: Length of size ${n} must match the rank of the array (${r}).`);for(let s=0;s<r;++s)U(t[s]+n[s]<=e.shape[s],()=>`Error in slice${r}D: begin[${s}] + size[${s}] (${t[s]+n[s]}) would overflow input.shape[${s}] (${e.shape[s]})`)}function Jt(e,t,n){const r=[];for(let s=0;s<e.length;s++)r[s]=Math.ceil((t[s]-e[s])/n[s]);return r}function Mt(e,t,n){let r=n.length;for(let s=0;s<n.length;s++)if(n[s]>1){r=s;break}for(let s=r+1;s<n.length;s++)if(t[s]>0||n[s]!==e[s])return!1;return!0}function _t(e,t){let n=e.length>0?e[e.length-1]:1;for(let r=0;r<e.length-1;r++)n+=e[r]*t[r];return n}function Lt(e,t,n){let r;const s=e.shape.length;typeof t=="number"?r=[t,...new Array(s-1).fill(0)]:t.length<s?r=t.concat(new Array(s-t.length).fill(0)):r=t.slice(),r.forEach(a=>{U(a!==-1,()=>"slice() does not support negative begin indexing.")});let o;return n==null?o=new Array(s).fill(-1):typeof n=="number"?o=[n,...new Array(s-1).fill(-1)]:n.length<s?o=n.concat(new Array(s-n.length).fill(-1)):o=n,o=o.map((a,u)=>a>=0?a:(U(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${u}.`),e.shape[u]-r[u])),[r,o]}function Yt(e,t,n,r,s,o,a,u,c){let d;if(r==null?(d=new Array(t.length),d.fill(1)):d=r,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let w=!1;const h={dims:d.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:n.slice(),strides:d.slice(),beginMask:s,endMask:o,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:c};for(let m=0;m<h.dims;m++)w&&(1<<m&u)!==0&&h.numAddAxisAfterEllipsis++,1<<m&a&&(w=!0);w||(h.ellipsisMask|=1<<h.dims,h.dims++);const g={dims:e.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};kt(h,g);let S=!0,F=!0,_=!0;const L=[],E=[];for(let m=0;m<e.length;++m){if(g.strides[m]===0)throw Error(`strides[${m}] must be non-zero`);const G=!!(g.shrinkAxisMask&1<<m),P=e[m];if(P===-1){L.push(G?1:-1);continue}const j=[g.beginMask&1<<m,g.endMask&1<<m],C=[g.strides[m]>0?0:-1,g.strides[m]>0?P:P-1];if(G&&g.strides[m]<=0)throw Error("only stride 1 allowed on non-range indexing.");_=_&&g.strides[m]===1;const O=!!(g.beginMask&1<<m&&g.endMask&1<<m);if(g.beginValid&&g.endValid){if(G){const p=g.begin[m]<0?P+g.begin[m]:g.begin[m];if(g.begin[m]=p,g.end[m]=g.begin[m]+1,p<0||p>=P)throw Error(`slice index ${g.begin[m]} of dimension ${m} out of bounds.`)}else g.begin[m]=ut(g.begin[m],0,g.strides[m],P,j,C),g.end[m]=ut(g.end[m],1,g.strides[m],P,j,C);const i=g.strides[m]===1&&g.begin[m]===0&&g.end[m]===P;S=S&&i,F=F&&(m===0&&g.strides[m]===1||i)}else S=S&&g.strides[m]===1&&O,F=F&&(m===0&&g.strides[m]===1||O);let l,f=!1;if(g.beginValid&&g.endValid?(l=g.end[m]-g.begin[m],f=!0):G?(l=1,f=!0):O&&P>=0&&(g.strides[m]<0?l=-P:l=P,f=!0),f){let i;l===0||l<0!=g.strides[m]<0?i=0:i=Math.trunc(l/g.strides[m])+(l%g.strides[m]!==0?1:0),L.push(i)}else L.push(-1)}for(let m=0;m<g.finalShapeGatherIndices.length;++m){const G=g.finalShapeGatherIndices[m];G>=0?E.push(L[G]):G===et&&E.push(1)}return{finalShapeSparse:E.filter((m,G)=>g.finalShapeGatherIndices[G]!==et),finalShape:E,isIdentity:S,sliceDim0:F,isSimpleSlice:_,begin:g.begin,end:g.end,strides:g.strides}}function kt(e,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let n=0;t.beginValid=e.begin!=null,t.endValid=e.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let r=0;r<e.dims;r++)if(1<<r&e.ellipsisMask){const s=Math.min(t.dims-(e.dims-r)+1+e.numAddAxisAfterEllipsis,t.dims);for(;n<s;n++)t.begin[n]=0,t.end[n]=0,t.strides[n]=1,t.beginMask|=1<<n,t.endMask|=1<<n,t.finalShapeGatherIndices.push(n),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[n]=r}else if(1<<r&e.newAxisMask)t.finalShapeGatherIndices.push(et),t.finalShapeGatherIndicesSparse.push(-1);else{if(n===t.begin.length)throw Error(`Index out of range using input dim ${n}; input has only ${t.dims} dims, ${t.begin.length}.`);e.begin!=null&&(t.begin[n]=e.begin[r]),e.end!=null&&(t.end[n]=e.end[r]),t.strides[n]=e.strides[r],e.beginMask&1<<r&&(t.beginMask|=1<<n),e.endMask&1<<r&&(t.endMask|=1<<n),e.shrinkAxisMask&1<<r?(t.finalShapeGatherIndices.push(At),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<n):(t.finalShapeGatherIndices.push(n),t.finalShapeGatherIndicesSparse.push(r)),t.inputShapeGatherIndicesSparse[n]=r,n++}}function ut(e,t,n,r,s,o){if(s[t])return n>0?o[t]:o[t+1&1];{const a=e<0?r+e:e;return a<o[0]?o[0]:a>o[1]?o[1]:a}}/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Qt(e,t){const n=e[0].length;e.forEach((s,o)=>{U(s.length===n,()=>`Error in concat${n}D: rank of tensors[${o}] must be the same as the rank of the rest (${n})`)}),U(t>=0&&t<n,()=>`Error in concat${n}D: axis must be between 0 and ${n-1}.`);const r=e[0];e.forEach((s,o)=>{for(let a=0;a<n;a++)U(a===t||s[a]===r[a],()=>`Error in concat${n}D: Shape of tensors[${o}] (${s}) does not match the shape of the rest (${r}) along the non-concatenated axis ${o}.`)})}function te(e,t){const n=e[0].slice();for(let r=1;r<e.length;r++)n[t]+=e[r][t];return n}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ee(e,t,n){const r=n*(typeof e=="number"?e:e[0]),s=t*(typeof e=="number"?e:e[1]);return[r,s]}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ne(e,t,n,r=!0){let s=[];if(r)s=s.concat(t.slice(0)),s.push(e[0]/n),s=s.concat(e.slice(1));else{s=s.concat(e[0]);const o=t.length;for(let a=0;a<o;++a)s=s.concat([e[a+1]/t[a],t[a]]);s=s.concat(e.slice(o+1))}return s}function re(e,t,n=!0){const r=[];if(n){r.push(t);for(let s=t+1;s<e;++s)s<=2*t?(r.push(s),r.push(s-(t+1))):r.push(s)}else{const s=[],o=[];for(let a=1;a<e;++a)a>=t*2+1||a%2===1?o.push(a):s.push(a);r.push(...s),r.push(0),r.push(...o)}return r}function ie(e,t,n,r=!0){const s=[];r?s.push(e[0]/n):s.push(e[0]*n);for(let o=1;o<e.length;++o)o<=t.length?r?s.push(t[o-1]*e[o]):s.push(e[o]/t[o-1]):s.push(e[o]);return s}function se(e,t){const n=[0];for(let r=0;r<t;++r)n.push(e[r][0]);return n}function oe(e,t,n){const r=e.slice(0,1);for(let s=0;s<n;++s)r.push(e[s+1]-t[s][0]-t[s][1]);return r}function ae(e,t,n=0){let r=[];if(typeof t=="number")U(e.shape[n]%t===0,()=>"Number of splits must evenly divide the axis."),r=new Array(t).fill(e.shape[n]/t);else{const s=t.reduce((a,u)=>(u===-1&&(a+=1),a),0);U(s<=1,()=>"There should be only one negative value in split array.");const o=t.indexOf(-1);if(o!==-1){const a=t.reduce((u,c)=>c>0?u+c:u);t[o]=e.shape[n]-a}U(e.shape[n]===t.reduce((a,u)=>a+u),()=>"The sum of sizes must match the size of the axis dimension."),r=t}return r}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ue(e){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${e}`}function he(e,t){return`indices(${e}, 0) is invalid: ${t} < 0`}function fe(e,t,n){return`indices(${e}, 0) is invalid: ${t} >= ${n}`}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function le(e,t){return`only one output dimension may be -1, not both ${e} and ${t}`}function ce(e,t){return`size ${e} must be non-negative, not ${t}`}function ge(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function de(e,t){const n=D(e),r=D(t);return`Input to reshape is a SparseTensor with ${n}
  dense values, but the requested shape requires a multiple of ${r}. inputShape=${e} outputShape= ${t}`}function pe(e,t){const n=D(e),r=D(t);return`Input to reshape is a tensor with ${n} dense values, but the requested shape has ${r}. inputShape=${e} outputShape=${t}`}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function me(){return"segment ids must be >= 0"}function we(){return"segment ids are not increasing"}function Ee(e,t){return`Segment id ${e} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function Fe(e,t,n){return`Bad: indices[${e}] == ${t} out of range [0, ${n})`}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Se(e,t,n){const r=[],s=e.length;for(let o=0;o<s;o++)o!==t?r.push(e[o]):r.push(n);return r}function ye(e,t,n,r){const s=t.shape.length,o=e.shape.length;if(r!==0&&(r<-s||r>s))throw new Error(`Expect batchDims in the range of [-${s}, ${s}], but got ${r}`);if(r<0&&(r+=s),r>o)throw new Error(`batchDims (${r}) must be less than rank(x) (
    ${o}).`);if(n<r)throw new Error(`batchDims (${r}) must be less than or equal to axis (${n}).`);for(let h=0;h<r;++h)if(e.shape[h]!==t.shape[h])throw new Error(`x.shape[${h}]: ${e.shape[h]} should be equal to indices.shape[${h}]: ${t.shape[h]}.`);const a=e.shape[n],u=[];let c=1,d=1,w=1;for(let h=0;h<r;++h)u.push(e.shape[h]),c*=e.shape[h];for(let h=r;h<n;h++)u.push(e.shape[h]),d*=e.shape[h];for(let h=r;h<s;h++)u.push(t.shape[h]);for(let h=n+1;h<o;h++)u.push(e.shape[h]),w*=e.shape[h];return{batchSize:c,sliceSize:w,outerSize:d,dimSize:a,outputShape:u}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function dt(e){try{return e.map(t=>pt(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function Tt(e){return e.map(t=>K(t))}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Pt(e,t){Array.isArray(e)||(e=[e]),e.forEach(n=>{n!=null&&U(n.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function be(e,t,n,r){const s=J(n,D(t));if(r&&n!=="string"){let o=0;e.forEach(a=>{const u=D(a.shape);s.set(a.vals,o),o+=u})}else{let o=0;e.forEach(a=>{const u=n==="string"?dt(a.vals):a.vals;let c=0;for(let d=0;d<a.shape[0];++d){const w=d*t[1]+o;for(let h=0;h<a.shape[1];++h)s[w+h]=u[c++]}o+=a.shape[1]})}return s}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ie(e,t,n,r){const s=e===t,o=e<t&&n<0,a=t<e&&n>1;if(s||o||a)return rt(0,r);const u=Math.abs(Math.ceil((t-e)/n)),c=rt(u,r);t<e&&n===1&&(n=-1),c[0]=e;for(let d=1;d<c.length;d++)c[d]=c[d-1]+n;return c}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qt(e,t,n,r,s){const o=Mt(r,t,n),a=D(n),u=nt(r);if(o){const h=_t(t,u);return s==="string"?e.slice(h,h+a):e.subarray(h,h+a)}const c=s==="string"?dt(e):e,d=it(r,s,c),w=it(n,s);for(let h=0;h<w.size;++h){const g=w.indexToLoc(h),S=g.map((F,_)=>F+t[_]);w.set(d.get(...S),...g)}return s==="string"?Tt(w.values):w.values}function Gt(e){const{inputs:t,backend:n,attrs:r}=e,{x:s}=t,{begin:o,size:a}=r;Pt(s,"slice");const[u,c]=Lt(s,o,a);Ot(s,u,c);const d=n.data.get(s.dataId).values,w=qt(d,u,c,s.shape,s.dtype);return n.makeTensorInfo(c,s.dtype,w)}const Ne={kernelName:mt,backendName:"cpu",kernelFunc:Gt};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Rt{constructor(t,n,r,s,o,a){this.separator=K(t),this.nGramWidths=n,this.leftPad=K(r),this.rightPad=K(s),this.padWidth=o,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,n){const r=this.getPadWidth(n);return Math.max(0,t+2*r-n+1)}createNGrams(t,n,r,s,o,a){for(let u=0;u<o;++u){const c=this.getPadWidth(a),d=Math.max(0,c-u),w=Math.max(0,c-(o-(u+1))),h=a-(d+w),g=n+(d>0?0:u-c);let S=0;S+=d*this.leftPad.length;for(let b=0;b<h;++b)S+=t[g+b].length;S+=w*this.rightPad.length;const F=d+w+h-1;S+=F*this.separator.length,r[s+u]=new Uint8Array(S);const _=r[s+u];let L=0;const E=b=>b.forEach(m=>_[L++]=m);for(let b=0;b<d;++b)E(this.leftPad),E(this.separator);for(let b=0;b<h-1;++b)E(t[g+b]),E(this.separator);if(h>0){E(t[g+h-1]);for(let b=0;b<w;++b)E(this.separator),E(this.rightPad)}else{for(let b=0;b<w-1;++b)E(this.rightPad),E(this.separator);E(this.rightPad)}}}compute(t,n){const r=t.length,s=n.length;if(s>0){let c=n[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let d=1;d<s;++d){let w=n[d]>=c;if(w=w&&n[d]<=r,!w)throw new Error(`Invalid split value ${n[d]}, must be in [${c}, ${r}]`);c=n[d]}if(c!==r)throw new Error(`Last split value must be data size. Expected ${r}, got ${c}`)}const o=s-1,a=J("int32",s);if(r===0||s===0){const c=new Array(r);for(let d=0;d<=o;++d)a[d]=0;return[c,a]}a[0]=0;for(let c=1;c<=o;++c){const d=n[c]-n[c-1];let w=0;this.nGramWidths.forEach(h=>{w+=this.getNumNGrams(d,h)}),this.preserveShort&&d>0&&w===0&&(w=1),a[c]=a[c-1]+w}const u=new Array(a[o]);for(let c=0;c<o;++c){const d=n[c];let w=a[c];if(this.nGramWidths.forEach(h=>{const g=n[c+1]-n[c],S=this.getNumNGrams(g,h);this.createNGrams(t,d,u,w,S,h),w+=S}),this.preserveShort&&w===a[c]){const h=n[c+1]-n[c];if(h===0)continue;const g=h+2*this.padWidth;this.createNGrams(t,d,u,w,1,g)}}return[u,a]}}function $e(e,t,n,r,s,o,a,u){return new Rt(n,r,s,o,a,u).compute(e,t)}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ut(e,t,n,r){if(!e.length)return;if(t.length===0){for(let o=0;o<e.length;++o)r.push(e.subarray(o,o+1));return}if(t.length===1){const o=t[0];let a=e.indexOf(o);for(;a!==-1;){const u=e.subarray(0,a);(!n||u.length!==0)&&r.push(u),e=e.subarray(a+1),a=e.indexOf(o)}(!n||e.length!==0)&&r.push(e);return}let s=0;for(let o=0;o<e.length+1;o++)if(o===e.length||t.indexOf(e[o])!==-1){const a=e.subarray(s,o);(!n||a.length!==0)&&r.push(a),s=o+1}}function xe(e,t,n){const r=e.length,s=[];let o=0,a=0;const u=new Array(r);for(let g=0;g<r;++g){const S=s.length;Ut(e[g],t,n,s);const F=s.length-S;u[g]=F,o+=F,a=Math.max(a,F)}const c=J("int32",o*2),d=new Array(o),w=[r,a];let h=0;for(let g=0;g<r;++g)for(let S=0;S<u[g];++S)c[h*2]=g,c[h*2+1]=S,d[h]=s[h],++h;return[c,d,w]}/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ve(e,t){const n=J("int32",e.length);for(let r=0;r<e.length;++r)n[r]=xt(e[r]).modulo(t).getLowBitsUnsigned();return n}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ae(e,t,n,r){const s=wt(t,n)[0],o=[1,n[0],1];for(let F=0;F<s;F++)o[0]*=n[F];o[1]=n[s];for(let F=s+1;F<n.length;F++)o[2]*=n[F];const a=new Map,u=new Int32Array(n[s]),c=new st(o,r,e),d=[],w=o[0]===1&&o[2]===1;for(let F=0;F<n[s];F++){let _;if(w)_=e[F].toString();else{const E=[];for(let b=0;b<o[0];b++)for(let m=0;m<o[2];m++)E.push(c.get(b,F,m));_=E.join(",")}const L=a.get(_);if(L!=null)u[F]=L;else{const E=a.size;a.set(_,E),u[F]=E,d.push(F)}}const h=o.slice();h[1]=a.size;const g=new st(h,r);d.forEach((F,_)=>{for(let L=0;L<o[0];L++)for(let E=0;E<o[2];E++)g.set(c.get(L,F,E),L,_,E)});const S=n.slice();return S[s]=h[1],{outputValues:g.values,outputShape:S,indices:u}}export{qt as A,be as B,Tt as C,Ie as D,fe as E,he as F,ue as G,pe as H,de as I,ce as J,le as K,ge as L,me as M,Fe as N,Ee as O,we as P,$e as Q,xe as R,ve as S,Ae as T,Wt as U,Ft as V,Pt as W,Gt as X,Ne as Y,Dt as Z,Ht as a,Zt as b,zt as c,Ot as d,Vt as e,dt as f,jt as g,ne as h,re as i,ie as j,se as k,oe as l,te as m,Qt as n,Ct as o,Lt as p,Kt as q,ye as r,ee as s,Xt as t,ae as u,Yt as v,Jt as w,Se as x,Mt as y,_t as z};
