import{cL as he,cM as me,a as de,cN as ht,cO as ge,E as Ie,c2 as we,f as Y,A as xe,s as R,w as mt,d as O,q as V,g as j,cG as B,cB as P,C as be,m as U,I as Ee,aa as ke,cC as ye,ab as Re,ac as Se,G as dt,k as D,cm as gt,u as N,ad as It,aM as wt,aO as xt,aQ as bt,aT as Et,aU as kt,b0 as yt,b1 as Rt,b7 as St,b8 as Tt,ba as Mt,bh as At,bo as Nt,aH as vt,cF as Te,bt as Me,a9 as Ft,T as Ae,y as Ne,bE as ve,J as Fe,cP as Oe,bR as Ot,cz as De,bW as Dt,c5 as Ct,c7 as Vt,cQ as $t,cb as Lt,cR as _}from"./worker-CoUMOgSn.js";import{W as $,f as J,c as Ce,g as Ve,a as $e,e as Le,G as _e,F as qe,E as Pe,K as We,J as ze,L as je,I as Ge,H as Be,M as ot,P as Ue,O as Ke,N as He,B as Ze,D as Je,A as Xe,Q as Qe,R as Ye,S as tn,T as en}from"./Unique_impl-B7bTpKf7.js";/**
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
 */function nn(e,t){let n=me(e,"broadcastTo","x");const s=n.shape;if(de(t),t.length<n.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${n.rank}.`);if(t.length>n.rank){const i=n.shape.slice();for(;i.length<t.length;)i.unshift(1);n=ht(n,i)}const o=n.shape,a=Array.from(t);for(let i=t.length-1;i>=0;i--)if(o[i]===t[i])a[i]=1;else if(n.shape[i]!==1)throw new Error(`broadcastTo(): [${s}] cannot be broadcast to [${t}].`);if(a.map((i,f)=>i>1?f:-1).filter(i=>i>=0).length===0)return ge(n);const l={x:n},c={reps:a};return Ie.runKernel(we,l,c)}const sn=he({broadcastTo_:nn});/**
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
 */function on(e,t,n){const s=rn(e,t,n),o=s<0?-(s+1):s;e.splice(o,0,t)}function rn(e,t,n){return ln(e,t,n||an)}function an(e,t){return e>t?1:e<t?-1:0}function ln(e,t,n){let s=0,o=e.length,a=0,r=!1;for(;s<o;){a=s+(o-s>>>1);const l=n(t,e[a]);l>0?s=a+1:(o=a,r=!l)}return r?s:-s-1}/**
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
 */function ws(e,t,n,s,o){return tt(e,t,n,s,o,0)}function xs(e,t,n,s,o,a){return tt(e,t,n,s,o,0,!1,a,!0)}function bs(e,t,n,s,o,a){return tt(e,t,n,s,o,a,!0)}function tt(e,t,n,s,o,a,r=!1,l=!1,c=!1){const i=[];for(let p=0;p<t.length;p++)t[p]>o&&i.push({score:t[p],boxIndex:p,suppressBeginIndex:0});i.sort(rt);const f=a>0?-.5/a:0,u=[],h=[];for(;u.length<n&&i.length>0;){const p=i.pop(),{score:g,boxIndex:I,suppressBeginIndex:b}=p;if(g<o)break;let x=!1;for(let E=u.length-1;E>=b;--E){const k=cn(e,I,u[E]);if(k>=s){x=!0;break}if(p.score=p.score*un(s,f,k),p.score<=o)break}p.suppressBeginIndex=u.length,x||(p.score===g?(u.push(I),h.push(p.score)):p.score>o&&on(i,p,rt))}const m=u.length,d=n-m;l&&d>0&&(u.push(...new Array(d).fill(0)),h.push(...new Array(d).fill(0)));const w={selectedIndices:u};return r&&(w.selectedScores=h),c&&(w.validOutputs=m),w}function cn(e,t,n){const s=e.subarray(t*4,t*4+4),o=e.subarray(n*4,n*4+4),a=Math.min(s[0],s[2]),r=Math.min(s[1],s[3]),l=Math.max(s[0],s[2]),c=Math.max(s[1],s[3]),i=Math.min(o[0],o[2]),f=Math.min(o[1],o[3]),u=Math.max(o[0],o[2]),h=Math.max(o[1],o[3]),m=(l-a)*(c-r),d=(u-i)*(h-f);if(m<=0||d<=0)return 0;const w=Math.max(a,i),p=Math.max(r,f),g=Math.min(l,u),I=Math.min(c,h),b=Math.max(g-w,0)*Math.max(I-p,0);return b/(m+d-b)}function un(e,t,n){const s=Math.exp(t*n*n);return n<=e?s:0}function rt(e,t){return e.score-t.score||e.score===t.score&&t.boxIndex-e.boxIndex}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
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
 */var v;(function(e){e[e.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",e[e.VALUE_ROWIDS=1]="VALUE_ROWIDS",e[e.ROW_LENGTHS=2]="ROW_LENGTHS",e[e.ROW_SPLITS=3]="ROW_SPLITS",e[e.ROW_LIMITS=4]="ROW_LIMITS",e[e.ROW_STARTS=5]="ROW_STARTS"})(v||(v={}));function pn(e,t,n){let s=new Array;if(n==null&&t==null)return s;if(t==null)for(;s.length<e+n.length;)s.push(-1);else s=t.slice();if(n==null)return s;if(e+n.length!==s.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${e+n.length}, but shape.rank = ${s.length}`);for(let o=1;o<n.length;++o){const a=n[o],r=s[s.length-n.length+o],l=s[r];if(a>=0)if(l>=0){if(l!==a)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${o+e}] = ${a} but shape[${o+e}] = ${l}`)}else s[r]=a}return s}function fn(e){const t={FIRST_DIM_SIZE:v.FIRST_DIM_SIZE,VALUE_ROWIDS:v.VALUE_ROWIDS,ROW_LENGTHS:v.ROW_LENGTHS,ROW_SPLITS:v.ROW_SPLITS,ROW_LIMITS:v.ROW_LIMITS,ROW_STARTS:v.ROW_STARTS},n=[];for(const s of e)if(s in t)n.push(t[s]);else break;return n}function hn(e){return e.length===0?0:e[0]===v.FIRST_DIM_SIZE?e.length-1:e.length}function mn(e,t){if(e==null||t==null)return;const n=e.length,s=t.length;if(n>=s)throw new Error(`defaultValue.shape=${e} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${n} must be less than ragged tensor input flatValues.rank = ${s})`);for(let o=0;o<Math.min(n,s-1);++o){const a=e[o],r=t[o+1];if(a>=0&&r>=0&&a!==1&&a!==r)throw new Error(`defaultValue.shape=${e}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${o-e.length}] = ${a} but ragged tensor input.flatValues.shape[${o-e.length}] = ${r}`)}}/**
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
 */const Es=1.7580993408473768,ks=1.0507009873554805;/**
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
 */const ys=.3275911,Rs=.254829592,Ss=-.284496736,Ts=1.421413741,Ms=-1.453152027,As=1.061405429;/**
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
 */function at(e,t){if(e.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${e.length}, imag: ${t.length}.`);const n=new Float32Array(e.length*2);for(let s=0;s<n.length;s+=2)n[s]=e[s/2],n[s+1]=t[s/2];return n}function Ns(e){const t=new Float32Array(e.length/2),n=new Float32Array(e.length/2);for(let s=0;s<e.length;s+=2)t[s/2]=e[s],n[s/2]=e[s+1];return{real:t,imag:n}}function vs(e){const t=Math.ceil(e.length/4),n=new Float32Array(t),s=new Float32Array(t);for(let o=0;o<e.length;o+=4)n[Math.floor(o/4)]=e[o],s[Math.floor(o/4)]=e[o+1];return{real:n,imag:s}}function Fs(e){const t=Math.floor(e.length/4),n=new Float32Array(t),s=new Float32Array(t);for(let o=2;o<e.length;o+=4)n[Math.floor(o/4)]=e[o],s[Math.floor(o/4)]=e[o+1];return{real:n,imag:s}}function Os(e,t){const n=e[t*2],s=e[t*2+1];return{real:n,imag:s}}function Ds(e,t,n,s){e[s*2]=t,e[s*2+1]=n}function Cs(e,t){const n=new Float32Array(e/2),s=new Float32Array(e/2);for(let o=0;o<Math.ceil(e/2);o++){const a=(t?2:-2)*Math.PI*(o/e);n[o]=Math.cos(a),s[o]=Math.sin(a)}return{real:n,imag:s}}function Vs(e,t,n){const s=(n?2:-2)*Math.PI*(e/t),o=Math.cos(s),a=Math.sin(s);return{real:o,imag:a}}/**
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
 */const Z="->",dn=/->/g,lt=",",ct="...";function $s(e,t){e=e.replace(/\s/g,"");const n=(e.length-e.replace(dn,"").length)/Z.length;if(n<1)throw new Error("Equations without an arrow are not supported.");if(n>1)throw new Error(`Equation must contain exactly one arrow ("${Z}").`);const[s,o]=e.split(Z);Y(s.indexOf(ct)===-1,()=>`The ellipsis notation ("${ct}") is not supported yet.`);const a=s.split(lt),r=a.length;if(t!==r)throw new Error(`Expected ${r} input tensors, received ${t}`);if(r>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");const l=[];for(let h=0;h<o.length;++h){const m=o[h];if(!a.some(d=>d.indexOf(m)!==-1))throw new Error(`Output subscripts contain the label ${m} not present in the input subscripts.`);l.indexOf(m)===-1&&l.push(m)}for(let h=0;h<s.length;++h){const m=s[h];l.indexOf(m)===-1&&m!==lt&&l.push(m)}const c=new Array(a.length);for(let h=0;h<r;++h){if(new Set(a[h].split("")).size!==a[h].length)throw new Error(`Found duplicate axes in input component ${a[h]}. Support for duplicate axes in input is not implemented yet.`);c[h]=[];for(let m=0;m<a[h].length;++m)c[h].push(l.indexOf(a[h][m]))}const i=l.length,f=o.length,u=[];for(let h=f;h<i;++h)u.push(h);return{allDims:l,summedDims:u,idDims:c}}function Ls(e,t){let n=new Array(e);n.fill(-1);for(let o=0;o<t.length;++o)n[t[o]]=o;const s=[];for(let o=0;o<e;++o)n[o]===-1&&s.push(o);return n=n.filter(o=>o!==-1),{permutationIndices:n,expandDims:s}}function _s(e,t,n){const s=new Array(e);for(let o=0;o<n.length;++o){const a=n[o].shape;for(let r=0;r<t[o].length;++r)s[t[o][r]]===void 0?s[t[o][r]]=a[r]:Y(s[t[o][r]]===a[r],()=>`Expected dimension ${s[t[o][r]]} at axis ${r} of input shaped ${JSON.stringify(a)}, but got dimension ${a[r]}`)}}function qs(e,t){const n=e,s=[];let o=0;e.length===0&&n.push(-1),o=e.length+1;for(let r=0;r<o;++r)s.push([]);const a=[];for(let r=0;r<n.length;++r){const l=n[r],c=gn(t,l);for(const i of c)a.indexOf(i)===-1&&(s[r].push(i),a.push(i))}return{path:n,steps:s}}function Ps(e){return e.every((t,n)=>t===n)}function gn(e,t){const n=[];for(let s=0;s<e.length;++s)(e[s].length===0||e[s].indexOf(t)!==-1||t===-1)&&n.push(s);return n}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function _t(e){const t=new Float32Array(e.length);for(let n=0;n<e.length;++n)t[n]=Math.abs(e[n]);return t}const In=e=>{const{x:t}=e.inputs,n=e.backend;$(t,"abs");let s=new Float32Array(R(t.shape));const o=n.data.get(t.dataId).values;return s=_t(o),n.makeOutput(s,t.shape,t.dtype)},Ws={kernelName:xe,backendName:"cpu",kernelFunc:In};/**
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
 */function S(e){return(t,n,s,o,a)=>{const r=mt(t,n),l=r.length,c=O(r),i=R(r),f=V(a,i),u=t.length,h=n.length,m=O(t),d=O(n),w=j(t,r),p=j(n,r);if(w.length+p.length===0)for(let g=0;g<f.length;++g)f[g]=e(s[g%s.length],o[g%o.length]);else for(let g=0;g<f.length;++g){const I=B(g,l,c),b=I.slice(-u);w.forEach(y=>b[y]=0);const x=P(b,u,m),E=I.slice(-h);p.forEach(y=>E[y]=0);const k=P(E,h,d);f[g]=e(s[x],o[k])}return[f,r]}}/**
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
 */function K(e){const{inputs:t,backend:n}=e,{real:s,imag:o}=t,a=n.data.get(s.dataId).values,r=n.data.get(o.dataId).values,l=n.makeTensorInfo(s.shape,"complex64"),c=n.data.get(l.dataId);return c.complexTensorInfos={real:n.makeTensorInfo(s.shape,"float32",a),imag:n.makeTensorInfo(o.shape,"float32",r)},l}const zs={kernelName:be,backendName:"cpu",kernelFunc:K};/**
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
 */function X(e,t,n="float32"){if(n==="complex64"){const o=X(e,t,"float32"),a=X(e,t,"float32");return K({inputs:{real:o,imag:a},backend:e})}const s=U(R(t),n);return e.makeTensorInfo(t,n,s)}/**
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
 */function Q(e){const{inputs:t,backend:n}=e,{x:s}=t;return n.incRef(s.dataId),{dataId:s.dataId,shape:s.shape,dtype:s.dtype}}const js={kernelName:Ee,backendName:"cpu",kernelFunc:Q};/**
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
 */function qt(e){const{inputs:t,backend:n}=e,{input:s}=t,o=n.data.get(s.dataId).complexTensorInfos.real,a=n.data.get(o.dataId).values;return n.makeTensorInfo(o.shape,o.dtype,a)}const Gs={kernelName:ke,backendName:"cpu",kernelFunc:qt};/**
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
 */function Pt(e,t,n,s){if(s==="int32"){const o=Int32Array.from(e);return[t,"int32",o]}if(s==="bool"){const o=ye([0],n),[a,r]=S((l,c)=>l!==c?1:0)(t,[],e,o,"bool");return[r,"bool",a]}throw new Error(`Error in Cast: failed to cast ${n} to ${s}`)}function W(e){const{inputs:t,backend:n,attrs:s}=e,{x:o}=t,{dtype:a}=s;if(a==="complex64"){if(o.dtype==="complex64")return Q({inputs:{x:o},backend:n});const f=X(n,o.shape,o.dtype),u=W({inputs:{x:o},backend:n,attrs:{dtype:"float32"}}),h=K({inputs:{real:u,imag:f},backend:n});return n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(u),h}if(o.dtype==="complex64"){const f=qt({inputs:{input:o},backend:n}),u=W({inputs:{x:f},backend:n,attrs:{dtype:a}});return n.disposeIntermediateTensorInfo(f),u}if(!Se(o.dtype,a)){const f=Q({inputs:{x:o},backend:n});return{dataId:f.dataId,shape:f.shape,dtype:a}}const r=n.data.get(o.dataId).values,[l,c,i]=Pt(r,o.shape,o.dtype,a);return n.makeTensorInfo(l,c,i)}const Bs={kernelName:Re,backendName:"cpu",kernelFunc:W};/**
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
 */function T(e,t,n,s){return n==null?({inputs:o,backend:a})=>{const{a:r,b:l}=o,c=a;$([r,l],e);const i=c.data.get(r.dataId).values,f=c.data.get(l.dataId).values,u=r.dtype==="string"?J(i):i,h=r.dtype==="string"?J(f):f,m=s||r.dtype,[d,w]=t(r.shape,l.shape,u,h,m);return c.makeTensorInfo(w,m,d)}:({inputs:o,backend:a})=>{const{a:r,b:l}=o,c=a;if(r.dtype==="complex64"||l.dtype==="complex64"){const i=W({inputs:{x:r},backend:c,attrs:{dtype:"complex64"}}),f=c.data.get(i.dataId),u=f.complexTensorInfos.real,h=f.complexTensorInfos.imag,m=c.data.get(u.dataId).values,d=c.data.get(h.dataId).values,w=W({inputs:{x:l},backend:c,attrs:{dtype:"complex64"}}),p=c.data.get(w.dataId),g=p.complexTensorInfos.real,I=p.complexTensorInfos.imag,b=c.data.get(g.dataId).values,x=c.data.get(I.dataId).values,[E,k,y]=n(r.shape,l.shape,m,d,b,x),M=c.makeTensorInfo(y,"float32",E),L=c.makeTensorInfo(y,"float32",k),z=K({inputs:{real:M,imag:L},backend:c});return c.disposeIntermediateTensorInfo(i),c.disposeIntermediateTensorInfo(w),c.disposeIntermediateTensorInfo(M),c.disposeIntermediateTensorInfo(L),z}else{const i=c.data.get(r.dataId).values,f=c.data.get(l.dataId).values,u=s||r.dtype,[h,m]=t(r.shape,l.shape,i,f,u);return c.makeTensorInfo(m,u,h)}}}function et(e){return(t,n,s,o,a,r)=>{const l=mt(t,n),c=R(l),i=l.length,f=O(l),u=V("float32",c),h=V("float32",c),m=j(t,l),d=j(n,l),w=at(s,o),p=at(a,r),g=t.length,I=O(t),b=n.length,x=O(n);if(m.length+d.length===0)for(let E=0;E<u.length;E++){const k=E%w.length,y=E%p.length,M=e(w[k*2],w[k*2+1],p[y*2],p[y*2+1]);u[E]=M.real,h[E]=M.imag}else for(let E=0;E<u.length;E++){const k=B(E,i,f),y=k.slice(-g);m.forEach(H=>y[H]=0);const M=P(y,g,I),L=k.slice(-b);d.forEach(H=>L[H]=0);const z=P(L,b,x),st=e(w[M*2],w[M*2+1],p[z*2],p[z*2+1]);u[E]=st.real,h[E]=st.imag}return[u,h,l]}}/**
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
 */const Wt=S(((e,t)=>e+t)),wn=et(((e,t,n,s)=>({real:e+n,imag:t+s}))),xn=T(dt,Wt,wn),Us={kernelName:dt,backendName:"cpu",kernelFunc:xn};/**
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
 */function bn(e,t,n,s,o){const a=R(s),r=U(o,n);for(let l=0;l<e.length;l++){const c=e[l];if(c<0)throw new Error("Input x must be non-negative!");c>=o||(a>0?r[c]+=t[l]:r[c]+=1)}return r}function En(e,t,n,s=!1){const o=e.shape[0],a=e.shape[1],r=D([o,n],t.dtype);for(let l=0;l<o;l++)for(let c=0;c<a;c++){const i=e.get(l,c);if(i<0)throw new Error("Input x must be non-negative!");i>=n||(s?r.set(1,l,i):t.size>0?r.set(r.get(l,i)+t.get(l,c),l,i):r.set(r.get(l,i)+1,l,i))}return r}/**
 * @license
 * Copyright 2023 Google LLC.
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
 */const zt=S(((e,t)=>e&t)),kn=T(gt,zt),Ks={kernelName:gt,backendName:"cpu",kernelFunc:kn};/**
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
 */function F(e){return(t,n,s)=>{const o=N(n,t.length);for(let a=0;a<t.length;++a)o[a]=e(t[a],s);return o}}/**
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
 */function jt(e,t,n){const s=F(t);return C(e,s,n)}function C(e,t,n){return({inputs:s,attrs:o,backend:a})=>{const{x:r}=s;$(r,e);const l=a,c=l.data.get(r.dataId).values;let i;if(r.dtype==="string"){if(!Array.isArray(c))throw new Error("String tensor's value was not an instance of Array");i=J(c)}else i=c;const f=n||r.dtype,u=t(i,f,o);return l.makeTensorInfo(r.shape,f,u)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Gt=F(e=>Math.ceil(e)),yn=C(It,Gt),Hs={kernelName:It,backendName:"cpu",kernelFunc:yn};/**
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
 */const Bt=S((e,t)=>e===t?1:0),Rn=T(wt,Bt,null,"bool"),Zs={kernelName:wt,backendName:"cpu",kernelFunc:Rn};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ut=F(e=>Math.exp(e)),Sn=C(xt,Ut,"float32"),Js={kernelName:xt,backendName:"cpu",kernelFunc:Sn};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Kt=F(e=>Math.expm1(e)),Tn=C(bt,Kt),Xs={kernelName:bt,backendName:"cpu",kernelFunc:Tn};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ht=F(e=>Math.floor(e)),Mn=C(Et,Ht),Qs={kernelName:Et,backendName:"cpu",kernelFunc:Mn};/**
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
 */const Zt=S((e,t)=>Math.floor(e/t)),An=T(kt,Zt,null,"int32"),Ys={kernelName:kt,backendName:"cpu",kernelFunc:An};/**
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
 */function Nn(e,t,n,s,o,a,r,l,c){const i=D([s,a],n);for(let f=0;f<s;f++){const u=[];let h=0;for(let m=0;m<o;m++){const d=e[f*o+m];h+=d*r[m],u.push(d)}if(h<0||h>=c/a)throw new Error(`Invalid indices: ${u} does not index into ${l}`);for(let m=0;m<a;m++)i.values[f*a+m]=t.get(...t.indexToLoc(h*a+m))}return i}/**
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
 */function vn(e,t,n){const s=D(n,e.dtype);for(let o=0;o<s.size;++o){const r=s.indexToLoc(o).slice(),l=r[0],c=r[2],i=t.locToIndex([l,c]);r[2]=t.values[i];const f=e.locToIndex(r);0<=f&&f<e.values.length&&(s.values[o]=e.values[f])}return s}/**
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
 */const Jt=S((e,t)=>e>t?1:0),Fn=T(yt,Jt,null,"bool"),to={kernelName:yt,backendName:"cpu",kernelFunc:Fn};/**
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
 */const Xt=S((e,t)=>e>=t?1:0),On=T(Rt,Xt,null,"bool"),eo={kernelName:Rt,backendName:"cpu",kernelFunc:On};/**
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
 */const Qt=S((e,t)=>e<t?1:0),Dn=T(St,Qt,null,"bool"),no={kernelName:St,backendName:"cpu",kernelFunc:Dn};/**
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
 */const Yt=S((e,t)=>e<=t?1:0),Cn=T(Tt,Yt,null,"bool"),so={kernelName:Tt,backendName:"cpu",kernelFunc:Cn};/**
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
 */function Vn(e,t,n){const s=(t-e)/(n-1),o=U(n,"float32");o[0]=e;for(let a=1;a<o.length;a++)o[a]=o[a-1]+s;return o}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const te=F(e=>Math.log(e)),$n=C(Mt,te),oo={kernelName:Mt,backendName:"cpu",kernelFunc:$n};/**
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
 */function Ln(e,t,n,s){const o=V(s,R(n));for(let a=0;a<o.length;++a){const r=a*t;let l=e[r];for(let c=0;c<t;++c){const i=e[r+c];(Number.isNaN(i)||i>l)&&(l=i)}o[a]=l}return o}/**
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
 */const ee=S(((e,t)=>Math.max(e,t))),_n=T(At,ee),ro={kernelName:At,backendName:"cpu",kernelFunc:_n};/**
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
 */const ne=S(((e,t)=>Math.min(e,t))),qn=T(Nt,ne),ao={kernelName:Nt,backendName:"cpu",kernelFunc:qn};/**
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
 */const nt=S(((e,t)=>e*t)),Pn=et(((e,t,n,s)=>({real:e*n-t*s,imag:e*s+t*n}))),Wn=T(vt,nt,Pn),lo={kernelName:vt,backendName:"cpu",kernelFunc:Wn};/**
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
 */function se(e,t,n){const s=Te(-1,n);return nt([],t,s,e,n)}function zn(e){const{inputs:t,backend:n}=e,{x:s}=t;$(s,"neg");const o=n.data.get(s.dataId).values,[a,r]=se(o,s.shape,s.dtype);return n.makeTensorInfo(r,s.dtype,a)}const co={kernelName:Me,backendName:"cpu",kernelFunc:zn};/**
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
 */const oe=S(((e,t)=>e!==t?1:0)),jn=T(Ft,oe,null,"bool"),io={kernelName:Ft,backendName:"cpu",kernelFunc:jn};/**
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
 */function re(e,t,n,s,o){const a=t.length,r=R(t),l=O(t),c=O(o),i=V(n,R(o));for(let f=0;f<r;++f){const u=B(f,a,l),h=new Array(u.length);for(let d=0;d<h.length;d++)h[d]=u[s[d]];const m=P(h,a,c);i[m]=e[f]}return i}/**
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
 */function ae(e){const{inputs:t,attrs:n,backend:s}=e,{x:o}=t,{perm:a}=n;$(o,"transpose");const r=o.shape.length,l=new Array(r);for(let u=0;u<l.length;u++)l[u]=o.shape[a[u]];const c=s.data.get(o.dataId).values,i=re(c,o.shape,o.dtype,a,l);return{dataId:s.write(i,l,o.dtype),shape:l,dtype:o.dtype}}const uo={kernelName:Ae,backendName:"cpu",kernelFunc:ae};/**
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
 */function le(e,t,n,s){const[o,a]=Ce(e,s),r=Ne(t,"int32"),l=U(R(o),r),c=R(a);for(let i=0;i<l.length;++i){const f=i*c;let u=1;for(let h=0;h<c;++h)u*=n[f+h];l[i]=u}return{outVals:l,outShape:o,outDtype:r}}function Gn(e){const{inputs:t,backend:n,attrs:s}=e,{x:o}=t,{axis:a,keepDims:r}=s;$(o,"prod");const l=o.shape.length,c=Fe(a,o.shape),i=Ve(c,l);let f=c,u=o;const h=[];i!=null&&(u=ae({inputs:{x:o},backend:n,attrs:{perm:i}}),h.push(u),f=$e(f.length,l));const m=n.data.get(u.dataId).values,{outVals:d,outShape:w,outDtype:p}=le(u.shape,u.dtype,m,f);let g=w;return r&&(g=Le(w,c)),h.forEach(I=>n.disposeIntermediateTensorInfo(I)),n.makeTensorInfo(g,p,d)}const po={kernelName:ve,backendName:"cpu",kernelFunc:Gn};/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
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
 */function Bn(e,t,n){e.forEach((s,o)=>{if(s<0||s>=n){const a=B(o,t.length,O(t)).join(",");throw new Error(`indices[${a}] = ${s} is not in [0, ${n})`)}})}function Un(e,t){for(let n=0;n<e.length;++n){const s=e[n],o=n===e.length-1?t:e[n+1].length;if(s.length===0)throw new Error("Ragged splits may not be empty");if(s[0]<0)throw new Error("Ragged splits must be non-negative");if(s[s.length-1]>o)throw new Error("Ragged splits must not point past values");for(let a=1;a<s.length;++a)if(s[a-1]>s[a])throw new Error("Ragged splits must be sorted in ascending order")}}function Kn(e,t,n,s){const o=[];let a=0;const r=t.length-1+n.length,l=new Array(r).fill(null).map(()=>[0]);Un(n,s);let c=1;for(let i=0;i<t.length-1;++i){c*=t[i];const f=t[i+1];for(let u=1;u<c+1;++u)l[i].push(u*f)}for(let i=0;i<e.length;++i){let f=e[i],u=e[i]+1;for(let h=0;h<n.length;++h){const m=n[h],d=h+t.length-1;if(d>=0){const w=l[d],p=w[w.length-1]-m[f];for(let g=f;g<u;++g)l[d].push(m[g+1]+p)}f=m[f],u=m[u]}u!==f&&(o.push([f,u]),a+=u-f)}return{outSplits:l,valueSlices:o,numValues:a}}function Hn(e){const t=[];for(let n=0;n<e.length;++n){const s=e[n].length,o=N("int32",s);t.push(o),e[n].forEach((a,r)=>o[r]=a)}return t}function it(e,t){const n=e.slice(0,t);for(;n.length<t;)n.push(1);for(let s=t;s<e.length;s++)n[t-1]*=e[s];return n}function Zn(e,t,n,s,o,a){const r=it(t,2)[1],l=it(a,2)[1];let c=0;for(const i of n)for(let f=i[0];f<i[1];++f){for(let u=0;u<s;++u)o[c*l+u]=e[f*r+u];++c}}function Jn(e,t,n,s,o){const a=t.slice();a[0]=o;const r=N(n,R(a)),l=e.length,c=l===0?0:l/t[0];return Zn(e,t,s,c,r,a),[r,a]}function Xn(e,t,n,s,o,a,r,l){if(e.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");const c=t[0][0]-1;if(Bn(a,r,c),s.length===0)throw new Error("params.rank must be nonzero");const i=s[0],{outSplits:f,valueSlices:u,numValues:h}=Kn(a,r,e,i),m=Hn(f),d=Jn(n,s,o,u,h);return[m,d[0],d[1]]}/**
 * @license
 * Copyright 2022 Google LLC.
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
 */const ut=2147483647;function Qn(e,t,n,s,o,a,r){if(t.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(r.length>1)throw new Error("deltas must be a scalar or vector");const l=t.length===0,c=o.length===0,i=r.length===0,f=[];l||f.push(t[0]),c||f.push(o[0]),i||f.push(r[0]);for(let p=1;p<f.length;++p)if(f[p]!==f[p-1])throw new Error("starts, limits, and deltas must have the same shape");const u=f.length===0?1:f[0],h=N("int32",u+1);h[0]=0;for(let p=0;p<u;++p){const g=l?e[0]:e[p],I=c?s[0]:s[p],b=i?a[0]:a[p];if(b===0)throw new Error("Requires delta != 0");let x;if(b>0&&I<g||b<0&&I>g)x=0;else if(x=Math.ceil(Math.abs((I-g)/b)),x>ut)throw new Error(`Requires ((limit - start) / delta) <= ${ut}`);h[p+1]=h[p]+x}const m=h[u],d=N(n,m);let w=0;for(let p=0;p<u;++p){const g=h[p+1]-h[p];let I=l?e[0]:e[p];const b=i?a[0]:a[p];for(let x=0;x<g;++x)d[w++]=I,I+=b}return[h,d]}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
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
 */var A=v;class G{constructor(t,n,s,o,a,r,l,c,i,f){this.shape=t,this.shapeShape=n,this.values=s,this.valuesShape=o,this.valuesDType=a,this.defaultValue=r,this.defaultValueShape=l,this.rowPartitionValues=c,this.rowPartitionValuesShapes=i,this.rowPartitionTypes=fn(f),this.raggedRank=hn(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===A.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===A.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){const n=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case A.VALUE_ROWIDS:return G.getMaxWidthValueRowID(n);case A.ROW_SPLITS:return G.getMaxWidthRowSplit(n);default:throw new Error(`Cannot handle partition type ${A[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){const n=t.length;if(n===0||n===1)return 0;let s=0;for(let o=0;o<n-1;++o){const a=t[o+1]-t[o];a>s&&(s=a)}return s}static getMaxWidthValueRowID(t){const n=t.length;if(n===0)return 0;let s=0,o=t[0],a=0;for(let r=1;r<n;++r){const l=t[r];l!==o&&(o=l,a=Math.max(r-s,a),s=r)}return Math.max(n-s,a)}tensorShapeFromTensor(t,n,s=!0){if(n.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return ft(t,s)}calculateOutputSize(t){const n=this.valuesShape,s=this.defaultValueShape;mn(s,n);const o=this.tensorShapeFromTensor(this.shape,this.shapeShape),r=pn(this.raggedRank,o,n);r[0]<0&&(r[0]=t);for(let l=1;l<=this.raggedRank;++l)r[l]<0&&(r[l]=this.getMaxWidth(l));return r}calculateFirstParentOutputIndex(t,n,s){const o=Math.min(t,s),a=[];let r=0;for(let l=0;l<o;++l,r+=n)a.push(r);for(let l=o;l<t;++l)a.push(-1);return Y(a.length===t,()=>"Final length of result must be equal to firstDimension."),a}calculateOutputIndexRowSplit(t,n,s,o){const a=t.length,r=[];for(let l=0;l<a-1;++l){const c=t[l+1]-t[l];let i=Math.min(o,c),f=n[l];f===-1&&(i=0);for(let u=0;u<i;++u)r.push(f),f+=s;for(let u=0;u<c-i;++u)r.push(-1)}if(a>0&&r.length!==t[a-1])throw new Error("Invalid row split size.");return r}calculateOutputIndexValueRowID(t,n,s,o){const a=t.length,r=[];if(a===0)return[];let l=0,c=t[0];if(c>=n.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${n.length}`);let i=n[c];r.push(i);for(let f=1;f<a;++f){const u=t[f];if(u===c)i>=0&&(++l,l<o?i+=s:i=-1);else{if(l=0,c=u,u>=n.length)throw new Error(`Got nextValueRowId=${u} which is not less than ${n.length}`);i=n[u]}r.push(i)}if(r.length!==t.length)throw new Error("Invalid row ids.");return r}calculateOutputIndex(t,n,s,o){const a=this.getRowPartitionTensor(t),r=this.getRowPartitionTypeByDimension(t);switch(r){case A.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(a,n,s,o);case A.ROW_SPLITS:if(a.length-1>n.length)throw new Error(`Row partition size is greater than output size: ${a.length-1} > ${n.length}`);return this.calculateOutputIndexRowSplit(a,n,s,o);default:throw new Error(`Unsupported partition type: ${A[r]}`)}}getFirstDimensionSize(){const t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");const n=this.rowPartitionTypes[0];switch(n){case A.FIRST_DIM_SIZE:return t[0];case A.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case A.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${A[n]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");const n=this.getFirstDimensionSize(),s=this.calculateOutputSize(n),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let c=o.length-2;c>=0;--c)o[c]=o[c+1]*s[c+1];const a=ft(s,!1),r=N(this.valuesDType,R(a));if(o[0]*s[0]>0){let c=this.calculateFirstParentOutputIndex(n,o[0],s[0]);for(let i=1;i<=this.raggedRank;++i)c=this.calculateOutputIndex(i-1,c,o[i],s[i]);this.setOutput(this.raggedRank,c,r,a)}return[a,r]}setOutput(t,n,s,o){if(s.length===0)return;const a=this.values,r=s;let l=o.slice();l=l.slice(t+1);const c=R(l),i=n.length;let f=this.defaultValue;if(f.length!==c&&f.length!==1){const d=this.defaultValueShape;Oe(()=>{const w=ht(f,d);f=sn(w,l).dataSync()})}let u=0,h=0,m=0;for(let d=0;d<=i;++d){let w=d<i?n[d]:-1;if(w===m){++m;continue}if(h<m){const p=a.subarray(u*c),g=r.subarray(h*c),I=(m-h)*c;pt(g,p,I)}if(d>=i){const p=s.length;w=Math.floor(p/c)}if(w>m)if(this.defaultValue.length===1)r.subarray(m*c,w*c).fill(this.defaultValue[0]),m=w;else for(;w>m;){const p=r.slice(m*c);pt(p,f,c),++m}w<0?(u=d+1,h=m):(u=d,h=m,m=h+1)}}}function pt(e,t,n){for(let s=0;s<n;s++)e[s]=t[s]}function ft(e,t){const n=[];for(let s of e){if(s<0){if(!t)throw new Error(`Dimension ${s} must be >= 0`);if(s<-1)throw new Error(`Dimension ${s} must be >= -1`);s=-1}n.push(s)}return n}function Yn(e,t,n,s,o,a,r,l,c,i){return new G(e,t,n,s,o,a,r,l,c,i).compute()}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ce=F(e=>1/Math.sqrt(e)),ts=C(Ot,ce),fo={kernelName:Ot,backendName:"cpu",kernelFunc:ts};/**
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
 */function es(e,t,n,s,o,a,r,l,c,i){const f=[s/o,o],u=e.values,h=t.values;if(s===0)return D(n,t.dtype);const m=c instanceof De?c:D(f,t.dtype);typeof c=="string"||typeof c=="number"?m.values.fill(c):typeof c=="boolean"&&m.values.fill(+c);for(let d=0;d<a;d++){const w=[];let p=0;for(let g=0;g<r;g++){const I=u[d*r+g];w.push(I),p+=I*l[g]}if(p<0||p>=s/o)throw new Error(`Invalid indices: ${w} does not index into ${n}`);for(let g=0;g<o;g++)i?m.values[p*o+g]+=h[d*o+g]:m.values[p*o+g]=t.rank===0?h[0]:h[d*o+g]}return m}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ns=F(e=>1/(1+Math.exp(-e))),ss=jt(Dt,e=>1/(1+Math.exp(-e))),ho={kernelName:Dt,backendName:"cpu",kernelFunc:ss};/**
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
 */function os(e,t,n,s,o,a,r){const l=t[0],c=a[0],i=new Array(c),f=new Array(l),u=t[1];if(c===0){if(l!==0)throw new Error(_e(l));const p=N(n,0),g=N(o,0);return[p,[0,u],g,i,f]}let h=!0,m=0;const d=new Array(c).fill(0);for(let p=0;p<l;++p){const g=e[p*u];if(g<0)throw new Error(qe(p,g));if(g>=c)throw new Error(Pe(p,g,c));++d[g],h=h&&g>=m,m=g}let w=!0;for(let p=0;p<c;++p){const g=d[p]===0;i[p]=g,w=w&&!g,d[p]=Math.max(d[p],1),p>0&&(d[p]+=d[p-1])}if(w&&h){const p=e,g=s;for(let I=0;I<l;++I)f[I]=I;return[p,[l,u],g,i,f]}else{const p=d[c-1],g=N(n,p*u),I=N(o,p),b=new Array(c).fill(0);for(let x=0;x<l;++x){const E=e[x*u],k=b[E],y=(E===0?0:d[E-1])+k;b[E]++;for(let M=0;M<u;++M)g[y*u+M]=e[x*u+M];I[y]=s[x],f[x]=y}for(let x=0;x<c;++x)if(b[x]===0){const k=x===0?0:d[x-1];g[k*u+0]=x;for(let y=1;y<u;++y)g[k*u+y]=0;I[k]=r}return[g,[p,u],I,i,f]}}/**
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
 */function rs(e,t,n,s,o){const a=R(s),r=t[0],l=o.length,c=[];let i=1,f=-1;for(let p=0;p<l;++p){const g=o[p];if(g===-1){if(f!==-1)throw new Error(We(f,p));f=p,c.push(1)}else{if(g<0)throw new Error(ze(p,g));i*=g,c.push(g)}}if(f!==-1){if(i<=0)throw new Error(je());const p=Math.trunc(a/i);if(i*p!==a)throw new Error(Ge(s,c));c[f]=p}if(R(c)!==a)throw new Error(Be(s,c));const h=s.length,m=[];if(h>0){m[h-1]=1;for(let p=h-2;p>=0;--p)m[p]=m[p+1]*s[p+1]}const d=[];if(l>0){d[l-1]=1;for(let p=l-2;p>=0;--p)d[p]=d[p+1]*c[p+1]}const w=N(n,r*l);for(let p=0;p<r;++p){let g=0;for(let I=0;I<h;++I)g+=e[p*h+I]*m[I];for(let I=0;I<l;++I)w[p*l+I]=Math.trunc(g/d[I]),g%=d[I]}return[w,[r,l],c]}/**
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
 */function as(e,t,n,s,o,a=!1,r=0){const l=s.length,c=[t[0],e.length/t[0]],i=c[1],u=l>0?o[l-1]+1:0;if(u<0)throw new Error(ot());const h=t.slice();h[0]=u;const m=h.reduce((b,x)=>b*x,1),d=N(n,m);if(l===0)return u>0&&d.fill(r),[d,h];if(u<=0)throw new Error(ot());let w=0,p=1,g=0,I=o[w];for(;;){let b=0;if(p<l){if(b=o[p],I===b){++p;continue}if(I>=b)throw new Error(Ue())}if(I<0||I>=u)throw new Error(Ke(I,u));I>g&&d.fill(r,g*i,I*i);for(let x=w;x<p;++x){const E=s[x];if(E<0||E>=c[0])throw new Error(He(x,s[x],c[0]));for(let k=0;k<i;k++)d[I*i+k]+=e[E*i+k]}if(a)for(let x=0;x<i;x++)d[I*i+x]/=p-w;if(w=p,++p,g=I+1,I=b,p>l)break}return g<u&&d.fill(r,g*i,u*i),[d,h]}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ls=F(e=>Math.sqrt(e)),cs=jt(Ct,e=>Math.sqrt(e)),mo={kernelName:Ct,backendName:"cpu",kernelFunc:cs};/**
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
 */const ie=S(((e,t)=>{const n=e-t;return n*n})),is=T(Vt,ie),go={kernelName:Vt,backendName:"cpu",kernelFunc:is};/**
 * @license
 * Copyright 2023 Google LLC.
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
 */const ue=F((e,t)=>{const{pattern:n,replaceGlobal:s,rewrite:o}=t;return e.replace(new RegExp(n,s?"g":""),o)}),us=C($t,ue),Io={kernelName:$t,backendName:"cpu",kernelFunc:us};/**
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
 */function ps(e,t,n,s){const o=D(e,t.dtype);for(let a=0;a<o.size;a++){const r=o.indexToLoc(a),l=new Array(r.length);for(let c=0;c<l.length;c++)l[c]=r[c]*n[c]+s[c];o.set(t.get(...l),...r)}return o}/**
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
 */const pe=S(((e,t)=>e-t)),fs=et(((e,t,n,s)=>({real:e-n,imag:t-s}))),hs=T(Lt,pe,fs),wo={kernelName:Lt,backendName:"cpu",kernelFunc:hs};/**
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
 */function ms(e,t){const n=new Array(e.rank);for(let o=0;o<n.length;o++)n[o]=e.shape[o]*t[o];const s=D(n,e.dtype);for(let o=0;o<s.values.length;++o){const a=s.indexToLoc(o),r=new Array(e.rank);for(let c=0;c<r.length;c++)r[c]=a[c]%e.shape[c];const l=e.locToIndex(r);s.values[o]=e.values[l]}return s}/**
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
 */const q=(e,t)=>{const n=t.value-e.value;return n===0?e.index-t.index:n};function fe(e,t,n=0,s=e.length-1){for(;s>n;){if(s-n>600){const l=s-n+1,c=t-n+1,i=Math.log(l),f=.5*Math.exp(2*i/3),u=.5*Math.sqrt(i*f*(l-f)/l)*Math.sign(c-l/2),h=Math.max(n,Math.floor(t-c*f/l+u)),m=Math.min(s,Math.floor(t+(l-c)*f/l+u));fe(e,t,h,m)}const o=e[t];let a=n,r=s;for(_(e,n,t),q(e[s],o)>0&&_(e,n,s);a<r;){for(_(e,a,r),a++,r--;q(e[a],o)<0;)a=a+1;for(;q(e[r],o)>0;)r=r-1}q(e[n],o)===0?_(e,n,r):(r=r+1,_(e,r,s)),r<=t&&(n=r+1),t<=r&&(s=r-1)}}function ds(e,t,n,s,o){const a=t[t.length-1],[r,l]=[e.length/a,a],c=V(n,r*s),i=V("int32",r*s);for(let u=0;u<r;u++){const h=u*l,m=e.subarray(h,h+l);let d=new Array(m.length);m.forEach((I,b)=>d[b]={value:I,index:b}),s<d.length&&(fe(d,s),d=d.slice(0,s)),o&&d.sort(q);const w=u*s,p=c.subarray(w,w+s),g=i.subarray(w,w+s);for(let I=0;I<s;I++)p[I]=d[I].value,g[I]=d[I].index}const f=t.slice();return f[f.length-1]=s,[D(f,n,c),D(f,"int32",i)]}/**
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
 */var xo=Object.freeze({__proto__:null,addImpl:Wt,bincountImpl:bn,bincountReduceImpl:En,bitwiseAndImpl:zt,castImpl:Pt,ceilImpl:Gt,concatImpl:Ze,equalImpl:Bt,expImpl:Ut,expm1Impl:Kt,floorDivImpl:Zt,floorImpl:Ht,gatherNdImpl:Nn,gatherV2Impl:vn,greaterEqualImpl:Xt,greaterImpl:Jt,lessEqualImpl:Yt,lessImpl:Qt,linSpaceImpl:Vn,logImpl:te,maxImpl:Ln,maximumImpl:ee,minimumImpl:ne,multiplyImpl:nt,negImpl:se,notEqualImpl:oe,prodImpl:le,raggedGatherImpl:Xn,raggedRangeImpl:Qn,raggedTensorToTensorImpl:Yn,rangeImpl:Je,rsqrtImpl:ce,scatterImpl:es,sigmoidImpl:ns,simpleAbsImpl:_t,sliceImpl:Xe,sparseFillEmptyRowsImpl:os,sparseReshapeImpl:rs,sparseSegmentReductionImpl:as,sqrtImpl:ls,squaredDifferenceImpl:ie,staticRegexReplaceImpl:ue,stridedSliceImpl:ps,stringNGramsImpl:Qe,stringSplitImpl:Ye,stringToHashBucketFastImpl:tn,subImpl:pe,tileImpl:ms,topKImpl:ds,transposeImpl:re,uniqueImpl:en});export{ps as $,W as A,X as B,Wn as C,Os as D,ys as E,Ns as F,vs as G,Fs as H,Cs as I,hs as J,Ds as K,Vs as L,Nn as M,vn as N,Vn as O,re as P,Ln as Q,Sn as R,ks as S,xs as T,Xn as U,Qn as V,Yn as W,es as X,os as Y,rs as Z,as as _,Es as a,ms as a0,ds as a1,Rn as a2,Ws as a3,Us as a4,Ks as a5,Bs as a6,Hs as a7,zs as a8,Zs as a9,Js as aa,Xs as ab,Qs as ac,Ys as ad,to as ae,eo as af,js as ag,no as ah,so as ai,oo as aj,ro as ak,ao as al,lo as am,co as an,io as ao,po as ap,Gs as aq,fo as ar,ho as as,mo as at,go as au,Io as av,wo as aw,uo as ax,Rs as b,Ss as c,Ts as d,Ms as e,As as f,$s as g,_s as h,qs as i,Ls as j,Ps as k,bs as l,at as m,ws as n,S as o,Q as p,ss as q,xn as r,xo as s,ae as t,jt as u,T as v,bn as w,qt as x,K as y,En as z};
