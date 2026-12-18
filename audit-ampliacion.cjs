'use strict';
const assert=require('node:assert/strict');
require('./industrial.js');
const bank=new Map(IndustrialStudy.cases.map(c=>[c[1],c]));
const audited=new Set();
function audit(id, key, solve, expected, eps=1e-9){
 const c=bank.get(id);
 assert(c,id);
 assert(c[8].some(([eq])=>eq.includes(key))||c[9].includes(key),id+' no concuerda con el resultado publicado: '+key);
 assert(!audited.has(id),'prueba repetida: '+id);
 function compare(a,b){
   if(Array.isArray(b)){assert.equal(a.length,b.length,id);b.forEach((x,i)=>compare(a[i],x));}
   else if(typeof b==='number')assert(Math.abs(a-b)<=eps,id+': '+ a+' vs '+b);
   else assert.deepEqual(a,b,id);
 }
 compare(solve(),expected);
 audited.add(id);
}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sum=a=>a.reduce((s,x)=>s+x,0);
const weighted=(p,v)=>sum(p.map((x,i)=>x*v[i]));
// IN3272: evaluación por estados, cambio de pesos y costos marginales.
audit('muestra-imperfecta','6,5',()=>{
 const p=[.4,.6],pos=[.75,.25],pay=[70,-30];
 const sign=[pos,pos.map(x=>1-x)].map(k=>weighted(p.map((x,i)=>x*k[i]),pay));
 return sum(sign.map(x=>Math.max(0,x)))-Math.max(0,weighted(p,pay));
},6.5);
audit('certeza-concava','PR = 58 − 49 = 9',()=>{const wealth=[16,100],u=mean(wealth.map(Math.sqrt));return [u,u*u,mean(wealth)-u*u]},[7,49,9]);
audit('umbral-demanda','26/55',()=>{
 const f=p=>weighted([p,1-p],[50,-20])-weighted([p,1-p],[21,6]);
 return [(0-f(0))/(f(1)-f(0)),f(.4),f(.5)];
},[26/55,-4,1.5]);
audit('nivel-servicio','C* = 80',()=>Array.from({length:81},(_,i)=>i).find(k=>weighted([.20,.65,.15],[40,60,80].map(d=>+(d<=k)))>=.90),80);
audit('mezcla-correlacion','108/19',()=>{
 const w=(36+12)/(16+36+24);
 const V=w=>w*w*16+(1-w)**2*36-24*w*(1-w);
 return [V(.5),w,V(w)];
},[7,12/19,108/19]);
audit('reserva-recurso','C(1) = 5,4',()=>{
 const ps=[.2,.5,.3];
 return [0,1,2].map(r=>weighted(ps,[0,1,2].map(d=>3*r+8*Math.max(0,d-r))));
},[8.8,5.4,6]);
// IN3221: mejores respuestas, enumeración y comprobación de los umbrales.
audit('entrada-amenaza','(2,3)',()=>{const follow=[[-2,0],[2,3]].sort((a,b)=>b[1]-a[1])[0];return follow[0]>0?follow:[0,5]},[2,3]);
audit('repetido-finito','(2,2)',()=>{
 const u=[[[3,3],[0,5]],[[5,0],[1,1]]];
 const br=[];for(const i of [0,1])for(const j of [0,1])if(u[i][j][0]>=u[1-i][j][0]&&u[i][j][1]>=u[i][1-j][1])br.push(u[i][j]);
 assert.equal(br.length,1);return br[0].map(x=>2*x);
},[2,2]);
audit('repetido-infinito','δ ≥ 1/2',()=>{
 const diff=d=>3/(1-d)-(5+d/(1-d));
 return [diff(.5),diff(.4)<0,diff(.6)>0,1>0];
},[0,true,true,true]);
audit('segundo-precio','80 − 75 = 5',()=>{
 const u=(b,m)=>b>m?80-m:0, rivals=[62,75,85];
 for(let bid=0;bid<=100;bid++) for(let m=0;m<=110;m++) assert(u(80,m)>=u(bid,m));
 return rivals.map(m=>u(80,m));
},[18,5,0]);
audit('senales-costosas','100 − 50 = 50 < 60',()=>[100-15>60,100-50<60],[true,true]);
audit('cournot-asimetrico','(900,400)',()=>{
 const q=[30,20],cost=[20,30];
 const pi=(i,x)=>(Math.max(0,100-x-q[1-i])-cost[i])*x;
 for(const i of [0,1])for(let x=0;x<=1100;x++)assert(pi(i,q[i])>=pi(i,x/10));
 return q.map((x,i)=>pi(i,x));
},[900,400]);
// IN3101: presupuestos, poblaciones y diseño.
audit('teoria-cambio','50 − 42 = 8',()=>[94>=80&&42>=50,50-42],[false,8]);
audit('intencion-tratar','0,15',()=>(72-54)/120,.15);
audit('contagio-grupos','6 + 6 = 12',()=>[6*30,360/30],[180,12]);
audit('costo-incremental','120.000',()=>[4800000/30,6000000/40,(6000000-4800000)/(40-30)],[160000,150000,120000]);
audit('indicador-escalamiento','0,625',()=>[mean([90/100,1/10]),mean([19/20,24/80]),91/110>43/100],[.5,.625,true]);
audit('acceso-union','120 − 80 = 40',()=>{const covered=(55-17)+(42-17)+17;return [covered,120-covered,covered/120]},[80,40,2/3]);
// IN3141: conteo exhaustivo, integración, momentos y probabilidades exactas.
audit('hipergeometrica','28/55',()=>{
 let total=0,ok=0;
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){
  total++;if([i,j,k].filter(n=>n<4).length===1)ok++;
 }
 return ok/total;
},28/55);
audit('densidad-triangular','1/4',()=>{let area=0;for(let i=0;i<1000;i++){const x=.5+(i+.5)*.0005;area+=2*(1-x)*.0005}return area},.25);
audit('covarianza-cero','P(Y = 0) = 1/3',()=>{
 const x=[-1,0,1],y=x.map(v=>v*v);
 return [mean(x.map((v,i)=>v*y[i]))-mean(x)*mean(y),mean(y.map(v=>+(v===0))),y[1]===0];
},[0,1/3,true]);
audit('espera-exponencial','0,1813',()=>(Math.exp(-1)-Math.exp(-1.2))/Math.exp(-1),.1813,.00005);
audit('cota-chebyshev','0,16',()=>[4/25,mean([8,12].map(x=>+(Math.abs(x-10)>=5)))],[.16,0]);
audit('varianza-demanda','= 20',()=>{const x=[8,12,16,20];return [mean(x),mean(x.map(z=>z*z))-mean(x)**2]},[14,20]);
assert.equal(audited.size,24);
console.log('IN3101, IN3141, IN3272 e IN3221: 24 casos cotejados.');
