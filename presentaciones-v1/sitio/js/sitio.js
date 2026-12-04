/* ZLT · Presentaciones — VISTA
   Pantalla inicial (objetivo), edición de la propuesta, láminas 16:9, presentación y exportación a PDF.
   Los datos salen de js/catalogo.js; la interpretación, de js/motor.js + js/reglas.js. */
(function () {
  'use strict';
  var C = window.ZLT_CATALOGO, R = window.ZLT_REGLAS, M = window.ZLT_MOTOR, F = window.ZLTFigura;
  var I = C.institucional;
  var CLAVE = 'zlt-presentaciones-reunion-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ───────── utilidades ───────── */
  function h(tag, props) {
    var n = document.createElement(tag), i, k;
    props = props || {};
    for (k in props) {
      if (props[k] == null || props[k] === false) continue;
      if (k === 'class') n.className = props[k];
      else if (k === 'text') n.textContent = props[k];
      else if (k === 'style') n.setAttribute('style', props[k]);
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), props[k]);
      else if (k === 'hidden' || k === 'disabled' || k === 'checked' || k === 'selected') n[k] = !!props[k];
      else n.setAttribute(k, props[k] === true ? '' : props[k]);
    }
    for (i = 2; i < arguments.length; i++) agregar(n, arguments[i]);
    return n;
  }
  function agregar(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { agregar(n, x); }); return; }
    n.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  var ICO = {
    bajar: ['M12 3v12m0 0l-4-4m4 4l4-4M5 21h14', 1.7], doc: ['M7 3h7l5 5v13H7zM14 3v5h5', 1.7], fuera: ['M7 17L17 7M17 7H8M17 7v9', 2],
    ant: ['M15 6l-6 6 6 6', 2], sig: ['M9 6l6 6-6 6', 2], arriba: ['M6 15l6-6 6 6', 2], abajo: ['M6 9l6 6 6-6', 2], x: ['M6 6l12 12M18 6L6 18', 2],
    ampliar: ['M9 3H3v6M15 21h6v-6M21 9V3h-6M3 15v6h6', 1.8], lista: ['M4 6h16M4 12h16M4 18h16', 2], ajustes: ['M4 7h10M18 7h2M4 17h4M12 17h8M14 4v6M8 14v6', 1.8],
    pantalla: ['M4 5h16v11H4zM9 20h6M12 16v4', 1.7], r360: ['M21 6.5v11c-3 .9-6 1.4-9 1.4s-6-.5-9-1.4v-11c3 .9 6 1.4 9 1.4s6-.5 9-1.4z', 1.5], salir: ['M10 6H5v12h5M14 8l4 4-4 4M18 12H9', 1.8]
  };
  function ico(nombre) {
    var d = ICO[nombre], NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(NS, 'path');
    if (nombre === 'play') { p.setAttribute('d', 'M8 5v14l11-7z'); s.setAttribute('fill', 'currentColor'); }
    else { p.setAttribute('d', d[0]); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', d[1]); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); }
    s.appendChild(p); return s;
  }
  function t(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[S.lang] || o.es || ''; }
  var TX = {
    galeria: { es: 'Galería', en: 'Gallery' }, planos: { es: 'Masterplan y ubicación', en: 'Masterplan and location' }, recorrido: { es: 'Recorrido 360°', en: '360° tour' },
    iniciarRec: { es: 'Iniciar recorrido', en: 'Start tour' }, abrirRec: { es: 'Abrir el recorrido', en: 'Open the tour' }, abrirYT: { es: 'Abrir en YouTube', en: 'Open on YouTube' },
    antecedente: { es: 'Antecedente', en: 'Track record' }, complemento: { es: 'Complemento', en: 'Complement' },
    proyectos: { es: 'Proyectos de esta reunión.', en: 'Projects for this meeting.' }, para: { es: 'Para', en: 'For' }, fecha: { es: 'Fecha', en: 'Date' }, presenta: { es: 'Presenta', en: 'Presented by' },
    figura: { es: 'Cómo se construye', en: 'How it is built' }, fTerminada: { es: 'Obra terminada', en: 'Finished building' }, fExplotada: { es: 'Vista explotada por capas', en: 'Exploded view by layers' },
    fPasos: { es: 'La obra, paso a paso', en: 'Construction, step by step' }, fModulos: { es: 'Módulos elegidos en la reunión', en: 'Modules chosen in the meeting' },
    paso: { es: 'Paso', en: 'Step' }, de: { es: 'de', en: 'of' }, modulos: { es: 'Módulos', en: 'Modules' }, superficie: { es: 'Superficie', en: 'Area' }, portones: { es: 'Portones de 4 × 5 m', en: '4 × 5 m dock doors' },
    figNota: { es: 'El dibujo es una representación del proyecto y no un plano de obra. Las cantidades salen del cómputo de obra y del brochure.', en: 'The drawing is a representation of the project, not a construction drawing. Quantities come from the bill of quantities and the brochure.' },
    verVideo: { es: 'Ver video', en: 'Watch video' }, fuente: { es: 'Fuente', en: 'Source' }, sinMapa: { es: 'No se pudo cargar el mapa. Las ubicaciones figuran en la lista.', en: 'The map could not be loaded. Locations are listed.' }
  };
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fechaTexto(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!m) return iso || '';
    var meses = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
    return S.lang === 'en' ? meses.en[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : (+m[3]) + ' de ' + meses.es[+m[2] - 1] + ' de ' + m[1];
  }
  var PROY = function (id) { return M.proyecto(id); };
  var enWeb = /^https?:$/.test(location.protocol);
  /* Las URLs del catálogo se validan antes de usarlas (catalogo.js se edita a mano). Enlaces y window.open: https:, mailto:
     o una ruta local sin esquema; marcos (iframe): solo https: de los hosts de MARCOS. Si no pasa, devuelve null y no se
     crea el enlace ni el marco. */
  var MARCOS = ['www.youtube-nocookie.com', 'kuula.co'];
  function urlSegura(u, marco) {
    if (typeof u !== 'string' || !u) return null;
    // sin «:», barra invertida ni espacios no puede llevar esquema; «//» cambiaría de host
    if (!marco && !/[:\\\s]/.test(u) && u.slice(0, 2) !== '//') return u;
    var x; try { x = new URL(u); } catch (e) { return null; }
    if (marco) return x.protocol === 'https:' && MARCOS.indexOf(x.hostname) >= 0 ? u : null;
    return x.protocol === 'https:' || x.protocol === 'mailto:' ? u : null;
  }
  function idYT(id) { return typeof id === 'string' && /^[\w-]{11}$/.test(id) ? id : null; }
  // una ruta de imagen no puede cerrar el url("…"): JSON.stringify escapa comillas y barras, que CSS lee igual
  function fondoCss(src) { return 'url(' + JSON.stringify(String(src)) + ')'; }

  /* ───────── estado de la reunión (se guarda en la sesión del navegador) ───────── */
  function estadoNuevo() {
    return { vista: 'inicio', texto: '', filtros: M.filtrosVacios(), lang: 'es', cliente: '', fecha: hoy(), presenta: [],
      portada: { titulo: null, bajada: null, medio: null }, secciones: { portada: true, nosotros: false, directorio: false, indice: true, mapa: true, cierre: true },
      items: [], sugeridos: [], ambiguedad: null, sinCoincidencias: false, sugerencias: [], sinReconocer: [], lamina: 0, abiertos: {} };
  }
  var S = estadoNuevo();
  function guardar() { try { sessionStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { /* sin almacenamiento: la reunión vive mientras la página esté abierta */ } }
  /* Un guardado puede venir de una versión anterior de la herramienta: se queda solo con lo que hoy existe (proyectos,
     regiones, activos, sectores, objetivo) y se completan los campos que falten. Nunca debe romper el arranque. */
  // ponytail: tope ancho (la figura arranca en 6); el máximo real lo fija figura.js, bajarlo a ese número si se quiere ajustar
  function modulosValidos(m) { return Number.isInteger(m) && m >= 1 && m <= 50; }
  /* JSON.parse deja «__proto__» como clave propia y Object.assign la usaría para cambiar el prototipo: se descartan
     __proto__, constructor y prototype en todos los niveles antes de copiar nada. */
  function sinProto(x) {
    if (Array.isArray(x)) return x.map(sinProto);
    if (!x || typeof x !== 'object') return x;
    var o = {}; Object.keys(x).forEach(function (k) { if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') o[k] = sinProto(x[k]); });
    return o;
  }
  // R.* y el índice de proyectos son objetos planos: «toString» o «constructor» devolverían miembros heredados
  function propia(o, k) { return typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); }
  function proyReal(id) { var p = typeof id === 'string' && PROY(id); return !!p && p.id === id; }
  var MODOS_FIG = ['armado', 'modulos', 'capas', 'explotada'];   // los del selector «Modo de la figura»
  function sanear(v) {
    v = sinProto(v);
    var base = estadoNuevo(), n = Object.assign(estadoNuevo(), v);
    var lista = function (a) { return Array.isArray(a) ? a : []; };
    var textos = function (a) { return lista(a).filter(function (x) { return typeof x === 'string'; }); };
    var objetos = function (a) { return lista(a).filter(function (x) { return x && typeof x === 'object'; }); };
    var vale = {
      activos: function (id) { return propia(R.activos, id); }, regiones: function (id) { return propia(R.regiones, id); },
      sectores: function (id) { return I.sectores.lista.some(function (s) { return s.id === id; }); }, proyectos: proyReal
    };
    var f0 = M.filtrosVacios(), f = v.filtros && typeof v.filtros === 'object' ? v.filtros : {}, ex = f.excluir && typeof f.excluir === 'object' ? f.excluir : {};
    f0.objetivo = typeof f.objetivo === 'string' && propia(R.objetivos, f.objetivo) ? f.objetivo : null;
    ['activos', 'regiones', 'sectores', 'proyectos'].forEach(function (c) {
      f0[c] = lista(f[c]).filter(function (id) { return typeof id === 'string' && vale[c](id); });
      f0.excluir[c] = lista(ex[c]).filter(function (id) { return typeof id === 'string' && vale[c](id); });
    });
    n.filtros = f0;
    n.vista = n.vista === 'edicion' || n.vista === 'presentacion' ? n.vista : 'inicio';
    n.lang = n.lang === 'en' ? 'en' : 'es';
    ['texto', 'cliente', 'fecha'].forEach(function (c) { if (typeof n[c] !== 'string') n[c] = base[c]; });
    n.presenta = textos(n.presenta); n.sinReconocer = textos(n.sinReconocer); n.sugerencias = objetos(n.sugerencias);
    n.sugeridos = objetos(n.sugeridos).filter(function (x) { return proyReal(x.id); }).map(function (x) { x.razones = lista(x.razones); x.avisos = lista(x.avisos); return x; });
    // portada, secciones y abiertos: solo las claves que existen y con su tipo
    var po = n.portada && typeof n.portada === 'object' ? n.portada : {}, se = n.secciones && typeof n.secciones === 'object' ? n.secciones : {}, ab = n.abiertos && typeof n.abiertos === 'object' ? n.abiertos : {};
    n.portada = base.portada; Object.keys(base.portada).forEach(function (k) { if (typeof po[k] === 'string') n.portada[k] = po[k]; });
    n.secciones = base.secciones; Object.keys(base.secciones).forEach(function (k) { if (typeof se[k] === 'boolean') n.secciones[k] = se[k]; });
    n.abiertos = {}; Object.keys(ab).forEach(function (k) { if (ab[k] === true) n.abiertos[k] = true; });
    n.ambiguedad = n.ambiguedad && typeof n.ambiguedad === 'object' && Array.isArray(n.ambiguedad.opciones) ? n.ambiguedad : null;
    if (n.ambiguedad) n.ambiguedad.opciones = n.ambiguedad.opciones.filter(function (o) { return propia(R.objetivos, o); });
    n.sinCoincidencias = n.sinCoincidencias === true;
    n.lamina = typeof n.lamina === 'number' && isFinite(n.lamina) && n.lamina >= 0 ? Math.floor(n.lamina) : 0;
    S = n;                                                   // opDefecto mira el objetivo de S
    n.items = objetos(v.items).filter(function (it) { return proyReal(it.id); }).map(function (it) {
      if (typeof it.rol !== 'string') it.rol = 'propuesta';
      if (typeof it.fuente !== 'string') it.fuente = '';
      // op: solo las opciones que existen, con el tipo de su valor por defecto (figModo: uno de MODOS_FIG o null)
      var d = opDefecto(it.rol), o = it.op && typeof it.op === 'object' ? it.op : {};
      Object.keys(d).forEach(function (k) { if (k === 'figModo' ? MODOS_FIG.indexOf(o[k]) >= 0 : typeof o[k] === typeof d[k]) d[k] = o[k]; });
      var mo = d.matsOff && typeof d.matsOff === 'object' && !Array.isArray(d.matsOff) ? d.matsOff : {};
      d.matsOff = {}; Object.keys(mo).forEach(function (k) { if (typeof mo[k] === 'boolean') d.matsOff[k] = mo[k]; });
      it.op = d;
      if (!it.fig || typeof it.fig !== 'object' || Array.isArray(it.fig)) it.fig = null;
      else {
        // fig: figura.js guarda más campos; acá solo se valida el tipo de los que usa esta vista y se descarta el que no cumpla
        var fg = it.fig;
        if (typeof fg.modo !== 'string') delete fg.modo;
        ['fin', 'explotada'].forEach(function (k) { if (k in fg && typeof fg[k] !== 'boolean' && typeof fg[k] !== 'number') delete fg[k]; });
        if ('modulos' in fg && !modulosValidos(fg.modulos)) delete fg.modulos;
        ['paso', 'vista'].forEach(function (k) { if (k in fg && !(typeof fg[k] === 'number' && isFinite(fg[k]))) delete fg[k]; });
        if ('capasOff' in fg) fg.capasOff = lista(fg.capasOff).filter(function (x) { return typeof x === 'string' || typeof x === 'number'; });
        fg.reproduciendo = false;   // al volver a una lámina la obra no arranca sola
      }
      it.razones = lista(it.razones); it.avisos = lista(it.avisos);
      return it;
    });
    return n;
  }
  function cargar() {
    try { var v = JSON.parse(sessionStorage.getItem(CLAVE) || 'null'); if (v && typeof v === 'object' && Array.isArray(v.items)) S = sanear(v); } catch (e) { S = estadoNuevo(); }
  }
  function opDefecto(rol) {
    var o = S.filtros.objetivo;
    return { datos: true, etapas: true, avisos: true, video: true, galeria: 'destacada', planos: true, recorrido: true, figura: true, figModo: null,
      materiales: true, matsOff: {}, acompanan: true, inquilinos: o === 'alojar' || o === 'invertir', sedes: rol !== 'complemento' };
  }
  function itemDe(x) { return { id: x.id, rol: x.rol, razones: x.razones, avisos: x.avisos, fuente: x.fuente, op: opDefecto(x.rol), fig: null }; }

  /* aplica un objetivo: reemplaza la propuesta completa (portada, fichas, mapa, medios y botones) */
  function proponerDesdeFiltros(mantenerTexto) {
    var r = M.proponer(S.filtros);
    S.items = r.items.filter(function (x) { return x.incluido; }).map(itemDe);
    S.sugeridos = r.items.filter(function (x) { return !x.incluido; });
    S.ambiguedad = r.ambiguedad || (mantenerTexto ? S.ambiguedad : null);
    S.sinCoincidencias = r.sinCoincidencias; S.sugerencias = r.sugerencias;
    S.portada = { titulo: null, bajada: null, medio: null };
    var o = S.filtros.objetivo;
    S.secciones.nosotros = o === 'invertir';
    S.abiertos = {}; S.lamina = 0;
  }
  /* nueva: viene de la pantalla de inicio. La reunión anterior no pasa a la nueva (cliente, fecha, presenta); solo el idioma.
     Hasta acá S no se toca, así «Volver a la reunión en curso» sigue andando después de «Nueva reunión». */
  function aplicarObjetivo(texto, nueva) {
    if (nueva) { var lang = S.lang; S = estadoNuevo(); S.lang = lang; }
    var l = M.interpretar(texto);
    S.texto = l.texto; S.filtros = l.filtros; S.sinReconocer = l.sinReconocer;
    if (l.idioma === 'en') S.lang = 'en';
    S.ambiguedad = l.ambiguedad;
    proponerDesdeFiltros(true);
    if (l.ambiguedad) S.ambiguedad = l.ambiguedad;
    S.vista = 'edicion'; guardar(); pintar();
  }
  function idsActivos() { return S.items.map(function (it) { return it.id; }); }
  function tituloPortada() { return S.portada.titulo != null && S.portada.titulo !== '' ? S.portada.titulo : M.tituloDe(S.filtros, idsActivos(), S.lang); }
  function bajadaPortada() { return S.portada.bajada != null ? S.portada.bajada : M.bajadaDe(idsActivos(), S.lang); }
  function mediosPortada() {
    var out = [];
    S.items.forEach(function (it) { var p = PROY(it.id);
      (p.videos || []).forEach(function (v) { if (v.poster) out.push({ src: v.poster, video: v.id }); });
      (p.galeria || []).filter(function (g) { return !g.tipo; }).slice(0, 3).forEach(function (g) { out.push({ src: g.src }); }); });
    out.push({ src: I.portada.poster });
    var visto = {}; return out.filter(function (m) { if (visto[m.src]) return false; visto[m.src] = 1; return true; });
  }
  function medioPortada() { var ms = mediosPortada(); var e = ms.filter(function (m) { return m.src === S.portada.medio; })[0]; return e || ms[0]; }

  /* ───────── ampliación de imágenes y video ───────── */
  var luz = null;
  function cerrarLuz() { if (luz) { luz.remove(); luz = null; } }
  function abrirFotos(lista, i) {
    cerrarLuz(); var k = i || 0;
    var img = h('img', { alt: '' }), ct = h('div', { class: 'ct' });
    function ir(d) { k = (k + d + lista.length) % lista.length; img.src = lista[k].src; img.alt = lista[k].alt || ''; ct.textContent = (k + 1) + ' / ' + lista.length; }
    luz = h('div', { id: 'luz', role: 'dialog', 'aria-modal': 'true', onclick: function (e) { if (e.target === luz) cerrarLuz(); } },
      img, ct, h('button', { class: 'x', 'aria-label': 'Cerrar', onclick: cerrarLuz }, ico('x')),
      lista.length > 1 ? [h('button', { class: 'fl a', 'aria-label': 'Anterior', onclick: function () { ir(-1); } }, ico('ant')), h('button', { class: 'fl s', 'aria-label': 'Siguiente', onclick: function () { ir(1); } }, ico('sig'))] : null);
    luz._ir = ir; document.body.appendChild(luz); ir(0);
  }
  function urlYT(id) { return idYT(id) ? 'https://www.youtube.com/watch?v=' + id : null; }
  function marcoYT(id) {
    var src = idYT(id) && urlSegura('https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1', true);
    return src ? h('iframe', { src: src, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin', title: 'Video' }) : null;
  }
  function abrirVideo(id) {
    if (!urlYT(id)) return;
    if (!enWeb) { window.open(urlYT(id), '_blank', 'noopener'); return; }      // abierto como archivo, YouTube no permite incrustar
    cerrarLuz();
    luz = h('div', { id: 'luz', role: 'dialog', 'aria-modal': 'true', onclick: function (e) { if (e.target === luz) cerrarLuz(); } }, marcoYT(id),
      h('div', { class: 'ct' }, h('a', { href: urlYT(id), target: '_blank', rel: 'noopener', text: t(TX.abrirYT) + ' ↗' })),
      h('button', { class: 'x', 'aria-label': 'Cerrar', onclick: cerrarLuz }, ico('x')));
    document.body.appendChild(luz);
  }

  /* ───────── LÁMINAS ───────── */
  function listaLaminas(pdf) {
    var out = [], sec = S.secciones;
    if (sec.portada) out.push({ tipo: 'portada', grupo: 'ZLT', nombre: 'Portada' });
    if (sec.nosotros) out.push({ tipo: 'nosotros', grupo: 'ZLT', nombre: t(I.nosotros.antetitulo) });
    if (sec.directorio) out.push({ tipo: 'directorio', grupo: 'ZLT', nombre: t(I.directorio.antetitulo) });
    if (sec.indice && S.items.length > 1) out.push({ tipo: 'indice', grupo: 'ZLT', nombre: 'Proyectos' });
    if (sec.mapa && S.items.length) out.push({ tipo: 'mapa', grupo: 'ZLT', nombre: t(I.presencia.antetitulo) });
    S.items.forEach(function (it, k) {
      var p = PROY(it.id), op = it.op, g = p.nombre;
      out.push({ tipo: 'ficha', it: it, p: p, k: k, grupo: g, nombre: 'Ficha' });
      if (op.figura && F && F.disponible(p.id)) {
        if (pdf) {
          out.push({ tipo: 'fig-fin', it: it, p: p, grupo: g, nombre: t(TX.fTerminada) }, { tipo: 'fig-exp', it: it, p: p, grupo: g, nombre: t(TX.fExplotada) }, { tipo: 'fig-tira', it: it, p: p, grupo: g, nombre: t(TX.fPasos) });
          if (modoFigura(it) === 'modulos' || (it.fig && it.fig.modo === 'modulos')) out.push({ tipo: 'fig-mod', it: it, p: p, grupo: g, nombre: t(TX.fModulos) });
        } else out.push({ tipo: 'figura', it: it, p: p, grupo: g, nombre: t(TX.figura) });
      }
      if (!p.sedes) {
        var fotos = p.galeria.filter(function (x) { return !x.tipo; }), planos = p.galeria.filter(function (x) { return x.tipo; });
        if (op.galeria !== 'no' && fotos.length > 1) {
          var paginas = op.galeria === 'completa' ? Math.ceil(fotos.length / 5) : 1;
          for (var n = 0; n < paginas; n++) out.push({ tipo: 'galeria', it: it, p: p, fotos: fotos.slice(n * 5, n * 5 + 5), todas: fotos, desde: n * 5, grupo: g, nombre: t(TX.galeria) + (paginas > 1 ? ' ' + (n + 1) : '') });
        }
        if (op.planos && planos.length) out.push({ tipo: 'planos', it: it, p: p, fotos: planos, grupo: g, nombre: t(TX.planos) });
      }
      if (op.recorrido && p.recorrido) out.push({ tipo: 'recorrido', it: it, p: p, grupo: g, nombre: t(TX.recorrido) });
      if (op.sedes && p.sedes) p.sedes.forEach(function (s) { if (s.galeria.length) out.push({ tipo: 'sede', it: it, p: p, sede: s, grupo: g, nombre: s.nombre }); });
      if (op.inquilinos && p.inquilinos) out.push({ tipo: 'inquilinos', it: it, p: p, grupo: g, nombre: t(p.inquilinos.titulo) });
    });
    if (sec.cierre) out.push({ tipo: 'cierre', grupo: 'ZLT', nombre: t(I.contacto.antetitulo) });
    return out;
  }
  /* Solo algunas figuras tienen selector de módulos (hoy, Nodo Flex). Si el objetivo pide «módulos» y la figura no los tiene,
     se abre terminada y por capas, que es donde se ven el corte y los datos técnicos. */
  function tieneModulos(it) {
    var F = window.ZLTFigura, d = window.ZLT_FIGURAS && window.ZLT_FIGURAS[it.id];
    return d ? !!d.modulos : !!(F && F.conModulos && F.conModulos.indexOf(it.id) >= 0);
  }
  function modoFigura(it) {
    var m = it.op.figModo || M.modoFigura(S.filtros.objetivo);
    return m === 'modulos' && !tieneModulos(it) ? 'capas' : m;
  }
  function estadoFigura(it) {
    if (it.fig) return it.fig;
    var m = modoFigura(it);
    if (m === 'modulos') return { modo: 'modulos', fin: true, modulos: 6 };
    if (m === 'capas') return { modo: 'capas', fin: true };
    if (m === 'explotada') return { modo: 'explotada', fin: true, explotada: true };
    return { modo: 'armado', paso: -1 };
  }

  function lam(tipo, tema, hijos, pie) {
    var n = h('section', { class: 'lam lam-' + tipo + (tema ? ' t-' + tema : '') }, h('div', { class: 'lam-in' }, hijos));
    if (pie !== false) n.appendChild(h('div', { class: 'pie' }, h('img', { src: I.marca.logo, alt: 'ZLT' }), h('span', { class: 'pg' })));
    return n;
  }
  function etiquetaEstado(p) { return h('span', { class: 'tag tag-' + p.estado.clase, text: t(p.estado) }); }
  function fotoBtn(lista, i, extra) {
    return h('button', { type: 'button', 'aria-label': 'Ampliar imagen', onclick: function () { abrirFotos(lista, i); } }, h('img', { src: lista[i].src, alt: lista[i].alt || '', loading: 'lazy' }), extra);
  }
  function mosaico(fotos, todas, desde, plano) {
    var n = Math.min(fotos.length, 5);
    return h('div', { class: 'mos n' + n + (plano ? ' plano' : '') }, fotos.slice(0, 5).map(function (f, i) {
      return fotoBtn(todas || fotos, (desde || 0) + i, plano && f.alt ? h('span', { class: 'eti', text: f.alt.replace(/^[^,]+,\s*/, '') }) : null); }));
  }
  function cabCorta(p, titulo, derecha) {
    return h('div', { class: 'scab' }, h('div', { class: 't' }, h('b', { text: p.nombre }), h('span', { text: titulo })), h('div', { class: 'd' }, derecha));
  }
  function botonMaterial(x) {
    var m = x.material, url = urlSegura(typeof m.url === 'string' ? m.url : (m.url[S.lang] || m.url.es));
    if (!url) return null;
    return h('a', { class: 'btn ' + (x.destacado ? 'btn-primary' : 'btn-ghost'), href: url, target: '_blank', rel: 'noopener' },
      ico(m.tipo === 'brochure' ? 'bajar' : m.tipo === 'video' ? 'play' : 'doc'), h('span', { text: t(m.etiqueta) }));
  }

  var CONSTRUIR = {
    portada: function () {
      var m = medioPortada(), tit = tituloPortada();
      var logos = S.items.slice(0, 6).map(function (it) { var p = PROY(it.id); return p.logo ? h('img', { src: p.logo, alt: p.nombre }) : h('span', { text: p.nombre }); });
      var meta = [];
      if (S.cliente) meta.push(h('div', {}, h('small', { text: t(TX.para) }), S.cliente));
      if (S.fecha) meta.push(h('div', {}, h('small', { text: t(TX.fecha) }), fechaTexto(S.fecha)));
      if (S.presenta.length) meta.push(h('div', {}, h('small', { text: t(TX.presenta) }), S.presenta.join(' · ')));
      var n = lam('portada', 'dark', [
        h('div', { class: 'sup' }, h('img', { src: I.marca.logo, alt: 'ZLT' }), h('span', { text: I.marca.lema })),
        h('div', { class: 'medio' }, h('div', { class: 'eyebrow', text: t(I.portada.antetitulo) }), h('h1', { class: tit.length > 34 ? 'largo' : '', text: tit }), h('p', { class: 'baj', text: bajadaPortada() })),
        h('div', { class: 'inf' }, h('div', { class: 'meta' }, meta), h('div', { class: 'logos' }, logos))
      ], false);
      n.insertBefore(h('div', { class: 'fondo', style: 'background-image:' + fondoCss(m.src) }), n.firstChild);
      if (m.video) n.appendChild(h('button', { class: 'play verv solo-pantalla', type: 'button', 'aria-label': t(TX.verVideo), onclick: function () { abrirVideo(m.video); } }, ico('play')));
      return n;
    },
    nosotros: function () {
      return lam('nosotros', '', h('div', { class: 'dos' },
        h('div', {}, h('div', { class: 'eyebrow', text: t(I.nosotros.antetitulo) }), h('h2', { text: t(I.nosotros.titulo) }), h('div', { style: 'height:calc(var(--u)*20)' }),
          I.nosotros.parrafos.map(function (x) { return h('p', { class: 'prose', text: t(x) }); }),
          h('div', { class: 'p-cta', style: 'margin-top:calc(var(--u)*20)' }, I.portada.materiales.map(function (m, i) { return botonMaterial({ material: m, destacado: i === 0 }); }))),
        h('div', { class: 'metrics' }, I.equipo.metricas.map(function (x) { return h('div', { class: 'metric' }, h('div', { class: 'mnum', text: x.valor }), h('div', { class: 'mlab', text: t(x.etiqueta) })); }))));
    },
    directorio: function () {
      return lam('directorio', '', [h('div', { class: 'eyebrow', text: t(I.directorio.antetitulo) }), h('h2', { style: 'margin-top:calc(var(--u)*14)', text: t(I.directorio.titulo) }),
        h('div', { class: 'dgrid' }, I.directorio.personas.map(function (d) { return h('a', { class: 'dcard', href: urlSegura(d.linkedin), target: '_blank', rel: 'noopener' }, h('div', { class: 'ph' }, h('img', { src: d.foto, alt: d.nombre })), h('div', { class: 'dn', text: d.nombre })); }))]);
    },
    /* Índice como lista de obra, no como tarjetas: una fila por proyecto con su foto, que se reparten todo el alto de la
       lámina (con 2 o con 14 queda llena y pareja). Hasta 4 van en una columna; más, en dos (con 5 o 6 en una sola
       columna el peso quedaba a la izquierda: lo marcó revisar_laminas.mjs). 20/11, pedido de Manuel. */
    indice: function (L, ctx) {
      var n = S.items.length, dos = n > 4, filas = dos ? Math.ceil(n / 2) : n;
      var dens = dos ? (filas <= 3 ? 'b' : 'c') : (filas <= 3 ? 'a' : 'b');
      return lam('indice', 'dark', [
        h('div', { class: 'icab' }, h('h2', { text: t(TX.proyectos) }), h('span', { class: 'icant', text: n + ' ' + (S.lang === 'en' ? 'projects' : 'proyectos') })),
        h('ol', { class: 'indice d-' + dens + (dos ? ' cols2' : ''), style: '--filas:' + filas }, S.items.map(function (it, i) {
          var p = PROY(it.id), rol = it.rol === 'antecedente' ? t(TX.antecedente) : it.rol === 'complemento' ? t(TX.complemento) : '';
          var foto = p.galeria.filter(function (x) { return !x.tipo; })[0] || (p.sedes || []).reduce(function (a, s) { return a || s.galeria[0]; }, null);
          var dato = [t(p.sectorEtiqueta), p.ubicacion ? t(p.ubicacion) : null].filter(Boolean).join(' · ');
          return h('li', {}, h(ctx.ir ? 'button' : 'div', { class: 'ifila', type: ctx.ir ? 'button' : null, onclick: ctx.ir ? function () { ctx.ir('ficha', it.id); } : null },
            h('span', { class: 'inum', text: ('0' + (i + 1)).slice(-2) }),
            foto ? h('span', { class: 'ifoto' }, h('img', { src: foto.src, alt: '' })) : h('span', { class: 'ifoto vacia' }),
            h('span', { class: 'itxt' }, h('span', { class: 'inom', text: p.nombre }), h('span', { class: 'idato', text: dato })),
            h('span', { class: 'iest e-' + p.estado.clase }, t(p.estado), rol ? h('small', { text: rol }) : null)));
        }))]);
    },
    mapa: function () {
      var puntos = []; S.items.forEach(function (it) { PROY(it.id).puntos.forEach(function (q) { puntos.push(q); }); });
      var caja = h('div', { class: 'zltmap' });
      var n = lam('mapa', 'dark', h('div', { class: 'mapag' },
        h('div', {}, h('div', { class: 'eyebrow', text: t(I.presencia.antetitulo) }), h('h2', { text: t(I.presencia.titulo) }),
          h('ul', { class: 'ubis' + (S.items.length > 8 ? ' muchos' : '') }, S.items.map(function (it) { var p = PROY(it.id); return h('li', {}, h('div', {}, p.nombre, h('small', { text: p.ubicacion ? t(p.ubicacion) : (p.sedes || []).map(function (s) { return s.nombre; }).join(' · ') }))); }))),
        caja));
      n._montar = function () { return montarMapa(caja, puntos); };
      return n;
    },
    ficha: function (L) {
      var p = L.p, it = L.it, op = it.op, obj = S.filtros.objetivo;
      var rol = it.rol === 'antecedente' ? t(TX.antecedente) : it.rol === 'complemento' ? t(TX.complemento) : '';
      var datos = op.datos ? M.datosPara(p, obj) : [];
      var mats = op.materiales ? M.materialesPara(p, obj).filter(function (x) { return !op.matsOff[t2(x.material.etiqueta)]; }) : [];
      var fotos = p.galeria.filter(function (x) { return !x.tipo; });
      var v = op.video && p.videos[0] ? p.videos[0] : null;
      var medio;
      if (v) {
        var caja = h('div', { class: 'medio-v' }, h('img', { src: v.poster || (fotos[0] || {}).src, alt: '' }), h('div', { class: 'velo' }));
        caja.appendChild(h('button', { class: 'play solo-pantalla', type: 'button', 'aria-label': t(TX.verVideo), onclick: function () {
          if (!enWeb) { if (urlSegura(v.url)) window.open(v.url, '_blank', 'noopener'); return; }
          var mv = marcoYT(v.id); if (mv) { caja.textContent = ''; caja.appendChild(mv); } } }, ico('play')));
        medio = [caja, h('div', { class: 'cap' }, h('span', { text: t(v.titulo) }), urlSegura(v.url) ? h('a', { href: v.url, target: '_blank', rel: 'noopener', text: t(TX.abrirYT) + ' ↗' }) : null)];
      } else if (fotos.length) medio = h('div', { class: 'medio-v' }, fotoBtn(fotos, 0));
      var tira = op.galeria !== 'no' && fotos.length > 3 ? h('div', { class: 'tira' }, [1, 2, 3].map(function (i) { return fotoBtn(fotos, i); })) : null;
      var cred = op.acompanan && p.acompanan.length ? h('div', { class: 'cred' }, h('span', { class: 'lab', text: t(I.creditos.desarrolla) }), h('img', { class: 'zlt', src: I.marca.logo, alt: 'ZLT' }),
        h('span', { class: 'sep' }), h('span', { class: 'lab', text: t(I.creditos.acompanan) }), h('div', { class: 'lgs' }, p.acompanan.map(function (a) { return h('img', { src: a.logo, alt: a.nombre }); }))) : null;
      return lam('ficha', L.k % 2 ? 'soft' : '', [
        h('div', { class: 'fcab' },
          h('div', { class: 'izq' }, h('div', { class: 'fr' }, h('div', { class: 'eyebrow', text: t(p.sectorEtiqueta) }), etiquetaEstado(p), rol ? h('span', { class: 'tag tag-rol', text: rol }) : null),
            p.logo ? h('h2', { class: 'sr', text: p.nombre }) : h('h2', { class: 'pname', text: p.nombre }), p.ubicacion ? h('div', { class: 'place', text: t(p.ubicacion) }) : null),
          p.logo ? h('img', { class: 'plogo', src: p.logo, alt: p.nombre }) : null),
        h('div', { class: 'fcuerpo' + (medio ? '' : ' solo') },
          h('div', { class: 'fizq' },
            p.descripcion.map(function (x) { return h('p', { class: 'prose', text: t(x) }); }),
            datos.length ? h('div', { class: 'facts' + (datos.length > 4 ? ' muchos' : '') }, datos.map(function (d) {
              return h('div', { class: 'fact' }, h('div', { class: 'fnum', text: t(d.valor) }), h('div', { class: 'flab' }, t(d.etiqueta), d.fuente && d.fuente !== 'Ficha web' ? h('i', { text: d.fuente }) : null)); })) : null,
            op.etapas ? p.etapas.map(function (e) { return h('div', { class: 'stages' }, h('div', { class: 'stages-label', text: t(e.titulo) }), h('div', { class: 'stages-list' }, e.items.map(function (x) { return h('span', { class: 'stage-chip', text: t(x) }); }))); }) : null,
            op.avisos && it.avisos && it.avisos.length ? h('div', { class: 'avisos' }, it.avisos.map(function (a) { return h('span', { class: 'aviso', text: t(a) }); })) : null,
            mats.length ? h('div', { class: 'p-cta' }, mats.map(botonMaterial)) : null),
          medio ? h('div', { class: 'fder' }, medio, tira) : null),
        cred]);
    },
    galeria: function (L) {
      return lam('galeria', '', [cabCorta(L.p, t(TX.galeria), h('span', { class: 'ctr', text: (L.desde + 1) + '–' + (L.desde + L.fotos.length) + ' / ' + L.todas.length })), mosaico(L.fotos, L.todas, L.desde)]);
    },
    planos: function (L) { return lam('planos', '', [cabCorta(L.p, t(TX.planos)), mosaico(L.fotos, L.fotos, 0, true)]); },
    recorrido: function (L) {
      var r = L.p.recorrido, caja = h('div', { class: 'recbox' }, h('img', { src: r.poster, alt: '' }));
      if (urlSegura(r.url, true)) caja.appendChild(h('button', { class: 'ini-r solo-pantalla', type: 'button', onclick: function () { caja.textContent = ''; caja.appendChild(h('iframe', { src: r.url, allow: 'fullscreen; xr-spatial-tracking; gyroscope; accelerometer', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin', title: t(r.titulo) })); } }, ico('r360'), h('span', { text: t(TX.iniciarRec) })));
      return lam('recorrido', '', [cabCorta(L.p, t(TX.recorrido), urlSegura(r.url) ? h('a', { class: 'btn btn-ghost', href: r.url, target: '_blank', rel: 'noopener' }, ico('fuera'), h('span', { text: t(TX.abrirRec) })) : null), caja]);
    },
    sede: function (L) {
      var s = L.sede, p = L.p, v = s.video ? p.videos.filter(function (x) { return x.id === s.video; })[0] : null;
      var der = h('div', { class: 'd' }, s.estado ? h('span', { class: 'tag tag-' + (/ejec|constr/i.test(s.estado.es) ? 'adv' : 'done'), text: t(s.estado) }) : null,
        v && urlSegura(v.url) ? h('a', { class: 'btn btn-ghost', href: v.url, target: '_blank', rel: 'noopener', onclick: function (e) { if (enWeb) { e.preventDefault(); abrirVideo(v.id); } } }, ico('play'), h('span', { text: t(v.titulo) })) : null);
      return lam('sede', '', [h('div', { class: 'scab' }, h('div', { class: 't' }, h('b', { text: p.nombre + ' · ' + s.nombre }), s.ubicacion ? h('span', { text: s.ubicacion }) : null), der), mosaico(s.galeria.slice(0, 5), s.galeria, 0)]);
    },
    inquilinos: function (L) {
      return lam('inquilinos', 'soft', [cabCorta(L.p, t(L.p.inquilinos.titulo)), h('div', { class: 'logosg' }, L.p.inquilinos.logos.map(function (src) { return h('div', { class: 'lcard' }, h('img', { src: src, alt: '' })); }))]);
    },
    cierre: function () {
      return lam('cierre', 'dark', [h('div', { class: 'cierre' },
        h('div', {}, h('img', { class: 'zl', src: I.marca.logo, alt: 'ZLT' }), h('div', { class: 'lema', text: I.marca.lema }), h('h2', { text: t(I.contacto.titulo) }),
          S.presenta.length ? h('p', { class: 'prose', style: 'margin-top:calc(var(--u)*16)', text: t(TX.presenta) + ': ' + S.presenta.join(' · ') }) : null),
        h('div', { class: 'clist' }, I.contacto.medios.map(function (m) { return h('a', { class: 'citem', href: urlSegura(m.url), target: '_blank', rel: 'noopener' }, h('small', { text: m.detalle }), h('b', { text: m.texto })); }))),
        h('p', { class: 'legal', text: t(I.legal) + ' ' + I.marca.copy })], false);
    },
    /* figura: en la vista previa y el PDF va congelada en vector; en la presentación es interactiva */
    figura: function (L, ctx) {
      var caja = h('div', { class: 'figbox' });
      var mf = estadoFigura(L.it).modo, tf = mf === 'modulos' ? t(TX.modulos) : mf === 'armado' ? t(TX.figura) : t(TX.fExplotada).replace(/^Vista explotada por /, '').replace(/^Exploded view by /, '');
      var n = lam('figura', '', [cabCorta(L.p, tf.charAt(0).toUpperCase() + tf.slice(1)), caja]);
      n._montar = function () {
        return F.cargar(L.p.id).then(function (datos) {
          if (ctx.vivo) {
            // si ya se pasó a otra lámina mientras cargaba, no se monta: quedaría una figura invisible que se come las flechas
            if (!caja.isConnected) return;
            ctx.figura = F.montar(caja, datos, { estado: estadoFigura(L.it), alCambiar: function (e) { e.reproduciendo = false; L.it.fig = e; guardar(); } });
            return;
          }
          // vista previa y PDF: imagen fija, con la vista girada que haya quedado elegida
          return datosVista(datos, L.it).then(function (dv) { caja.appendChild(F.congelar(dv, estadoCongelado(estadoFigura(L.it)), { redondear: true })); });
        }).catch(function () { caja.textContent = ''; });
      };
      return n;
    },
    'fig-fin': function (L) { return figFija(L, t(TX.fTerminada), function (d) { var e = estadoFigura(L.it); return { fin: true, capasOff: e.capasOff || [] }; }, function (d) {
      return (d.fichaTecnica || []).map(function (f) { return h('li', {}, h('b', { text: f[0] }), h('span', { class: 'v', text: f[1] }), f[2] ? h('span', { text: f[2] }) : null); }); }); },
    'fig-exp': function (L) { return figFija(L, t(TX.fExplotada), function () { return { fin: true, explotada: true }; }, function (d) {
      return (d.capas || []).map(function (c) { return h('li', {}, h('b', { text: c.nombre }), h('span', { text: c.dato })); }); }); },
    'fig-mod': function (L) {
      var nm = (L.it.fig && L.it.fig.modulos) || 6;
      return figFija(L, t(TX.fModulos), function () { return { fin: true, modulos: nm }; }, function (d) {
        var m2 = (d.modulos && d.modulos.m2) || 600;
        return [h('li', {}, h('b', { text: t(TX.modulos) }), h('span', { class: 'v', text: String(nm) })), h('li', {}, h('b', { text: t(TX.superficie) }), h('span', { class: 'v', text: (nm * m2).toLocaleString('es-AR') + ' m²' })),
          h('li', {}, h('b', { text: t(TX.portones) }), h('span', { class: 'v', text: String(nm) })), d.modulos && d.modulos.nota ? h('li', {}, h('span', { text: d.modulos.nota })) : null,
          h('li', {}, h('span', { class: 'aviso', text: S.lang === 'en' ? 'Availability on request' : 'Disponibilidad a consultar' }))]; });
    },
    'fig-tira': function (L) {
      var grilla = h('div', { class: 'figtira' });
      var n = lam('figura', '', [cabCorta(L.p, t(TX.fPasos)), grilla, h('p', { class: 'fignota', text: t(TX.figNota) })]);
      n._montar = function () {
        return F.cargar(L.p.id).then(function (d0) { return datosVista(d0, L.it); }).then(function (d) {
          // Cuántos pasos entran en la tira del PDF. `TIRA` del modelo es una selección curada de 8 que cubre toda la
          // obra (Álamos: 2, 5, 10, 14, 17, 22, 27, 31 de 32), así que NO se recorta con slice: eso dejaría solo los
          // primeros y el PDF no llegaría a mostrar la obra terminada. Se toman TIRA_PASOS repartidos parejo entre los
          // que haya, siempre con el primero y el último. La tira es el 45 % del peso del PDF: ver la bitácora del 19/11.
          var TIRA_PASOS = 6;
          var tira = d.tira || [], n = Math.min(TIRA_PASOS, tira.length);
          var elegidos = n <= 1 ? tira.slice(0, n) : Array.apply(null, Array(n)).map(function (_, j) { return tira[Math.round(j * (tira.length - 1) / (n - 1))]; });
          elegidos.forEach(function (i) {
            var caja = h('div', { class: 'figbox' }); caja.appendChild(F.congelar(d, { paso: i }, { halo: false, redondear: true }));
            grilla.appendChild(h('div', { class: 'ps' }, caja, h('i', { text: t(TX.paso) + ' ' + (i + 1) + ' ' + t(TX.de) + ' ' + d.pasos.length }), h('b', { text: d.pasos[i].nombre }), h('span', { text: d.pasos[i].dato })));
          });
        }).catch(function () {});
      };
      return n;
    }
  };
  function t2(o) { return o.es || o; }
  /* los datos de la figura con la vista girada que quedó elegida en la presentación (si la figura tiene vistas) */
  function datosVista(datos, it) { var v = it && it.fig ? it.fig.vista : 0; return F.datosDeVista && v > 0 ? F.datosDeVista(datos, v) : Promise.resolve(datos); }
  function estadoCongelado(e) {
    if (e.modo === 'modulos') return { fin: true, modulos: e.modulos || 6 };
    if (e.modo === 'explotada' || e.explotada) return { fin: true, explotada: true, capasOff: e.capasOff || [] };
    if (e.modo === 'capas' || e.fin) return { fin: true, capasOff: e.capasOff || [] };
    return { fin: true };
  }
  function figFija(L, titulo, estadoFn, listaFn) {
    var caja = h('div', { class: 'figbox' }), lista = h('ul', { class: 'figlista' });
    var n = lam('figura', '', [cabCorta(L.p, titulo), h('div', { class: 'figdos' }, caja, lista), h('p', { class: 'fignota', text: t(TX.figNota) })]);
    n._montar = function () { return F.cargar(L.p.id).then(function (d0) { return datosVista(d0, L.it); }).then(function (d) { caja.appendChild(F.congelar(d, estadoFn(d), { redondear: true })); agregar(lista, listaFn(d)); }).catch(function () {}); };
    return n;
  }
  function construir(L, ctx) { var n = CONSTRUIR[L.tipo](L, ctx || {}); n._tipo = L.tipo; return n; }

  /* mapa: misma librería, mosaicos y pines que la web. Muestra solo las fichas elegidas. */
  function montarMapa(caja, puntos) {
    if (typeof L === 'undefined' || !puntos.length) { caja.appendChild(h('div', { class: 'map-fallback', text: t(TX.sinMapa) })); return Promise.resolve(); }
    var map = L.map(caja, { scrollWheelZoom: false, attributionControl: true, minZoom: 2, zoomSnap: 0.25, zoomControl: true });
    map.attributionControl.setPrefix('');
    var capa = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, className: 'zmap-tiles', attribution: '&copy; OpenStreetMap' }).addTo(map);
    var marcas = puntos.map(function (q) {
      var mk = L.marker([q.lat, q.lng], { icon: L.divIcon({ className: 'zpin', html: '<span></span>', iconSize: [18, 18], iconAnchor: [9, 9] }) });
      mk._zltNombre = q.nombre; return mk.addTo(map);
    });
    /* Etiquetas que no se pisan (lo marcaba revisar_laminas.mjs en todas las presentaciones: Álamos de Añelo y Álamos Club,
       Nodo y Nodo Flex caen casi en el mismo punto). Los puntos a menos de 40 px van con UNA etiqueta de varios renglones;
       después cada etiqueta prueba abajo, arriba, derecha e izquierda hasta no chocar con las ya puestas. Se rehace en
       cada encuadre porque depende del zoom. */
    function etiquetar() {
      marcas.forEach(function (mk) { mk.unbindTooltip(); });
      var grupos = [];
      marcas.forEach(function (mk) {
        var p = map.latLngToContainerPoint(mk.getLatLng()), g = grupos.filter(function (x) { return x.p.distanceTo(p) < 40; })[0];
        if (g) { if (g.nombres.indexOf(mk._zltNombre) < 0) g.nombres.push(mk._zltNombre); } else grupos.push({ mk: mk, p: p, nombres: [mk._zltNombre] });
      });
      var C = caja.getBoundingClientRect(), dirs = [['bottom', [0, 8]], ['top', [0, -8]], ['right', [10, 0]], ['left', [-10, 0]]];
      var cruza = function (r, o) { return r.left < o.right && o.left < r.right && r.top < o.bottom && o.top < r.bottom; };
      var sale = function (r) { return r.left < C.left || r.top < C.top || r.right > C.right || r.bottom > C.bottom; };
      // los botones de zoom ocupan su lugar: ninguna etiqueta va debajo
      var fijos = [].slice.call(caja.querySelectorAll('.leaflet-control')).map(function (e) { return e.getBoundingClientRect(); });
      function poner(g, d) {
        // más de 3 nombres en un punto tapan el mapa: van los 2 primeros y «y N más» (la lista de la izquierda los nombra a todos)
        var ns = g.nombres.length > 3 ? g.nombres.slice(0, 2).concat((S.lang === 'en' ? 'and ' : 'y ') + (g.nombres.length - 2) + (S.lang === 'en' ? ' more' : ' más')) : g.nombres;
        g.mk.unbindTooltip();
        g.mk.bindTooltip(ns.map(function (n) { return n.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }).join('<br>'), { permanent: true, direction: d[0], className: 'zlabel', offset: d[1] }).openTooltip();
        var el = g.mk.getTooltip().getElement(); return el ? el.getBoundingClientRect() : null;
      }
      // Cada grupo prueba las 4 posiciones. Si en ninguna queda libre y adentro, se une al grupo con el que choca y se
      // vuelve a empezar: así nunca quedan dos etiquetas encimadas (a lo sumo, una etiqueta con más nombres).
      for (var vuelta = 0; vuelta < grupos.length; vuelta++) {
        var puestas = [], unir = null;
        for (var k = 0; k < grupos.length && !unir; k++) {
          var g = grupos[k], r = null, ok = false, otros = fijos.concat(puestas.map(function (x) { return x.r; }));
          for (var i = 0; i < dirs.length && !ok; i++) { r = poner(g, dirs[i]); ok = !!r && !sale(r) && !otros.some(function (o) { return cruza(r, o); }); }
          if (!ok && r) { var con = puestas.filter(function (x) { return cruza(r, x.r); })[0]; if (con) unir = [con.g, g]; else r = poner(g, dirs[0]); }
          if (r) puestas.push({ g: g, r: r });
        }
        if (!unir) break;
        unir[1].nombres.forEach(function (n) { if (unir[0].nombres.indexOf(n) < 0) unir[0].nombres.push(n); });
        unir[1].mk.unbindTooltip(); grupos.splice(grupos.indexOf(unir[1]), 1);
      }
    }
    function encuadrar() {
      if (map._zltFuera || !caja.isConnected) return;
      map.invalidateSize();
      if (marcas.length === 1) map.setView(marcas[0].getLatLng(), 11, { animate: false }); else map.fitBounds(L.featureGroup(marcas).getBounds().pad(0.3), { maxZoom: 13, animate: false });
      etiquetar();
    }
    map.on('zoomend', function () { if (caja.isConnected) etiquetar(); });
    encuadrar(); setTimeout(encuadrar, 350);
    if (window.ResizeObserver) { var rw = 0, rh = 0; map._zltRO = new ResizeObserver(function () { var w = caja.clientWidth, a = caja.clientHeight; if (w && a && (w !== rw || a !== rh)) { rw = w; rh = a; encuadrar(); } }); map._zltRO.observe(caja); }
    caja._mapa = map;
    return new Promise(function (ok) { var listo = false; function fin() { if (!listo) { listo = true; ok(); } } capa.on('load', fin); capa.on('tileerror', function () { setTimeout(fin, 800); }); setTimeout(fin, 7000); });
  }

  /* ───────── pantalla inicial ───────── */
  function pintarInicio() {
    var cont = $('#inicio'); cont.textContent = '';
    var lectura = h('div', { class: 'lectura', 'aria-live': 'polite' }), vivo = h('div', { class: 'vivo' }), fondo = h('div', { class: 'fondo-ini' });
    cont.appendChild(fondo);
    var entrada = h('input', { type: 'text', id: 'objetivo', autocomplete: 'off', spellcheck: 'false', placeholder: 'Por ejemplo: quiero invertir en Vaca Muerta', value: S.texto || '', 'aria-label': 'Objetivo de la reunión' });
    function leer() {
      var l = M.interpretar(entrada.value), r = M.proponer(l.filtros), f = l.filtros;
      lectura.textContent = ''; vivo.textContent = '';
      if (l.vacia) { fondo.style.backgroundImage = fondoCss(I.portada.poster); if (entrada.value.trim()) lectura.appendChild(h('span', { text: 'Todavía no reconozco un objetivo, una zona, un tipo de activo ni un proyecto. Seguí escribiendo o entrá al catálogo.' })); return; }
      lectura.appendChild(h('b', { text: 'Entendí' }));
      if (f.objetivo) lectura.appendChild(h('span', { class: 'dato', text: R.objetivos[f.objetivo].etiqueta.es }));
      f.activos.forEach(function (a) { lectura.appendChild(h('span', { class: 'dato', text: R.activos[a].etiqueta.es })); });
      f.regiones.forEach(function (a) { lectura.appendChild(h('span', { class: 'dato', text: R.regiones[a].etiqueta })); });
      f.sectores.forEach(function (a) { lectura.appendChild(h('span', { class: 'dato', text: nombreSector(a) })); });
      f.proyectos.forEach(function (a) { lectura.appendChild(h('span', { class: 'dato', text: PROY(a).nombre })); });
      ['regiones', 'sectores', 'activos', 'proyectos'].forEach(function (c) { f.excluir[c].forEach(function (a) { lectura.appendChild(h('span', { class: 'dato no', text: 'Sin ' + nombreDe(c, a) })); }); });
      if (l.ambiguedad || r.ambiguedad) lectura.appendChild(h('span', { text: '· Falta precisar el objetivo: lo elegís en el paso siguiente.' }));
      if (r.sinCoincidencias) lectura.appendChild(h('span', { text: '· No hay coincidencias confirmadas: vas a poder ajustar la búsqueda o armarla a mano.' }));
      r.items.forEach(function (x) {
        var p = PROY(x.id), foto = (p.videos[0] && p.videos[0].poster) || (p.galeria[0] || {}).src;
        vivo.appendChild(h('div', { class: 'tarj' + (x.incluido ? '' : ' sug') }, h('div', { class: 'ph', style: foto ? 'background-image:' + fondoCss(foto) : '' }),
          x.rol !== 'propuesta' ? h('span', { class: 'tag tag-rol rolp', text: x.rol === 'relacionado' ? 'Sin activar' : x.rol }) : null,
          h('div', { class: 'tx' }, h('div', { class: 'nm', text: p.nombre }), h('div', { class: 'rz', text: x.razones.map(function (z) { return z.es; }).join(' · ') || x.avisos.map(function (z) { return z.es; }).join(' · ') }))));
      });
      var primero = r.items[0] && PROY(r.items[0].id), f0 = primero && ((primero.videos[0] && primero.videos[0].poster) || (primero.galeria[0] || {}).src);
      fondo.style.backgroundImage = fondoCss(f0 || I.portada.poster);
    }
    entrada.addEventListener('input', leer);
    var form = h('form', { class: 'campo', onsubmit: function (e) { e.preventDefault(); if (entrada.value.trim()) aplicarObjetivo(entrada.value, true); } }, entrada, h('button', { class: 'ir', type: 'submit', text: 'Armar la presentación →' }));
    cont.appendChild(h('div', { class: 'ini' },
      h('div', { class: 'eyebrow', text: 'Presentaciones a demanda' }), h('h1', { text: '¿Qué querés mostrar en esta reunión?' }), form,
      h('div', { class: 'ejemplos' }, R.ejemplos.map(function (e) { return h('button', { class: 'chip', type: 'button', text: e, onclick: function () { entrada.value = e; aplicarObjetivo(e, true); } }); })),
      h('p', { class: 'alt' }, '¿Ya sabés qué proyectos vas a mostrar? ', h('button', { type: 'button', text: 'Elegilos del catálogo', onclick: function () { var lang = S.lang; S = estadoNuevo(); S.lang = lang; S.vista = 'edicion'; guardar(); pintar(); } }),
        S.items.length ? [' · ', h('button', { type: 'button', text: 'Volver a la reunión en curso', onclick: function () { S.vista = 'edicion'; guardar(); pintar(); } })] : null),
      lectura, vivo));
    leer(); setTimeout(function () { entrada.focus(); }, 30);
  }
  function nombreSector(id) { var s = I.sectores.lista.filter(function (x) { return x.id === id; })[0]; return s ? s.corto.es : id; }
  function nombreDe(campo, id) { return campo === 'regiones' ? R.regiones[id].etiqueta : campo === 'activos' ? R.activos[id].etiqueta.es : campo === 'sectores' ? nombreSector(id) : PROY(id).nombre; }

  /* ───────── edición ───────── */
  function cambio(soloPrevia) { guardar(); if (!soloPrevia) pintarPanel(); pintarPrevia(); actualizarBarra(); }
  function chk(texto, valor, fn) { var c = h('input', { type: 'checkbox', checked: valor, onchange: function () { fn(c.checked); } }); return h('label', { class: 'chk' }, c, texto); }

  function pintarPanel() {
    var P = $('#panel'), arriba = P.scrollTop; P.textContent = '';
    var f = S.filtros;

    /* 1. objetivo y lectura editable */
    var ent = h('input', { type: 'text', value: S.texto, placeholder: 'Escribí el objetivo de la reunión', 'aria-label': 'Objetivo de la reunión' });
    P.appendChild(h('h2', { text: 'Objetivo' }));
    P.appendChild(h('form', { class: 'pin', onsubmit: function (e) { e.preventDefault(); aplicarObjetivo(ent.value); } }, ent, h('button', { class: 'pbtn', type: 'submit', text: 'Aplicar' })));
    var fl = h('div', { class: 'filtros' });
    var selObj = h('select', { class: 'fadd obj', 'aria-label': 'Objetivo', onchange: function () { f.objetivo = selObj.value || null; S.ambiguedad = null; proponerDesdeFiltros(); cambio(); } },
      h('option', { value: '', text: 'Objetivo: sin definir' }), Object.keys(R.objetivos).map(function (k) { return h('option', { value: k, selected: f.objetivo === k, text: R.objetivos[k].etiqueta.es }); }));
    fl.appendChild(selObj);
    [['activos', 'Activo'], ['regiones', 'Zona'], ['sectores', 'Sector'], ['proyectos', 'Proyecto']].forEach(function (par) {
      f[par[0]].forEach(function (id) { fl.appendChild(h('span', { class: 'fchip' }, h('i', { text: par[1] }), nombreDe(par[0], id), h('button', { type: 'button', 'aria-label': 'Quitar', text: '×', onclick: function () { f[par[0]] = f[par[0]].filter(function (x) { return x !== id; }); proponerDesdeFiltros(); cambio(); } }))); });
      f.excluir[par[0]].forEach(function (id) { fl.appendChild(h('span', { class: 'fchip no' }, h('i', { text: 'Sin' }), nombreDe(par[0], id), h('button', { type: 'button', 'aria-label': 'Quitar', text: '×', onclick: function () { f.excluir[par[0]] = f.excluir[par[0]].filter(function (x) { return x !== id; }); proponerDesdeFiltros(); cambio(); } }))); });
    });
    function sumador(campo, rotulo, opciones) {
      var s = h('select', { class: 'fadd', 'aria-label': rotulo, onchange: function () { if (s.value) { f[campo].push(s.value); proponerDesdeFiltros(); cambio(); } } }, h('option', { value: '', text: rotulo }),
        opciones.filter(function (o) { return f[campo].indexOf(o[0]) < 0; }).map(function (o) { return h('option', { value: o[0], text: o[1] }); }));
      fl.appendChild(s);
    }
    sumador('regiones', '+ zona', Object.keys(R.regiones).map(function (k) { return [k, R.regiones[k].etiqueta]; }));
    sumador('activos', '+ activo', Object.keys(R.activos).map(function (k) { return [k, R.activos[k].etiqueta.es]; }));
    sumador('sectores', '+ sector', I.sectores.lista.map(function (s) { return [s.id, s.corto.es]; }));
    P.appendChild(fl);
    if (S.ambiguedad) P.appendChild(h('div', { class: 'nota' }, h('b', { text: '¿Para qué es la reunión? ' }), 'La frase no lo deja claro.',
      h('div', { class: 'ops' }, S.ambiguedad.opciones.map(function (o) { return h('button', { type: 'button', text: R.objetivos[o].etiqueta.es, onclick: function () { f.objetivo = o; S.ambiguedad = null; proponerDesdeFiltros(); cambio(); } }); }))));
    if (S.sinCoincidencias && (f.objetivo || f.activos.length || f.regiones.length || f.sectores.length)) P.appendChild(h('div', { class: 'nota av' }, h('b', { text: 'Sin coincidencias confirmadas. ' }),
      'Ninguna ficha cumple todo lo pedido con una modalidad respaldada por la fuente. Ajustá la búsqueda o sumá fichas a mano desde el catálogo.',
      S.sugerencias.length ? h('div', { class: 'ops' }, S.sugerencias.map(function (s) { return h('button', { type: 'button', text: s.etiqueta.es + ' (' + s.cantidad + ')', onclick: function () { if (s.quitar === 'objetivo') f.objetivo = null; else f[s.quitar] = []; proponerDesdeFiltros(); cambio(); } }); })) : null));
    if (S.sinReconocer && S.sinReconocer.length) P.appendChild(h('div', { class: 'nota' }, 'No reconocí: ' + S.sinReconocer.join(', ') + '. Si es una forma habitual de nombrar algo, se suma como alias en js/reglas.js.'));

    /* 2. datos de la reunión */
    P.appendChild(h('h2', { text: 'Reunión' }));
    var cli = h('input', { type: 'text', value: S.cliente, placeholder: 'Empresa o grupo inversor', oninput: function () { S.cliente = cli.value; cambio(true); } });
    var fe = h('input', { type: 'date', value: S.fecha, onchange: function () { S.fecha = fe.value; cambio(true); } });
    P.appendChild(h('label', { class: 'fila' }, 'Para', cli)); P.appendChild(h('label', { class: 'fila' }, 'Fecha', fe));
    P.appendChild(h('div', { class: 'fila' }, 'Presenta', h('div', { class: 'checks' }, I.directorio.personas.map(function (d) {
      return chk(d.nombre, S.presenta.indexOf(d.nombre) >= 0, function (v) { S.presenta = I.directorio.personas.map(function (x) { return x.nombre; }).filter(function (n) { return n === d.nombre ? v : S.presenta.indexOf(n) >= 0; }); cambio(true); }); }))));

    /* 3. portada */
    P.appendChild(h('h2', { text: 'Portada' }));
    var ti = h('input', { type: 'text', value: S.portada.titulo || '', placeholder: M.tituloDe(f, idsActivos(), S.lang), oninput: function () { S.portada.titulo = ti.value || null; cambio(true); } });
    var ba = h('input', { type: 'text', value: S.portada.bajada == null ? '' : S.portada.bajada, placeholder: M.bajadaDe(idsActivos(), S.lang), oninput: function () { S.portada.bajada = ba.value === '' ? null : ba.value; cambio(true); } });
    P.appendChild(h('label', { class: 'fila' }, 'Título', ti)); P.appendChild(h('label', { class: 'fila' }, 'Bajada', ba));
    var act = medioPortada();
    P.appendChild(h('div', { class: 'miniaturas', role: 'group', 'aria-label': 'Imagen de portada' }, mediosPortada().map(function (m) {
      return h('button', { type: 'button', 'aria-pressed': String(m.src === act.src), 'aria-label': m.video ? 'Portada con video' : 'Imagen de portada', title: m.video ? 'Imagen con acceso al video' : 'Imagen', style: 'background-image:' + fondoCss(m.src), onclick: function () { S.portada.medio = m.src; cambio(); } }); })));

    /* 4. secciones generales */
    P.appendChild(h('h2', { text: 'Secciones' }));
    P.appendChild(h('div', { class: 'checks' }, [['portada', 'Portada'], ['nosotros', 'Sobre ZLT'], ['directorio', 'Directorio'], ['indice', 'Índice de proyectos'], ['mapa', 'Mapa'], ['cierre', 'Cierre con contacto']].map(function (s) {
      return chk(s[1], S.secciones[s[0]], function (v) { S.secciones[s[0]] = v; cambio(true); }); })));

    /* 5. fichas elegidas */
    P.appendChild(h('h2', { text: 'En la presentación (' + S.items.length + ')' }));
    var lista = h('div', { class: 'lista' });
    S.items.forEach(function (it, i) { lista.appendChild(filaItem(it, i)); });
    if (!S.items.length) lista.appendChild(h('p', { class: 'it-op fte', text: 'Todavía no hay fichas. Sumalas desde el catálogo de abajo.' }));
    P.appendChild(lista);

    /* 6. catálogo */
    var usados = {}; S.items.forEach(function (it) { usados[it.id] = 1; });
    var sug = S.sugeridos.filter(function (x) { return !usados[x.id]; });
    function filaCat(p, x) {
      return h('div', { class: 'it' }, h('div', { class: 'it-cab' },
        h('div', {}, h('div', { class: 'nm' }, p.nombre, etiquetaEstado(p)), h('div', { class: 'rz', text: x ? x.razones.concat(x.avisos).map(function (z) { return z.es; }).join(' · ') : nombreSector(p.sector) + (p.ubicacion ? ' · ' + p.ubicacion.es : '') })),
        h('button', { class: 'mas', type: 'button', 'aria-label': 'Sumar ' + p.nombre, text: '+', onclick: function () {
          S.items.push(itemDe(x || { id: p.id, rol: 'propuesta', razones: [{ es: 'Agregado desde el catálogo', en: 'Added from the catalogue' }], avisos: [], fuente: '' })); cambio(); } })));
    }
    if (sug.length) { P.appendChild(h('h2', { text: 'Sugeridos sin activar' })); P.appendChild(h('div', { class: 'lista cat' }, sug.map(function (x) { usados[x.id] = 1; return filaCat(PROY(x.id), x); }))); }
    var resto = C.proyectos.filter(function (p) { return !usados[p.id]; });
    if (resto.length) { P.appendChild(h('h2', { text: 'Catálogo' })); P.appendChild(h('div', { class: 'lista cat' }, resto.map(function (p) { return filaCat(p); }))); }
    P.scrollTop = arriba;
  }

  function filaItem(it, i) {
    var p = PROY(it.id), op = it.op, abierto = !!S.abiertos[it.id];
    var rol = it.rol === 'antecedente' ? 'Antecedente' : it.rol === 'complemento' ? 'Complemento' : '';
    var n = h('div', { class: 'it' }, h('div', { class: 'it-cab' },
      h('div', { class: 'mov' }, h('button', { type: 'button', 'aria-label': 'Subir ' + p.nombre, disabled: i === 0, onclick: function () { S.items.splice(i - 1, 0, S.items.splice(i, 1)[0]); cambio(); } }, ico('arriba')),
        h('button', { type: 'button', 'aria-label': 'Bajar ' + p.nombre, disabled: i === S.items.length - 1, onclick: function () { S.items.splice(i + 1, 0, S.items.splice(i, 1)[0]); cambio(); } }, ico('abajo'))),
      h('div', {}, h('div', { class: 'nm' }, p.nombre, rol ? h('span', { class: 'tag tag-rol', text: rol }) : null),
        h('div', { class: 'rz', text: (it.razones || []).map(function (z) { return z.es; }).join(' · ') }),
        it.avisos && it.avisos.length ? h('div', { class: 'avs' }, it.avisos.map(function (a) { return h('span', { class: 'tag tag-avi', text: a.es }); })) : null),
      h('div', { class: 'acc' }, h('button', { type: 'button', 'aria-label': 'Secciones y recursos de ' + p.nombre, 'aria-expanded': String(abierto), onclick: function () { S.abiertos[it.id] = !abierto; guardar(); pintarPanel(); } }, ico('ajustes')),
        h('button', { type: 'button', 'aria-label': 'Quitar ' + p.nombre, onclick: function () { S.items.splice(i, 1); cambio(); } }, ico('x')))));
    if (!abierto) return n;
    var fotos = p.galeria.filter(function (x) { return !x.tipo; });
    function c(txt, k) { return chk(txt, op[k], function (v) { op[k] = v; cambio(true); }); }
    var sec = [c('Datos', 'datos')];
    if (p.etapas.length) sec.push(c('Etapas', 'etapas'));
    if (it.avisos && it.avisos.length) sec.push(c('Avisos de modalidad y disponibilidad', 'avisos'));
    if (p.videos.length) sec.push(c('Video', 'video'));
    if (p.recorrido) sec.push(c('Recorrido 360°', 'recorrido'));
    if (p.galeria.some(function (x) { return x.tipo; })) sec.push(c('Masterplan y ubicación', 'planos'));
    if (p.sedes) sec.push(c('Sedes', 'sedes'));
    if (p.inquilinos) sec.push(c('Empresas alojadas', 'inquilinos'));
    if (p.acompanan.length) sec.push(c('Quiénes acompañan', 'acompanan'));
    var cuerpo = h('div', { class: 'it-op' }, h('div', {}, h('div', { class: 'gr', text: 'Secciones' }), h('div', { class: 'checks' }, sec)));
    if (!p.sedes && fotos.length > 1) {
      var sg = h('select', { 'aria-label': 'Galería', onchange: function () { op.galeria = sg.value; cambio(true); } }, [['destacada', 'Galería: una lámina'], ['completa', 'Galería: completa (' + fotos.length + ' fotos)'], ['no', 'Sin galería']].map(function (o) { return h('option', { value: o[0], selected: op.galeria === o[0], text: o[1] }); }));
      cuerpo.appendChild(h('div', {}, sg));
    }
    if (p.materiales.length) cuerpo.appendChild(h('div', {}, h('div', { class: 'gr', text: 'Materiales y botones' }), h('div', { class: 'checks' }, chk('Mostrar', op.materiales, function (v) { op.materiales = v; cambio(true); }),
      M.materialesPara(p, S.filtros.objetivo).map(function (x) { var k = x.material.etiqueta.es; return chk(k + (x.destacado ? ' ★' : ''), !op.matsOff[k], function (v) { op.matsOff[k] = !v; cambio(true); }); }))));
    if (F && F.disponible(p.id)) {
      var sm = h('select', { 'aria-label': 'Modo de la figura', onchange: function () { op.figModo = sm.value || null; it.fig = null; cambio(true); } },
        [['', 'Figura: según el objetivo (' + M.modoFigura(S.filtros.objetivo) + ')'], ['armado', 'Figura: armado de obra'], ['modulos', 'Figura: módulos'], ['capas', 'Figura: capas'], ['explotada', 'Figura: explotada']].map(function (o) { return h('option', { value: o[0], selected: (op.figModo || '') === o[0], text: o[1] }); }));
      cuerpo.appendChild(h('div', {}, h('div', { class: 'gr', text: 'Figura isométrica' }), h('div', { class: 'checks' }, chk('Mostrar la figura', op.figura, function (v) { op.figura = v; cambio(true); }), sm)));
    }
    if (it.fuente) cuerpo.appendChild(h('div', { class: 'fte' }, h('b', { text: 'Respaldo: ' }), it.fuente));
    cuerpo.appendChild(h('div', { class: 'fte' }, h('a', { href: urlSegura(p.origen), target: '_blank', rel: 'noopener', text: 'Ver la ficha de origen en la web ↗' })));
    n.appendChild(cuerpo); return n;
  }

  var mapasVivos = [];
  function limpiarMapas() { mapasVivos.forEach(function (m) { m._zltFuera = true; try { if (m._zltRO) m._zltRO.disconnect(); m.remove(); } catch (e) {} }); mapasVivos = []; }
  function numerar(nodos) { nodos.forEach(function (n, i) { var pg = n.querySelector('.pg'); if (pg) pg.textContent = (i + 1) + ' / ' + nodos.length; }); }
  function montarTodos(nodos) {
    return Promise.all(nodos.map(function (n) { if (!n._montar) return null; var r = n._montar(); var z = n.querySelector('.zltmap'); if (z && z._mapa) mapasVivos.push(z._mapa); return r; }));
  }
  function pintarPrevia() {
    var V = $('#previa'), arriba = V.scrollTop; limpiarMapas(); V.textContent = '';
    var ls = listaLaminas(false);
    if (!S.items.length) {
      V.appendChild(h('div', { class: 'vacio' }, h('h3', { text: 'Armá la presentación' }), h('p', { text: 'Escribí el objetivo de la reunión arriba a la izquierda o sumá fichas desde el catálogo. La vista previa se actualiza con cada cambio.' })));
      return;
    }
    V.appendChild(h('div', { class: 'cab' }, h('b', { text: 'Vista previa' }), ls.length + ' láminas · ' + S.items.length + (S.items.length === 1 ? ' proyecto' : ' proyectos')));
    var pila = h('div', { class: 'pila' }), nodos = [];
    ls.forEach(function (L, i) {
      var n = construir(L, { ir: function (tipo, id) { presentar(indiceDe(tipo, id)); } }); nodos.push(n);
      pila.appendChild(h('div', { class: 'marco' }, h('span', { class: 'num', text: (i + 1) + ' · ' + (L.grupo === 'ZLT' ? L.nombre : L.grupo + ' · ' + L.nombre) }),
        h('button', { class: 'abrir', type: 'button', text: 'Presentar desde acá', onclick: function () { presentar(i); } }), n));
    });
    V.appendChild(pila); numerar(nodos); montarTodos(nodos); V.scrollTop = arriba;
  }
  function indiceDe(tipo, id) { var ls = listaLaminas(false); for (var i = 0; i < ls.length; i++) if (ls[i].tipo === tipo && (!id || (ls[i].it && ls[i].it.id === id))) return i; return 0; }

  /* ───────── presentación ───────── */
  var esc = null;
  function presentar(desde) {
    if (!S.items.length) return;
    cerrarPresentacion(true);
    S.vista = 'presentacion'; S.lamina = desde != null ? desde : S.lamina; guardar();
    var lienzo = h('div', { class: 'lienzo' }), cta = h('span', { class: 'cta' }), ind = null;
    var cont = h('div', { id: 'escenario' }, lienzo);
    var ctl = h('div', { class: 'pctl' },
      h('button', { type: 'button', 'aria-label': 'Índice (I)', title: 'Índice (I)', onclick: function () { indice(); } }, ico('lista')),
      h('button', { type: 'button', 'aria-label': 'Anterior', title: 'Anterior (←)', onclick: function () { paso(-1); } }, ico('ant')), cta,
      h('button', { type: 'button', 'aria-label': 'Siguiente', title: 'Siguiente (→)', onclick: function () { paso(1); } }, ico('sig')),
      h('button', { type: 'button', 'aria-label': 'Pantalla completa (F)', title: 'Pantalla completa (F)', onclick: completa }, ico('pantalla')),
      h('button', { type: 'button', 'aria-label': 'Volver a la edición (Esc)', title: 'Volver a la edición (Esc)', onclick: function () { cerrarPresentacion(); } }, ico('salir')));
    cont.appendChild(ctl); cont.appendChild(h('div', { class: 'payuda', text: '← → avanzar · I índice · F pantalla completa · Esc volver' }));
    document.body.appendChild(cont);
    var ctx = { vivo: true, figura: null, ir: function (tipo, id) { mostrar(indiceDe(tipo, id)); } }, ls = [], tmo;
    function mostrar(i) {
      ls = listaLaminas(false); if (!(i >= 0)) i = 0; i = Math.max(0, Math.min(ls.length - 1, i)); S.lamina = i; guardar();
      if (ctx.figura) { try { ctx.figura.destruir(); } catch (e) {} ctx.figura = null; }
      limpiarMapas(); cerrarIndice(); lienzo.textContent = '';
      var n = construir(ls[i], ctx); lienzo.appendChild(n);
      var pg = n.querySelector('.pg'); if (pg) pg.textContent = (i + 1) + ' / ' + ls.length;
      if (n._montar) { n._montar(); var z = n.querySelector('.zltmap'); if (z && z._mapa) mapasVivos.push(z._mapa); }
      cta.textContent = (i + 1) + ' / ' + ls.length;
    }
    function paso(d) {
      var f = ctx.figura;
      if (f && !(f.el && f.el.isConnected)) { try { f.destruir(); } catch (e) {} ctx.figura = f = null; }   // una figura fuera de pantalla no recibe las flechas
      if (f) {
        var e = f.estado();
        if (d > 0 && f.siguiente()) return;
        if (d < 0 && e.modo === 'armado' && !e.fin && e.paso >= 0 && f.anterior()) return;
      }
      if (S.lamina + d < 0 || S.lamina + d >= ls.length) return;
      mostrar(S.lamina + d);
    }
    function completa() { var d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (cont.requestFullscreen) cont.requestFullscreen().catch(function () {}); }
    function cerrarIndice() { if (ind) { ind.remove(); ind = null; } }
    function indice() {
      if (ind) { cerrarIndice(); return; }
      ind = h('div', { class: 'pind', role: 'dialog', 'aria-label': 'Índice' }); var g = null;
      ls.forEach(function (L, i) {
        if (L.grupo !== g) { g = L.grupo; ind.appendChild(h('div', { class: 'g', text: g })); }
        ind.appendChild(h('button', { type: 'button', 'aria-current': String(i === S.lamina), onclick: function () { mostrar(i); } }, L.nombre, h('span', { text: String(i + 1) })));
      });
      cont.appendChild(ind);
    }
    function tecla(e) {
      if (luz) { if (e.key === 'Escape') cerrarLuz(); else if (e.key === 'ArrowRight' && luz._ir) luz._ir(1); else if (e.key === 'ArrowLeft' && luz._ir) luz._ir(-1); return; }
      if (/^(INPUT|SELECT|TEXTAREA)$/.test((e.target || {}).tagName || '') && e.target.type !== 'range') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;                          // Ctrl+C, Ctrl+F, Ctrl+0, Alt+← son del navegador
      var k = e.key, f = ctx.figura;
      // Enter y Espacio sobre un botón o un enlace lo activan: no pasan de lámina
      if ((k === ' ' || k === 'Enter') && /^(BUTTON|A|SUMMARY)$/.test((e.target || {}).tagName || '')) return;
      if (f && !(f.el && f.el.isConnected)) f = null;
      if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); paso(1); }
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); paso(-1); }
      else if (k === 'Home') mostrar(0); else if (k === 'End') mostrar(ls.length - 1);
      else if (k === 'f' || k === 'F') completa();
      else if (k === 'i' || k === 'I') indice();
      else if ((k === 'e' || k === 'E') && f) f.explotar();
      else if ((k === 'c' || k === 'C') && f) f.panel('capas');
      else if ((k === 'm' || k === 'M') && f) f.panel('modulos');
      else if ((k === '+' || k === '=') && f && f.acercar) f.acercar();
      else if ((k === '-' || k === '_') && f && f.alejar) f.alejar();
      else if (k === '0' && f && f.encuadrar) f.encuadrar();
      else if ((k === 'g' || k === 'G') && f && f.girar) f.girar(k === 'G' ? -1 : 1);
      else if (k === 'Escape') { if (ind) cerrarIndice(); else if (f && f.aumento && f.aumento() > 1) f.encuadrar(); else if (!document.fullscreenElement) cerrarPresentacion(); }
    }
    function movimiento() { cont.classList.add('mov'); clearTimeout(tmo); tmo = setTimeout(function () { cont.classList.remove('mov'); }, 2200); }
    document.addEventListener('keydown', tecla); cont.addEventListener('mousemove', movimiento);
    esc = { cerrar: function () { document.removeEventListener('keydown', tecla); if (ctx.figura) { try { ctx.figura.destruir(); } catch (e) {} } if (document.fullscreenElement) document.exitFullscreen(); limpiarMapas(); cont.remove(); }, ctx: ctx };
    mostrar(S.lamina); movimiento();
  }
  function cerrarPresentacion(silencio) {
    if (!esc) return; esc.cerrar(); esc = null;
    // el estado siempre vuelve a edición (también al imprimir con la presentación abierta); en silencio solo no se repinta
    S.vista = 'edicion'; guardar();
    if (!silencio) pintar();
  }

  /* ───────── exportar a PDF ───────── */
  function armarImpresion() {
    cerrarPresentacion(true); cerrarLuz(); limpiarMapas();
    var cont = $('#imprimir'); cont.textContent = '';
    document.body.classList.add('imprimiendo');
    var ls = listaLaminas(true), nodos = ls.map(function (L) { return construir(L, { pdf: true }); });
    nodos.forEach(function (n) { cont.appendChild(n); }); numerar(nodos);
    var imgs = [].slice.call(cont.querySelectorAll('img')).map(function (im) { im.loading = 'eager'; return im.complete ? null : new Promise(function (ok) { im.onload = im.onerror = ok; setTimeout(ok, 8000); }); });
    return montarTodos(nodos).then(function () { return Promise.all(imgs); }).then(function () { return aligerarFotos(cont); })
      .then(function () { return document.fonts && document.fonts.ready; }).then(function () { return new Promise(function (ok) { setTimeout(ok, 300); }); });
  }
  /* El PDF guarda las fotos WebP sin comprimir (un PDF de 13 láminas pesaba 40 MB). Antes de imprimir se pasan
     a JPEG al tamaño que ocupan en la página. Los logos no se tocan (llevan transparencia). Abierta como
     archivo (file://) el navegador no deja leer las imágenes: en ese caso quedan como están. */
  function aJpeg(src, anchoMax) {
    return new Promise(function (ok) {
      var im = new Image();
      im.onload = function () {
        try {
          var k = Math.min(1, anchoMax / im.naturalWidth), c = document.createElement('canvas');
          c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
          ok(c.toDataURL('image/jpeg', 0.8));
        } catch (e) { ok(null); }
      };
      im.onerror = function () { ok(null); }; im.src = src;
    });
  }
  function aligerarFotos(cont) {
    if (!enWeb) return Promise.resolve();
    var tareas = [];
    [].forEach.call(cont.querySelectorAll('.mos img, .ifoto img, .tira img, .medio-v > img, .medio-v button img, .recbox > img, .dcard img'), function (im) {
      var ancho = Math.max(480, Math.round(im.getBoundingClientRect().width * 2));
      tareas.push(aJpeg(im.currentSrc || im.src, ancho).then(function (d) { if (d) im.src = d; }));
    });
    [].forEach.call(cont.querySelectorAll('.lam-portada .fondo'), function (f) {
      var m = /url\("?([^")]+)"?\)/.exec(f.style.backgroundImage || ''); if (!m) return;
      tareas.push(aJpeg(m[1], 1920).then(function (d) { if (d) f.style.backgroundImage = 'url("' + d + '")'; }));
    });
    return Promise.all(tareas);
  }
  function desarmarImpresion() { document.body.classList.remove('imprimiendo'); limpiarMapas(); $('#imprimir').textContent = ''; var a = $('.aviso-pdf'); if (a) a.remove(); pintar(); }
  function exportarPDF() {
    if (!S.items.length) return;
    var aviso = h('div', { class: 'aviso-pdf' }, h('div', {}, 'Preparando el PDF…', h('small', { text: 'En el cuadro de impresión elegí «Guardar como PDF». El tamaño de página ya es 16:9.' })));
    document.body.appendChild(aviso);
    armarImpresion().then(function () {
      var titulo = document.title; document.title = 'ZLT - ' + tituloPortada() + (S.cliente ? ' - ' + S.cliente : '');
      window.addEventListener('afterprint', function fin() { window.removeEventListener('afterprint', fin); document.title = titulo; desarmarImpresion(); });
      window.print();
    }).catch(function (err) {
      // si falla el armado, no queda el cartel «Preparando el PDF…» para siempre
      if (window.console && console.error) console.error(err);
      desarmarImpresion();
    });
  }

  /* ───────── marco general ───────── */
  function actualizarBarra() {
    var hay = S.items.length > 0, ed = S.vista !== 'inicio';
    $('#b-pdf').disabled = !hay || !ed; $('#b-pres').disabled = !hay || !ed; $('#b-nueva').hidden = !ed;
    [].forEach.call(document.querySelectorAll('.idi button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === S.lang)); });
  }
  function pintar() {
    document.documentElement.lang = S.lang;
    $('#inicio').hidden = S.vista !== 'inicio'; $('#edicion').hidden = S.vista === 'inicio';
    if (S.vista === 'inicio') { limpiarMapas(); pintarInicio(); } else { pintarPanel(); pintarPrevia(); }
    actualizarBarra();
  }
  function iniciar() {
    $('#b-nueva').addEventListener('click', function () { cerrarPresentacion(true); S.vista = 'inicio'; guardar(); pintar(); });
    $('#b-pdf').addEventListener('click', exportarPDF);
    $('#b-pres').addEventListener('click', function () { presentar(0); });
    [].forEach.call(document.querySelectorAll('.idi button'), function (b) { b.addEventListener('click', function () { S.lang = b.dataset.l; guardar(); pintar(); }); });
    document.addEventListener('keydown', function (e) { if (!esc && luz) { if (e.key === 'Escape') cerrarLuz(); else if (e.key === 'ArrowRight' && luz._ir) luz._ir(1); else if (e.key === 'ArrowLeft' && luz._ir) luz._ir(-1); } });
    window.addEventListener('beforeprint', function () { if (!document.body.classList.contains('imprimiendo') && S.items.length) armarImpresion(); });
    window.addEventListener('afterprint', function () { if (document.body.classList.contains('imprimiendo') && !$('.aviso-pdf')) desarmarImpresion(); });

    cargar();
    /* parámetros para pruebas: ?q=objetivo  &vista=presentacion|pdf  &lamina=n  &lang=en  &fig=modulos  &abrir=id */
    var q = new URLSearchParams(location.search);
    if (q.has('nuevo')) S = estadoNuevo();
    if (q.get('q') != null) { var l = M.interpretar(q.get('q')); S = estadoNuevo(); S.texto = l.texto; S.filtros = l.filtros; S.sinReconocer = l.sinReconocer; S.ambiguedad = l.ambiguedad; if (l.idioma === 'en') S.lang = 'en'; proponerDesdeFiltros(true); if (l.ambiguedad) S.ambiguedad = l.ambiguedad; S.vista = 'edicion'; }
    if (q.get('lang')) S.lang = q.get('lang') === 'en' ? 'en' : 'es';
    if (q.get('cliente')) S.cliente = q.get('cliente');
    if (MODOS_FIG.indexOf(q.get('fig')) >= 0) S.items.forEach(function (it) { it.op.figModo = q.get('fig'); it.fig = null; });
    var nm = Number(q.get('mod'));
    if (modulosValidos(nm)) S.items.forEach(function (it) { if (tieneModulos(it)) it.fig = { modo: 'modulos', fin: true, modulos: nm }; });
    if (q.get('abrir')) S.abiertos[q.get('abrir')] = true;
    if (S.vista === 'presentacion') S.vista = 'edicion';
    if (q.has('nuevo') || q.get('q') != null) guardar();   // el estado se reemplazó: que no vuelva la reunión anterior al recargar
    // si un estado guardado igual logra romper el pintado, se empieza una reunión nueva en lugar de dejar la página en blanco
    try { pintar(); } catch (err) { if (window.console && console.error) console.error(err); S = estadoNuevo(); guardar(); pintar(); }
    var v = q.get('vista');
    var nl = Number(q.get('lamina'));
    if (v === 'presentacion') presentar(Number.isInteger(nl) && nl >= 0 ? nl : 0);
    if (v === 'pdf') armarImpresion().then(function () { document.documentElement.setAttribute('data-pdf-listo', '1'); });
    window.ZLT_APP = { estado: function () { return S; }, laminas: listaLaminas, presentar: presentar, exportarPDF: exportarPDF, aplicarObjetivo: aplicarObjetivo, cerrarPresentacion: cerrarPresentacion };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
