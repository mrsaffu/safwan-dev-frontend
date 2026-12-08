import{c as o}from"./index-DbVXmtKJ.js";/**
 * @license lucide-react v1.45.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};c.node;const y=o(c);/**
 * @license lucide-react v1.45.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i={name:"rocket",size:24,node:[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]]};i.node;const p=o(i),u="/api/v1";class s extends Error{constructor(e,a,n=[]){super(e),this.name="ApiClientError",this.status=a,this.errors=n}}async function h(r,e={}){const a=`${u}${r}`;let n;try{n=await fetch(a,{headers:{"Content-Type":"application/json",...e.headers},...e})}catch{throw new s("Unable to reach the server. Please check your connection and try again.",0)}let t=null;try{t=await n.json()}catch{}if(!n.ok)throw new s((t==null?void 0:t.message)||"Something went wrong. Please try again.",n.status,(t==null?void 0:t.errors)||[]);return t}function m(r,e){return h(r,{method:"GET",...e})}function k(r,e,a){return h(r,{method:"POST",body:JSON.stringify(e),...a})}export{y as A,p as R,m as a,k as b};
