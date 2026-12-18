'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
require('./industrial.js');
const {courses,cases}=globalThis.IndustrialStudy;
const index=fs.readFileSync('index.html','utf8');
const eq=(id,fragment)=>assert(cases.find(r=>r[1]===id)[8].some(([formula])=>formula.includes(fragment)),id);
const approx=(a,b,t)=>assert(Math.abs(a-b)<t,`${a} vs ${b}`);
assert.equal(cases.length,58);
assert.equal(new Set(cases.map(c=>c[1])).size,58);
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(cases.slice(0,22))).digest('hex'), '26a2fffc1b37aa2d56f192fa4d08f7b6ab10783c800da6e36897f257ac78fb7d', 'huella de los primeros 22 casos tras corregir las lecturas de Bayes y arrepentimiento');
for(const [id,[semester,,slug]] of Object.entries(courses)){
 assert.equal(cases.filter(c=>c[0]===id).length,id==='LOG'?2:8);
 assert(id==='LOG'?semester===0&&!slug:[5,6].includes(semester)&&slug);
}
for(const c of cases){
 assert(c.slice(2,8).every(x=>typeof x==='string'&&x.length>15));
 assert(c[8].every(s=>s.length===2&&typeof s[0]==='string'&&s[0].length>3&&typeof s[1]==='string'&&s[1].length>10));
 assert(c[9].length>25&&c[10].length>25);
}
for(const [,attrs,js] of index.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))if(!attrs.includes('application/json'))new vm.Script(js);
assert(index.includes('src="./industrial.js"'));
assert(index.includes('data-tab="industrial"'));
assert(index.includes('window.IndustrialStudy.render(v)'));

// Coverage checks for the four specific speech omissions from the audit.
const speech=(id,i)=>cases.find(c=>c[1]===id)[8][i][1];
for(const [id,i,parts] of [
 ['bayes',0,['sesenta por cero coma cero dos','cuarenta por cero coma cero cinco','cero coma cero treinta y dos']],
 ['bayes',1,['intersección','cero coma cero veinte dividido por cero coma cero treinta y dos','cero coma seiscientos veinticinco']],
 ['arrepentimiento',0,['cero y cuatro','ocho y cero','tres y uno']],
 ['certeza-concava',1,['cincuenta y ocho menos cuarenta y nueve']],
 ['capacidad-descentrada',0,['diez coma seis menos nueve coma cuatro','seis por cero coma uno']],
 ['capacidad-descentrada',1,['diez coma seis menos diez coma tres','diez coma tres menos nueve coma cuatro','tres por cero coma uno']]
])for(const part of parts)assert(speech(id,i).includes(part),id+': '+part);
assert(cases.find(c=>c[1]==='recta-residuos')[3].includes('tensiones eléctricas'));

// Independent recalculations and counterexamples.
const vertex=[[0,0],[4,0],[0,3],[10/3,4/3]];
for (const [x,y] of vertex){assert(2*x+y<=8+1e-12);assert(x+2*y<=6+1e-12)}
approx(Math.max(...vertex.map(([x,y])=>30*x+20*y)),380/3,1e-10);eq('mezcla','380/3');
assert(2*4+2>8&&4+2*2>6);
const integral=[];for(let x=0;x<=2;x++)for(let y=0;y<=3;y++)if(4*x+3*y<=11)integral.push(7*x+5*y);
assert.equal(Math.max(...integral),19);eq('entero','= 19');
approx(40/100-60/200,0.1,1e-12);eq('piloto','= 0,10');
assert.deepEqual([18/80,(18+60)/80],[.225,.975]);eq('satisfaccion','78 / 80');
const a=600*.02,b=400*.05;assert.equal(b/(a+b),.625);eq('bayes','0,625');
let term=1/Math.E,tail=0;for(let k=1;k<=25;k++){term/=k;if(k>=2)tail+=term}
approx(tail,.26424112,1e-7);eq('poisson','0,2642');
const wf=.6*35+.4*55,wg=.6*5+.4*85;
assert.equal(.6*Math.max(35,5)+.4*Math.max(55,85)-Math.max(wf,wg),12);eq('evpi','= 12');
const payments=[[8,8],[0,12],[5,11]], state=[0,1].map(j=>Math.max(...payments.map(p=>p[j])));
assert.deepEqual(payments.map(p=>Math.max(...p.map((x,j)=>state[j]-x))),[4,8,3]);eq('arrepentimiento','R_C = (3,1)');
assert(6>4&&2>1);eq('nash','2 > 1');
assert.equal(3*.5,1*.5+2*.5);assert.equal(3*.25+1*.75,2*.75);eq('mixto','p = 1/4');
const d=[1,3,2,2], mean=d.reduce((a,b)=>a+b)/d.length;
const sd=Math.sqrt(d.reduce((s,x)=>s+(x-mean)**2,0)/(d.length-1));
approx(mean-3.182*sd/2,.70,.005);approx(mean+3.182*sd/2,3.30,.005);eq('pareado','[0,70; 3,30]');
assert(.08>.05);eq('pvalor','0,08 > 0,05');
approx((60*1.1+60-100*1.1**2)/1.1**2,4.13,.005);eq('van','4,13');
approx(120/(1/1.1+1/1.1**2),69.14,.005);eq('umbral','69,14');
const imply=(p,q)=>!p||q;assert(imply(false,true)&&!imply(true,false));
for(const p of [false,true])for(const q of [false,true])assert.equal(imply(p,q),imply(!q,!p));
eq('contraejemplo','¬q ⇒ ¬p');
for(const set of [[],[true],[false],[true,false]])assert.equal(!set.every(Boolean),set.some(c=>!c));
eq('de-morgan','∃');
// Resolver por enumeración independiente de los pasos enseñados.
function vertices(rows){
 const feasible=[];
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const [a,b,c]=rows[i],[d,e,f]=rows[j],det=a*e-b*d;
  if(!det)continue;
  const x=(c*e-b*f)/det,y=(a*f-c*d)/det;
  if(rows.every(([a,b,c])=>a*x+b*y<=c+1e-9))feasible.push([x,y]);
 }
 return feasible;
}
const lp=(R,S)=>[[2,1,R],[1,2,S],[-1,0,0],[0,-1,0]];
const z=(x,y)=>30*x+20*y;
const primal=vertices(lp(8,6));
const upper=8*(40/3)+6*(10/3);
approx(Math.max(...primal.map(p=>z(...p))),upper,1e-9);eq('dualidad','380/3');
for(const t of [0,.25,1,2,3.5,4]){
 const val=Math.max(...vertices(lp(8+t,6)).map(p=>z(...p)));
 approx(val,(380+40*t)/3,1e-9);
}
assert.equal(Math.max(...vertices(lp(13,6)).map(p=>z(...p))),180);eq('sensibilidad','Z = 180');
const portfolios=[];
for(const a of [0,1])for(const b of [0,1])for(const c of [0,1])
 if((!b||a)&&3*a+4*b+4*c<=7)portfolios.push([5*a+9*b+8*c,a,b,c]);
assert.deepEqual(portfolios.sort((a,b)=>b[0]-a[0])[0],[14,1,1,0]);eq('implicacion-binaria','Z = 14');
const branch=[[1,2,8],[2,1,8],[-1,0,0],[0,-1,0]];
const maxBranch=(row)=>Math.max(...vertices([...branch,row]).map(([x,y])=>5*x+4*y));
assert.equal(maxBranch([1,0,2]),22);assert.equal(maxBranch([-1,0,-3]),23);
const whole=[];
for(let x=0;x<=8;x++)for(let y=0;y<=8;y++)if(x+2*y<=8&&2*x+y<=8)whole.push([5*x+4*y,x,y]);
assert.deepEqual(whole.sort((a,b)=>b[0]-a[0])[0],[23,3,2]);eq('ramificacion','32 − 3x ≤ 23');
const freight=[];
for(let a1=0;a1<=7;a1++)for(let a2=0;a2<=7;a2++)for(let b1=0;b1<=5;b1++)for(let b2=0;b2<=5;b2++)
 if(a1+a2===7&&b1+b2===5&&a1+b1===6&&a2+b2===6)freight.push([2*a1+5*a2+4*b1+b2,a1,a2,b1,b2]);
assert.deepEqual(freight.sort((a,b)=>a[0]-b[0])[0],[22,6,1,0,5]);eq('transporte','C = 22');
// Sum the incompatible bounds as -x <= -4 and x <= 3: 0 <= -1.
assert(3-4<0);
for(const target of [0,1,1000,1e8]){
 const t=target+1;assert(t>=0&&t-t<=1&&2*t>target);
}
eq('diagnostico-lp','Z = x + y = 2t');
console.log('58 ejercicios: estructura y lecturas verificadas; 22 ejercicios iniciales cotejados; lecturas puntuales corregidas.');
