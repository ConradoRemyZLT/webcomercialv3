/* =====================================================================================
   figura.js · window.ZLTFigura · componente genérico de figura isométrica (estilo anatomy)
   ZLT Presentaciones. Script plano ES2019, sin dependencias ni módulos; funciona desde file://.

   ZLTFigura.ids                      figuras disponibles (el sitio puede sumar ids)
   ZLTFigura.base                     carpeta de los datos, relativa a la página ('figuras/')
   ZLTFigura.disponible(id)           -> boolean
   ZLTFigura.cargar(id)               -> Promise<datos>   inyecta <script src="figuras/<id>.js"> una sola vez
   ZLTFigura.montar(el, datos, opc)   -> ctl              figura interactiva dentro de el
   ZLTFigura.congelar(datos, estado, opc) -> SVGSVGElement   vista fija vectorial de un estado

   ctl.estado()      { modo, paso, fin, capasOff, explotada, modulos, reproduciendo, t }
                     paso: -1 = terreno vacío; i = paso i en curso o terminado (desde 0). t: segundos de la línea de tiempo.
   ctl.aplicar(e)    restaura cualquier parte de ese estado, sin animación. { paso: i } deja la obra al FINAL del paso i.
   ctl.modo(n)       'armado' | 'modulos' | 'capas' | 'explotada'
   ctl.siguiente()   avanza UN paso de obra (con su barrido); false si la obra ya está terminada
   ctl.anterior()    vuelve un paso; false si ya está en el terreno vacío (paso -1). Con un panel abierto, lo cierra y da true.
   ctl.reproducir(), ctl.pausar()
   ctl.explotar(v?)  alterna o fija la vista explotada (termina la obra si hace falta)
   ctl.panel(n, f?)  'capas' | 'modulos' | null: abre ese panel (termina la obra si hace falta); si ya está abierto, lo cierra.
                     null cierra el que esté. f fuerza: true abre, false cierra.
   ctl.destruir()
   opciones de montar: { estado, compacto: false, alCambiar: fn(estado), movimiento: 'auto' | 'reducido' | 'completo' }
   opciones de congelar: { vehiculos: true, halo: true, trazo: 1, autonomo: false }
   Con prefers-reduced-motion (o movimiento: 'reducido') la figura arranca terminada y nada se anima.

   El componente no escucha el teclado global, no usa localStorage y no pide nada a la red
   (salvo el <script> local de los datos en cargar). Los textos entran con textContent.
   ===================================================================================== */
(function (global) {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';
  var EPS = 0.001;        // un paso "en descanso" queda apenas antes del inicio del siguiente
  var MARGEN_FIN = 0.05;  // igual que en la v10: la obra está terminada desde total - 0.05

  var ZLTFigura = {
    version: '1.0.0',
    ids: ['nodo-flex', 'pivm', 'alamos-de-anelo', 'nodo', 'zlt-partners', 'alamos-club', 'pivm-service-center', 'parque-industrial-minero', 'plazas-usa', 'anelo-plaza-shopping', 'lumina-funes', 'condo-funes', 'onix', 'zlt-home'],
    conModulos: ['nodo-flex'],          // figuras con selector de módulos (datos.modulos)
    velocidades: [0.25, 0.5, 1, 1.25, 1.5, 2, 5],
    // v2 (04/12): hacia dónde queda el norte real en el MODELO de cada figura ([x, y] del modelo). Solo se carga lo que dice
    // una fuente; sin dato la figura no muestra brújula. Álamos: «en el modelo x va del canal (sur) a la Ruta 17 (norte)»
    // (deducidas de alamos.mjs). El resto: completar desde los planos de cada figura (ver bitácora del 04/12).
    // v2.4 (04/12): sumadas las que lo dicen sus fuentes (comentarios y notas de cada modelo en figuras-fuente):
    //   alamos-club «x … hacia la Ruta 17, que es el norte del plano» · anelo-plaza «x al este, y al norte» ·
    //   lumina-funes «y de sur (0) a norte» · plazas-usa «x hacia el este, y hacia el norte» · pivm «x crece hacia el oeste
    //   e y hacia la ruta (norte)» · nodo «y hacia la Ruta 19 (sur)» · zlt-partners: ARQ-003, la platea «38,85 m al este del
    //   eje Y y 3,50 m al sur del eje X» (x al este, y al sur).
    //   v2.5: pivm-service-center «x a lo largo de la colectora hacia el norte» · parque-industrial-minero «X hacia el sur,
    //   Y hacia el oeste» · nodo-flex: lámina ARQ-001 (plano general, croquis de ubicación con flecha N): la nave está girada
    //   12,6° respecto del norte, y el modelo de Manu pone el cerco del fondo (lado norte) en y < 0.
    //   Sin dato en sus fuentes: onix, condo-funes, zlt-home.
    norte: { 'alamos-de-anelo': [1, 0], 'alamos-club': [1, 0], 'anelo-plaza-shopping': [0, 1], 'lumina-funes': [0, 1],
      'plazas-usa': [0, 1], 'pivm': [0, 1], 'nodo': [0, -1], 'zlt-partners': [0, -1],
      'pivm-service-center': [1, 0], 'parque-industrial-minero': [-1, 0], 'nodo-flex': [0.22, -0.98] },
    base: 'figuras/',
    // figuras cuyas reglas de vista explotada ya están escritas en figura.css; las demás las reciben desde sus datos
    giro: false,   // v2.7: giro 3D apagado (ver montar)
    reglasEnCss: []   // v2.4: Nodo Flex gira; su vista explotada sale de los datos de cada vista, como en las demás
  };

  // ------------------------------------------------------------------ utilidades
  function limitar(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function miles(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); } // formato es-AR
  function esId(s) { return typeof s === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(s); }

  function crear(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function boton(clase, texto, rotulo) {
    var b = crear('button', clase, texto);
    b.type = 'button';
    if (rotulo) b.setAttribute('aria-label', rotulo);
    return b;
  }
  var ICONOS = {
    anterior: { d: 'M15 5l-7 7 7 7', trazo: true },
    siguiente: { d: 'M9 5l7 7-7 7', trazo: true },
    reproducir: { d: 'M8 5.2v13.6L19 12z' },
    pausar: { d: 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z' },
    repetir: { d: 'M5.5 12a6.5 6.5 0 1 0 2-4.7M5 4.5v3.3h3.3', trazo: true }
  };
  function icono(nombre) {
    var def = ICONOS[nombre];
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    var p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', def.d);
    if (def.trazo) {
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '2.2');
      p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    } else {
      p.setAttribute('fill', 'currentColor');
    }
    s.appendChild(p);
    return s;
  }
  function ponerIcono(b, nombre) {
    while (b.firstChild) b.removeChild(b.firstChild);
    b.appendChild(icono(nombre));
  }

  // ------------------------------------------------------------------ datos: validación y tiempos
  function validar(datos) {
    if (!datos || typeof datos !== 'object') throw new Error('ZLTFigura: faltan los datos de la figura.');
    if (typeof datos.svg !== 'string' || !datos.svg) throw new Error('ZLTFigura: los datos no traen el SVG.');
    if (!Array.isArray(datos.pasos) || !datos.pasos.length) throw new Error('ZLTFigura: los datos no traen pasos.');
    if (!Array.isArray(datos.inicio) || datos.inicio.length !== datos.pasos.length) throw new Error('ZLTFigura: "inicio" no coincide con "pasos".');
    if (typeof datos.total !== 'number') throw new Error('ZLTFigura: falta "total".');
  }
  // Texto del corte de la vista i. Cada vista girada puede traer el suyo (datos.vistas[i].corte), porque lo que el texto
  // dice puede cambiar con la cámara: «a la derecha, en corte…» deja de ser cierto cuando la figura gira. La vista que no
  // lo declara usa el de la figura, que es el de siempre.
  function corteDe(datos, i) {
    var vs = datos && datos.vistas;
    return (Array.isArray(vs) && vs[i] && vs[i].corte) || (datos && datos.corte) || '';
  }
  function tiempos(datos) {
    var ini = datos.inicio, total = datos.total, N = datos.pasos.length;
    return {
      N: N, total: total, ini: ini,
      // momento en que el paso i queda completo y en descanso (i = -1: terreno vacío)
      descanso: function (i) { return i < 0 ? 0 : (i >= N - 1 ? total : ini[i + 1] - EPS); },
      // paso que se está viendo en T (-1: todavía no empezó la obra)
      pasoEn: function (T) {
        if (T >= total - MARGEN_FIN) return N - 1;
        var i = -1;
        while (i + 1 < N && T >= ini[i + 1]) i++;
        return i;
      },
      fin: function (T) { return T >= total - MARGEN_FIN; }
    };
  }
  // tiempo que corresponde a un estado (parcial) para una figura
  function tiempoDe(tm, e, porDefecto) {
    var modo = e.modo;
    if (e.fin === true || modo === 'capas' || modo === 'explotada' || modo === 'modulos' || e.explotada === true ||
        (Array.isArray(e.capasOff) && e.capasOff.length)) return tm.total;
    if (typeof e.t === 'number' && isFinite(e.t) && (e.paso == null || tm.pasoEn(e.t) === e.paso)) return limitar(e.t, 0, tm.total);
    if (typeof e.paso === 'number' && isFinite(e.paso)) return tm.descanso(limitar(Math.round(e.paso), -1, tm.N - 1));
    return porDefecto;
  }

  // ------------------------------------------------------------------ SVG: molde por figura
  var moldes = typeof WeakMap === 'function' ? new WeakMap() : null;
  var SVG_PERMITIDOS = /^(svg|g|defs|path|circle|ellipse|rect|line|polyline|polygon|text|tspan|title|use)$/;
  var VALOR_PROHIBIDO = /url\((?!['"]?#)|@import|expression\(|javascript:|\\/;
  function molde(datos) {
    var m = moldes ? moldes.get(datos) : null;
    if (m) return m;
    var doc = new DOMParser().parseFromString(datos.svg, 'image/svg+xml');
    var raiz = doc.documentElement;
    if (!raiz || raiz.namespaceURI !== SVGNS || raiz.localName !== 'svg' || doc.getElementsByTagName('parsererror').length) {
      throw new Error('ZLTFigura: el SVG de la figura no es XML válido.');
    }
    // lista blanca: solo elementos SVG (por espacio de nombres) que usan las figuras, más formas básicas; fuera todo lo demás
    var nodos = raiz.querySelectorAll('*');
    for (var i = nodos.length - 1; i >= 0; i--) {
      if (nodos[i].namespaceURI !== SVGNS || !SVG_PERMITIDOS.test(nodos[i].localName)) nodos[i].parentNode.removeChild(nodos[i]);
    }
    // atributos (también los de la raíz): fuera on*, href/src que no sea #… (con cualquier prefijo) y valores con url()
    // externa, @import, expression, javascript: o escapes CSS; se mira el valor sin blancos ni controles y en minúsculas
    var todos = [raiz].concat(Array.prototype.slice.call(raiz.querySelectorAll('*')));
    for (var j = 0; j < todos.length; j++) {
      var at = todos[j].attributes;
      for (var k = at.length - 1; k >= 0; k--) {
        var nom = at[k].localName.toLowerCase(), val = at[k].value;
        if (nom.indexOf('on') === 0 || ((nom === 'href' || nom === 'src') && val.charAt(0) !== '#') ||
            (/[(:@\\]/.test(val) && VALOR_PROHIBIDO.test(val.replace(/[\s\u0000-\u001f]+/g, '').toLowerCase()))) todos[j].removeAttributeNode(at[k]);
      }
    }
    m = document.importNode(raiz, true);
    if (moldes) moldes.set(datos, m);
    return m;
  }

  // reglas por capa (sacar y explotar) generadas desde los datos, para figuras que no las traen en figura.css
  function reglasDe(datos, sel) {
    var css = '';
    (datos.capas || []).forEach(function (c) {
      if (esId(c.id)) css += sel + '[data-off~="' + c.id + '"] [data-g="' + c.id + '"]{opacity:0!important;pointer-events:none}';
    });
    var ex = datos.explotar || {};
    Object.keys(ex).forEach(function (g) {
      var v = ex[g];
      if (esId(g) && Array.isArray(v)) css += sel + '[data-explotada] .pt.on[data-g="' + g + '"]{transform:translate(' + (+v[0] || 0) + 'px,' + (+v[1] || 0) + 'px)}';
    });
    return css;
  }

  // ------------------------------------------------------------------ carga de datos
  var cargas = {};
  function propio(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); } // ni __proto__ ni constructor
  ZLTFigura.disponible = function (id) { return ZLTFigura.ids.indexOf(id) >= 0; };
  // v2.1 (04/12, Conra): textos de la interfaz de la figura en inglés cuando la presentación va en inglés (ZLTFigura.idioma = 'en')
  var EN = { 'Obra': 'Build', 'Capas': 'Layers', 'Módulos': 'Modules', 'Explotar capas': 'Explode layers', 'Juntar capas': 'Join layers',
    'Vista explotada': 'Exploded view', 'Capas en su lugar.': 'Layers in place.', 'Elegí cuántos módulos': 'Choose how many modules',
    'Cada capa se separa para ver cómo se compone.': 'Each layer separates to show how it is built.',
    'Tocá una capa para sacarla o ponerla, o explotá la figura para ver cómo se compone.': 'Tap a layer to remove or add it, or explode the figure to see how it is built.',
    'Arrastrá para girar': 'Drag to rotate', 'Superficie': 'Area', 'Portones': 'Dock doors', 'Capa oculta': 'Layer hidden', 'Capa': 'Layer' };
  function tr(x) { return ZLTFigura.idioma === 'en' && EN[x] ? EN[x] : x; }
  function trPaso(i, n) { return ZLTFigura.idioma === 'en' ? 'Step ' + i + ' of ' + n : 'Paso ' + i + ' de ' + n; }
  function trPasos(n) { return n + (ZLTFigura.idioma === 'en' ? ' construction steps' : ' pasos de obra'); }
  function trVista(i, n) { return (ZLTFigura.idioma === 'en' ? 'View ' : 'Vista ') + i + (ZLTFigura.idioma === 'en' ? ' of ' : ' de ') + n; }
  ZLTFigura.cargar = function (id) {
    if (!esId(id)) return Promise.reject(new Error('ZLTFigura.cargar: id de figura inválido.'));
    if (propio(cargas, id)) return cargas[id];
    var p = new Promise(function (ok, mal) {
      var reg = global.ZLT_FIGURAS;
      if (propio(reg, id) && reg[id]) { ok(reg[id]); return; }
      // v2.1 (04/12, Conra): las vistas de la órbita vienen comprimidas (<id>--v<n>.json.gz, unas 10 veces más livianas).
      // Se bajan con fetch y se descomprimen acá; si no se puede (sin servidor, navegador viejo), se prueba el .js de siempre.
      if (/--v\d+$/.test(id) && global.fetch && global.DecompressionStream && location.protocol !== 'file:') {
        var b0 = ZLTFigura.base || ''; if (b0 && b0.slice(-1) !== '/') b0 += '/';
        global.fetch(b0 + id + '.json.gz').then(function (r) {
          if (!r.ok) throw new Error('sin .json.gz');
          return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
        }).then(function (d) { global.ZLT_FIGURAS = global.ZLT_FIGURAS || {}; global.ZLT_FIGURAS[id] = d; ok(d); }, function () { porScript(); });
        return;
      }
      porScript();
      function porScript() {
      var base = ZLTFigura.base || '';
      if (base && base.slice(-1) !== '/') base += '/';
      var s = document.createElement('script');
      s.src = base + id + '.js';
      s.charset = 'utf-8';
      s.async = true;
      s.onload = function () {
        var r = global.ZLT_FIGURAS;
        if (propio(r, id) && r[id]) ok(r[id]);
        else mal(new Error('ZLTFigura.cargar: "' + id + '" se cargó pero no se registró en ZLT_FIGURAS.'));
      };
      s.onerror = function () {
        if (s.parentNode) s.parentNode.removeChild(s);
        mal(new Error('ZLTFigura.cargar: no se pudo cargar la figura "' + id + '" (' + s.src + ').'));
      };
      document.head.appendChild(s);
      }
    });
    cargas[id] = p;
    p.catch(function () { if (cargas[id] === p) delete cargas[id]; }); // si falló, se puede reintentar
    return p;
  };

  // Datos de una figura vistos desde una de sus vistas giradas: los mismos datos con el SVG, los ejes, la silueta y la
  // vista explotada de esa vista. Sirve para congelar (vista previa y PDF) con la vista que quedó elegida. Si la vista no
  // existe, no carga o es de otra figura, devuelve los datos originales (la primera vista).
  var fundidas = {};
  ZLTFigura.datosDeVista = function (datos, i) {
    var vs = datos && Array.isArray(datos.vistas) ? datos.vistas : null;
    i = Math.round(+i);
    if (!vs || !(i >= 1 && i < vs.length) || !esId(vs[i].archivo)) return Promise.resolve(datos);
    var clave = datos.id + '|' + i;
    if (fundidas[clave] && fundidas[clave].base === datos) return Promise.resolve(fundidas[clave].datos);
    return ZLTFigura.cargar(vs[i].archivo).then(function (v) {
      if (v.de && v.de !== datos.id) throw new Error('ZLTFigura: la vista "' + vs[i].archivo + '" es de otra figura.');
      var d = {};
      Object.keys(datos).forEach(function (k) { d[k] = datos[k]; });
      d.svg = v.svg; d.explotar = v.explotar || datos.explotar; d.vx = v.vx || datos.vx; d.vy = v.vy || datos.vy; d.silueta = v.silueta || datos.silueta;
      d.corte = corteDe(datos, i);        // la vista previa y el PDF llevan el texto de la vista elegida
      d.vistaFija = i;
      validar(d);
      fundidas[clave] = { base: datos, datos: d };
      return d;
    }).catch(function (err) {
      if (global.console && console.error) console.error(err);
      return datos;
    });
  };

  // ------------------------------------------------------------------ figura interactiva
  var instancias = 0;

  // v2.2 (04/12, Conra): la figura en inglés. figuras/en.js trae, por figura, el título, los pasos, las capas, el corte, los
  // textos y los rótulos del dibujo en inglés. Se aplica sobre una copia: los datos cargados no se tocan.
  var traducidas = typeof WeakMap === 'function' ? new WeakMap() : null;
  function svgEn(svg, mapa) {
    if (!mapa) return svg;
    Object.keys(mapa).forEach(function (es) { svg = svg.split('>' + escTexto(es) + '<').join('>' + escTexto(mapa[es]) + '<'); });
    return svg;
  }
  function escTexto(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function enIngles(d, idBase) {
    if (ZLTFigura.idioma !== 'en' || !d) return d;
    var T = (global.ZLT_FIGURAS_EN || {})[idBase || d.id]; if (!T) return d;
    var c = traducidas && traducidas.get(d); if (c) return c;
    c = {}; for (var k in d) if (propio(d, k)) c[k] = d[k];
    if (d.svg) c.svg = svgEn(d.svg, T.svg);
    if (!idBase) {
      if (T.titulo) c.titulo = T.titulo;
      if (Array.isArray(d.pasos)) c.pasos = d.pasos.map(function (p, i) { var e = T.pasos && T.pasos[i]; var q = {}; for (var k2 in p) q[k2] = p[k2]; if (e) { q.nombre = e[0]; q.dato = e[1]; } return q; });
      if (Array.isArray(d.capas)) c.capas = d.capas.map(function (p, i) { var e = T.capas && T.capas[i]; var q = {}; for (var k2 in p) q[k2] = p[k2]; if (e) { q.nombre = e[0]; q.dato = e[1]; } return q; });
      if (T.corte != null) c.corte = T.corte;
      c.textos = {}; var tx = d.textos || {}; for (var k3 in tx) c.textos[k3] = tx[k3]; var te = T.textos || {}; for (var k4 in te) c.textos[k4] = te[k4];
      if (d.modulos && T.modulos) { var m = {}; for (var k5 in d.modulos) m[k5] = d.modulos[k5]; if (T.modulos.nota) m.nota = T.modulos.nota; if (T.modulos.etiquetas) m.etiquetas = T.modulos.etiquetas; c.modulos = m; }
      if (Array.isArray(d.vistas)) c.vistas = d.vistas.map(function (v) { var q = {}; for (var k6 in v) q[k6] = v[k6]; if (q.corte && T.corte) q.corte = T.corte; return q; });
    }
    if (traducidas) traducidas.set(d, c);
    return c;
  }
  ZLTFigura.enIngles = enIngles;
  ZLTFigura.montar = function (el, datos, opciones) {
    if (!el || el.nodeType !== 1) throw new Error('ZLTFigura.montar: falta el elemento contenedor.');
    validar(datos);
    datos = enIngles(datos);
    opciones = opciones || {};
    if (el.__zfig && typeof el.__zfig.destruir === 'function') el.__zfig.destruir();

    var tm = tiempos(datos), N = tm.N, total = tm.total;
    var textos = datos.textos || {};
    var capas = Array.isArray(datos.capas) ? datos.capas : [];
    var mods = datos.modulos && datos.modulos.cantidad ? datos.modulos : null;
    var largo = +datos.largo || 0, VX = datos.vx || [1, 0], VY = datos.vy || [0, 1];
    var vistaW = (datos.vista && datos.vista.w) || 1600, vistaH = (datos.vista && datos.vista.h) || 720;
    var mm = typeof global.matchMedia === 'function' ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var reducido = opciones.movimiento === 'reducido' || (opciones.movimiento !== 'completo' && !!(mm && mm.matches));
    var inst = ++instancias;

    // ---- estado
    var T = 0, andando = false, limite = total, raf = 0, ultimo = 0;
    var vel = 1;                // v2: velocidad de la animación (x0,25 a x5)
    var panel = null;           // null | 'capas' | 'modulos'
    var explotada = false;
    var fuera = {};             // capas sacadas
    var nmod = mods ? limitar(mods.minimo || 1, 1, mods.cantidad) : 0;
    var aviso = null;           // lo último que se tocó en capas: { ante, tit, dato }
    var pasoVisto = null, finVisto = null, firma = '';
    var destruido = false, listo = false;

    // ---- DOM
    var teniaZfig = el.classList.contains('zfig');
    el.classList.add('zfig', 'zfig-comp');
    el.setAttribute('data-figura', esId(datos.id) ? datos.id : 'figura');
    el.setAttribute('data-zfig-inst', String(inst));
    if (opciones.compacto) el.setAttribute('data-compacto', '');
    if (reducido) el.setAttribute('data-quieto', '');
    if (datos.acento) el.style.setProperty('--zfig-acento', datos.acento);
    if (Array.isArray(datos.acentoCaras)) {
      if (datos.acentoCaras[0]) el.style.setProperty('--zfig-acc-luz', datos.acentoCaras[0]);
      if (datos.acentoCaras[1]) el.style.setProperty('--zfig-acc-sombra', datos.acentoCaras[1]);
    }
    el.style.setProperty('--zfig-ar', vistaW + '/' + vistaH);

    var marco = crear('div', 'zfig-marco');
    var estilo = null;
    if (ZLTFigura.reglasEnCss.indexOf(datos.id) < 0) {
      estilo = document.createElement('style');
      estilo.textContent = reglasDe(datos, '.zfig[data-zfig-inst="' + inst + '"]');
      marco.appendChild(estilo);
    }

    // lienzo
    var lienzo = crear('div', 'zfig-lienzo');
    var svg = molde(datos).cloneNode(true);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    lienzo.appendChild(svg);
    var leyenda = crear('p', 'zfig-leyenda', corteDe(datos, 0));
    leyenda.hidden = true;
    lienzo.appendChild(leyenda);

    // ---- zoom y arrastre: se mueve el viewBox del dibujo, así el vector queda nítido a cualquier aumento.
    //      Rueda (en la presentación, o con Ctrl en la vista previa), pellizco, doble clic, botones − + y arrastre.
    //      datos.zoomMax sube el tope en figuras con detalle fino (uniones, bulones).
    var giroArr = null, zoom = { z: 1, x: 0, y: 0 }, ZMAX = +datos.zoomMax > 24 ? Math.min(+datos.zoomMax, 200) : 24, punteros = {}, arrastre = null, pinza = null, trazoBase = 1, ZFINO = 8;
    // el trazo no escala con el dibujo (figura.css: vector-effect non-scaling-stroke), así que el detalle chico nunca queda
    // tapado por su línea; al acercar se engrosa apenas, hasta 1,8 veces, para que las piezas grandes se lean bien
    // Cambiar --zfig-trazo es caro: la variable la heredan todos los nodos del dibujo (unos 18.000) y el navegador les
    // recalcula el estilo a todos. Hacerlo en cada paso de la rueda llevaba el zoom a 420 ms por paso (medido el 20/11:
    // docs\propuestas\2026-11-20_lentitud-figuras.md). Por eso la rueda y el pellizco lo dejan para cuando el zoom se queda
    // quieto (ESPERA_TRAZO); los botones, el doble clic y el zoom por código lo aplican en el momento, como antes.
    // La espera se cuenta desde que el paso anterior ya se pintó (rAF y recién ahí el reloj): con un reloj solo, como
    // cada paso tarda más que la espera, el trazo se aplicaba igual entre paso y paso.
    var relojTrazo = 0, cuadroTrazo = 0, trazoPendiente = false, ESPERA_TRAZO = 160;
    function soltarTrazo() { if (relojTrazo) { global.clearTimeout(relojTrazo); relojTrazo = 0; } if (cuadroTrazo) { global.cancelAnimationFrame(cuadroTrazo); cuadroTrazo = 0; } trazoPendiente = false; }
    function trazoLuego() {
      soltarTrazo(); trazoPendiente = true;
      cuadroTrazo = global.requestAnimationFrame(function () { cuadroTrazo = 0; relojTrazo = global.setTimeout(function () { relojTrazo = 0; if (!destruido) ponerTrazo(); }, ESPERA_TRAZO); });
    }
    function ponerTrazo() {
      soltarTrazo();
      var t = zoom.z > 1 ? (trazoBase * Math.min(1.8, Math.pow(zoom.z, 0.2))).toFixed(3) : trazoBase.toFixed(2);
      if (el.style.getPropertyValue('--zfig-trazo') !== t) el.style.setProperty('--zfig-trazo', t);
    }
    var cajaZoom = crear('div', 'zfig-zoom'), txtZoom = crear('span', '', '100 %');
    function botonZoom(texto, rotulo, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = texto; b.setAttribute('aria-label', rotulo); b.title = rotulo;
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
      cajaZoom.appendChild(b); return b;
    }
    // ---- arrastre por desplazamiento (20/11). Mover el viewBox en cada cuadro obligaba a pintar de nuevo todo el dibujo
    //      (12.000 a 16.000 trazos): 90 a 170 ms por cuadro. Mientras se arrastra, el dibujo ya pintado se desplaza con
    //      transform en una capa propia (16 a 24 ms por cuadro) y el viewBox se mueve una sola vez, al soltar. La capa lleva
    //      overflow visible para que lo que entra por los bordes ya esté pintado, y el lienzo recorta en su lugar (ocupan la
    //      misma caja). Se arma solo durante el arrastre: dejarla armada con zoom triplicaba el costo de la rueda en Onix.
    //      Mediciones y descartes: docs/propuestas/2026-11-20_lentitud-figuras.md.
    var capa = null;
    function armarCapa() {
      if (capa) return;
      capa = { svg: svg, recorte: lienzo.style.overflow };
      svg.style.overflow = 'visible'; svg.style.willChange = 'transform'; lienzo.style.overflow = 'hidden';
    }
    function soltarCapa() {
      if (!capa) return;
      var c = capa; capa = null;
      c.svg.style.transform = ''; c.svg.style.willChange = ''; c.svg.style.overflow = ''; lienzo.style.overflow = c.recorte;
    }
    function acotar() {
      var w = vistaW / zoom.z, h = vistaH / zoom.z;
      zoom.x = Math.max(-w * 0.3, Math.min(vistaW - w * 0.7, zoom.x));
      zoom.y = Math.max(-h * 0.3, Math.min(vistaH - h * 0.7, zoom.y));
    }
    function ponerVista(trazoDespues) {
      var w = vistaW / zoom.z, h = vistaH / zoom.z;
      soltarCapa();   // todo cambio real de encuadre deshace el desplazamiento: el viewBox nuevo ya lo incluye
      if (zoom.z <= 1.001) {
        zoom.z = 1; zoom.x = 0; zoom.y = 0;
        svg.setAttribute('viewBox', '0 0 ' + vistaW + ' ' + vistaH); el.removeAttribute('data-zoom');
      } else {
        acotar();
        svg.setAttribute('viewBox', zoom.x.toFixed(2) + ' ' + zoom.y.toFixed(2) + ' ' + w.toFixed(2) + ' ' + h.toFixed(2));
        el.setAttribute('data-zoom', zoom.z.toFixed(2));
      }
      // detalle fino (uniones en sitio, hasta el bulón): figura.css muestra .zfig-fino y oculta .zfig-grueso recién desde ZFINO
      if (zoom.z >= ZFINO) el.setAttribute('data-fino', ''); else el.removeAttribute('data-fino');
      txtZoom.textContent = Math.round(zoom.z * 100) + ' %';
      if (trazoDespues) trazoLuego(); else ponerTrazo();
      // si el encuadre cambió en medio de un arrastre (rueda o teclas con el botón apretado), el arrastre sigue desde acá
      if (arrastre) { arrastre.x = arrastre.ux; arrastre.y = arrastre.uy; arrastre.vx = zoom.x; arrastre.vy = zoom.y; arrastre.k = puntoDibujo(arrastre.ux, arrastre.uy).k; }
    }
    // punto del dibujo que está bajo una posición de pantalla, y px de pantalla por unidad del dibujo
    function puntoDibujo(cx, cy) {
      // la matriz del propio SVG ya tiene en cuenta el encuadre (preserveAspectRatio): el punto queda bajo el cursor aunque
      // el lienzo sea más ancho que el dibujo y este vaya apoyado a la izquierda
      try {
        var mt = svg.getScreenCTM();
        if (mt && mt.a > 0 && typeof global.DOMPoint === 'function') { var q = new global.DOMPoint(cx, cy).matrixTransform(mt.inverse()); return { x: q.x, y: q.y, k: mt.a }; }
      } catch (err) { /* sin matriz: se calcula a mano, con el dibujo centrado */ }
      var r = svg.getBoundingClientRect(), w = vistaW / zoom.z, h = vistaH / zoom.z;
      var k = Math.min(r.width / w, r.height / h) || 1;
      return { x: zoom.x + (cx - r.left - (r.width - w * k) / 2) / k, y: zoom.y + (cy - r.top - (r.height - h * k) / 2) / k, k: k };
    }
    function zoomEn(factor, cx, cy, trazoDespues) {
      var r = svg.getBoundingClientRect();
      if (cx == null) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
      var p = puntoDibujo(cx, cy), z = Math.max(1, Math.min(ZMAX, zoom.z * factor));
      zoom.x = p.x - (p.x - zoom.x) * (zoom.z / z); zoom.y = p.y - (p.y - zoom.y) * (zoom.z / z); zoom.z = z;
      ponerVista(trazoDespues);
    }
    function encuadrar() { zoom.z = 1; ponerVista(); }
    // enfocar(cx, cy, z): centra el punto (cx, cy) del dibujo, en unidades del viewBox, con aumento z
    function enfocar(cx, cy, z) {
      zoom.z = Math.max(1, Math.min(ZMAX, +z || 1));
      zoom.x = (+cx || 0) - vistaW / zoom.z / 2; zoom.y = (+cy || 0) - vistaH / zoom.z / 2;
      ponerVista();
    }
    botonZoom('−', 'Alejar', function () { zoomEn(1 / 1.6); });
    cajaZoom.appendChild(txtZoom);
    botonZoom('+', 'Acercar', function () { zoomEn(1.6); });
    botonZoom('⤢', 'Ver la figura entera', encuadrar);

    // ---- giro por vistas: datos.vistas = [{ nombre, archivo }, …]. La primera es el SVG de los datos; las demás se cargan
    //      al girar (figuras/<archivo>.js) y traen su SVG, su vista explotada, sus ejes y su silueta. El paso, las capas
    //      y el modo se mantienen; el zoom vuelve a la figura entera.
    // v2.7 (04/12, Conra): sin giro 3D. Cargar y preparar las 24 vistas trababa la animación de obra: queda solo la vista
    // principal, con la línea de tiempo, la velocidad y la pausa. Para volver a activarlo: ZLTFigura.giro = true.
    var vistas = ZLTFigura.giro && Array.isArray(datos.vistas) && datos.vistas.length > 1 ? datos.vistas : null;
    var nVista = 0, pedidoGiro = 0, siluetaAct = datos.silueta, txtGiro = null, rotuloGiro = null, relojGiro = 0;
    function pintarGiro(avisar, texto) {
      if (!vistas) return;
      txtGiro.textContent = (nVista + 1) + '/' + vistas.length;
      var nombre = trVista(nVista + 1, vistas.length) + (vistas[nVista].nombre ? ' · ' + vistas[nVista].nombre : '');
      txtGiro.title = nombre;
      rotuloGiro.textContent = texto || nombre;
      if (avisar) {
        rotuloGiro.setAttribute('data-ver', '');
        if (relojGiro) global.clearTimeout(relojGiro);
        relojGiro = global.setTimeout(function () { relojGiro = 0; rotuloGiro.removeAttribute('data-ver'); }, 2600);
      }
    }
    // vistaPedida es la última vista que se pidió (puede estar cargando); nVista, la que se está mostrando
    var vistaPedida = 0, VX0 = VX, VY0 = VY;
    function ponerGiro(i) {
      if (!vistas || destruido) return;
      i = Math.round(+i);
      if (!(i >= 0 && i < vistas.length) || i === vistaPedida) return;   // fuera de rango no se «da la vuelta»: se ignora
      vistaPedida = i;
      var pedido = ++pedidoGiro;
      el.setAttribute('data-girando', '');
      (i === 0 ? Promise.resolve(datos) : ZLTFigura.cargar(vistas[i].archivo)).then(function (v) {
        if (destruido || pedido !== pedidoGiro) return;
        if (i > 0 && v.de && v.de !== datos.id) throw new Error('ZLTFigura: la vista "' + vistas[i].archivo + '" es de otra figura (' + v.de + ').');
        if (i > 0) v = enIngles(v, datos.id);
        var nuevo = molde(v).cloneNode(true);                              // si el SVG no sirve falla acá, antes de tocar nada
        nuevo.setAttribute('preserveAspectRatio', svg.getAttribute('preserveAspectRatio') || 'xMidYMid meet');
        nuevo.setAttribute('class', ((nuevo.getAttribute('class') || '') + ' zfig-entra').trim());
        if (giroArr && svg.style.transform) nuevo.style.transform = svg.style.transform.replace(/rotateY\((-?[\d.]+)deg\)/, function (m, a) { return 'rotateY(' + (-a) + 'deg)'; });
        lienzo.replaceChild(nuevo, svg);
        svg = nuevo; nVista = i;
        if (cuadroVisto >= 0 && !giroArr) ocultarCuadro();
        VX = Array.isArray(v.vx) ? v.vx : VX0;
        VY = Array.isArray(v.vy) ? v.vy : VY0;
        siluetaAct = v.silueta || null;
        ponerNorte();
        if (estilo) estilo.textContent = reglasDe({ capas: datos.capas, explotar: v.explotar }, '.zfig[data-zfig-inst="' + inst + '"]');
        if (!giroArr) punteros = {};   // v2.1: si se está girando con el mouse, el arrastre sigue
        arrastre = null; pinza = null;
        el.removeAttribute('data-arrastre');
        leerSvg();
        zoom.z = 1; ponerVista();
        el.removeAttribute('data-girando');
        pintarGiro(!(giroArr && orbita));
        sinAnimacion(refrescar);
      }).catch(function (err) {
        if (destruido || pedido !== pedidoGiro) return;
        vistaPedida = nVista;
        el.removeAttribute('data-girando');
        pintarGiro(true, 'No se pudo cargar esa vista');
        if (global.console && console.error) console.error(err);
      });
    }
    // gira desde la vista pedida, no desde la mostrada: dos toques seguidos avanzan dos vistas aunque la primera no haya cargado
    function girar(d) { if (vistas) ponerGiro(((vistaPedida + (d < 0 ? -1 : 1) * (orbita ? 2 : 1)) % vistas.length + vistas.length) % vistas.length); }
    // v2.1 (04/12, Conra): órbita. Con más de 4 vistas (una cada pocos grados, dibujadas por el kit) el giro es libre:
    // arrastrar recorre las vistas en continuo. Se cargan todas de antemano para que el giro no espere.
    var orbita = !!(vistas && vistas.length > 4), precargada = false;
    function precargar() {
      if (!orbita || precargada || destruido) return;
      precargada = true;
      vistas.slice(1).reduce(function (cad, v) {
        return cad.then(function () { if (destruido) return; return ZLTFigura.cargar(v.archivo).then(function (d) { try { molde(d); } catch (e) {} }, function () {}); });
      }, Promise.resolve());
    }
    if (orbita) { el.setAttribute('data-orbita', ''); global.setTimeout(precargar, 900); }
    // v2.4 (04/12, Conra): giro fluido. Cambiar el SVG entero (miles de piezas) en cada paso del arrastre es lento en una
    // notebook. Por eso, con la figura quieta, se dibuja de antemano cada vista como imagen, en el estado en que está
    // (mismo paso, mismas capas), y al arrastrar se pasan esas imágenes, como un video. Al soltar vuelve el dibujo real
    // de la vista donde quedó. Si cambia el paso, las capas o el tamaño, las imágenes se rehacen.
    var cuadros = {}, claveCuadros = '', estadoCuadros = null, datosVista = [], lienzoCuadro = null, cuadroVisto = -1, relojCuadros = 0, armandoCuadros = false;
    function claveActual() {
      var e = estado(), r = svg.getBoundingClientRect();
      return [e.modo, e.paso, e.fin, e.capasOff.join(' '), e.explotada, e.modulos, ZLTFigura.idioma, Math.round(r.width), Math.round(r.height)].join('|');
    }
    function datosDeVista(i) {
      if (i === 0) return Promise.resolve(datos);
      if (datosVista[i]) return Promise.resolve(datosVista[i]);
      return ZLTFigura.cargar(vistas[i].archivo).then(function (v) {
        v = enIngles(v, datos.id);
        var m = {}; for (var k in datos) if (propio(datos, k)) m[k] = datos[k];
        ['svg', 'explotar', 'vx', 'vy', 'silueta'].forEach(function (k) { if (v[k] != null) m[k] = v[k]; });
        datosVista[i] = m; return m;
      });
    }
    function hacerCuadro(i, clave) {
      return datosDeVista(i).then(function (d) {
        if (destruido || clave !== claveCuadros) return;
        var r = svg.getBoundingClientRect(), dpr = Math.min(2, global.devicePixelRatio || 1);
        var W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
        var s = ZLTFigura.congelar(d, estadoCuadros, { autonomo: true });
        s.setAttribute('width', String(W)); s.setAttribute('height', String(H));
        if (!s.getAttribute('xmlns')) s.setAttribute('xmlns', SVGNS);
        var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)], { type: 'image/svg+xml' }));
        return new Promise(function (ok, mal) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = mal; im.src = url; }).then(function (im) {
          URL.revokeObjectURL(url);
          if (destruido || clave !== claveCuadros) return;
          var c = document.createElement('canvas'); c.width = W; c.height = H;
          c.getContext('2d').drawImage(im, 0, 0, W, H);
          cuadros[i] = c;
        }, function () { URL.revokeObjectURL(url); });
      });
    }
    function armarCuadros() {
      if (!orbita || destruido || !el.isConnected || zoom.z > 1) return;
      var clave = claveActual();
      if (clave === claveCuadros && armandoCuadros) return;
      if (clave !== claveCuadros) { cuadros = {}; claveCuadros = clave; estadoCuadros = estado(); }
      var orden = [], n = vistas.length, k;
      for (k = 0; k < n; k++) { var a = (nVista + k) % n, b = (nVista - k + n) % n; if (orden.indexOf(a) < 0) orden.push(a); if (orden.indexOf(b) < 0) orden.push(b); }
      orden = orden.filter(function (i) { return !cuadros[i]; });
      if (!orden.length) return;
      armandoCuadros = true;
      (function siguiente() {
        if (destruido || clave !== claveCuadros || !orden.length) { armandoCuadros = false; return; }
        var i = orden.shift();
        hacerCuadro(i, clave).then(null, function () {}).then(function () { global.setTimeout(siguiente, giroArr ? 250 : 30); });
      })();
    }
    function pedirCuadros() {   // con la figura quieta un momento
      if (!orbita) return;
      if (relojCuadros) global.clearTimeout(relojCuadros);
      relojCuadros = global.setTimeout(function () { relojCuadros = 0; if (!andando && !giroArr) armarCuadros(); }, 1200);
    }
    function mostrarCuadro(i) {
      var c = cuadros[i]; if (!c) return false;
      if (!lienzoCuadro) { lienzoCuadro = crear('canvas', 'zfig-cuadro'); lienzoCuadro.setAttribute('aria-hidden', 'true'); }
      if (lienzoCuadro.parentNode !== lienzo) lienzo.insertBefore(lienzoCuadro, svg.nextSibling);
      var r = svg.getBoundingClientRect(), rl = lienzo.getBoundingClientRect();
      var st = lienzoCuadro.style;
      st.left = (r.left - rl.left) + 'px'; st.top = (r.top - rl.top) + 'px'; st.width = r.width + 'px'; st.height = r.height + 'px';
      if (lienzoCuadro.width !== c.width || lienzoCuadro.height !== c.height) { lienzoCuadro.width = c.width; lienzoCuadro.height = c.height; }
      var g = lienzoCuadro.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(c, 0, 0);
      lienzoCuadro.hidden = false; svg.style.visibility = 'hidden';
      cuadroVisto = i;
      var dv = i === 0 ? datos : datosVista[i];
      if (norte && dv && dv.vx && dv.vy) { var an = ZLTFigura.anguloNorte(datos.id, dv.vx, dv.vy); if (an != null) norte.style.setProperty('--zfig-norte', an.toFixed(1) + 'deg'); }
      if (txtGiro) txtGiro.textContent = (i + 1) + '/' + vistas.length;
      return true;
    }
    function ocultarCuadro() { cuadroVisto = -1; if (lienzoCuadro) lienzoCuadro.hidden = true; svg.style.visibility = ''; }
    if (orbita) { global.setTimeout(pedirCuadros, 1500); global.addEventListener('resize', pedirCuadros); }
    if (vistas) {
      cajaZoom.appendChild(crear('i', 'zfig-zoom-sep'));
      botonZoom('⟲', 'Girar la figura (sentido antihorario)', function () { girar(1); });
      txtGiro = crear('span', 'zfig-giro-n', '');
      cajaZoom.appendChild(txtGiro);
      botonZoom('⟳', 'Girar la figura (sentido horario)', function () { girar(-1); });
      lienzo.appendChild(crear('span', 'zfig-giro-ayuda', tr('Arrastrá para girar')));
      rotuloGiro = crear('span', 'zfig-giro-nombre', '');
      rotuloGiro.setAttribute('aria-live', 'polite');
      lienzo.appendChild(rotuloGiro);
      el.setAttribute('data-vistas', String(vistas.length));
      pintarGiro(false);
    }
    lienzo.appendChild(cajaZoom);
    var norte = ZLTFigura.brujula(datos);
    if (norte) lienzo.appendChild(norte);
    function ponerNorte() { if (!norte) return; var a = ZLTFigura.anguloNorte(datos.id, VX, VY); if (a != null) norte.style.setProperty('--zfig-norte', a.toFixed(1) + 'deg'); }
    lienzo.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || zoom.z > 1 || (el.closest && el.closest('#escenario')))) return;   // en la vista previa la rueda sigue desplazando la página
      e.preventDefault(); zoomEn(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY, true);
    }, { passive: false });
    // los eventos del dibujo se escuchan en el lienzo, así siguen valiendo cuando el giro cambia el SVG
    lienzo.addEventListener('dblclick', function (e) { if (!svg.contains(e.target)) return; e.preventDefault(); if (zoom.z >= ZMAX / 2) encuadrar(); else zoomEn(2.5, e.clientX, e.clientY); });
    lienzo.addEventListener('pointerdown', function (e) {
      if (!svg.contains(e.target) || (e.button != null && e.button !== 0)) return;
      punteros[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(punteros);
      if (ids.length === 2) { var movido = !!capa; arrastre = null; if (movido) ponerVista(trazoPendiente); pinza = { d: Math.hypot(punteros[ids[0]].x - punteros[ids[1]].x, punteros[ids[0]].y - punteros[ids[1]].y) }; }
      else if (zoom.z <= 1 && vistas && e.pointerType !== 'touch') {
        // v2 (04/12, Conra): al 100 % arrastrar gira la figura entre sus vistas, con una inclinación 3D mientras se arrastra
        e.preventDefault();   // que el arrastre no seleccione texto
        giroArr = { x: e.clientX, y: e.clientY, base: 0, i0: vistaPedida };
        if (orbita) { var cl = claveActual(); if (cl === claveCuadros && cuadros[nVista]) { giroArr.cuadros = true; giroArr.ix = nVista; } else armarCuadros(); }
        precargar();
        try { lienzo.setPointerCapture(e.pointerId); } catch (err) {}   // en el lienzo: el SVG se reemplaza al cambiar de vista
        el.setAttribute('data-girado', '');
        el.setAttribute('data-girando-mano', '');
      }
      else if (zoom.z > 1) {
        arrastre = { x: e.clientX, y: e.clientY, ux: e.clientX, uy: e.clientY, vx: zoom.x, vy: zoom.y, k: puntoDibujo(e.clientX, e.clientY).k };
        try { svg.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, el arrastre termina al salir del dibujo */ }
        el.setAttribute('data-arrastre', '');
      }
    });
    lienzo.addEventListener('pointermove', function (e) {
      if (!punteros[e.pointerId]) return;
      punteros[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(punteros);
      if (ids.length === 2 && pinza) {
        var a = punteros[ids[0]], b = punteros[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinza.d > 0 && d > 0) { zoomEn(d / pinza.d, (a.x + b.x) / 2, (a.y + b.y) / 2, true); pinza.d = d; }
        e.preventDefault();
      } else if (giroArr) {
        // v2.1: giro continuo. Cada PASO_GIRO px de arrastre es un cuarto de vuelta: la figura se inclina hasta la mitad y
        // ahí cambia a la vista siguiente, que entra inclinada del otro lado y termina de acomodarse. Se puede seguir
        // arrastrando y dar la vuelta entera sin soltar.
        if (orbita) {
          var ix = ((giroArr.i0 + Math.round((e.clientX - giroArr.x) / 14)) % vistas.length + vistas.length) % vistas.length;
          if (giroArr.cuadros) { giroArr.ix = ix; if (ix !== cuadroVisto) mostrarCuadro(ix); }   // v2.4: imágenes ya dibujadas
          else if (ix !== vistaPedida) ponerGiro(ix);
          e.preventDefault(); return;
        }
        var PASO_GIRO = 220, dx = e.clientX - giroArr.x, r = dx - giroArr.base;
        if (r > PASO_GIRO / 2) { girar(1); giroArr.base += PASO_GIRO; r -= PASO_GIRO; }
        else if (r < -PASO_GIRO / 2) { girar(-1); giroArr.base -= PASO_GIRO; r += PASO_GIRO; }
        svg.style.transform = 'perspective(1600px) rotateY(' + (r / PASO_GIRO * 70).toFixed(1) + 'deg) rotateX(' + limitar((e.clientY - giroArr.y) / -14, -8, 8).toFixed(1) + 'deg)';
        e.preventDefault();
      } else if (arrastre) {
        arrastre.ux = e.clientX; arrastre.uy = e.clientY;
        zoom.x = arrastre.vx - (e.clientX - arrastre.x) / arrastre.k; zoom.y = arrastre.vy - (e.clientY - arrastre.y) / arrastre.k;
        acotar(); armarCapa();
        // vx, vy es el encuadre que está pintado; lo que falta para llegar al de ahora se cubre desplazando la capa
        svg.style.transform = 'translate(' + ((arrastre.vx - zoom.x) * arrastre.k).toFixed(1) + 'px,' + ((arrastre.vy - zoom.y) * arrastre.k).toFixed(1) + 'px)';
        e.preventDefault();
      }
    });
    function soltar(e) {
      if (giroArr && orbita) {
        var conCuadros = giroArr.cuadros, fin = giroArr.ix;
        giroArr = null; el.removeAttribute('data-girando-mano'); delete punteros[e.pointerId];
        if (conCuadros && cuadroVisto >= 0) { if (fin === nVista && fin === vistaPedida) ocultarCuadro(); else ponerGiro(fin); }   // el dibujo real reemplaza la imagen cuando carga
        pintarGiro(true); return;
      }
      if (giroArr) { var gr = e.clientX - giroArr.x - giroArr.base; giroArr = null; svg.style.transform = ''; el.removeAttribute('data-girando-mano'); delete punteros[e.pointerId]; if (Math.abs(gr) > 70) girar(gr > 0 ? 1 : -1); return; }
      var movido = !!capa; delete punteros[e.pointerId]; pinza = null; arrastre = null; el.removeAttribute('data-arrastre'); if (movido) ponerVista(trazoPendiente); }
    lienzo.addEventListener('pointerup', soltar); lienzo.addEventListener('pointercancel', soltar);

    var piezas, vehiculos, marcasMod;
    function leerSvg() {
    piezas = Array.prototype.map.call(svg.querySelectorAll('.pt'), function (n) {
      var t1 = n.getAttribute('data-t1');
      return { el: n, t0: +n.getAttribute('data-t0'), t1: t1 != null && t1 !== '' ? +t1 : Infinity, on: false };
    });
    vehiculos = Array.prototype.map.call(svg.querySelectorAll('.veh'), function (n) {
      var tr = {};
      try { tr = JSON.parse(n.getAttribute('data-tr') || '{}'); } catch (e) { tr = {}; }
      return { el: n, t0: +tr.t0, t1: +tr.t1, a: +tr.a, b: +tr.b, y: +tr.y || 0, m: +tr.m || 0, x0: +tr.x0 || 0, x1: tr.x1 != null ? +tr.x1 : largo, on: false };
    });
    marcasMod = Array.prototype.slice.call(svg.querySelectorAll('.mod'));
    }
    leerSvg();

    // tarjeta
    var lado = crear('div', 'zfig-lado');
    var tarjeta = crear('div', 'zfig-tarjeta');
    tarjeta.setAttribute('role', 'group');
    tarjeta.setAttribute('aria-live', 'polite');
    var ante = crear('span', 'zfig-ante'), tit = crear('b', 'zfig-tit'), dato = crear('span', 'zfig-dato');
    var lecturas = crear('div', 'zfig-lecturas');
    var etq = (mods && mods.etiquetas) || [tr('Módulos'), tr('Superficie'), tr('Portones')];
    var lecM = crear('b'), lecS = crear('b'), lecP = crear('b');
    [[etq[0], lecM], [etq[1], lecS], [etq[2], lecP]].forEach(function (par) {
      var d = crear('div', 'zfig-lectura');
      d.appendChild(crear('span', '', par[0]));
      d.appendChild(par[1]);
      lecturas.appendChild(d);
    });
    tarjeta.appendChild(ante); tarjeta.appendChild(tit); tarjeta.appendChild(dato); tarjeta.appendChild(lecturas);
    lado.appendChild(tarjeta);

    // pie
    var pie = crear('div', 'zfig-pie');
    var barra = crear('div', 'zfig-barra');

    var modos = crear('div', 'zfig-modos');
    modos.setAttribute('role', 'group');
    modos.setAttribute('aria-label', 'Vistas de la figura');
    var bObra = boton('', tr('Obra'), 'Ver la obra paso a paso');
    var bCapas = boton('', tr('Capas'), 'Ver las capas: sacar, poner y explotar');
    var bMods = boton('', tr('Módulos'), 'Elegir la cantidad de módulos');
    modos.appendChild(bObra);
    if (capas.length) modos.appendChild(bCapas);
    if (mods) modos.appendChild(bMods);

    var ctlBox = crear('div', 'zfig-ctl');
    var bAnt = boton('', null, 'Paso anterior'); ponerIcono(bAnt, 'anterior');
    var bPlay = boton('zfig-play', null, 'Reproducir la obra'); ponerIcono(bPlay, 'reproducir');
    var bSig = boton('', null, 'Paso siguiente'); ponerIcono(bSig, 'siguiente');
    ctlBox.appendChild(bAnt); ctlBox.appendChild(bPlay); ctlBox.appendChild(bSig);
    // v2 (04/12, Conra): control de velocidad de la animación
    var selVel = document.createElement('select');
    selVel.className = 'zfig-vel'; selVel.setAttribute('aria-label', 'Velocidad de la animación'); selVel.title = 'Velocidad de la animación';
    ZLTFigura.velocidades.forEach(function (v) { var o = document.createElement('option'); o.value = String(v); o.textContent = 'x' + String(v).replace('.', ','); if (v === 1) o.selected = true; selVel.appendChild(o); });
    selVel.addEventListener('change', function () { vel = +selVel.value || 1; });
    selVel.addEventListener('keydown', function (e) { e.stopPropagation(); });
    ctlBox.appendChild(selVel);

    var linea = crear('div', 'zfig-linea');
    var rango = document.createElement('input');
    rango.type = 'range'; rango.min = '0'; rango.max = String(total); rango.step = '0.01'; rango.value = '0';
    rango.setAttribute('aria-label', 'Línea de tiempo de la obra');
    var pista = crear('div', 'zfig-pista');
    var marcas = datos.pasos.map(function (p, i) {
      var m = crear('i', 'zfig-marca');
      m.style.left = (datos.inicio[i] / total * 100).toFixed(2) + '%';
      pista.appendChild(m);
      return m;
    });
    var cursor = crear('div', 'zfig-cursor');
    pista.appendChild(cursor);
    linea.appendChild(rango); linea.appendChild(pista);

    var selector = crear('div', 'zfig-selector');
    var rangoMod = null, preajustes = [];
    if (mods) {
      rangoMod = document.createElement('input');
      rangoMod.type = 'range'; rangoMod.min = String(mods.minimo || 1); rangoMod.max = String(mods.cantidad); rangoMod.step = '1';
      rangoMod.setAttribute('aria-label', 'Cantidad de módulos de ' + miles(mods.m2) + ' m²');
      selector.appendChild(rangoMod);
      (mods.preajustes || []).forEach(function (par) {
        var n = +par[0];
        if (!(n >= (mods.minimo || 1) && n <= mods.cantidad)) return;
        var b = boton('', String(par[1]), 'Marcar ' + n + ' módulos: ' + par[1]);
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { ponerModulos(n); refrescar(); });
        selector.appendChild(b);
        preajustes.push({ n: n, el: b });
      });
    }

    var bExp = boton('zfig-explotar', tr('Explotar capas'));
    bExp.setAttribute('aria-pressed', 'false');

    barra.appendChild(modos); barra.appendChild(ctlBox); barra.appendChild(linea); barra.appendChild(selector); barra.appendChild(bExp);

    var filaCapas = crear('div', 'zfig-capas');
    filaCapas.setAttribute('role', 'group');
    filaCapas.setAttribute('aria-label', 'Capas de la figura');
    var chips = capas.map(function (c) {
      var b = boton('', c.nombre, 'Capa ' + c.nombre + ': sacar o poner');
      b.setAttribute('aria-pressed', 'true');
      b.addEventListener('click', function () { alternarCapa(c); });
      filaCapas.appendChild(b);
      return { id: c.id, el: b };
    });

    var ficha = crear('dl', 'zfig-ficha');
    (datos.fichaTecnica || []).forEach(function (f) {
      var d = crear('div');
      d.appendChild(crear('dt', '', f[0]));
      d.appendChild(crear('dd', 'zfig-valor', f[1]));
      if (f[2]) d.appendChild(crear('dd', 'zfig-aclara', f[2]));
      ficha.appendChild(d);
    });
    var nota = crear('p', 'zfig-nota', [mods && mods.nota, corteDe(datos, nVista)].filter(Boolean).join(' '));

    pie.appendChild(barra); pie.appendChild(filaCapas); pie.appendChild(ficha); pie.appendChild(nota);
    marco.appendChild(lienzo); marco.appendChild(lado); marco.appendChild(pie);
    el.appendChild(marco);

    // ---- pintura del tiempo
    function esFin() { return tm.fin(T); }
    function modoActual() { return panel === 'modulos' ? 'modulos' : (panel === 'capas' ? (explotada ? 'explotada' : 'capas') : 'armado'); }

    function pintar() {
      var i, p, v, on;
      for (i = 0; i < piezas.length; i++) {
        p = piezas[i]; on = T >= p.t0 && T < p.t1;
        if (on !== p.on) { p.on = on; if (on) p.el.classList.add('on'); else p.el.classList.remove('on'); }
      }
      for (i = 0; i < vehiculos.length; i++) {
        v = vehiculos[i]; on = T >= v.t0 && T < v.t1;
        if (on !== v.on) { v.on = on; if (on) v.el.setAttribute('data-on', ''); else v.el.removeAttribute('data-on'); }
        if (on) {
          // recorrido: de x0 a x1 (por defecto, todo el largo), con y = y + m·x para calles en diagonal
          var x = v.x0 + (v.x1 - v.x0) * limitar((T - v.a) / (v.b - v.a), 0, 1), vy = v.y + v.m * x;
          v.el.setAttribute('transform', 'translate(' + (x * VX[0] + vy * VY[0]).toFixed(1) + ' ' + (x * VX[1] + vy * VY[1]).toFixed(1) + ')');
        }
      }
      var paso = tm.pasoEn(T), fin = esFin();
      if (paso !== pasoVisto || fin !== finVisto) {
        pasoVisto = paso; finVisto = fin;
        for (i = 0; i < marcas.length; i++) { if (i <= paso) marcas[i].setAttribute('data-hecho', ''); else marcas[i].removeAttribute('data-hecho'); }
        if (fin) el.setAttribute('data-fin', ''); else el.removeAttribute('data-fin');
        rango.setAttribute('aria-valuetext', paso < 0 ? 'Antes de empezar la obra' : 'Paso ' + (paso + 1) + ' de ' + N + ': ' + datos.pasos[paso].nombre);
        bCapas.disabled = false; bMods.disabled = false;   // v2 (04/12, Conra): antes quedaban apagados hasta terminar la obra y parecía que no andaban; abrirVista ya la termina
        if (!fin) { bCapas.title = 'Disponible cuando la obra está terminada'; bMods.title = bCapas.title; } else { bCapas.removeAttribute('title'); bMods.removeAttribute('title'); }
        var corte = corteDe(datos, nVista);                            // cambia al girar si la vista trae el suyo
        if (leyenda.textContent !== corte) leyenda.textContent = corte;
        leyenda.hidden = !(fin && corte) || panel === 'modulos';       // en módulos el aviso del corte va con la nota
        pintarTarjeta();
        pintarControles();
      }
      rango.value = String(T);
      var pct = (T / total * 100).toFixed(2) + '%';
      pista.style.setProperty('--zfig-p', pct);
    }

    function pintarTarjeta() {
      var paso = tm.pasoEn(T);
      lecturas.hidden = panel !== 'modulos';
      dato.hidden = panel === 'modulos';
      if (panel === 'modulos') {
        ante.textContent = 'Módulos de ' + miles(mods.m2) + ' m²';
        tit.textContent = textos.modulosTitulo || tr('Elegí cuántos módulos');
      } else if (panel === 'capas') {
        var a = aviso || (explotada
          ? { ante: tr('Vista explotada'), tit: datos.titulo || '', dato: textos.explotada || tr('Cada capa se separa para ver cómo se compone.') }
          : { ante: tr('Capas'), tit: textos.capasTitulo || tr('Capas'), dato: textos.capasAyuda || tr('Tocá una capa para sacarla o ponerla, o explotá la figura para ver cómo se compone.') });
        ante.textContent = a.ante; tit.textContent = a.tit; dato.textContent = a.dato;
      } else if (paso < 0) {
        ante.textContent = trPasos(N);
        tit.textContent = datos.titulo || '';
        dato.textContent = textos.intro || '';
      } else {
        ante.textContent = trPaso(paso + 1, N);
        tit.textContent = datos.pasos[paso].nombre;
        dato.textContent = datos.pasos[paso].dato;
      }
    }

    function pintarControles() {
      var fin = esFin(), paso = tm.pasoEn(T);
      var ic = andando ? 'pausar' : (fin ? 'repetir' : 'reproducir');
      if (bPlay.getAttribute('data-icono') !== ic) {
        bPlay.setAttribute('data-icono', ic);
        ponerIcono(bPlay, ic);
        bPlay.setAttribute('aria-label', andando ? 'Pausar' : (fin ? 'Ver la obra de nuevo' : 'Reproducir la obra'));
      }
      bAnt.disabled = paso < 0 && T <= 0;
      bSig.disabled = fin;
    }

    function ponerModulos(n) {
      if (!mods) return;
      nmod = limitar(Math.round(+n) || 0, mods.minimo || 1, mods.cantidad);
    }

    // pone todo el DOM de acuerdo con el estado
    function refrescar() {
      if (destruido) return;
      var vista = panel || 'armado', i;
      el.setAttribute('data-modo', modoActual());
      // capas sacadas y vista explotada
      var ids = [];
      for (i = 0; i < chips.length; i++) {
        var f = !!fuera[chips[i].id];
        if (f) ids.push(chips[i].id);
        chips[i].el.setAttribute('aria-pressed', f ? 'false' : 'true');
      }
      if (ids.length) el.setAttribute('data-off', ids.join(' ')); else el.removeAttribute('data-off');
      if (explotada) el.setAttribute('data-explotada', ''); else el.removeAttribute('data-explotada');
      bExp.setAttribute('aria-pressed', explotada ? 'true' : 'false');
      bExp.textContent = tr(explotada ? 'Juntar capas' : 'Explotar capas');
      // módulos
      if (mods) {
        for (i = 0; i < marcasMod.length; i++) { if (panel === 'modulos' && i < nmod) marcasMod[i].classList.add('on'); else marcasMod[i].classList.remove('on'); }
        rangoMod.value = String(nmod);
        rangoMod.setAttribute('aria-valuetext', nmod + ' módulos, ' + miles(nmod * mods.m2) + ' m²');
        lecM.textContent = String(nmod);
        lecS.textContent = miles(nmod * mods.m2) + ' m²';
        lecP.textContent = String(nmod * (mods.portonPorModulo || 1));
        for (i = 0; i < preajustes.length; i++) preajustes[i].el.setAttribute('aria-pressed', preajustes[i].n === nmod ? 'true' : 'false');
      }
      // qué se ve en el pie
      ctlBox.hidden = vista !== 'armado';
      linea.hidden = vista !== 'armado';
      selector.hidden = vista !== 'modulos';
      bExp.hidden = vista !== 'capas';
      filaCapas.hidden = vista !== 'capas';
      ficha.hidden = vista !== 'modulos' || !ficha.firstChild;
      nota.textContent = [mods && mods.nota, corteDe(datos, nVista)].filter(Boolean).join(' ');   // el corte puede cambiar al girar
      nota.hidden = vista !== 'modulos' || !nota.textContent;
      bObra.setAttribute('aria-pressed', vista === 'armado' ? 'true' : 'false');
      bCapas.setAttribute('aria-pressed', vista === 'capas' ? 'true' : 'false');
      bMods.setAttribute('aria-pressed', vista === 'modulos' ? 'true' : 'false');
      pasoVisto = null; // fuerza tarjeta y controles
      pintar();
      emitir();
      medir();
    }

    function estado() {
      var off = [];
      for (var i = 0; i < capas.length; i++) if (fuera[capas[i].id]) off.push(capas[i].id);
      var e = { modo: modoActual(), paso: tm.pasoEn(T), fin: esFin(), capasOff: off, explotada: explotada, modulos: nmod, reproduciendo: andando, t: Math.round(T * 1000) / 1000 };
      if (vistas) e.vista = nVista;
      return e;
    }
    function emitir() {
      if (orbita) pedirCuadros();
      var e = estado();
      var f = [e.modo, e.paso, e.fin, e.capasOff.join(' '), e.explotada, e.modulos, e.reproduciendo, e.vista].join('|');
      if (f === firma) return;
      firma = f;
      if (listo && typeof opciones.alCambiar === 'function') {
        try { opciones.alCambiar(e); } catch (err) { if (global.console && console.error) console.error(err); }
      }
    }

    // ---- reproducción
    function parar() {
      andando = false;
      if (raf) { global.cancelAnimationFrame(raf); raf = 0; }
    }
    function cuadro(ahora) {
      raf = 0;
      if (!andando || destruido) return;
      var dt = Math.min(0.25, Math.max(0, (ahora - ultimo) / 1000));
      ultimo = ahora;
      T = Math.min(limite, T + dt * vel);
      pintar();
      if (T >= limite) { parar(); pintarControles(); emitir(); return; }
      emitir();
      raf = global.requestAnimationFrame(cuadro);
    }
    function andar(hasta) {
      limite = hasta;
      andando = true;
      ultimo = global.performance && performance.now ? performance.now() : Date.now();
      if (raf) global.cancelAnimationFrame(raf);
      raf = global.requestAnimationFrame(cuadro);
      pintar(); pintarControles(); emitir();
    }
    // si se vuelve a una obra sin terminar, capas y módulos se cierran y todo vuelve a su lugar (como en la v10)
    function soltarPaneles() { panel = null; explotada = false; fuera = {}; aviso = null; }
    function terminar() { parar(); T = total; }

    function sinAnimacion(fn) {
      var ya = el.hasAttribute('data-quieto');
      el.setAttribute('data-quieto', '');
      try { fn(); } finally {
        void el.offsetWidth; // obliga a calcular los estilos con las transiciones apagadas
        if (!ya) el.removeAttribute('data-quieto');
      }
    }

    // ---- acciones
    function abrirVista(p) {
      if (p === 'capas' && !capas.length) p = null;
      if (p === 'modulos' && !mods) p = null;
      if (p && !esFin()) terminar();
      if (p !== 'capas') { explotada = false; fuera = {}; }
      aviso = null;
      panel = p;
      refrescar();
    }
    function alternarCapa(c) {
      if (panel !== 'capas') return;
      var estaba = !!fuera[c.id];
      if (estaba) delete fuera[c.id]; else fuera[c.id] = true;
      aviso = { ante: tr(estaba ? 'Capa' : 'Capa oculta'), tit: c.nombre, dato: c.dato || '' };
      refrescar();
    }
    function explotar(v) {
      v = v == null ? !explotada : !!v;
      if (v === explotada && (!v || panel === 'capas')) return;
      if (!capas.length) return;
      if (v) { if (!esFin()) terminar(); panel = 'capas'; }
      explotada = v;
      aviso = v ? null : (panel === 'capas' ? { ante: tr('Capas'), tit: textos.capasTitulo || tr('Capas'), dato: tr('Capas en su lugar.') } : null);
      refrescar();
    }
    function siguiente() {
      if (panel || esFin()) return false;
      var prox = tm.pasoEn(T) + 1;
      parar();
      if (prox > N - 1) { T = total; refrescar(); return true; }
      if (reducido) { T = tm.descanso(prox); refrescar(); return true; }
      T = datos.inicio[prox];
      andar(tm.descanso(prox));
      return true;
    }
    function anterior() {
      if (panel) { abrirVista(null); return true; }
      var paso = tm.pasoEn(T);
      if (paso < 0 && T <= 0) return false;
      parar();
      T = tm.descanso(paso - 1);
      refrescar();
      return true;
    }
    function reproducir() {
      if (panel) { soltarPaneles(); }
      if (reducido) { terminar(); refrescar(); return; }
      if (esFin()) T = 0;
      refrescar();
      andar(total);
    }
    function pausar() {
      if (!andando) return;
      parar(); pintarControles(); emitir();
    }
    function aplicar(p) {
      if (!p || typeof p !== 'object' || destruido) return;
      var reanudar = p.reproduciendo === true;
      sinAnimacion(function () {
        parar();
        T = tiempoDe(tm, p, T);
        var m = p.modo;
        if (!esFin() || m === 'armado') soltarPaneles();
        else if (m === 'modulos' && mods) { panel = 'modulos'; explotada = false; fuera = {}; aviso = null; }
        else if (capas.length) {
          if (m === 'capas' || m === 'explotada') { panel = 'capas'; explotada = m === 'explotada'; aviso = null; }
          if (Array.isArray(p.capasOff) && (p.capasOff.length || panel === 'capas')) {
            fuera = {};
            p.capasOff.forEach(function (id) { for (var i = 0; i < capas.length; i++) if (capas[i].id === id) fuera[id] = true; });
            panel = 'capas'; aviso = null;
          }
          if (p.explotada === true) { explotada = true; panel = 'capas'; aviso = null; }
          else if (p.explotada === false && m !== 'explotada') explotada = false;
        }
        if (p.modulos != null) ponerModulos(p.modulos);
        refrescar();
      });
      if (reanudar && !esFin() && !reducido) andar(total);
      if (vistas && p.vista != null && isFinite(+p.vista)) ponerGiro(+p.vista);
    }

    // ---- eventos de la interfaz
    bObra.addEventListener('click', function () { abrirVista(null); });
    bCapas.addEventListener('click', function () { abrirVista('capas'); });
    bMods.addEventListener('click', function () { abrirVista('modulos'); });
    bAnt.addEventListener('click', function () { anterior(); });
    bSig.addEventListener('click', function () { siguiente(); });
    bPlay.addEventListener('click', function () { if (andando) pausar(); else reproducir(); });
    bExp.addEventListener('click', function () { explotar(); });
    rango.addEventListener('input', function () {
      parar();
      T = limitar(+rango.value || 0, 0, total);
      if (!esFin() && (panel || explotada)) soltarPaneles();
      refrescar();
    });
    if (rangoMod) rangoMod.addEventListener('input', function () { ponerModulos(rangoMod.value); refrescar(); });

    // ---- medida: forma del marco y grosor de línea según el tamaño real
    var obs = null;
    // ¿La tarjeta, arriba a la derecha, taparía el dibujo? Se mide con la forma ancha puesta y contra la silueta
    // superior de la figura (datos.silueta: base, piezas, vista explotada y vehículos). Usa el peor caso de tarjeta
    // (la de módulos, que es la más ancha, y una línea de texto de más) para que la forma no cambie de un paso a otro.
    // Devuelve null si la figura no trae silueta.
    function tarjetaTapa(fs) {
      var sil = orbita ? datos.silueta : siluetaAct;   // v2.1: en la órbita la forma se decide con la vista de frente y no salta al girar
      if (!sil || !Array.isArray(sil.arriba) || !(sil.paso > 0)) return null;
      var rz = lienzo.getBoundingClientRect(), rl = lado.getBoundingClientRect();
      if (!rz.width || !rz.height) return null;
      var esc = Math.min(rz.width / vistaW, rz.height / vistaH);
      var ox = 0, oy = (rz.height - vistaH * esc) / 2; // en la forma ancha el dibujo se apoya a la izquierda
      var ancho = Math.max(rl.width, Math.min((mods ? 24.5 : 21) * fs, rz.width * 0.6));
      var alto = Math.max(rl.height, 8.4 * fs) + 0.8 * fs;
      var x0 = (rl.right - rz.left - ancho - 0.6 * fs - ox) / esc, x1 = (rl.right - rz.left - ox) / esc;
      var yb = (rl.top - rz.top + alto - oy) / esc;
      var i0 = Math.max(0, Math.floor(x0 / sil.paso)), i1 = Math.min(sil.arriba.length - 1, Math.floor(x1 / sil.paso));
      for (var i = i0; i <= i1; i++) if (sil.arriba[i] < yb) return true;
      return false;
    }
    var anchoTarjeta = null;
    function altoTarjetaMax() {
      var guardado = [ante.textContent, tit.textContent, dato.textContent, dato.hidden, lecturas.hidden], max = 0;
      function probar(a, t, d, conLecturas) {
        ante.textContent = a; tit.textContent = t; dato.textContent = d;
        dato.hidden = !!conLecturas; lecturas.hidden = !conLecturas;
        max = Math.max(max, lado.offsetHeight);
      }
      lado.style.minHeight = '';
      probar(trPasos(N), datos.titulo || '', textos.intro || '');
      for (var i = 0; i < N; i++) probar(trPaso(i + 1, N), datos.pasos[i].nombre, datos.pasos[i].dato);
      if (capas.length) {
        probar(tr('Capas'), textos.capasTitulo || tr('Capas'), textos.capasAyuda || tr('Tocá una capa para sacarla o ponerla, o explotá la figura para ver cómo se compone.'));
        probar(tr('Vista explotada'), datos.titulo || '', textos.explotada || tr('Cada capa se separa para ver cómo se compone.'));
      }
      if (mods) probar('Módulos de ' + miles(mods.m2) + ' m²', textos.modulosTitulo || 'Elegí cuántos módulos', '', true);
      ante.textContent = guardado[0]; tit.textContent = guardado[1]; dato.textContent = guardado[2]; dato.hidden = guardado[3]; lecturas.hidden = guardado[4];
      return Math.ceil(max);
    }
    function medir() {
      if (destruido) return;
      var w = el.clientWidth, h = el.clientHeight;
      if (!w) return;
      var fs = parseFloat(global.getComputedStyle(el).fontSize) || 16;
      // ancha: figura a todo el ancho y tarjeta al costado, sobre la esquina vacía del dibujo. Angosta: tarjeta arriba.
      var forma = 'angosta';
      if (w >= 48 * fs && h > 0 && w / h >= 1.2) {
        if (el.getAttribute('data-forma') !== 'ancha') el.setAttribute('data-forma', 'ancha');
        var tapa = tarjetaTapa(fs);
        if (tapa === null ? w >= 66 * fs : !tapa) forma = 'ancha';
      }
      if (el.getAttribute('data-forma') !== forma) el.setAttribute('data-forma', forma);
      // v2 (04/12, Conra): en la forma angosta la tarjeta va arriba del dibujo; si su alto cambia de un paso a otro, el
      // dibujo se achica y se agranda mientras avanza la obra (se notaba más acelerada). La tarjeta toma el alto del paso
      // más largo y el dibujo queda siempre del mismo tamaño.
      if (forma === 'angosta') { if (anchoTarjeta !== w) { anchoTarjeta = w; lado.style.minHeight = altoTarjetaMax() + 'px'; } }
      else if (anchoTarjeta !== null) { anchoTarjeta = null; lado.style.minHeight = ''; }
      // ancha: si sobra ancho (contenedor bajo), el dibujo va a la izquierda y la tarjeta queda al lado, sin taparlo
      var par = forma === 'ancha' ? 'xMinYMid meet' : 'xMidYMid meet';
      if (svg.getAttribute('preserveAspectRatio') !== par) svg.setAttribute('preserveAspectRatio', par);
      if (w < 36 * fs) { if (!el.hasAttribute('data-chico')) el.setAttribute('data-chico', ''); }
      else if (el.hasAttribute('data-chico')) el.removeAttribute('data-chico');
      var lw = lienzo.clientWidth, lh = lienzo.clientHeight;
      if (lw && lh) {
        var esc = Math.min(lw / vistaW, lh / vistaH);
        trazoBase = limitar(esc * 1.25, 0.5, 1) * (+datos.trazo > 0 ? +datos.trazo : 1);   // datos.trazo afina la línea en figuras de escala chica (un parque entero)
        ponerTrazo();
      }
    }
    if (typeof global.ResizeObserver === 'function') {
      obs = new global.ResizeObserver(function () { medir(); });
      obs.observe(el);
    }

    // ---- API
    var ctl = {
      el: el,
      datos: datos,
      estado: estado,
      aplicar: aplicar,
      modo: function (nombre) {
        if (nombre === 'armado') abrirVista(null);
        else if (nombre === 'capas') { explotada = false; abrirVista('capas'); }
        else if (nombre === 'modulos') abrirVista('modulos');
        else if (nombre === 'explotada') explotar(true);
      },
      siguiente: siguiente,
      anterior: anterior,
      reproducir: reproducir,
      pausar: pausar,
      explotar: explotar,
      // panel(n): abre n; si n ya está abierto lo cierra. Con el segundo argumento se fuerza: true abre, false cierra.
      panel: function (nombre, forzar) {
        if (nombre !== 'capas' && nombre !== 'modulos') { abrirVista(null); return; }
        var abierto = panel === nombre;
        var abrir = forzar == null ? !abierto : !!forzar;
        if (abrir && !abierto) abrirVista(nombre);
        else if (!abrir && abierto) abrirVista(null);
      },
      medir: medir,
      // zoom: acercar y alejar sobre el centro, encuadrar vuelve a la figura entera, aumento() devuelve el factor actual
      acercar: function () { zoomEn(1.6); },
      alejar: function () { zoomEn(1 / 1.6); },
      encuadrar: encuadrar,
      enfocar: enfocar,
      aumento: function () { return zoom.z; },
      // giro: girar(1) pasa a la vista siguiente (antihorario), girar(-1) a la anterior; vista() es la actual y vistas() cuántas hay
      girar: girar,
      ponerVista: ponerGiro,
      velocidad: function (v) { if (v != null && +v > 0) { vel = +v; selVel.value = String(vel); } return vel; },
      vista: function () { return nVista; },
      vistas: function () { return vistas ? vistas.length : 1; },
      destruir: function () {
        if (destruido) return;
        destruido = true;
        parar();
        if (obs) obs.disconnect();
        if (marco.parentNode === el) el.removeChild(marco);
        ['data-figura', 'data-zfig-inst', 'data-compacto', 'data-quieto', 'data-modo', 'data-off', 'data-explotada', 'data-fin', 'data-forma', 'data-chico', 'data-zoom', 'data-fino', 'data-arrastre', 'data-vistas', 'data-girando'].forEach(function (a) { el.removeAttribute(a); });
        if (relojGiro) global.clearTimeout(relojGiro);
        soltarTrazo(); soltarCapa();
        ['--zfig-acento', '--zfig-acc-luz', '--zfig-acc-sombra', '--zfig-ar', '--zfig-trazo'].forEach(function (v) { el.style.removeProperty(v); });
        el.classList.remove('zfig-comp');
        if (!teniaZfig) el.classList.remove('zfig');
        if (el.__zfig === ctl) { try { delete el.__zfig; } catch (e) { el.__zfig = null; } }
      }
    };
    el.__zfig = ctl;

    // ---- estado inicial, sin animación
    T = reducido ? total : 0;
    aplicar(opciones.estado && typeof opciones.estado === 'object' ? opciones.estado : {});
    listo = true; // alCambiar avisa de los cambios posteriores al montaje, no del estado inicial
    return ctl;
  };

  // ------------------------------------------------------------------ vista fija
  // Reglas mínimas para que la vista fija se pinte sola (opciones.autonomo), por ejemplo al serializarla
  // como imagen. "&" es el prefijo propio de cada vista. Tienen que acompañar a la sección 1 de figura.css.
  var CSS_FIJO = [
    '&{--anatomy-paper:#fbfbfa;--anatomy-face:#fff;--anatomy-top:#fff;--anatomy-shade-0:#dcdcd9;--anatomy-shade-1:#e5e5e2;--anatomy-shade-2:#ededea;--anatomy-shade-3:#f4f4f1;--anatomy-lit-top:#fff;--anatomy-lit-shade:#eeeeeb;--anatomy-hi:#323232;--anatomy-mid:#77777d;--anatomy-lo:#a0a0a6;--anatomy-faint:#cacacd;--anatomy-lit:#72838D;--anatomy-halo:#8a8a80;--anatomy-halo-opacity:.32;--anatomy-dot:#3a3a3e}',
    '& path,& circle{vector-effect:non-scaling-stroke}', '& .zfig-fino{display:none}',
    '& .iso-fill{fill:var(--anatomy-paper);stroke:none}', '& .iso-solid[data-lit]>.iso-fill{fill:var(--anatomy-face)}',
    '& .iso-shade,& .iso-top{stroke:none}',
    '& .iso-shade[data-shade="0"]{fill:var(--anatomy-shade-0)}', '& .iso-shade[data-shade="1"]{fill:var(--anatomy-shade-1)}',
    '& .iso-shade[data-shade="2"]{fill:var(--anatomy-shade-2)}', '& .iso-shade[data-shade="3"]{fill:var(--anatomy-shade-3)}',
    '& .iso-top{fill:var(--anatomy-top)}', '& .iso-solid[data-lit]>.iso-top{fill:var(--anatomy-lit-top)}',
    '& .iso-solid[data-lit]>.iso-shade{fill:var(--anatomy-lit-shade)}', '& .iso-solid[data-lit]>.iso-edge{stroke:var(--anatomy-lit)}',
    '& .iso-halo{fill:var(--anatomy-halo);stroke:none;filter:blur(9px);opacity:var(--anatomy-halo-opacity);transform:translateY(3px)}',
    '& .iso-line{fill:none;stroke:var(--anatomy-lo);stroke-width:calc(1.1px*var(--zfig-trazo,1));stroke-linecap:round;stroke-linejoin:round}',
    '& .iso-edge{stroke-width:calc(1.25px*var(--zfig-trazo,1))}',
    '& .iso-line[data-tone="hi"]{stroke:var(--anatomy-hi)}', '& .iso-line[data-tone="mid"]{stroke:var(--anatomy-mid)}',
    '& .iso-line[data-tone="lo"]{stroke:var(--anatomy-lo)}', '& .iso-line[data-tone="faint"]{stroke:var(--anatomy-faint)}',
    '& .iso-line[data-tone="lit"]{stroke:var(--anatomy-lit)}', '& .iso-line[data-dashed]{stroke-dasharray:3 3}',
    '& .iso-line[data-dotted]{stroke-dasharray:.01 3.5;stroke-width:1}',
    '& .iso-dots circle{fill:var(--anatomy-dot);stroke:none;opacity:.32}', '& .iso-dots[data-tone="hi"] circle{opacity:.85}',
    '& .iso-dots[data-tone="mid"] circle{opacity:.45}', '& .iso-dots[data-tone="lo"] circle{opacity:.22}', '& .iso-dots[data-tone="faint"] circle{opacity:.12}',
    '& .iso-face-text{fill:var(--anatomy-mid);letter-spacing:.04em}', '& .iso-face-text[data-tone="hi"]{fill:var(--anatomy-hi)}',
    '& .acc .iso-fill,& .acc .iso-top{fill:var(--zfig-acc-luz,#2142B5)}', '& .acc .iso-shade{fill:var(--zfig-acc-sombra,#0B2A8F)}',
    '& .dk .iso-fill,& .dk .iso-top{fill:#3B3B42}', '& .dk .iso-shade{fill:#1E1E22}', '& .glass .iso-fill,& .glass .iso-top{fill:#C9D5DE}',
    '& .mod-fija{fill:var(--zfig-acento,#0026A3);fill-opacity:.2;stroke:var(--zfig-acento,#0026A3);stroke-opacity:.9;stroke-width:1.4}',
    '@media print{& .iso-halo{display:none}}'
  ].join('');
  var fijas = 0;

  // congelar(datos, estado, opciones): estado = { paso: i } (al FINAL del paso i; -1 = terreno vacío), { fin: true },
  // { fin: true, explotada: true }, { fin: true, capasOff: [...] }, { fin: true, modulos: n } o lo que devuelve ctl.estado().
  // opciones = { vehiculos: true, halo: true, trazo: 1, autonomo: false }
  // v2: brújula. Proyecta el norte del modelo con los ejes de la vista (vx, vy) y devuelve el ángulo en pantalla (grados,
  // 0 = arriba, sentido horario), o null si la figura no tiene dato de norte.
  ZLTFigura.anguloNorte = function (id, vx, vy) {
    var n = ZLTFigura.norte[id]; if (!n || !vx || !vy) return null;
    var sx = n[0] * vx[0] + n[1] * vy[0], sy = n[0] * vx[1] + n[1] * vy[1];
    if (!sx && !sy) return null;
    return Math.atan2(sx, -sy) * 180 / Math.PI;
  };
  ZLTFigura.brujula = function (datos, idFig) {
    var a = ZLTFigura.anguloNorte(idFig || datos.id, datos.vx, datos.vy); if (a == null) return null;
    var d = document.createElement('div'); d.className = 'zfig-norte'; d.setAttribute('aria-label', 'Norte'); d.title = 'Norte real';
    d.innerHTML = '<svg viewBox="-26 -26 52 52" aria-hidden="true"><circle r="17" class="nc"/><path class="nf" d="M0 -14 L5 3 L0 0 L-5 3 Z"/><path class="ns" d="M0 14 L5 3 L0 0 L-5 3 Z"/><text class="nn" text-anchor="middle" dominant-baseline="central">N</text></svg>';   // v2.4: la N queda derecha y en la punta
    d.style.setProperty('--zfig-norte', a.toFixed(1) + 'deg');
    return d;
  };

  ZLTFigura.congelar = function (datos, estado, opciones) {
    validar(datos);
    datos = enIngles(datos);
    estado = estado && typeof estado === 'object' ? estado : { fin: true };
    opciones = opciones || {};
    var tm = tiempos(datos);
    var T = tiempoDe(tm, estado, tm.total);
    var fin = tm.fin(T), paso = tm.pasoEn(T);
    var modo = estado.modo;
    var explotada = fin && (modo === 'explotada' || (estado.explotada === true && modo !== 'modulos' && modo !== 'armado'));
    var fuera = {};
    if (fin && Array.isArray(estado.capasOff) && modo !== 'modulos' && modo !== 'armado') estado.capasOff.forEach(function (id) { fuera[id] = true; });
    var mods = datos.modulos && datos.modulos.cantidad ? datos.modulos : null;
    var nmod = 0;
    if (fin && mods && estado.modulos != null && (modo === 'modulos' || modo == null) && !explotada) {
      nmod = limitar(Math.round(+estado.modulos) || 0, 0, mods.cantidad);
    }
    var ex = datos.explotar || {};
    var largo = +datos.largo || 0, VX = datos.vx || [1, 0], VY = datos.vy || [0, 1];

    var svg = molde(datos).cloneNode(true);
    var i, n, quitados = 0, quedan = 0;

    var pts = svg.querySelectorAll('.pt');
    for (i = 0; i < pts.length; i++) {
      n = pts[i];
      var t0 = +n.getAttribute('data-t0'), t1a = n.getAttribute('data-t1'), t1 = t1a != null && t1a !== '' ? +t1a : Infinity;
      var g = n.getAttribute('data-g') || '';
      if (!(T >= t0 && T < t1) || fuera[g]) { n.parentNode.removeChild(n); quitados++; continue; }
      quedan++;
      n.setAttribute('class', 'pz');
      n.removeAttribute('data-t0'); n.removeAttribute('data-t1'); n.removeAttribute('data-g');
      n.setAttribute('data-capa', g);
      if (explotada && ex[g] && (ex[g][0] || ex[g][1])) n.setAttribute('transform', 'translate(' + (+ex[g][0] || 0) + ' ' + (+ex[g][1] || 0) + ')');
    }
    var vehs = svg.querySelectorAll('.veh'), nveh = 0;
    for (i = 0; i < vehs.length; i++) {
      n = vehs[i];
      var tr = {};
      try { tr = JSON.parse(n.getAttribute('data-tr') || '{}'); } catch (e) { tr = {}; }
      if (opciones.vehiculos === false || !(T >= tr.t0 && T < tr.t1)) { n.parentNode.removeChild(n); quitados++; continue; }
      nveh++;
      var vx0 = +tr.x0 || 0, vx1 = tr.x1 != null ? +tr.x1 : largo;
      var x = vx0 + (vx1 - vx0) * limitar((T - tr.a) / (tr.b - tr.a), 0, 1), y = (+tr.y || 0) + (+tr.m || 0) * x;
      n.setAttribute('class', 'vz');
      n.removeAttribute('data-tr'); n.removeAttribute('data-on');
      n.setAttribute('transform', 'translate(' + (x * VX[0] + y * VY[0]).toFixed(1) + ' ' + (x * VX[1] + y * VY[1]).toFixed(1) + ')');
    }
    var gm = svg.querySelector('.mods');
    if (gm) {
      if (!nmod) { gm.parentNode.removeChild(gm); }
      else {
        var ms = gm.querySelectorAll('.mod');
        for (i = 0; i < ms.length; i++) {
          if (i < nmod) { ms[i].setAttribute('class', 'mod-fija'); ms[i].removeAttribute('data-m'); }
          else ms[i].parentNode.removeChild(ms[i]);
        }
        gm.setAttribute('class', 'mods-fija');
      }
    }
    if (opciones.halo === false) {
      var hs = svg.querySelectorAll('.iso-halo');
      for (i = hs.length - 1; i >= 0; i--) hs[i].parentNode.removeChild(hs[i]);
    }
    // La vista fija NUNCA muestra el detalle fino (CSS_FIJO lo oculta): si queda en el SVG, viaja igual al PDF sin verse.
    var fns = svg.querySelectorAll('.zfig-fino');
    for (i = fns.length - 1; i >= 0; i--) fns[i].parentNode.removeChild(fns[i]);
    // Miniaturas (la tira de pasos del PDF): a ese tamaño la décima de unidad no se distingue, y las coordenadas son
    // el 70 % del dibujo. Solo para figuras chicas: la lámina grande conserva su precisión.
    if (opciones.redondear) {
      var cds = svg.querySelectorAll('[d]');
      for (i = 0; i < cds.length; i++) cds[i].setAttribute('d', cds[i].getAttribute('d').replace(/-?\d+\.\d+/g, function (v) { return String(Math.round(+v)); }));
    }
    var conId = svg.querySelectorAll('[id]');
    for (i = 0; i < conId.length; i++) conId[i].removeAttribute('id');
    svg.removeAttribute('id');

    var clase = 'iso-svg zfig zfig-fija';
    if (opciones.autonomo) {
      var propia = 'zfig-fija-' + (++fijas);
      clase += ' ' + propia;
      var st = document.createElementNS(SVGNS, 'style');
      st.textContent = CSS_FIJO.replace(/&/g, '.' + propia);
      svg.insertBefore(st, svg.firstChild);
    }
    svg.setAttribute('class', clase);
    svg.setAttribute('data-figura', esId(datos.id) ? datos.id : 'figura');
    svg.setAttribute('data-piezas', String(quedan));
    svg.setAttribute('data-vehiculos', String(nveh));
    svg.setAttribute('data-modulos', String(nmod));
    svg.setAttribute('data-quitados', String(quitados));
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    if (datos.acento) svg.style.setProperty('--zfig-acento', datos.acento);
    if (Array.isArray(datos.acentoCaras)) {
      if (datos.acentoCaras[0]) svg.style.setProperty('--zfig-acc-luz', datos.acentoCaras[0]);
      if (datos.acentoCaras[1]) svg.style.setProperty('--zfig-acc-sombra', datos.acentoCaras[1]);
    }
    if (opciones.trazo != null && isFinite(+opciones.trazo)) svg.style.setProperty('--zfig-trazo', String(limitar(+opciones.trazo, 0.2, 3)));
    else if (+datos.trazo > 0) svg.style.setProperty('--zfig-trazo', String(limitar(+datos.trazo, 0.2, 3)));
    var desc = (datos.titulo || 'Figura') + ': ';
    if (fin) desc += 'obra terminada';
    else if (paso < 0) desc += 'terreno antes de empezar la obra';
    else desc += 'paso ' + (paso + 1) + ' de ' + tm.N + ', ' + datos.pasos[paso].nombre;
    if (explotada) desc += ', vista explotada';
    var sacadas = Object.keys(fuera);
    if (sacadas.length) {
      var nombres = (datos.capas || []).filter(function (c) { return fuera[c.id]; }).map(function (c) { return c.nombre.toLowerCase(); });
      if (nombres.length) desc += ', sin ' + (nombres.length > 1 ? nombres.slice(0, -1).join(', ') + ' ni ' : '') + nombres[nombres.length - 1];
    }
    if (nmod) desc += ', ' + nmod + ' módulos marcados (' + miles(nmod * mods.m2) + ' m²)';
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', desc + '.');
    return svg;
  };

  global.ZLTFigura = ZLTFigura;
})(window);
