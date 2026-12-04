// Parse Tekla IFC2x3: assemblies, parts, plates dims, bolts, global positions
const fs = require('fs');
const path = process.argv[2];
const out = process.argv[3];
const txt = fs.readFileSync(path, 'latin1');
const E = new Map();
const re = /^#(\d+)=\s*([A-Z0-9]+)\((.*)\);\s*$/;
let buf = '';
for (const raw of txt.split(/\r?\n/)) {
  const line = buf + raw;
  if (!line.startsWith('#')) { buf = ''; continue; }
  if (!line.trimEnd().endsWith(';')) { buf = line; continue; }
  buf = '';
  const m = line.match(re);
  if (m) E.set(+m[1], { t: m[2], a: m[3] });
}
// argument splitter (top-level)
function args(s) {
  const r = []; let d = 0, cur = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === "'") q = false; continue; }
    if (c === "'") { q = true; cur += c; continue; }
    if (c === '(') { d++; cur += c; continue; }
    if (c === ')') { d--; cur += c; continue; }
    if (c === ',' && d === 0) { r.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  r.push(cur.trim()); return r;
}
const A = id => { const e = E.get(id); return e ? (e._a || (e._a = args(e.a))) : null; };
const ref = s => s && s.startsWith('#') ? +s.slice(1) : null;
const list = s => s.replace(/^\(|\)$/g, '').split(',').map(x => x.trim()).filter(Boolean);
const str = s => s && s.startsWith("'") ? s.slice(1, -1) : s;
const num = s => parseFloat(s);
function pt(id) { const a = A(id); return list(a[0]).map(num); }
function dir(id) { if (!id) return null; return list(A(id)[0]).map(num); }
// matrices 4x4 as arrays [R(3x3), t]
function norm(v) { const l = Math.hypot(...v); return v.map(x => x / l); }
function cross(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
function ax2(id) {
  const a = A(id); const e = E.get(id);
  const o = pt(ref(a[0]));
  if (e.t === 'IFCAXIS2PLACEMENT2D') { const x = a[1] !== '$' ? dir(ref(a[1])) : [1, 0]; return { R: [[x[0], -x[1], 0], [x[1], x[0], 0], [0, 0, 1]], t: [o[0], o[1], 0] }; }
  let z = a[1] !== '$' ? norm(dir(ref(a[1]))) : [0, 0, 1];
  let x = a[2] !== '$' ? norm(dir(ref(a[2]))) : [1, 0, 0];
  const y = norm(cross(z, x)); x = cross(y, z);
  // columns are x,y,z
  return { R: [[x[0], y[0], z[0]], [x[1], y[1], z[1]], [x[2], y[2], z[2]]], t: o.length === 3 ? o : [o[0], o[1], 0] };
}
function mul(P, C) { // P*C
  const R = [[0,0,0],[0,0,0],[0,0,0]];
  for (let i=0;i<3;i++) for (let j=0;j<3;j++) for (let k=0;k<3;k++) R[i][j]+=P.R[i][k]*C.R[k][j];
  const t = [0,1,2].map(i => P.t[i] + P.R[i][0]*C.t[0] + P.R[i][1]*C.t[1] + P.R[i][2]*C.t[2]);
  return { R, t };
}
const I = { R: [[1,0,0],[0,1,0],[0,0,1]], t: [0,0,0] };
const plc = new Map();
function placement(id) {
  if (!id) return I; if (plc.has(id)) return plc.get(id);
  const a = A(id); const rel = a[0] !== '$' ? placement(ref(a[0])) : I;
  const m = mul(rel, ax2(ref(a[1]))); plc.set(id, m); return m;
}
function apply(M, p) { return [0,1,2].map(i => M.t[i] + M.R[i][0]*p[0] + M.R[i][1]*p[1] + M.R[i][2]*(p[2]||0)); }
// geometry bbox in product local coords
function itemPts(id, M) {
  const e = E.get(id); const a = A(id); let P = [];
  if (!e) return P;
  if (e.t === 'IFCEXTRUDEDAREASOLID') {
    const pos = mul(M, ax2(ref(a[1]))); const d = dir(ref(a[2])); const depth = num(a[3]);
    const pr = E.get(ref(a[0])); const pa = A(ref(a[0]));
    let p2 = [];
    if (pr.t === 'IFCRECTANGLEPROFILEDEF') { const w = num(pa[3]), h = num(pa[4]); let T = pa[2] !== '$' ? ax2(ref(pa[2])) : I; for (const [x,y] of [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]) p2.push(apply(T,[x,y,0])); }
    else if (pr.t === 'IFCARBITRARYCLOSEDPROFILEDEF') { const pl = A(ref(pa[2])); for (const q of list(pl[0])) { const c = pt(ref(q)); p2.push([c[0], c[1], 0]); } }
    else if (pr.t === 'IFCCIRCLEPROFILEDEF') { const r = num(pa[3]); let T = pa[2] !== '$' ? ax2(ref(pa[2])) : I; for (const [x,y] of [[-r,-r],[r,r]]) p2.push(apply(T,[x,y,0])); }
    for (const q of p2) { P.push(apply(pos, q)); P.push(apply(pos, [q[0]+d[0]*depth, q[1]+d[1]*depth, q[2]+d[2]*depth])); }
  } else if (e.t === 'IFCBOOLEANCLIPPINGRESULT' || e.t === 'IFCBOOLEANRESULT') {
    P = itemPts(ref(a[1]), M);
  } else if (e.t === 'IFCFACETEDBREP') {
    const sh = A(ref(a[0])); for (const f of list(sh[0])) { const fa = A(ref(f)); for (const b of list(fa[0])) { const ba = A(ref(b)); const loop = A(ref(ba[0])); for (const q of list(loop[0])) P.push(apply(M, pt(ref(q)))); } }
  } else if (e.t === 'IFCMAPPEDITEM') {
    const map = A(ref(a[0])); const origin = ax2(ref(map[0]));
    const op = A(ref(a[1])); // cartesian transformation operator 3D
    let T = I;
    if (op) { const o = pt(ref(op[2])); T = { R: I.R, t: o }; }
    const rep = A(ref(map[1])); for (const it of list(rep[3])) P = P.concat(itemPts(ref(it), mul(M, mul(T, origin))));
  }
  return P;
}
function shapePts(pdsId, M) {
  if (!pdsId) return []; const a = A(pdsId); let P = [];
  for (const r of list(a[2])) { const ra = A(ref(r)); if (str(ra[1]) !== 'Body') continue; for (const it of list(ra[3])) P = P.concat(itemPts(ref(it), M)); }
  return P;
}
function bbox(P) { if (!P.length) return null; const mn=[1e18,1e18,1e18], mx=[-1e18,-1e18,-1e18]; for (const p of P) for (let i=0;i<3;i++){mn[i]=Math.min(mn[i],p[i]);mx[i]=Math.max(mx[i],p[i]);} return {mn,mx}; }
// aggregates
const children = new Map(), parent = new Map();
for (const [id, e] of E) if (e.t === 'IFCRELAGGREGATES') { const a = A(id); const p = ref(a[4]); const cs = list(a[5]).map(ref); children.set(p, (children.get(p) || []).concat(cs)); for (const c of cs) parent.set(c, p); }
// psets
const props = new Map();
for (const [id, e] of E) if (e.t === 'IFCRELDEFINESBYPROPERTIES') { const a = A(id); const ps = A(ref(a[5])); if (!ps) continue; for (const o of list(a[4]).map(ref)) { const m = props.get(o) || {}; for (const pv of list(ps[4])) { const v = A(ref(pv)); if (!v) continue; const val = v[2].replace(/^[A-Z]+\((.*)\)$/, '$1'); m[str(v[0])] = str(val); } props.set(o, m); } }
const res = [];
for (const [id, e] of E) {
  if (e.t !== 'IFCELEMENTASSEMBLY') continue;
  const a = A(id); const mark = str(a[7]); const name = str(a[2]);
  const M = placement(ref(a[5]));
  const parts = [];
  for (const c of children.get(id) || []) {
    const ce = E.get(c); const ca = A(c); if (!ce) continue;
    const Mc = placement(ref(ca[5]));
    const P = shapePts(ref(ca[6]), Mc);
    const bb = bbox(P);
    const rec = { id: c, type: ce.t.replace('IFC',''), name: str(ca[2]), profile: str(ca[3]), tag: str(ca[7]), bb: bb && { mn: bb.mn.map(x=>Math.round(x)), mx: bb.mx.map(x=>Math.round(x)) }, origin: Mc.t.map(x=>Math.round(x)) };
    if (ce.t === 'IFCMECHANICALFASTENER') { rec.dia = num(ca[8]); rec.len = num(ca[9]); rec.props = props.get(c); }
    else { const pr = props.get(c); if (pr) rec.grade = pr.MaterialGrade; }
    parts.push(rec);
  }
  res.push({ id, mark, name, origin: M.t.map(x=>Math.round(x)), parts });
}
// grids
const grids = [];
for (const [id, e] of E) if (e.t === 'IFCGRIDAXIS') { const a = A(id); grids.push({ tag: str(a[0]), curve: a[1] }); }
fs.writeFileSync(out, JSON.stringify({ assemblies: res }, null, 0));
console.log('assemblies', res.length);
