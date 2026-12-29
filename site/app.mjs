import {initial,presets,inspect,factorText,equal,commit,undo,block} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,r){
 const svg=$(id);svg.replaceChildren();
 if(!r)return;
 ["Prime","A","B","Result"].forEach((v,i)=>{
  const t=node("text",{x:[8,64,168,272][i],y:15,class:"label"});t.textContent=v;svg.append(t);
 });
 if(!r.rows.length){
  const t=node("text",{x:20,y:55,class:"label"});t.textContent="No prime factors";svg.append(t);
 }
 r.rows.forEach((v,i)=>{
  const t=node("text",{x:10,y:32+i*29,class:"label"});t.textContent=v.p;svg.append(t);
  ["a","b","c"].forEach((key,j)=>{
   for(let k=0;k<v[key];k++){
    const [x,y]=block(i,j,k);
    svg.append(node("rect",{x,y,width:7,height:14,class:"power tone-"+key,
     "data-prime":v.p,"data-column":key,"data-exp":k+1}));
   }
  });
 });
}
const receipt=(s,r)=>s.op+"("+s.a+", "+s.b+") = "+r.result;
function table(r){
 $("rows").replaceChildren();
 for(const v of r.rows){
  const tr=document.createElement("tr");
  for(const val of [v.p,v.a,v.b,v.c]){
   const td=document.createElement("td");td.textContent=val;tr.append(td);
  }
  $("rows").append(tr);
 }
}
function sync(){for(const k of ["a","b","op"])$(k).value=String(draft[k]);}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);
 draw("graph",a);draw("draft-graph",d);table(a);text("applied-receipt",receipt(applied,a));
 text("factor-receipt","A: "+factorText(a.rows,"a")+" · B: "+factorText(a.rows,"b")+
  " · Output: "+factorText(a.rows,"c"));
 if(d){
  text("draft-receipt",receipt(draft,d));$("apply").disabled=equal(applied,draft);text("status",message);
 }else{
  text("draft-receipt","Invalid draft");$("apply").disabled=true;
  text("status","Use positive integers 1 through 60");
 }
 $("undo").disabled=!history.length;text("history",history.length);
}
for(const k of ["a","b"]){
 const el=$(k);el.addEventListener("input",()=>{
  draft[k]=el.value===""?NaN:Number(el.value);refresh("Integer changed");
 });
}
$("op").addEventListener("change",()=>{draft.op=$("op").value;refresh("Operation changed");});
const labels=["Shared 12/18","Envelope 12/18","Product 12/18","Unit","Coprime","Power stack"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=labels[i];
 b.addEventListener("click",()=>{draft={...s};sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
