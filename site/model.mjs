export const initial={a:12,b:18,op:"gcd"};
export const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59];
export const presets=[initial,{a:12,b:18,op:"lcm"},{a:12,b:18,op:"product"},
 {a:1,b:1,op:"gcd"},{a:59,b:53,op:"gcd"},{a:32,b:32,op:"product"}];
const bounded=n=>Number.isInteger(n)&&n>=1&&n<=60;
export const valid=s=>!!s&&bounded(s.a)&&bounded(s.b)&&["gcd","lcm","product"].includes(s.op);
function factor(n){
 return primes.map(p=>{
  let e=0;while(n%p===0){n/=p;e++;}return e;
 });
}
export function inspect(s){
 if(!valid(s))return null;
 const x=factor(s.a),y=factor(s.b),rows=[];
 let result=1;
 for(let i=0;i<primes.length;i++){
  const a=x[i],b=y[i],c=s.op==="gcd"?Math.min(a,b):s.op==="lcm"?Math.max(a,b):a+b;
  result*=primes[i]**c;
  if(a||b)rows.push({p:primes[i],a,b,c});
 }
 return {rows,result};
}
export const factorText=(rows,key)=>rows.filter(r=>r[key]).map(r=>r.p+"^"+r[key]).join(" × ")||"1";
export const equal=(a,b)=>valid(a)&&valid(b)&&a.a===b.a&&a.b===b.b&&a.op===b.op;
export function commit(applied,draft,history){
 if(!valid(draft)||equal(applied,draft))return {applied,history};
 return {applied:{...draft},history:[...history,{...applied}].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:{...history.at(-1)},history:history.slice(0,-1)};
}
export const block=(i,j,k)=>[64+j*104+k*8,25+i*29];
