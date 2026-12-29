import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,block,commit,undo} from "../site/model.mjs";
test("all input pairs and three operations by independent divisor/multiple oracle",()=>{
 const primes=[];
 for(let p=2;p<=60;p++){
  let prime=true;for(let d=2;d<p;d++)if(p%d===0)prime=false;
  if(prime)primes.push(p);
 }
 const exp=(n,p)=>{let e=0;for(let k=p;k<=n;k*=p)if(n%k===0)e++;return e;};
 for(let a=1;a<=60;a++)for(let b=1;b<=60;b++){
  let gcd=1,lcm=1;
  for(let d=1;d<=Math.min(a,b);d++)if(a%d===0&&b%d===0)gcd=d;
  while(lcm%a||lcm%b)lcm++;
  for(const [op,result] of [["gcd",gcd],["lcm",lcm],["product",a*b]]){
   const r=inspect({a,b,op});
   const rows=primes.map(p=>({p,a:exp(a,p),b:exp(b,p),c:exp(result,p)})).filter(v=>v.a||v.b);
   assert.deepEqual(r.rows,rows);assert.equal(r.result,result);
   for(const key of ["a","b","c"]){
    assert.equal(rows.reduce((n,v)=>n*v.p**v[key],1),key==="a"?a:key==="b"?b:result);
   }
   for(let i=0;i<rows.length;i++)for(let j=0;j<3;j++){
    for(let k=0;k<rows[i][["a","b","c"][j]];k++){
     const [x,y]=block(i,j,k);assert.ok(x>=0&&x+7<=400&&y>=0&&y+14<=180);
    }
   }
  }
 }
});
test("exact rows and invalid",()=>{
 assert.deepEqual(inspect(initial),{rows:[{p:2,a:2,b:1,c:1},{p:3,a:1,b:2,c:1}],result:6});
 assert.equal(inspect({a:12,b:18,op:"lcm"}).result,36);
 assert.equal(inspect({a:12,b:18,op:"product"}).result,216);
 assert.deepEqual(inspect({a:1,b:1,op:"gcd"}),{rows:[],result:1});
 assert.equal(inspect({a:32,b:32,op:"product"}).rows[0].c,10);
 assert.deepEqual(block(0,2,9),[344,25]);
 for(const s of [null,{}, {a:0,b:1,op:"gcd"},{a:61,b:1,op:"gcd"},
  {a:1,b:1.5,op:"lcm"},{a:1,b:1,op:"bad"}]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
});
test("snapshot transactions",()=>{
 let applied=initial,history=[];
 ({applied,history}=commit(applied,{a:12,b:18,op:"lcm"},history));
 assert.equal(history.length,1);
 ({applied,history}=commit(applied,{a:0,b:18,op:"lcm"},history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{a:1+i%2,b:1,op:"gcd"},history));
 assert.equal(history.length,32);
});
