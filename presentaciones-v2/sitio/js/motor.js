/* ZLT · Presentaciones — MOTOR DE INTERPRETACIÓN
   Lee la frase del director con el vocabulario de js/reglas.js y propone fichas a partir de
   los atributos de js/catalogo.js. No conoce ningún proyecto por nombre: todo sale de esos dos archivos.

   ZLT_MOTOR.interpretar(texto)  → lectura { texto, filtros, ambiguedad, reconocidos, sinReconocer, idioma, soloNombrados }
   ZLT_MOTOR.proponer(filtros)   → { items:[{id, rol, incluido, puntaje, razones, avisos, fuente}], sinCoincidencias, sugerencias, ambiguedad }
   Roles: propuesta · complemento · antecedente · relacionado (cumple zona/activo, pero la fuente no publica esa modalidad). */
(function () {
  'use strict';
  var R = window.ZLT_REGLAS, C = window.ZLT_CATALOGO;
  var PROY = {}; C.proyectos.forEach(function (p) { PROY[p.id] = p; });

  /* ── texto ── */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function sing(w) {
    if (w.length > 4 && /[^aeiou]es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function lev1(a, b) {                       // ¿distancia de edición ≤ 1?
    if (a === b) return true;
    var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, dif = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++dif > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return dif + (la - i) + (lb - j) <= 1;
  }

  /* ── tabla de frases: todo el vocabulario en una sola lista, de la frase más larga a la más corta ── */
  var PRIORIDAD = { noexcl: 0, proyecto: 1, excluir: 2, objetivo: 3, region: 4, activo: 5, sector: 6, pista: 7, orden: 8 };
  var DIFUSO = { proyecto: 1, region: 1, activo: 1, sector: 1, objetivo: 1 };
  var TABLA = [], VOCAB = {};
  function alta(alias, tipo, id) {
    var en = /^en:/.test(alias); var t = norm(en ? alias.slice(3) : alias).split(' ').filter(Boolean);
    if (!t.length) return;
    TABLA.push({ t: t, tipo: tipo, id: id, en: en });
    t.forEach(function (w) { VOCAB[w] = 1; VOCAB[sing(w)] = 1; });
  }
  C.proyectos.forEach(function (p) { [p.nombre].concat(p.alias || []).forEach(function (a) { alta(a, 'proyecto', p.id); }); });
  Object.keys(R.regiones).forEach(function (k) { R.regiones[k].alias.forEach(function (a) { alta(a, 'region', k); }); });
  Object.keys(R.activos).forEach(function (k) { R.activos[k].alias.forEach(function (a) { alta(a, 'activo', k); }); });
  Object.keys(R.sectores).forEach(function (k) { R.sectores[k].alias.forEach(function (a) { alta(a, 'sector', k); }); });
  Object.keys(R.objetivos).forEach(function (k) { R.objetivos[k].alias.forEach(function (a) { alta(a, 'objetivo', k); }); });
  Object.keys(R.pistas).forEach(function (k) { R.pistas[k].forEach(function (a) { alta(a, 'pista', k); }); });
  Object.keys(R.orden).forEach(function (k) { R.orden[k].forEach(function (a) { alta(a, 'orden', k); }); });
  R.exclusiones.forEach(function (a) { alta(a, 'excluir', 'x'); });
  R.noExclusion.forEach(function (a) { alta(a, 'noexcl', 'x'); });
  TABLA.sort(function (a, b) { return b.t.length - a.t.length || PRIORIDAD[a.tipo] - PRIORIDAD[b.tipo]; });
  var VACIAS = {}; R.vacias.forEach(function (w) { VACIAS[norm(w)] = 1; });
  var NEXO = { y: 1, ni: 1, o: 1, e: 1, u: 1, de: 1, del: 1, la: 1, el: 1, los: 1, las: 1 };

  function igual(q, a, difuso) {
    if (q === a || sing(q) === a || sing(q) === sing(a)) return true;
    return !!difuso && a.length >= 6 && q.length >= 5 && q[0] === a[0] && !VOCAB[q] && !VACIAS[q] && lev1(q, a);
  }
  function buscarEn(tokens, i, difuso) {
    for (var k = 0; k < TABLA.length; k++) {
      var e = TABLA[k], n = e.t.length;
      if (i + n > tokens.length) continue;
      if (difuso && !DIFUSO[e.tipo]) continue;
      var ok = true;
      for (var j = 0; j < n; j++) { if (!igual(tokens[i + j], e.t[j], difuso)) { ok = false; break; } }
      if (ok) return e;
    }
    return null;
  }

  function filtrosVacios() {
    return { objetivo: null, activos: [], regiones: [], sectores: [], proyectos: [], excluir: { regiones: [], sectores: [], proyectos: [], activos: [] } };
  }
  function sumar(lista, v) { if (lista.indexOf(v) < 0) lista.push(v); }

  /* ── 1. interpretar la frase ── */
  function interpretar(texto) {
    // Tope de largo (A13a-04): un ?q= enorme congelaba la pestaña. Una frase real no pasa de 500.
    if (typeof texto === 'string' && texto.length > 500) texto = texto.slice(0, 500);
    var tokens = norm(texto).split(' ').filter(Boolean);
    var marcas = [], sinReconocer = [], i = 0;
    while (i < tokens.length) {
      var e = buscarEn(tokens, i, false) || buscarEn(tokens, i, true);
      if (e) { marcas.push({ tipo: e.tipo, id: e.id, en: e.en, i: i, j: i + e.t.length, texto: tokens.slice(i, i + e.t.length).join(' ') }); i += e.t.length; }
      else { if (!VACIAS[tokens[i]] && !/^\d+$/.test(tokens[i])) sinReconocer.push(tokens[i]); i++; }
    }

    var f = filtrosVacios(), pistas = {}, cuenta = {}, reconocidos = [], ingles = 0;
    var negando = null, ultimoNeg = null, ordenPend = null;
    var CONCEPTO = { region: 'regiones', sector: 'sectores', activo: 'activos', proyecto: 'proyectos' };
    marcas.forEach(function (m) {
      if (m.en) ingles++;
      if (m.tipo === 'noexcl') return;
      if (m.tipo === 'excluir') { negando = { desde: m.j }; ultimoNeg = null; return; }
      if (m.tipo === 'orden') { ordenPend = m.id; return; }
      if (m.tipo === 'pista') { pistas[m.id] = true; return; }
      if (m.tipo === 'objetivo') {
        if (negando && m.i - negando.desde <= 4) { negando = null; return; }       // «no quiero alquilar»
        cuenta[m.id] = (cuenta[m.id] || 0) + 1; reconocidos.push({ tipo: 'objetivo', id: m.id, texto: m.texto }); return;
      }
      var campo = CONCEPTO[m.tipo]; if (!campo) return;
      var negado = false;
      if (negando && m.i - negando.desde <= 4) { negado = true; ultimoNeg = { tipo: m.tipo, fin: m.j }; negando = null; }
      else if (ultimoNeg && ultimoNeg.tipo === m.tipo && tokens.slice(ultimoNeg.fin, m.i).every(function (w) { return NEXO[w]; })) { negado = true; ultimoNeg.fin = m.j; }
      else { ultimoNeg = null; negando = null; }
      if (negado) { sumar(f.excluir[campo], m.id); reconocidos.push({ tipo: m.tipo, id: m.id, texto: m.texto, excluido: true }); return; }
      if (m.tipo === 'proyecto') {
        if (f.proyectos.indexOf(m.id) >= 0) { ordenPend = null; return; }
        if (ordenPend === 'antes' && f.proyectos.length) f.proyectos.splice(f.proyectos.length - 1, 0, m.id);
        else if (ordenPend === 'primero') f.proyectos.unshift(m.id);
        else f.proyectos.push(m.id);
        if (ordenPend === 'final') f._alFinal = m.id;
        ordenPend = null;
      } else sumar(f[campo], m.id);
      reconocidos.push({ tipo: m.tipo, id: m.id, texto: m.texto });
    });
    if (f._alFinal) { f.proyectos = f.proyectos.filter(function (x) { return x !== f._alFinal; }).concat([f._alFinal]); }
    delete f._alFinal;
    // lo excluido no puede quedar también como pedido
    ['regiones', 'sectores', 'activos', 'proyectos'].forEach(function (c) { f[c] = f[c].filter(function (x) { return f.excluir[c].indexOf(x) < 0; }); });

    /* objetivo: «invertir para obtener renta» ≠ «alquilar para operar» */
    var inv = !!cuenta.invertir, alq = !!cuenta.alquilar, alo = !!cuenta.alojar, com = !!cuenta.comprar, rad = !!cuenta.radicar;
    var residencial = f.activos.some(function (a) { return ['vivienda', 'casa', 'departamento', 'alojamiento'].indexOf(a) >= 0; });
    var ambiguedad = null;
    if (inv && (alq || alo) && (pistas.operar || pistas.equipo)) {
      ambiguedad = { tipo: 'objetivo', opciones: ['invertir', alo ? 'alojar' : 'alquilar'] };
    } else if (inv) f.objetivo = 'invertir';
    else if (alo) f.objetivo = 'alojar';
    else if (alq && pistas.equipo && (residencial || !f.activos.length)) f.objetivo = 'alojar';
    else if (alq) f.objetivo = 'alquilar';
    else if (com) f.objetivo = 'comprar';
    else if (rad) f.objetivo = 'radicar';

    // alojar ya implica el activo: «alquilar casas para mi personal» no debe filtrar por "casa"
    if (f.objetivo === 'alojar') f.activos = f.activos.filter(function (a) { return ['vivienda', 'casa', 'departamento', 'alojamiento'].indexOf(a) < 0; });

    var hayFiltro = f.activos.length || f.regiones.length || f.sectores.length;
    var soloNombrados = f.proyectos.length > 0 && !f.objetivo && !hayFiltro && !ambiguedad;
    return {
      texto: String(texto || ''), filtros: f, ambiguedad: ambiguedad, reconocidos: reconocidos, sinReconocer: sinReconocer,
      idioma: ingles > 0 && ingles >= marcas.length / 2 ? 'en' : 'es', soloNombrados: soloNombrados,
      vacia: !f.objetivo && !hayFiltro && !f.proyectos.length && !ambiguedad
    };
  }

  /* ── 2. cruzar con el catálogo ── */
  function ancestros(reg) {
    var out = {}, cola = [reg];
    while (cola.length) { var r = cola.pop(); if (out[r] || !R.regiones[r]) continue; out[r] = 1; (R.regiones[r].padres || []).forEach(function (x) { cola.push(x); }); }
    return out;
  }
  function regionCoincide(p, pedidas) {
    for (var i = 0; i < p.regiones.length; i++) {
      var a = ancestros(p.regiones[i]);
      for (var j = 0; j < pedidas.length; j++) if (a[pedidas[j]]) return { hoja: p.regiones[i], pedida: pedidas[j] };
    }
    return null;
  }
  function regionExcluida(p, excl) {
    if (!excl.length) return false;
    return p.regiones.every(function (r) { var a = ancestros(r); return excl.some(function (x) { return a[x]; }); });
  }
  function activoCoincide(lista, pedidos) {
    for (var j = 0; j < pedidos.length; j++) {
      var inc = (R.activos[pedidos[j]] || {}).incluye || [pedidos[j]];
      for (var i = 0; i < lista.length; i++) if (inc.indexOf(lista[i]) >= 0) return { activo: lista[i], pedido: pedidos[j], pos: i };
    }
    return null;
  }
  function T(es, en) { return { es: es, en: en || es }; }
  function nombreSector(id, corto) {
    var s = C.institucional.sectores.lista.filter(function (x) { return x.id === id; })[0];
    return s ? (corto ? s.corto : s.nombre) : T(id);
  }
  function etiquetaRegion(rc) {
    var a = R.regiones[rc.hoja].etiqueta, b = R.regiones[rc.pedida].etiqueta;
    return rc.hoja === rc.pedida ? T(a) : T(a + ' · ' + b);
  }
  var AVISO_DISP = T('Disponibilidad a consultar', 'Availability on request');
  var AVISO_SIN = T('La fuente no publica esta modalidad', 'The source does not state these terms');

  function evaluar(p, f) {
    var ex = f.excluir;
    var excluido = ex.proyectos.indexOf(p.id) >= 0 || ex.sectores.indexOf(p.sector) >= 0 || regionExcluida(p, ex.regiones) || !!activoCoincide(p.activos, ex.activos);
    var reg = f.regiones.length ? regionCoincide(p, f.regiones) : null;
    var act = f.activos.length ? activoCoincide(p.activos, f.activos) : null;
    var sec = f.sectores.length ? f.sectores.indexOf(p.sector) >= 0 : null;
    var mod = f.objetivo ? (p.modalidades || {})[f.objetivo] || null : null;
    var pasaOtros = (!f.regiones.length || !!reg) && (!f.activos.length || !!act) && (!f.sectores.length || !!sec);
    var razones = [], avisos = [], puntaje = 0;
    if (reg) { razones.push(etiquetaRegion(reg)); puntaje += reg.hoja === reg.pedida ? 15 : 10; }
    if (act) { razones.push(R.activos[act.activo] ? R.activos[act.activo].etiqueta : T(act.activo)); puntaje += 15 + (act.pos === 0 ? 5 : 0); }
    if (sec) { razones.push(nombreSector(p.sector, true)); puntaje += 8; }
    if (f.objetivo) {
      var o = R.objetivos[f.objetivo];
      if (mod && mod.respaldo === 'confirmada') { razones.push(T(o.corto.es + ': modalidad respaldada por la fuente', o.corto.en + ': terms backed by the source')); puntaje += 40; }
      else if (mod) { razones.push(T(o.corto.es + ': la fuente deja abierta la modalidad', o.corto.en + ': the source leaves the terms open')); puntaje += 20; if (mod.aviso) avisos.push(mod.aviso); }
      if (mod && p.disponibilidad === 'a-consultar') avisos.push(AVISO_DISP);
    }
    puntaje += ((R.pesoEstado[f.objetivo || ''] || {})[p.estado.clase] || 0);
    return { p: p, excluido: excluido, reg: reg, act: act, sec: sec, mod: mod, pasaOtros: pasaOtros, razones: razones, avisos: avisos, puntaje: puntaje };
  }
  function item(ev, rol, incluido, extra) {
    var razones = ev.razones.slice(), avisos = ev.avisos.slice();
    if (extra && extra.razon) razones.unshift(extra.razon);
    if (extra && extra.aviso) avisos.push(extra.aviso);
    return { id: ev.p.id, rol: rol, incluido: incluido, puntaje: ev.puntaje, razones: razones, avisos: avisos, fuente: ev.mod ? ev.mod.fuente : '' };
  }

  function proponer(f) {
    f = f || filtrosVacios();
    var evs = C.proyectos.map(function (p) { return evaluar(p, f); });
    var porId = {}; evs.forEach(function (e) { porId[e.p.id] = e; });
    var items = [], usados = {};
    var hayFiltro = f.activos.length || f.regiones.length || f.sectores.length;

    if (f.proyectos.length) {
      /* El director nombró fichas: mandan, en el orden en que las dijo. Los filtros solo generan avisos. */
      f.proyectos.forEach(function (id) {
        var e = porId[id]; if (!e) return; var extra = { razon: T('Lo nombraste', 'Named in the brief') };
        if (f.objetivo && !e.mod) extra.aviso = AVISO_SIN;
        if (f.regiones.length && !e.reg) e.avisos.push(T('Fuera de la zona pedida', 'Outside the requested area'));
        items.push(item(e, 'propuesta', true, extra)); usados[id] = 1;
      });
    } else {
      var prop = evs.filter(function (e) {
        if (e.excluido || !e.pasaOtros) return false;
        if (f.objetivo) return !!e.mod;
        var rel = e.p.relaciones || {};
        if (rel.antecedente && !Object.keys(e.p.modalidades || {}).length) return false;   // se ubica como antecedente
        return !!hayFiltro;
      });
      prop.sort(function (a, b) { return b.puntaje - a.puntaje; });
      prop.forEach(function (e) { items.push(item(e, 'propuesta', true)); usados[e.p.id] = 1; });
    }

    /* complementos: fichas que acompañan a una propuesta */
    var conComp = [];
    items.forEach(function (it) {
      conComp.push(it);
      evs.forEach(function (e) {
        var rel = e.p.relaciones || {};
        if (!rel.complementa || usados[e.p.id] || e.excluido) return;
        if (rel.complementa.indexOf(it.id) < 0) return;
        if (f.objetivo && (rel.objetivos || []).indexOf(f.objetivo) < 0) return;
        conComp.push(item(e, 'complemento', true, { razon: rel.razon })); usados[e.p.id] = 1;
      });
    });
    items = conComp;

    /* antecedentes: obras hechas para clientes. Muestran capacidad; no confirman una oferta. */
    evs.forEach(function (e) {
      var rel = e.p.relaciones || {}; var ant = rel.antecedente;
      if (!ant || usados[e.p.id] || e.excluido) return;
      if (ant.objetivos.indexOf(f.objetivo || '') < 0) return;
      var porActivo = f.activos.length ? !!activoCoincide(ant.activos, f.activos) : false;
      var sinObjetivo = !f.objetivo && hayFiltro && e.pasaOtros;
      if (!porActivo && !sinObjetivo) return;
      if (f.proyectos.length && !porActivo) return;
      var dentro = (!f.regiones.length || !!e.reg) && (!f.sectores.length || !!e.sec);
      var it = item(e, 'antecedente', dentro, { razon: rel.razon });
      if (!dentro) it.avisos.push(T('Fuera de la zona pedida: sumalo si aporta a la reunión', 'Outside the requested area: add it if useful'));
      items.push(it); usados[e.p.id] = 1;
    });

    /* relacionados: cumplen zona / activo / sector, pero la fuente no publica esa modalidad */
    if (f.objetivo && hayFiltro && !f.proyectos.length) {
      evs.filter(function (e) { return !usados[e.p.id] && !e.excluido && e.pasaOtros && !e.mod; })
        .sort(function (a, b) { return b.puntaje - a.puntaje; })
        .forEach(function (e) { items.push(item(e, 'relacionado', false, { aviso: AVISO_SIN })); usados[e.p.id] = 1; });
    }

    var propuestas = items.filter(function (x) { return x.rol === 'propuesta'; });
    var res = { items: items, sinCoincidencias: !propuestas.length, sugerencias: [], ambiguedad: null };

    /* sin coincidencias confirmadas: qué pasa si se afloja cada requisito */
    if (res.sinCoincidencias && !f.proyectos.length) {
      [['regiones', T('Sin límite de zona', 'Any location')], ['activos', T('Cualquier tipo de activo', 'Any asset type')],
       ['sectores', T('Cualquier sector', 'Any sector')], ['objetivo', T('Cualquier objetivo', 'Any goal')]].forEach(function (par) {
        var c = par[0]; if (c === 'objetivo' ? !f.objetivo : !f[c].length) return;
        var g = clonar(f); g[c] = c === 'objetivo' ? null : [];
        var n = proponer(g).items.filter(function (x) { return x.rol === 'propuesta'; }).length;
        if (n) res.sugerencias.push({ quitar: c, etiqueta: par[1], cantidad: n });
      });
    }
    /* sin objetivo pero con activo, zona o sector: ofrecer una aclaración breve */
    if (!f.objetivo && hayFiltro && !f.proyectos.length) {
      var ops = {};
      evs.forEach(function (e) { if (!e.excluido && e.pasaOtros) Object.keys(e.p.modalidades || {}).forEach(function (m) { ops[m] = 1; }); });
      var lista = Object.keys(R.objetivos).filter(function (m) { return ops[m]; });
      if (lista.length > 1) res.ambiguedad = { tipo: 'objetivo', opciones: lista };
    }
    return res;
  }
  function clonar(f) { return JSON.parse(JSON.stringify(f)); }

  /* ── 3. qué se destaca según el objetivo ── */
  function datosPara(p, objetivo) {
    var pri = (R.prioridades[objetivo || ''] || R.prioridades['']).temas;
    var lista = (p.datos || []).filter(function (d) { return !d.objetivos || (objetivo && d.objetivos.indexOf(objetivo) >= 0); });
    function rango(d) { var m = 99; (d.temas || []).forEach(function (t) { var k = pri.indexOf(t); if (k >= 0 && k < m) m = k; }); return m; }
    return lista.map(function (d, i) { return { d: d, r: rango(d), i: i }; })
      .sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.d; });
  }
  function materialesPara(p, objetivo) {
    var lista = (p.materiales || []).map(function (m, i) {
      var pub = m.publico || []; var r = 1;
      if (objetivo && pub.length) r = pub.indexOf(objetivo) >= 0 ? 0 : 2;
      return { m: m, r: r, i: i };
    });
    lista.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    var hayDestacado = lista.some(function (x) { return x.r === 0; });
    return lista.map(function (x, k) {
      return { material: x.m, destacado: hayDestacado ? x.r === 0 : (k === 0 && x.m.tipo === 'brochure'), otroPublico: x.r === 2 };
    });
  }

  /* ── 4. título y bajada de la portada ── */
  function mayus(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function tituloDe(f, ids, lang) {
    lang = lang || 'es'; var es = lang === 'es';
    var nombres = (ids || []).map(function (id) { return PROY[id] ? PROY[id].nombre : id; });
    if (f.proyectos.length && !f.objetivo) return nombres.slice(0, 3).join(' · ');
    var reg = f.regiones[0] ? R.regiones[f.regiones[0]].en[lang] : '';
    var act = f.activos[0] ? R.activos[f.activos[0]] : null;
    var t;
    switch (f.objetivo) {
      case 'invertir': t = act ? (es ? 'Invertir en ' : 'Investing in ') + act.varios[lang] : (reg ? (es ? 'Invertir' : 'Investing') : (es ? 'Oportunidades de inversión' : 'Investment opportunities')); break;
      case 'alquilar': t = act ? (es ? 'Alquilar ' : 'Leasing ') + act.uno[lang] : (es ? 'Espacios en alquiler' : 'Space for lease'); break;
      case 'alojar': t = es ? 'Alojamiento corporativo' : 'Corporate housing'; break;
      case 'comprar': t = act ? (es ? 'Comprar ' : 'Buying ') + act.uno[lang] : (es ? 'Proyectos a la venta' : 'Projects for sale'); break;
      case 'radicar': t = es ? 'Radicar tu empresa' : 'Setting up your operation'; break;
      default:
        if (act) t = mayus(act.varios[lang]);
        else if (f.sectores.length) t = nombreSector(f.sectores[0])[lang];
        else if (reg) t = es ? 'Proyectos' : 'Projects';
        else if (nombres.length && nombres.length <= 3) return nombres.join(' · ');
        else return C.institucional.portada.titulo.map(function (l) { return l[lang]; }).join(' ');
    }
    return reg ? t + ' ' + reg : t;
  }
  function bajadaDe(ids, lang) {
    lang = lang || 'es';
    var sec = {}; (ids || []).forEach(function (id) { if (PROY[id]) sec[PROY[id].sector] = 1; });
    var ks = Object.keys(sec);
    if (ks.length === 1) { var s = C.institucional.sectores.lista.filter(function (x) { return x.id === ks[0]; })[0]; if (s) return s.descripcion[lang]; }
    return C.institucional.portada.antetitulo[lang];
  }
  function modoFigura(objetivo) { return (R.prioridades[objetivo || ''] || R.prioridades['']).figura; }

  window.ZLT_MOTOR = {
    norm: norm, interpretar: interpretar, proponer: proponer, filtrosVacios: filtrosVacios, clonar: clonar,
    datosPara: datosPara, materialesPara: materialesPara, tituloDe: tituloDe, bajadaDe: bajadaDe, modoFigura: modoFigura,
    proyecto: function (id) { return PROY[id]; }
  };
})();
