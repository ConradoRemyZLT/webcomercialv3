/* ZLT · Presentaciones — REGLAS Y ALIAS DEL BUSCADOR (configurable)
   ────────────────────────────────────────────────────────────────────────────
   El buscador no conoce ningún proyecto: lee este vocabulario y los atributos de cada
   ficha de js/catalogo.js (alias, sector, activos, regiones, modalidades, relaciones).
   Para que una frase nueva se entienda, sumá el alias acá. Para que una ficha nueva
   aparezca en los resultados, cargala en el catálogo con esos atributos.
   Los alias van en minúsculas y sin tildes. "en:" marca alias en inglés. */
window.ZLT_REGLAS = {

  /* Objetivo de la reunión. Cada objetivo se cruza con las "modalidades" de la ficha. */
  objetivos: {
    invertir: {
      etiqueta: { es: 'Invertir para obtener renta', en: 'Invest for income' }, corto: { es: 'Invertir', en: 'Invest' },
      alias: ['invertir', 'invierto', 'invertimos', 'inversion', 'inversiones', 'inversor', 'inversores', 'inversora', 'renta', 'rentas', 'rentabilidad',
        'rendimiento', 'rendimientos', 'retorno', 'capitalizar', 'capitalizacion', 'ingresos pasivos', 'pool de renta', 'obtener renta', 'colocar capital',
        'en:invest', 'en:investing', 'en:investment', 'en:investments', 'en:investor', 'en:investors', 'en:yield', 'en:income', 'en:return', 'en:returns']
    },
    alquilar: {
      etiqueta: { es: 'Alquilar para operar', en: 'Lease to operate' }, corto: { es: 'Alquilar', en: 'Lease' },
      alias: ['alquilar', 'alquilo', 'alquilamos', 'alquiler', 'alquileres', 'arrendar', 'arriendo', 'locacion', 'locar', 'en alquiler',
        'en:rent', 'en:renting', 'en:lease', 'en:leasing', 'en:to let']
    },
    alojar: {
      etiqueta: { es: 'Alojar a un equipo', en: 'House a team' }, corto: { es: 'Alojar equipo', en: 'House a team' },
      alias: ['alojamiento', 'alojamientos', 'alojar', 'alojarnos', 'hospedaje', 'hospedar', 'hospedarnos', 'vivienda corporativa', 'viviendas corporativas',
        'campamento', 'donde dormir', 'en:accommodation', 'en:lodging', 'en:housing for', 'en:house my', 'en:house our']
    },
    comprar: {
      etiqueta: { es: 'Comprar', en: 'Buy' }, corto: { es: 'Comprar', en: 'Buy' },
      alias: ['comprar', 'compro', 'compramos', 'compra', 'adquirir', 'adquisicion', 'en venta', 'a la venta', 'en:buy', 'en:buying', 'en:purchase', 'en:for sale']
    },
    radicar: {
      etiqueta: { es: 'Radicar la empresa', en: 'Set up operations' }, corto: { es: 'Radicar empresa', en: 'Set up' },
      alias: ['radicar', 'radicarme', 'radicarnos', 'radicacion', 'instalar mi empresa', 'instalar la empresa', 'instalarme', 'instalarnos', 'mudar la operacion',
        'mudar mi empresa', 'proyecto a medida', 'a medida', 'llave en mano', 'build to suit', 'en:set up', 'en:relocate', 'en:establish']
    }
  },

  /* Pistas que desempatan: «invertir para obtener renta» no es «alquilar para operar». */
  pistas: {
    operar: ['operar', 'operacion', 'operaciones', 'mi empresa', 'nuestra empresa', 'mi negocio', 'mi flota', 'mi stock', 'mi mercaderia', 'distribuir', 'almacenar', 'en:operate', 'en:my company', 'en:our company'],
    equipo: ['equipo', 'equipos', 'personal', 'empleados', 'colaboradores', 'trabajadores', 'operarios', 'cuadrilla', 'cuadrillas', 'dotacion', 'gente', 'en:team', 'en:staff', 'en:crew', 'en:workers', 'en:employees'],
    mostrar: ['mostrame', 'mostranos', 'mostrar', 'mostra', 'ver', 'veamos', 'presentame', 'presentar', 'presentacion de', 'quiero ver', 'en:show me', 'en:show', 'en:present']
  },

  /* Tipo de activo. "incluye" permite que un término general abarque activos más específicos. */
  activos: {
    nave: { etiqueta: { es: 'Nave', en: 'Warehouse' }, uno: { es: 'una nave', en: 'a warehouse' }, varios: { es: 'naves', en: 'warehouses' }, incluye: ['nave', 'modulo'],
      alias: ['nave', 'naves', 'galpon', 'galpones', 'deposito', 'depositos', 'centro de distribucion', 'bodega', 'bodegas', 'nave logistica', 'naves logisticas', 'nave industrial', 'en:warehouse', 'en:warehouses', 'en:distribution center'] },
    modulo: { etiqueta: { es: 'Módulo logístico', en: 'Logistics module' }, uno: { es: 'un módulo', en: 'a module' }, varios: { es: 'módulos', en: 'modules' }, incluye: ['modulo'],
      alias: ['modulo', 'modulos', 'en:module', 'en:modules'] },
    'cross-docking': { etiqueta: { es: 'Cross docking', en: 'Cross docking' }, uno: { es: 'un centro de cross docking', en: 'a cross-docking centre' }, varios: { es: 'centros de cross docking', en: 'cross-docking centres' }, incluye: ['cross-docking'],
      alias: ['cross docking', 'crossdocking', 'cross dock'] },
    lote: { etiqueta: { es: 'Lote industrial', en: 'Industrial lot' }, uno: { es: 'un lote', en: 'a lot' }, varios: { es: 'lotes', en: 'lots' }, incluye: ['lote'],
      alias: ['lote', 'lotes', 'terreno', 'terrenos', 'parcela', 'parcelas', 'lote industrial', 'lotes industriales', 'en:lot', 'en:lots', 'en:land', 'en:plot'] },
    'parque-industrial': { etiqueta: { es: 'Parque industrial', en: 'Industrial park' }, uno: { es: 'un parque industrial', en: 'an industrial park' }, varios: { es: 'parques industriales', en: 'industrial parks' }, incluye: ['parque-industrial'],
      alias: ['parque industrial', 'parques industriales', 'en:industrial park'] },
    'parque-logistico': { etiqueta: { es: 'Parque logístico', en: 'Logistics park' }, uno: { es: 'un parque logístico', en: 'a logistics park' }, varios: { es: 'parques logísticos', en: 'logistics parks' }, incluye: ['parque-logistico'],
      alias: ['parque logistico', 'parques logisticos', 'en:logistics park'] },
    vivienda: { etiqueta: { es: 'Vivienda', en: 'Home' }, uno: { es: 'una vivienda', en: 'a home' }, varios: { es: 'viviendas', en: 'homes' }, incluye: ['vivienda', 'casa', 'departamento'],
      alias: ['vivienda', 'viviendas', 'hogar', 'propiedad', 'en:home', 'en:homes', 'en:housing'] },
    casa: { etiqueta: { es: 'Casa', en: 'House' }, uno: { es: 'una casa', en: 'a house' }, varios: { es: 'casas', en: 'houses' }, incluye: ['casa'],
      alias: ['casa', 'casas', 'duplex', 'condominio', 'en:house', 'en:houses'] },
    departamento: { etiqueta: { es: 'Departamento', en: 'Apartment' }, uno: { es: 'un departamento', en: 'an apartment' }, varios: { es: 'departamentos', en: 'apartments' }, incluye: ['departamento'],
      alias: ['departamento', 'departamentos', 'depto', 'deptos', 'dpto', 'monoambiente', 'en:apartment', 'en:apartments', 'en:flat'] },
    alojamiento: { etiqueta: { es: 'Alojamiento corporativo', en: 'Corporate housing' }, uno: { es: 'alojamiento corporativo', en: 'corporate housing' }, varios: { es: 'alojamiento corporativo', en: 'corporate housing' }, incluye: ['alojamiento'],
      alias: ['habitaciones', 'camas', 'plazas de alojamiento'] },
    local: { etiqueta: { es: 'Local comercial', en: 'Retail unit' }, uno: { es: 'un local', en: 'a retail unit' }, varios: { es: 'locales', en: 'retail units' }, incluye: ['local', 'shopping', 'plaza-comercial'],
      alias: ['local', 'locales', 'local comercial', 'locales comerciales', 'tienda', 'sucursal', 'en:shop', 'en:store', 'en:retail unit', 'en:retail space'] },
    shopping: { etiqueta: { es: 'Shopping', en: 'Shopping centre' }, uno: { es: 'un shopping', en: 'a shopping centre' }, varios: { es: 'shoppings', en: 'shopping centres' }, incluye: ['shopping', 'plaza-comercial'],
      alias: ['shopping', 'shoppings', 'centro comercial', 'centros comerciales', 'paseo comercial', 'en:mall', 'en:shopping center', 'en:shopping centre'] },
    'plaza-comercial': { etiqueta: { es: 'Plaza comercial', en: 'Strip mall' }, uno: { es: 'una plaza comercial', en: 'a strip mall' }, varios: { es: 'plazas comerciales', en: 'strip malls' }, incluye: ['plaza-comercial'],
      alias: ['plaza comercial', 'plazas comerciales', 'strip mall', 'strip malls'] },
    oficina: { etiqueta: { es: 'Oficina', en: 'Office' }, uno: { es: 'una oficina', en: 'an office' }, varios: { es: 'oficinas', en: 'offices' }, incluye: ['oficina'],
      alias: ['oficina', 'oficinas', 'edificio corporativo', 'en:office', 'en:offices'] },
    'estacion-de-servicio': { etiqueta: { es: 'Estación de servicio', en: 'Service station' }, uno: { es: 'una estación de servicio', en: 'a service station' }, varios: { es: 'estaciones de servicio', en: 'service stations' }, incluye: ['estacion-de-servicio'],
      alias: ['estacion de servicio', 'estaciones de servicio', 'parador'] },
    club: { etiqueta: { es: 'Club', en: 'Club' }, uno: { es: 'un club', en: 'a club' }, varios: { es: 'clubes', en: 'clubs' }, incluye: ['club'],
      alias: ['amenities', 'canchas'] }
  },

  /* Regiones. Cada ficha declara la región más específica; "padres" arma la jerarquía.
     La región es independiente del sector: Añelo Plaza Shopping es Retail y está en Vaca Muerta. */
  regiones: {
    anelo: { etiqueta: 'Añelo', en: { es: 'en Añelo', en: 'in Añelo' }, padres: ['vaca-muerta', 'neuquen'], alias: ['anelo'] },
    'vaca-muerta': { etiqueta: 'Vaca Muerta', en: { es: 'en Vaca Muerta', en: 'in Vaca Muerta' }, padres: ['neuquen'], alias: ['vaca muerta', 'vacamuerta', 'cuenca neuquina', 'la cuenca'] },
    neuquen: { etiqueta: 'Neuquén', en: { es: 'en Neuquén', en: 'in Neuquén' }, padres: ['patagonia'], alias: ['neuquen'] },
    patagonia: { etiqueta: 'Patagonia', en: { es: 'en la Patagonia', en: 'in Patagonia' }, padres: ['argentina'], alias: ['patagonia', 'sur argentino'] },
    cordoba: { etiqueta: 'Córdoba', en: { es: 'en Córdoba', en: 'in Córdoba' }, padres: ['argentina'], alias: ['cordoba', 'cba'] },
    'san-juan': { etiqueta: 'San Juan', en: { es: 'en San Juan', en: 'in San Juan' }, padres: ['cuyo'], alias: ['san juan'] },
    mendoza: { etiqueta: 'Mendoza', en: { es: 'en Mendoza', en: 'in Mendoza' }, padres: ['cuyo'], alias: ['mendoza'] },
    cuyo: { etiqueta: 'Cuyo', en: { es: 'en Cuyo', en: 'in Cuyo' }, padres: ['argentina'], alias: ['cuyo'] },
    gualeguaychu: { etiqueta: 'Gualeguaychú', en: { es: 'en Gualeguaychú', en: 'in Gualeguaychú' }, padres: ['entre-rios'], alias: ['gualeguaychu'] },
    'entre-rios': { etiqueta: 'Entre Ríos', en: { es: 'en Entre Ríos', en: 'in Entre Ríos' }, padres: ['argentina'], alias: ['entre rios'] },
    funes: { etiqueta: 'Funes', en: { es: 'en Funes', en: 'in Funes' }, padres: ['gran-rosario'], alias: ['funes'] },
    rosario: { etiqueta: 'Rosario', en: { es: 'en Rosario', en: 'in Rosario' }, padres: ['gran-rosario'], alias: ['rosario'] },
    'gran-rosario': { etiqueta: 'Gran Rosario', en: { es: 'en el Gran Rosario', en: 'in Greater Rosario' }, padres: ['santa-fe'], alias: ['gran rosario', 'zona de rosario', 'area de rosario'] },
    'santa-fe': { etiqueta: 'Santa Fe', en: { es: 'en Santa Fe', en: 'in Santa Fe' }, padres: ['argentina'], alias: ['santa fe'] },
    argentina: { etiqueta: 'Argentina', en: { es: 'en Argentina', en: 'in Argentina' }, padres: [], alias: ['argentina', 'el pais'] },
    orlando: { etiqueta: 'Orlando', en: { es: 'en Orlando', en: 'in Orlando' }, padres: ['florida'], alias: ['orlando'] },
    florida: { etiqueta: 'Florida', en: { es: 'en Florida', en: 'in Florida' }, padres: ['usa'], alias: ['florida', 'miami'] },
    usa: { etiqueta: 'Estados Unidos', en: { es: 'en Estados Unidos', en: 'in the United States' }, padres: ['exterior'], alias: ['estados unidos', 'eeuu', 'ee uu', 'usa', 'en:united states', 'en:the us'] },
    'punta-del-este': { etiqueta: 'Punta del Este', en: { es: 'en Punta del Este', en: 'in Punta del Este' }, padres: ['uruguay'], alias: ['punta del este', 'la barra', 'maldonado'] },
    uruguay: { etiqueta: 'Uruguay', en: { es: 'en Uruguay', en: 'in Uruguay' }, padres: ['exterior'], alias: ['uruguay'] },
    exterior: { etiqueta: 'Exterior', en: { es: 'en el exterior', en: 'abroad' }, padres: [], alias: ['exterior', 'afuera del pais', 'fuera del pais', 'en dolares afuera', 'en:abroad'] }
  },

  /* Sectores (los mismos cinco de la web). */
  sectores: {
    oilgas: { alias: ['oil gas', 'oil and gas', 'oil & gas', 'oil', 'petroleo', 'petrolero', 'petrolera', 'petroleras', 'hidrocarburos', 'no convencional', 'energia', 'energetico', 'shale'] },
    mineria: { alias: ['mineria', 'minero', 'minera', 'mineras', 'mineros', 'mina', 'minas', 'litio', 'cobre', 'en:mining'] },
    logistica: { alias: ['logistica', 'logistico', 'logisticos', 'logisticas', 'distribucion', 'ultima milla', 'ecommerce', 'e commerce', 'en:logistics'] },
    retail: { alias: ['retail', 'comercial', 'comercio', 'marcas', 'gastronomia'] },
    resid: { alias: ['residencial', 'residenciales', 'inmobiliario residencial', 'barrio cerrado', 'en:residential'] }
  },

  /* Restricciones: lo que viene después de estas expresiones se excluye. */
  exclusiones: ['fuera de', 'excepto', 'salvo', 'menos', 'sin', 'que no sea', 'que no sean', 'que no este en', 'que no esten en', 'no en', 'nada de', 'nada en',
    'excluyendo', 'excluir', 'sin incluir', 'no quiero', 'tampoco', 'ni', 'en:except', 'en:excluding', 'en:outside', 'en:not in', 'en:without'],
  /* "al menos" y "por lo menos" no son exclusiones. */
  noExclusion: ['al menos', 'por lo menos', 'cuanto menos', 'mas o menos', 'sin cargo', 'sin limite', 'sin interferencias'],

  /* Orden cuando se nombran varios proyectos. */
  orden: {
    antes: ['antes', 'previamente', 'en:before'],
    primero: ['primero', 'arrancamos con', 'empezamos con', 'arrancar con', 'empezar con', 'en:first'],
    final: ['al final', 'por ultimo', 'para cerrar', 'cerramos con', 'en:last', 'en:finally']
  },

  /* Palabras que no aportan significado. */
  vacias: ['quiero', 'queremos', 'quisiera', 'quisieramos', 'busco', 'buscamos', 'necesito', 'necesitamos', 'me', 'nos', 'interesa', 'interesan', 'gustaria',
    'un', 'una', 'unos', 'unas', 'el', 'la', 'los', 'las', 'lo', 'de', 'del', 'en', 'para', 'por', 'con', 'a', 'al', 'y', 'e', 'o', 'u', 'que', 'mi', 'mis',
    'nuestro', 'nuestra', 'nuestros', 'nuestras', 'su', 'sus', 'es', 'son', 'hay', 'tengo', 'tenemos', 'algo', 'alguna', 'algun', 'opciones', 'opcion', 'proyecto',
    'proyectos', 'reunion', 'cliente', 'clientes', 'sobre', 'como', 'tipo', 'donde', 'pero', 'tambien', 'despues', 'luego', 'mas', 'muy', 'ya', 'hoy', 'the', 'i', 'we',
    'want', 'to', 'in', 'for', 'of', 'an', 'my', 'our', 'looking', 'need', 'and', 'then', 'please', 'por favor', 'dolares', 'dolar', 'usd', 'hola', 'gracias'],

  /* Qué se destaca según el objetivo: orden de los datos (por "temas") y modo en que abre la figura. */
  prioridades: {
    invertir: { temas: ['renta', 'etapa', 'escala', 'lotes', 'viviendas', 'naves', 'superficie', 'ubicacion'], figura: 'armado' },
    alquilar: { temas: ['ubicacion', 'superficie', 'modulos', 'altura', 'ancho', 'maniobra', 'piso', 'locales', 'naves'], figura: 'modulos' },
    alojar: { temas: ['viviendas', 'servicios', 'eficiencia', 'escala', 'superficie'], figura: 'capas' },
    comprar: { temas: ['viviendas', 'lotes', 'superficie', 'lote', 'ubicacion', 'locales'], figura: 'armado' },
    radicar: { temas: ['ubicacion', 'superficie', 'lotes', 'naves', 'modulos', 'altura', 'ancho', 'maniobra', 'locales'], figura: 'armado' },
    '': { temas: [], figura: 'armado' }
  },

  /* Peso del estado publicado al ordenar por pertinencia (clase de la etiqueta de estado). */
  pesoEstado: {
    invertir: { opp: 6, adv: 5, func: 4, done: 1 },
    alquilar: { func: 6, adv: 5, done: 4, opp: 2 },
    alojar: { func: 6, done: 5, adv: 3, opp: 1 },
    comprar: { adv: 5, done: 4, func: 4, opp: 3 },
    radicar: { done: 6, func: 5, adv: 4, opp: 3 },
    '': { func: 3, done: 3, adv: 3, opp: 3 }
  },

  /* Ejemplos de un clic en la pantalla inicial. */
  ejemplos: [
    'Quiero invertir en Vaca Muerta',
    'Quiero alquilar una nave en Córdoba',
    'Busco alojamiento para mi equipo en Añelo',
    'Quiero comprar una casa',
    'Mostrame Nodo Flex y después Nodo',
    'Quiero invertir para obtener renta fuera de Córdoba'
  ]
};
