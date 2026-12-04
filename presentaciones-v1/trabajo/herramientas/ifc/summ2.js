const d=require('./ifc.json').assemblies;const byId={};for(const a of d)byId[a.id]=a;
const childIds=new Set();for(const a of d)for(const p of a.parts)if(p.type==='ELEMENTASSEMBLY')childIds.add(p.id);
const by={};for(const a of d){if(childIds.has(a.id))continue;(by[a.mark]=by[a.mark]||[]).push(a);}
const keys=Object.keys(by).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
function flat(a){let r=[];for(const p of a.parts){if(p.type==='ELEMENTASSEMBLY'&&byId[p.id])r=r.concat(flat(byId[p.id]).map(x=>({...x,sub:byId[p.id].mark})));else r.push(p);}return r;}
const lines=[];
for(const k of keys){const g=by[k];const a=g[0];const ps=flat(a);
 const mn=[1e18,1e18,1e18],mx=[-1e18,-1e18,-1e18];for(const p of ps)if(p.bb&&p.type!=='MECHANICALFASTENER')for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],p.bb.mn[i]);mx[i]=Math.max(mx[i],p.bb.mx[i]);}
 const pc={};for(const p of ps){let s;if(p.type==='MECHANICALFASTENER')s=`BOLT d${(+p.dia).toFixed(1)} L${(+p.len).toFixed(1)} ${p.props&&p.props.BoltStandard||''}`;else if(p.type==='FASTENER')s='WELD';else{const bb=p.bb?[0,1,2].map(i=>p.bb.mx[i]-p.bb.mn[i]).sort((x,y)=>y-x).join('x'):'?';s=`${p.sub?'['+p.sub+'] ':''}${p.type} ${p.name} ${p.profile} [${bb}] ${p.grade||''}`;}pc[s]=(pc[s]||0)+1;}
 const locs=g.map(x=>{const q=flat(x).filter(p=>p.bb&&p.type!=='MECHANICALFASTENER');const m=[1e18,1e18,1e18],M=[-1e18,-1e18,-1e18];for(const p of q)for(let i=0;i<3;i++){m[i]=Math.min(m[i],p.bb.mn[i]);M[i]=Math.max(M[i],p.bb.mx[i]);}return `(${m.map(Math.round).join(',')})-(${M.map(Math.round).join(',')})`;});
 lines.push(`## ${k} (${a.name}) x${g.length}\n   box: ${locs.slice(0,14).join(' ; ')}`);
 for(const [s,n] of Object.entries(pc))lines.push(`   ${n} x ${s}`);}
require('fs').writeFileSync('ifc_summary2.txt',lines.join('\n'));
