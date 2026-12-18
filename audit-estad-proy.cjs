'use strict';
const assert = require('node:assert/strict');

function auditEstadProy(rows) {
  const byId = new Map(rows.map(c => [c[1], c]));
  const tokens = (id, ...fragments) => {
    const row = byId.get(id);
    assert.ok(row, `Caso ausente: ${id}`);
    const equations = row[8].map(step => step[0]).join(' ');
    for (const fragment of fragments) assert.ok(equations.includes(fragment), `${id}: falta ${fragment}`);
  };
  const near = (actual, expected, tolerance = 5e-3) =>
    assert.ok(Math.abs(actual - expected) < tolerance, `${actual} vs. ${expected}`);
  const sum = xs => xs.reduce((acc, x) => acc + x, 0);
  const mean = xs => sum(xs) / xs.length;
  const pv = (flows, i) => sum(flows.map((v, t) => v / ((1+i)**t)));

  // Wilson, checked by inverting the score inequality numerically.
  function score(p) { return p / Math.sqrt(p*(1-p)/25); }
  let low = 0, high = 1;
  for (let k=0; k<64; k++) {
    const mid = (low + high)/2;
    if (score(mid) < 1.95996) low=mid; else high=mid;
  }
  near(low, .1332, 5e-5);
  assert.ok(.95**25 > .27);
  tokens('wilson-cero', '0,1332');

  // OLS, direct normal equations, residual orthogonality as second check.
  const xs=[1,2,3,4], ys=[2,3,5,6];
  const x2=sum(xs.map(x=>x*x)), xy=sum(xs.map((x,i)=>x*ys[i]));
  const n=xs.length, slope=(n*xy-sum(xs)*sum(ys))/(n*x2-sum(xs)**2);
  const intercept=mean(ys)-slope*mean(xs);
  near(slope,1.4,1e-12); near(intercept,.5,1e-12);
  near(intercept+slope*3.5,5.4,1e-12);
  const errors=ys.map((y,i)=>y-intercept-slope*xs[i]);
  near(sum(errors),0,1e-12); near(sum(xs.map((x,i)=>x*errors[i])),0,1e-12);
  tokens('recta-residuos','1,4','0,5','5,4');

  // ANOVA via uncentered square decomposition, not the solution's group deviations.
  const g=[[2,3,4],[4,5,6],[6,7,8]], all=g.flat();
  const correction=sum(all)**2/all.length;
  const total=sum(all.map(x=>x*x))-correction;
  const between=sum(g.map(group=>sum(group)**2/group.length))-correction;
  near(total,30); near(between,24);
  const f=(between/(g.length-1))/((total-between)/(all.length-g.length));
  near(f,12); near((3/(3+f))**3,.008,1e-12);
  tokens('anova-capacidad','= 24','= 6','F = (24/2)/(6/6) = 12');

  // Pearson equals squared pooled normal statistic in this 2×2 table.
  const pooled=(30+15)/(100+100);
  near((.30-.15)**2/(pooled*(1-pooled)*(1/100+1/100)),6.452);
  tokens('chi-cuadrado-turno','22,5','6,452');

  const distanceUpper=(106-103)/1, distanceLower=(103-94)/1;
  near((distanceUpper+distanceLower)/6,2);
  near(Math.min(distanceUpper,distanceLower)/3,1);
  tokens('capacidad-descentrada','= 2','= 1');

  near((80+60)/1000,.14,1e-12);
  const errorsA=Math.sqrt(.1*.9/100), errorsB=Math.sqrt(.3*.7/100);
  near(Math.hypot(.8*errorsA,.2*errorsB),.0257,5e-5);
  tokens('ponderacion-estratos','0,14','0,0257');

  // Capital allocation and actual timelines; independently compare alternatives.
  const execute=pv([-40,24,24,24],.1), doNotExecute=25;
  near(execute-doNotExecute,-5.32);
  tokens('flujo-oportunidad','−65','−5,32');
  const operations=pv([0,45,45,45],.1);
  const stock=pv([-12,0,0,12],.1), salvage=pv([0,0,0,20],.1);
  near(-100+operations+stock+salvage,23.95);
  near(stock,-2.98); near(salvage,15.03);
  tokens('capital-residual','77','23,95');

  // Compare equal four-year costs and then recover annual equivalents.
  const costA=pv([100,10,110,10,10],.1), costB=pv([150,9,9,9,9],.1);
  const annuity=pv([0,1,1,1,1],.1);
  assert.ok(costA>costB);
  near(costA/annuity,67.62); near(costB/annuity,56.32);
  tokens('cae-reposicion','67,62','56,32');

  const discountedReal=pv([-100,36,36,36,36],.05);
  const discountedNominal=pv([-100, ...[1,2,3,4].map(t=>36*1.04**t)], (1.05*1.04)-1);
  near(discountedReal,discountedNominal,1e-10);
  near(discountedReal,27.65);
  tokens('real-nominal','1,092','27,65');

  const unconventional=[-100,230,-132];
  const q=Math.sqrt(unconventional[1]**2-4*unconventional[0]*unconventional[2]);
  const roots=[(-unconventional[1]+q)/(2*unconventional[0])-1,(-unconventional[1]-q)/(2*unconventional[0])-1];
  near(roots[0],.10,1e-12); near(roots[1],.20,1e-12);
  for (const r of roots) near(pv(unconventional,r),0,1e-10);
  near(pv(unconventional,.15),.19);
  tokens('tir-raices','10 %','20 %','0,19');

  const privateValue=pv([-100,35,35,35],.1);
  const fiscalAndExternal=pv([0,12,12,12],.1);
  near(privateValue,-12.96); near(privateValue+fiscalAndExternal,16.88); near(fiscalAndExternal,29.84);
  tokens('privado-social','47','−12,96','16,88');
  return 12;
}

module.exports = auditEstadProy;
if(require.main===module) {
  const rows=process.argv[2] ? require(require('node:path').resolve(process.argv[2])) : (
    require('./industrial.js'), globalThis.IndustrialStudy.cases
  );
  console.log(`IN3242 e IN3301: ${auditEstadProy(rows)} casos cotejados`);
}
