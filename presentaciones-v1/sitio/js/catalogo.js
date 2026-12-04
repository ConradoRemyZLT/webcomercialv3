/* ZLT · Presentaciones — CATÁLOGO (fuente única de datos)
   ────────────────────────────────────────────────────────────────────────────
   Cada ficha registra: nombre, alias, sector, tipo de activo, ubicación, región,
   modalidades respaldadas por la fuente, estado publicado, características (datos),
   recursos (galería, videos, recorrido, materiales) y enlace de origen.

   Cómo sumar o cambiar una ficha (no hace falta tocar el buscador):
     · alias:        cómo la nombran en una reunión, en minúsculas y sin tildes.
     · sector:       oilgas | mineria | logistica | retail | resid   (js/reglas.js → sectores)
     · activos:      tipos de activo                                  (js/reglas.js → activos)
     · regiones:     la región más específica de cada sede            (js/reglas.js → regiones)
     · modalidades:  SOLO las que respalda una fuente. respaldo "confirmada" = la fuente dice la
                     modalidad; "abierta" = la fuente se dirige a ese público pero no fija condiciones
                     (la ficha muestra el aviso). Sin modalidad, el proyecto no se propone para ese objetivo.
     · disponibilidad: "a-consultar" cuando la fuente no la publica.
     · datos[].temas: sirven para ordenar los datos según el objetivo (js/reglas.js → prioridades).
     · materiales[].publico: a qué objetivo le habla ese material (se muestra primero).
     · relaciones:   complementa (acompaña a otra ficha) o antecedente (obra hecha para un cliente).
   No se cargan precios, rendimientos ni disponibilidad que no estén en la fuente citada.
   Este archivo se generó una vez con trabajo/herramientas/armar_catalogo.pl; desde ahí se mantiene a mano. */
window.ZLT_CATALOGO = {
  version: "2026-11-16",
  origen: {
    web: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com",
    repo: "REPO WEB ZLT V2/Home/html/ZLT-WEB-V2-home.html",
    nota: "Textos, datos, botones y recursos tomados de la web publicada. Las modalidades citan la fuente que las respalda."
  },
  proyectos: [
    {
      id: "pivm",
      ancla: "p-pivm",
      nombre: "Parque Industrial Vaca Muerta",
      alias: ["pivm", "parque industrial vaca muerta", "parque industrial de vaca muerta", "parque vaca muerta"],
      sector: "oilgas",
      sectorEtiqueta: { es: "Oil & Gas", en: "Oil & Gas" },
      activos: ["parque-industrial", "lote"],
      regiones: ["anelo"],
      ubicacion: { es: "Añelo · Neuquén, Argentina", en: "Añelo · Neuquén, Argentina" },
      puntos: [
        { lat: -38.3488, lng: -68.7590589, nombre: "Parque Industrial Vaca Muerta" }
      ],
      estado: { es: "Terminado", en: "Completed", clase: "done" },
      modalidades: {
        comprar: {
          respaldo: "confirmada",
          fuente: "Ficha web: «103 lotes industriales escriturables». Brochure, p. 3: «103 lotes escriturables y con posesión inmediata»."
        },
        radicar: {
          respaldo: "confirmada",
          fuente: "Ficha web: las primeras empresas ya recibieron la posesión de sus lotes para instalarse y operar. Brochure, p. 3."
        },
        invertir: {
          respaldo: "abierta",
          fuente: "Brochure, p. 7: «¿Por qué invertir en el parque?». No publica un esquema de inversión ni retornos.",
          aviso: { es: "Esquema de inversión a confirmar", en: "Investment scheme to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/pivm/logo.webp",
      logoCaja: [206, 128],
      descripcion: [
        {
          es: "Primer parque industrial privado de Vaca Muerta, en el epicentro del desarrollo energético no convencional más importante de Argentina — la segunda reserva de gas y la cuarta de petróleo no convencional del mundo. En octubre de 2026 terminó sus obras: 34 hectáreas con 103 lotes industriales escriturables e infraestructura completa, y las primeras empresas ya recibieron la posesión de sus lotes para instalarse y operar.",
          en: "The first private industrial park in Vaca Muerta, at the epicenter of Argentina's most important unconventional energy play — the world's second-largest gas reserve and fourth-largest unconventional oil reserve. Construction was completed in October 2026: 34 hectares with 103 titled industrial lots and full infrastructure, and the first companies have already taken possession of their lots to set up and operate."
        }
      ],
      datos: [
        {
          valor: { es: "34 ha", en: "34 ha" },
          etiqueta: { es: "Superficie", en: "Total area" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "103", en: "103" },
          etiqueta: { es: "Lotes industriales", en: "Industrial lots" },
          temas: ["lotes", "escala"],
          fuente: "Ficha web"
        }
      ],
      etapas: [
        {
          titulo: { es: "Próxima etapa · 2027", en: "Next stage · 2027" },
          items: [
            { es: "Service Center", en: "Service Center" }
          ]
        }
      ],
      videos: [
        {
          id: "jvSD8PtbSUk",
          url: "https://www.youtube.com/watch?v=jvSD8PtbSUk",
          titulo: { es: "Avance de obra", en: "Construction progress" },
          poster: "img/proyectos/pivm/video-jvSD8PtbSUk.jpg"
        }
      ],
      galeria: [
        { src: "img/proyectos/pivm/galeria-01.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-02.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-03.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-04.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-05.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-06.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-07.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-08.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-09.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-10.webp", alt: "Parque Industrial Vaca Muerta" },
        { src: "img/proyectos/pivm/galeria-11.webp", alt: "Parque Industrial Vaca Muerta" }
      ],
      recorrido: {
        id: "7HcZL",
        url: "https://kuula.co/share/collection/7HcZL?logo=1&info=1&fs=1&vr=0",
        titulo: { es: "Recorrido 360° · Parque Industrial Vaca Muerta", en: "360° tour · Parque Industrial Vaca Muerta" },
        poster: "img/proyectos/pivm/recorrido.webp"
      },
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_97187003675d4214ae298561e4db9c75.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_43ebf73a4028485c993024ed0cfe7072.pdf"
          },
          archivo: "parque-industrial-vaca-muerta.pdf",
          publico: []
        },
        {
          tipo: "video",
          etiqueta: { es: "Avance de obra", en: "Construction progress" },
          url: "https://www.youtube.com/watch?v=jvSD8PtbSUk"
        },
        {
          tipo: "video",
          etiqueta: { es: "Video oficial", en: "Official video" },
          url: "https://youtu.be/pIw2ySdftVc?si=aIXez4-5Cwj-4o98"
        },
        {
          tipo: "web",
          etiqueta: { es: "Visitar sitio web", en: "Visit website" },
          url: "https://vacamuertaindustria.com"
        }
      ],
      acompanan: [
        { nombre: "Avallan", logo: "img/acompanan/avallan.webp" },
        { nombre: "La Segunda", logo: "img/acompanan/la-segunda.webp" },
        { nombre: "Soldini Stock", logo: "img/acompanan/soldini-stock.webp" },
        { nombre: "Las Taperitas", logo: "img/acompanan/las-taperitas.webp" },
        { nombre: "Grupo Flecha", logo: "img/acompanan/grupo-flecha.webp" },
        { nombre: "MBC", logo: "img/acompanan/mbc.webp" },
        { nombre: "Qala", logo: "img/acompanan/qala.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-pivm"
    },
    {
      id: "pivm-service-center",
      ancla: "p-scpivm",
      nombre: "PIVM Service Center",
      alias: ["pivm service center", "service center", "service center pivm", "centro de servicios"],
      sector: "oilgas",
      sectorEtiqueta: { es: "Oil & Gas", en: "Oil & Gas" },
      activos: ["local", "estacion-de-servicio"],
      regiones: ["anelo"],
      ubicacion: { es: "Ruta 17, km 5 · Añelo · Neuquén, Argentina", en: "Ruta 17, km 5 · Añelo · Neuquén, Argentina" },
      puntos: [
        { lat: -38.3512, lng: -68.7625, nombre: "PIVM Service Center" }
      ],
      estado: { es: "Inicio 2027", en: "Starting 2027", clase: "opp" },
      modalidades: {
        radicar: {
          respaldo: "abierta",
          fuente: "Brochure, p. 6: «Instalarse en el área comercial del Service Center». No indica si el local se alquila o se compra.",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        },
        alquilar: {
          respaldo: "abierta",
          fuente: "Brochure, p. 6 y 8: locales del área comercial. No indica si el local se alquila o se compra.",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        },
        comprar: {
          respaldo: "abierta",
          fuente: "Brochure, p. 6 y 8: locales del área comercial. No indica si el local se alquila o se compra.",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/pivm-service-center/logo.webp",
      logoCaja: [154, 128],
      descripcion: [
        {
          es: "Zona comercial de locales con estacionamiento propio y estación de servicio con parador, sobre el bypass que conecta la Ruta 7 con la Ruta 17: el corredor logístico más activo de la cuenca. Nace para cubrir un vacío concreto —miles de profesionales y más de 400 empresas radicadas en Añelo circulan a diario con una demanda de servicios que el mercado local todavía no satisface—. A 1 km de Loma Campana, principal yacimiento de YPF, y en el ingreso al Parque Industrial Vaca Muerta: primera y última parada de quien entra y sale del parque.",
          en: "Retail strip with its own parking and a service station with a roadside stop, on the bypass linking Route 7 to Route 17: the basin's busiest logistics corridor. It answers a concrete gap —thousands of professionals and over 400 companies based in Añelo pass through daily with a demand for services the local market still cannot meet. One kilometre from Loma Campana, YPF's main field, and at the entrance to the Parque Industrial Vaca Muerta: the first and last stop for everyone entering and leaving the park."
        }
      ],
      datos: [
        {
          valor: { es: "6.000 m²", en: "6,000 m²" },
          etiqueta: { es: "Superficie del predio", en: "Site area" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "3.000 m²", en: "3,000 m²" },
          etiqueta: { es: "Locales cubiertos", en: "Covered retail space" },
          temas: ["superficie", "locales"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "1 km", en: "1 km" },
          etiqueta: { es: "Al yacimiento Loma Campana", en: "To the Loma Campana field" },
          temas: ["ubicacion"],
          fuente: "Ficha web"
        }
      ],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/pivm-service-center/galeria-01.webp", alt: "PIVM Service Center" },
        { src: "img/proyectos/pivm-service-center/galeria-02.webp", alt: "PIVM Service Center" },
        { src: "img/proyectos/pivm-service-center/galeria-03.webp", alt: "PIVM Service Center" },
        { src: "img/proyectos/pivm-service-center/galeria-04.webp", alt: "PIVM Service Center" },
        { src: "img/proyectos/pivm-service-center/galeria-05.webp", alt: "PIVM Service Center" },
        { src: "img/proyectos/pivm-service-center/galeria-06.webp", alt: "PIVM Service Center" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_68580c9ec5914806b102e05f1ecb79c0.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_ff29c5c1cd74429d96d188ff4892180e.pdf"
          },
          archivo: "pivm-service-center.pdf",
          publico: []
        }
      ],
      acompanan: [],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-scpivm"
    },
    {
      id: "parque-industrial-minero",
      ancla: "p-pim",
      nombre: "Parque Industrial Minero",
      alias: ["pim", "parque industrial minero", "parque minero"],
      sector: "mineria",
      sectorEtiqueta: { es: "Minería", en: "Mining" },
      activos: ["parque-industrial"],
      regiones: ["san-juan"],
      ubicacion: { es: "RN N°20, San Juan, Argentina", en: "RN N°20, San Juan, Argentina" },
      puntos: [
        { lat: -31.57483, lng: -68.428858, nombre: "Parque Industrial Minero" }
      ],
      estado: { es: "Oportunidad", en: "Opportunity", clase: "opp" },
      modalidades: {
        radicar: {
          respaldo: "abierta",
          fuente: "Ficha web y brochure, p. 3: consolida a los proveedores de la minería en un mismo predio. No indica la modalidad (lote, nave o proyecto a medida).",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        },
        invertir: {
          respaldo: "abierta",
          fuente: "Ficha web: estado publicado «Oportunidad». No publica un esquema de inversión.",
          aviso: { es: "Esquema de inversión a confirmar", en: "Investment scheme to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/parque-industrial-minero/logo.webp",
      logoCaja: [275, 98],
      descripcion: [
        {
          es: "Parque industrial y logístico concebido para la cadena de valor de la minería de gran escala. Consolida en un mismo predio a los proveedores que hoy operan de manera dispersa —logística, almacenamiento, mantenimiento, insumos y servicios técnicos— con infraestructura al estándar de la industria: red de agua, energía, cloacas, fibra óptica, calles de hormigón, alumbrado y seguridad privada 24 h. Desarrollo en dos etapas sobre la Ruta Nacional N°20, a unas 2 horas de Calingasta y Rodeo y junto al Aeropuerto de San Juan.",
          en: "Industrial and logistics park conceived for the large-scale mining supply chain. It consolidates on a single site the suppliers that today operate in a scattered way —logistics, warehousing, maintenance, consumables and technical services— with industry-standard infrastructure: water, power, sewerage, fibre optics, concrete roads, street lighting and 24h private security. Developed in two stages on National Route 20, roughly two hours from Calingasta and Rodeo and next to San Juan Airport."
        }
      ],
      datos: [
        {
          valor: { es: "50 ha", en: "50 ha" },
          etiqueta: { es: "Superficie", en: "Total area" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "2 etapas", en: "2 stages" },
          etiqueta: { es: "Desarrollo", en: "Development" },
          temas: ["etapa"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "RN N°20", en: "Route 20" },
          etiqueta: { es: "Acceso directo", en: "Direct access" },
          temas: ["ubicacion"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "4.370 m²", en: "4,370 m²" },
          etiqueta: { es: "Nave ancla Mercado Libre", en: "Mercado Libre anchor warehouse" },
          temas: ["superficie", "nave"],
          fuente: "Ficha web"
        }
      ],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/parque-industrial-minero/galeria-01.webp", alt: "Parque Industrial Minero, pórtico de acceso" },
        { src: "img/proyectos/parque-industrial-minero/galeria-02.webp", alt: "Parque Industrial Minero, vista aérea del parque" },
        { src: "img/proyectos/parque-industrial-minero/galeria-03.webp", alt: "Parque Industrial Minero, vista aérea interna" },
        { src: "img/proyectos/parque-industrial-minero/galeria-04.webp", alt: "Parque Industrial Minero, naves y circulación interna" },
        { src: "img/proyectos/parque-industrial-minero/galeria-05.webp", alt: "Parque Industrial Minero, etapas 1 y 2", tipo: "masterplan" },
        {
          src: "img/proyectos/parque-industrial-minero/galeria-06.webp",
          alt: "Parque Industrial Minero, ubicación respecto de la zona minera",
          tipo: "mapa"
        }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_f8dd75abbce54d43bf078074fa3d5fbf.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_88de33c0e86145d9b79dbe5abb00c1a4.pdf"
          },
          archivo: "parque-industrial-minero.pdf",
          publico: []
        }
      ],
      acompanan: [],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-pim"
    },
    {
      id: "alamos-de-anelo",
      ancla: "p-alamos",
      nombre: "Álamos de Añelo",
      alias: ["alamos de anelo", "alamos", "barrio alamos"],
      sector: "oilgas",
      sectorEtiqueta: { es: "Oil & Gas", en: "Oil & Gas" },
      activos: ["alojamiento", "vivienda"],
      regiones: ["anelo"],
      ubicacion: { es: "Añelo · Neuquén, Argentina", en: "Añelo · Neuquén, Argentina" },
      puntos: [
        { lat: -38.3529394, lng: -68.8171664, nombre: "Álamos de Añelo" }
      ],
      estado: { es: "En funcionamiento", en: "Operational", clase: "func" },
      modalidades: {
        invertir: {
          respaldo: "confirmada",
          fuente: "Brochure inversores, p. 13: pool de rentas («Adquirí tu unidad», «ZLT gestiona y administra tu renta»). Ficha web: «~14% Renta anual USD»."
        },
        alojar: {
          respaldo: "confirmada",
          fuente: "Ficha web: viviendas llave en mano para los colaboradores de las compañías que operan en Vaca Muerta. Brochure alquileres, p. 4."
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/alamos-de-anelo/logo.webp",
      logoCaja: [314, 86],
      descripcion: [
        {
          es: "Barrio cerrado de viviendas llave en mano para los colaboradores de las compañías que operan en Vaca Muerta. Sus tres etapas residenciales están terminadas y entregadas —165 unidades en total—. Certificación EDGE Advance.",
          en: "Gated community of turnkey homes for the staff of the companies operating in Vaca Muerta. Its three residential stages are completed and delivered —165 units in total. EDGE Advance certification."
        }
      ],
      datos: [
        {
          valor: { es: "165", en: "165" },
          etiqueta: { es: "Unidades entregadas", en: "Units delivered" },
          temas: ["viviendas", "escala"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "56%", en: "56%" },
          etiqueta: { es: "Ahorro energético", en: "Energy savings" },
          temas: ["eficiencia", "servicios"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "~14%", en: "~14%" },
          etiqueta: { es: "Renta anual USD", en: "Annual USD return" },
          temas: ["renta"],
          fuente: "Ficha web"
        }
      ],
      etapas: [
        {
          titulo: { es: "Próximas etapas", en: "Upcoming stages" },
          items: [
            { es: "Álamos Hotel", en: "Álamos Hotel" },
            { es: "Álamos Business Center", en: "Álamos Business Center" }
          ]
        }
      ],
      videos: [
        {
          id: "C7Y3tuRKO40",
          url: "https://www.youtube.com/watch?v=C7Y3tuRKO40",
          titulo: { es: "Avance de obra", en: "Construction progress" },
          poster: "img/proyectos/alamos-de-anelo/video-C7Y3tuRKO40.webp"
        }
      ],
      galeria: [
        { src: "img/proyectos/alamos-de-anelo/galeria-01.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-02.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-03.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-04.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-05.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-06.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-07.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-08.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-09.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-10.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-11.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-12.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-13.webp", alt: "Álamos de Añelo" },
        { src: "img/proyectos/alamos-de-anelo/galeria-14.webp", alt: "Álamos de Añelo" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure inversores", en: "Brochure for investors" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_30e2a8c52a9241d181a9dc4324b617ef.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_34aa6cb41e544a438ceb8b1ef7f79456.pdf"
          },
          archivo: "alamos-de-anelo.pdf",
          publico: ["invertir"]
        },
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure alquileres", en: "Brochure for rentals" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_7893e633dc3e4a80aa292354510b3f56.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_049956dc9df44144ace6203f47609a2c.pdf"
          },
          archivo: "alamos-de-anelo-alquileres.pdf",
          publico: ["alojar", "alquilar"]
        },
        {
          tipo: "video",
          etiqueta: { es: "Avance de obra", en: "Construction progress" },
          url: "https://www.youtube.com/watch?v=C7Y3tuRKO40"
        },
        {
          tipo: "video",
          etiqueta: { es: "Video oficial", en: "Official video" },
          url: "https://www.youtube.com/watch?v=_qAN0Th3bmc"
        },
        {
          tipo: "web",
          etiqueta: { es: "Visitar sitio web", en: "Visit website" },
          url: "https://www.xn--alamosdeaelo-ihb.com/"
        }
      ],
      acompanan: [
        { nombre: "Qala", logo: "img/acompanan/qala.webp" },
        { nombre: "Cititek", logo: "img/acompanan/cititek.webp" },
        { nombre: "Grupo Edisur", logo: "img/acompanan/grupo-edisur.webp" },
        { nombre: "Soldini Stock", logo: "img/acompanan/soldini-stock.webp" }
      ],
      inquilinos: {
        titulo: { es: "Empresas que se alojan en Álamos", en: "Companies housed at Álamos" },
        logos: [
          "img/inquilinos/alamos-de-anelo-01.webp",
          "img/inquilinos/alamos-de-anelo-02.webp",
          "img/inquilinos/alamos-de-anelo-03.webp",
          "img/inquilinos/alamos-de-anelo-04.webp",
          "img/inquilinos/alamos-de-anelo-05.webp",
          "img/inquilinos/alamos-de-anelo-06.webp",
          "img/inquilinos/alamos-de-anelo-07.webp",
          "img/inquilinos/alamos-de-anelo-08.webp",
          "img/inquilinos/alamos-de-anelo-09.webp",
          "img/inquilinos/alamos-de-anelo-10.webp",
          "img/inquilinos/alamos-de-anelo-11.webp",
          "img/inquilinos/alamos-de-anelo-12.webp"
        ]
      },
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-alamos"
    },
    {
      id: "alamos-club",
      ancla: "p-club",
      nombre: "Álamos Club",
      alias: ["alamos club", "club alamos", "club"],
      sector: "oilgas",
      sectorEtiqueta: { es: "Oil & Gas", en: "Oil & Gas" },
      activos: ["club"],
      regiones: ["anelo"],
      ubicacion: { es: "Añelo · Neuquén, Argentina", en: "Añelo · Neuquén, Argentina" },
      puntos: [
        { lat: -38.354, lng: -68.8155, nombre: "Álamos Club" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {},
      relaciones: {
        complementa: ["alamos-de-anelo"],
        objetivos: ["alojar", "invertir"],
        razon: {
          es: "Complementa a Álamos de Añelo: club deportivo y recreativo lindero al barrio",
          en: "Complements Álamos de Añelo: sports and leisure club next to the neighbourhood"
        }
      },
      logo: "img/proyectos/alamos-club/logo.webp",
      logoCaja: [317, 85],
      descripcion: [
        {
          es: "Club deportivo y recreativo lindero a Álamos de Añelo, sobre un lote de 5.000 m². Es el diferencial de la propuesta: las compañías que alojan a sus equipos en Álamos acceden a un espacio de ocio propio dentro del predio, y el inversor suma un activo que sostiene la ocupación del barrio.",
          en: "Sports and leisure club adjacent to Álamos de Añelo, on a 5,000 m² lot. It is the differentiator of the offering: companies housing their teams at Álamos get a leisure space of their own inside the compound, and investors gain an asset that sustains occupancy."
        }
      ],
      datos: [
        {
          valor: { es: "5.000 m²", en: "5,000 m²" },
          etiqueta: { es: "Superficie", en: "Total area" },
          temas: ["superficie", "servicios"],
          fuente: "Ficha web"
        }
      ],
      etapas: [
        {
          titulo: { es: "Amenities y actividades", en: "Amenities & activities" },
          items: [
            { es: "2 canchas de fútbol", en: "2 football pitches" },
            { es: "2 canchas de paddle", en: "2 paddle courts" },
            { es: "Pileta", en: "Swimming pool" },
            { es: "Gimnasio", en: "Gym" },
            { es: "Vestuario", en: "Changing rooms" },
            { es: "Quinchos con parrilleros", en: "Barbecue houses" },
            { es: "Restaurante", en: "Restaurant" },
            { es: "SUM", en: "Multipurpose hall" }
          ]
        }
      ],
      videos: [],
      galeria: [
        { src: "img/proyectos/alamos-club/galeria-01.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-02.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-03.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-04.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-05.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-06.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-07.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-08.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-09.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-10.webp", alt: "Álamos Club" },
        { src: "img/proyectos/alamos-club/galeria-11.webp", alt: "Álamos Club" }
      ],
      materiales: [
        {
          tipo: "video",
          etiqueta: { es: "Avance de obra", en: "Construction progress" },
          url: "https://www.youtube.com/watch?v=C7Y3tuRKO40"
        }
      ],
      acompanan: [],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-club"
    },
    {
      id: "anelo-plaza-shopping",
      ancla: "p-anelo",
      nombre: "Añelo Plaza Shopping",
      alias: ["anelo plaza shopping", "anelo plaza", "plaza shopping", "shopping de anelo", "shopping anelo"],
      sector: "retail",
      sectorEtiqueta: { es: "Retail", en: "Retail" },
      activos: ["local", "shopping"],
      regiones: ["anelo"],
      ubicacion: { es: "Añelo · Neuquén, Argentina", en: "Añelo · Neuquén, Argentina" },
      puntos: [
        { lat: -38.355245, lng: -68.789827, nombre: "Añelo Plaza Shopping" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {
        alquilar: {
          respaldo: "confirmada",
          fuente: "Brochure, p. 14: «Los locales se pueden alquilar o comprar, según la modalidad que mejor se adapte a cada empresa»."
        },
        comprar: { respaldo: "confirmada", fuente: "Brochure, p. 14: «Locales escriturables: cada unidad se inscribe a nombre del comprador»." },
        radicar: { respaldo: "confirmada", fuente: "Brochure, p. 4 y 6: propuesta para marcas y empresas de servicios." }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/anelo-plaza-shopping/logo.webp",
      logoCaja: [312, 86],
      descripcion: [
        {
          es: "El primer shopping a cielo abierto de Añelo. Una construcción premium que organiza y potencia la vida comercial, social y de servicios en Vaca Muerta, dando respuesta a una población ya instalada y a una demanda real y existente.",
          en: "The first open-air shopping center in Añelo. A premium development that organizes and boosts commercial, social and service life in Vaca Muerta, serving an already established population and real, existing demand."
        }
      ],
      datos: [],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/anelo-plaza-shopping/galeria-01.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-02.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-03.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-04.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-05.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-06.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-07.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-08.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-09.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-10.jpg", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-11.webp", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-12.jpg", alt: "Añelo Plaza Shopping" },
        { src: "img/proyectos/anelo-plaza-shopping/galeria-13.jpg", alt: "Añelo Plaza Shopping" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_05c8adc5c98d4170a07cc6006d0ff46d.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_5bf468d5078a4600a7a3298bc62e6c0a.pdf"
          },
          archivo: "anelo-plaza-shopping.pdf",
          publico: []
        },
        {
          tipo: "web",
          etiqueta: { es: "Visitar sitio web", en: "Visit website" },
          url: "https://www.xn--aeloplazashopping-fxb.com/"
        }
      ],
      acompanan: [
        { nombre: "Mocciola", logo: "img/acompanan/mocciola.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-anelo"
    },
    {
      id: "nodo",
      ancla: "p-nodo",
      nombre: "Nodo",
      alias: ["nodo", "nodo cordoba", "parque logistico nodo", "parque nodo"],
      sector: "logistica",
      sectorEtiqueta: { es: "Logística", en: "Logistics" },
      activos: ["parque-logistico", "nave", "oficina"],
      regiones: ["cordoba"],
      ubicacion: { es: "Córdoba, Argentina", en: "Córdoba, Argentina" },
      puntos: [
        { lat: -31.3856875, lng: -64.0703125, nombre: "Nodo" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {
        radicar: { respaldo: "confirmada", fuente: "Brochure, p. 11: «Armamos tu proyecto a medida dentro del parque» (proyectos llave en mano)." },
        alquilar: {
          respaldo: "abierta",
          fuente: "Brochure, p. 11-12: naves a medida dentro del parque. No indica si la modalidad es alquiler o compra.",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        },
        comprar: {
          respaldo: "abierta",
          fuente: "Brochure, p. 11-12: naves a medida dentro del parque. No indica si la modalidad es alquiler o compra.",
          aviso: { es: "Modalidad a confirmar", en: "Terms to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/nodo/logo.webp",
      logoCaja: [270, 100],
      descripcion: [
        {
          es: "Parque logístico de 22 hectáreas sobre la Autovía Nacional N°19, km 13, a pocos minutos de la circunvalación de Córdoba y a 20 km del Aeropuerto Internacional. El masterplan contempla 14 naves —9 logísticas, 2 comerciales, un edificio corporativo y un centro de convenciones— sobre infraestructura completa: red de agua, energía subterránea, cloacas, fibra óptica y calles de hormigón, con seguridad 24 h, control de acceso, administración, coworking y servicio gastronómico.",
          en: "22-hectare logistics park on National Motorway 19, km 13, minutes from Córdoba's ring road and 20 km from the International Airport. The masterplan comprises 14 warehouses —9 logistics, 2 retail, a corporate building and a convention centre— on full infrastructure: water, underground power, sewerage, fibre optics and concrete roads, with 24h security, access control, on-site management, coworking and food service."
        }
      ],
      datos: [
        {
          valor: { es: "22 ha", en: "22 ha" },
          etiqueta: { es: "Superficie", en: "Total area" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "14", en: "14" },
          etiqueta: { es: "Naves proyectadas", en: "Planned warehouses" },
          temas: ["naves", "escala"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "20 km", en: "20 km" },
          etiqueta: { es: "Al Aeropuerto de Córdoba", en: "To Córdoba Airport" },
          temas: ["ubicacion"],
          fuente: "Ficha web"
        }
      ],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/nodo/galeria-01.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-02.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-03.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-04.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-05.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-06.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-07.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-08.webp", alt: "Nodo" },
        { src: "img/proyectos/nodo/galeria-09.webp", alt: "Nodo" }
      ],
      recorrido: {
        id: "7DXD8",
        url: "https://kuula.co/share/collection/7DXD8?logo=1&info=1&fs=1&vr=0",
        titulo: { es: "Recorrido 360° · Nodo", en: "360° tour · Nodo" },
        poster: "img/proyectos/nodo/recorrido.webp"
      },
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_f18699e72e8744dfad31b2902a94fb22.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_7991fd3c0a864a5a84dc900d3481c6bd.pdf"
          },
          archivo: "nodo-parque-logistico.pdf",
          publico: []
        },
        {
          tipo: "video",
          etiqueta: { es: "Video oficial", en: "Official video" },
          url: "https://youtu.be/UM0AKwuwXd0?si=qgdJbyR77uRTkcyi"
        },
        {
          tipo: "web",
          etiqueta: { es: "Visitar sitio web", en: "Visit website" },
          url: "https://nodocordoba.com"
        }
      ],
      acompanan: [
        { nombre: "Menara", logo: "img/acompanan/menara.webp" },
        { nombre: "UVEG", logo: "img/acompanan/uveg.webp" },
        { nombre: "Acerma", logo: "img/acompanan/acerma.webp" },
        { nombre: "Cantera Dumesnil", logo: "img/acompanan/cantera-dumesnil.webp" },
        { nombre: "ÜA", logo: "img/acompanan/ua.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-nodo"
    },
    {
      id: "nodo-flex",
      ancla: "p-nodoflex",
      nombre: "Nodo Flex",
      alias: ["nodo flex", "nodoflex", "flex"],
      sector: "logistica",
      sectorEtiqueta: { es: "Logística", en: "Logistics" },
      activos: ["nave", "modulo"],
      regiones: ["cordoba"],
      ubicacion: { es: "Autovía Nacional N°19, km 13 · Córdoba, Argentina", en: "Autovía Nacional N°19, km 13 · Córdoba, Argentina" },
      puntos: [
        { lat: -31.3866, lng: -64.069, nombre: "Nodo Flex" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {
        alquilar: {
          respaldo: "confirmada",
          fuente: "Brochure empresas, p. 8: «Los contratos corporativos de locación son gestionados en forma integral por ZLT». No publica valores ni disponibilidad de módulos."
        },
        radicar: { respaldo: "confirmada", fuente: "Brochure empresas, p. 8-9: nave divisible para que varios operadores logísticos operen al mismo tiempo." },
        invertir: { respaldo: "confirmada", fuente: "Brochure inversores, p. 8-9: pool de renta administrado por ZLT." }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/nodo-flex/logo.webp",
      logoCaja: [340, 48],
      descripcion: [
        {
          es: "Nave AAA divisible en módulos dentro del parque Nodo, pensada para que varios operadores logísticos de primera línea puedan alojarse y operar al mismo tiempo. Estructura metálica certificada ISO 9001 con 20 m de ancho libre sin interferencias estructurales y 12 m de altura útil, pisos de hormigón llaneado con corte láser, paneles PIR de 40 mm, portones seccionales industriales y amplio playón de maniobras. Se subdivide en módulos flexibles, que se adaptan a la necesidad de cada operador.",
          en: "AAA warehouse, divisible into modules, inside the Nodo park, designed so several top-tier logistics operators can be housed and operate at the same time. ISO 9001 certified steel structure with a 20 m clear span free of structural obstructions and 12 m clear height, laser-screed concrete floors, 40 mm PIR panels, industrial sectional doors and a large manoeuvring yard. It subdivides into flexible modules that adapt to each operator’s needs."
        }
      ],
      datos: [
        {
          valor: { es: "14.400 m²", en: "14,400 m²" },
          etiqueta: { es: "Superficie de la nave", en: "Warehouse area" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "12 m", en: "12 m" },
          etiqueta: { es: "Altura útil", en: "Clear height" },
          temas: ["altura"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "20 m", en: "20 m" },
          etiqueta: { es: "Ancho libre sin interferencias", en: "Clear span, no structural obstructions" },
          temas: ["ancho", "maniobra"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "Flexibles", en: "Flexible" },
          etiqueta: { es: "Módulos", en: "Modules" },
          temas: ["modulos"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "≥ 3.600 m²", en: "≥ 3,600 m²" },
          etiqueta: { es: "Modulación", en: "Module size" },
          temas: ["modulos"],
          objetivos: ["alquilar", "radicar"],
          fuente: "Brochure empresas, p. 11"
        },
        {
          valor: { es: "59,16 m", en: "59.16 m" },
          etiqueta: { es: "Largo libre", en: "Clear length" },
          temas: ["maniobra"],
          objetivos: ["alquilar", "radicar"],
          fuente: "Brochure empresas, p. 11"
        },
        {
          valor: { es: "5 ton/m²", en: "5 t/m²" },
          etiqueta: { es: "Resistencia de piso", en: "Floor load capacity" },
          temas: ["piso"],
          objetivos: ["alquilar", "radicar"],
          fuente: "Brochure empresas, p. 11"
        }
      ],
      etapas: [],
      videos: [
        {
          id: "dWUhVN7Sczw",
          url: "https://www.youtube.com/watch?v=dWUhVN7Sczw",
          titulo: { es: "Avance de obra", en: "Construction progress" },
          poster: "img/proyectos/nodo-flex/video-dWUhVN7Sczw.webp"
        }
      ],
      galeria: [
        { src: "img/proyectos/nodo-flex/galeria-01.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-02.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-03.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-04.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-05.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-06.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-07.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-08.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-09.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-10.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-11.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-12.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-13.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-14.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-15.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-16.webp", alt: "Nodo Flex" },
        { src: "img/proyectos/nodo-flex/galeria-17.webp", alt: "Nodo Flex" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure empresas", en: "Brochure for companies" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_210cebbc0c114201ac02f928c6e67be3.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_7af23179237047f2a99c407e941beb7f.pdf"
          },
          archivo: "nodo-flex-empresas.pdf",
          publico: ["alquilar", "radicar"]
        },
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure inversores", en: "Brochure for investors" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_b0e255f9fa0b439dbdebc25d0aeb6da8.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_4a5359def7fc45b18e16d83c43298ded.pdf"
          },
          archivo: "nodo-flex-inversores.pdf",
          publico: ["invertir"]
        },
        {
          tipo: "video",
          etiqueta: { es: "Avance de obra", en: "Construction progress" },
          url: "https://www.youtube.com/watch?v=dWUhVN7Sczw"
        },
        {
          tipo: "video",
          etiqueta: { es: "Video oficial", en: "Official video" },
          url: "https://www.youtube.com/watch?v=kDgVQJJAjqk"
        }
      ],
      acompanan: [],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-nodoflex"
    },
    {
      id: "zlt-partners",
      ancla: "p-cross",
      nombre: "ZLT Partners",
      alias: ["zlt partners", "partners"],
      sector: "logistica",
      sectorEtiqueta: { es: "Logística", en: "Logistics" },
      activos: ["nave", "cross-docking"],
      regiones: ["san-juan", "mendoza", "gualeguaychu"],
      ubicacion: { es: "San Juan · Mendoza · Gualeguaychú", en: "San Juan · Mendoza · Gualeguaychú" },
      puntos: [
        { lat: -31.5375, lng: -68.5364, nombre: "ZLT Partners · San Juan" },
        { lat: -33.01103, lng: -68.852324, nombre: "ZLT Partners · Mendoza" },
        { lat: -32.986439, lng: -58.597373, nombre: "ZLT Partners · Gualeguaychú" }
      ],
      estado: { es: "En funcionamiento", en: "Operational", clase: "func" },
      modalidades: {},
      relaciones: {
        antecedente: { activos: ["nave", "cross-docking", "modulo", "parque-logistico"], objetivos: ["alquilar", "radicar", "comprar", ""] },
        razon: {
          es: "Antecedente: naves desarrolladas para un cliente. No es una oferta de alquiler",
          en: "Track record: warehouses developed for a client. Not a rental offer"
        }
      },
      logo: "img/proyectos/zlt-partners/logo.webp",
      logoCaja: [340, 73],
      descripcion: [
        {
          es: "Unidad de negocios corporativos de ZLT. Red de centros de cross docking de estándar internacional para operadores logísticos líderes, con las naves de Gualeguaychú y Mendoza ya terminadas, y el desarrollo de San Juan en ejecución. Cliente confirmado: Mercado Libre.",
          en: "ZLT's corporate business unit. A network of international-standard cross docking centers for leading logistics operators, with the Gualeguaychú and Mendoza warehouses already completed, and the San Juan development under construction. Confirmed client: Mercado Libre."
        }
      ],
      datos: [
        {
          valor: { es: "San Juan", en: "San Juan" },
          etiqueta: { es: "En ejecución", en: "Under construction" },
          temas: ["sede"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "Mendoza", en: "Mendoza" },
          etiqueta: { es: "Terminada", en: "Completed" },
          temas: ["sede"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "Gualeguaychú", en: "Gualeguaychú" },
          etiqueta: { es: "Terminada", en: "Completed" },
          temas: ["sede"],
          fuente: "Ficha web"
        }
      ],
      etapas: [],
      videos: [
        {
          id: "2gKbnnodufI",
          url: "https://www.youtube.com/watch?v=2gKbnnodufI",
          titulo: { es: "Nave de Gualeguaychú terminada", en: "Gualeguaychú warehouse completed" },
          poster: "img/proyectos/zlt-partners/video-2gKbnnodufI.webp"
        },
        {
          id: "YtsPilvVoiE",
          url: "https://www.youtube.com/watch?v=YtsPilvVoiE",
          titulo: { es: "Nave de Mendoza terminada", en: "Mendoza warehouse completed" },
          poster: "img/proyectos/zlt-partners/video-YtsPilvVoiE.webp"
        }
      ],
      galeria: [
        { src: "img/proyectos/zlt-partners/gualeguaychu-01.webp", alt: "ZLT Partners — Nave de Gualeguaychú terminada — vista general" },
        { src: "img/proyectos/zlt-partners/gualeguaychu-02.webp", alt: "ZLT Partners — Nave de Gualeguaychú — frente y playa de maniobras" },
        { src: "img/proyectos/zlt-partners/gualeguaychu-03.webp", alt: "ZLT Partners — Muelles de carga con autoelevador" },
        { src: "img/proyectos/zlt-partners/gualeguaychu-04.webp", alt: "ZLT Partners — Portón de acceso a la nave" },
        { src: "img/proyectos/zlt-partners/mendoza-01.webp", alt: "ZLT Partners — Nave de Mendoza terminada — vista aérea" },
        { src: "img/proyectos/zlt-partners/mendoza-02.webp", alt: "ZLT Partners — Nave de Mendoza — frente y playa de maniobras" },
        { src: "img/proyectos/zlt-partners/mendoza-03.webp", alt: "ZLT Partners — Vista aérea del predio con camiones en playa" },
        { src: "img/proyectos/zlt-partners/mendoza-04.webp", alt: "ZLT Partners — Cubiertas de las naves desde el aire" }
      ],
      materiales: [],
      acompanan: [
        { nombre: "MBC", logo: "img/acompanan/mbc.webp" },
        { nombre: "Beraldi", logo: "img/acompanan/beraldi.webp" },
        { nombre: "Mercado Libre", logo: "img/acompanan/mercado-libre.webp" }
      ],
      sedes: [
        {
          id: "gualeguaychu",
          nombre: "Gualeguaychú",
          estado: { es: "Terminada", en: "Completed" },
          region: "gualeguaychu",
          video: "2gKbnnodufI",
          galeria: [
            { src: "img/proyectos/zlt-partners/gualeguaychu-01.webp", alt: "ZLT Partners — Nave de Gualeguaychú terminada — vista general" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-02.webp", alt: "ZLT Partners — Nave de Gualeguaychú — frente y playa de maniobras" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-03.webp", alt: "ZLT Partners — Muelles de carga con autoelevador" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-04.webp", alt: "ZLT Partners — Portón de acceso a la nave" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-05.webp", alt: "ZLT Partners — Interior de la nave — superficie operativa" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-06.webp", alt: "ZLT Partners — Tanques de reserva de agua" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-07.webp", alt: "ZLT Partners — Sector de oficinas desde el exterior" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-08.webp", alt: "ZLT Partners — Oficinas terminadas" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-09.webp", alt: "ZLT Partners — Sala de reuniones" },
            { src: "img/proyectos/zlt-partners/gualeguaychu-10.webp", alt: "ZLT Partners — Oficinas — identidad del operador" }
          ]
        },
        {
          id: "mendoza",
          nombre: "Mendoza",
          estado: { es: "Terminada", en: "Completed" },
          region: "mendoza",
          video: "YtsPilvVoiE",
          galeria: [
            { src: "img/proyectos/zlt-partners/mendoza-01.webp", alt: "ZLT Partners — Nave de Mendoza terminada — vista aérea" },
            { src: "img/proyectos/zlt-partners/mendoza-02.webp", alt: "ZLT Partners — Nave de Mendoza — frente y playa de maniobras" },
            { src: "img/proyectos/zlt-partners/mendoza-03.webp", alt: "ZLT Partners — Vista aérea del predio con camiones en playa" },
            { src: "img/proyectos/zlt-partners/mendoza-04.webp", alt: "ZLT Partners — Cubiertas de las naves desde el aire" },
            { src: "img/proyectos/zlt-partners/mendoza-05.webp", alt: "ZLT Partners — Interior de la nave — vista aérea" },
            { src: "img/proyectos/zlt-partners/mendoza-06.webp", alt: "ZLT Partners — Interior de la nave — superficie operativa" },
            { src: "img/proyectos/zlt-partners/mendoza-07.webp", alt: "ZLT Partners — Interior de la nave — estructura y luminarias" },
            { src: "img/proyectos/zlt-partners/mendoza-08.webp", alt: "ZLT Partners — Portones de carga" },
            { src: "img/proyectos/zlt-partners/mendoza-09.webp", alt: "ZLT Partners — Sector de oficinas" },
            { src: "img/proyectos/zlt-partners/mendoza-10.webp", alt: "ZLT Partners — Oficinas terminadas" },
            { src: "img/proyectos/zlt-partners/mendoza-11.webp", alt: "ZLT Partners — Oficinas — vista general" },
            { src: "img/proyectos/zlt-partners/mendoza-12.webp", alt: "ZLT Partners — Sanitarios" }
          ]
        },
        {
          id: "san-juan",
          nombre: "San Juan",
          estado: { es: "En ejecución", en: "Under construction" },
          region: "san-juan",
          galeria: []
        }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-cross"
    },
    {
      id: "plazas-usa",
      ancla: "p-plazasusa",
      nombre: "Plazas USA",
      alias: ["plazas usa", "plazas florida", "plazas orlando"],
      sector: "retail",
      sectorEtiqueta: { es: "Retail", en: "Retail" },
      activos: ["plaza-comercial", "local"],
      regiones: ["orlando"],
      ubicacion: { es: "Orlando · Florida, USA", en: "Orlando · Florida, USA" },
      puntos: [
        { lat: 28.54, lng: -81.38, nombre: "Plazas USA · Orlando" }
      ],
      estado: { es: "Oportunidad", en: "Opportunity", clase: "opp" },
      modalidades: {
        invertir: {
          respaldo: "confirmada",
          fuente: "Ficha web: «Inversión inmobiliaria con renta en dólares en el mercado estadounidense». Estado publicado: «Oportunidad»."
        }
      },
      disponibilidad: "a-consultar",
      descripcion: [
        {
          es: "Plazas comerciales (strip malls) en Orlando, Florida. Inversión inmobiliaria con renta en dólares en el mercado estadounidense.",
          en: "Commercial plazas (strip malls) in Orlando, Florida. Real estate investment with dollar-denominated returns in the U.S. market."
        }
      ],
      datos: [],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/plazas-usa/galeria-01.webp", alt: "Plazas USA" },
        { src: "img/proyectos/plazas-usa/galeria-02.webp", alt: "Plazas USA" },
        { src: "img/proyectos/plazas-usa/galeria-03.webp", alt: "Plazas USA" },
        { src: "img/proyectos/plazas-usa/galeria-04.webp", alt: "Plazas USA" },
        { src: "img/proyectos/plazas-usa/galeria-05.webp", alt: "Plazas USA" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_cc76f60f85694e94851ad5df2ee68785.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_cc76f60f85694e94851ad5df2ee68785.pdf"
          },
          archivo: "plazas-usa.pdf",
          publico: []
        }
      ],
      acompanan: [
        { nombre: "Qala", logo: "img/acompanan/qala.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-plazasusa"
    },
    {
      id: "lumina-funes",
      ancla: "p-lumina",
      nombre: "Lumina Funes",
      alias: ["lumina funes", "lumina"],
      sector: "resid",
      sectorEtiqueta: { es: "Residenciales · ZLT Home", en: "Residential · ZLT Home" },
      activos: ["casa"],
      regiones: ["funes"],
      ubicacion: { es: "Funes · Santa Fe, Argentina", en: "Funes · Santa Fe, Argentina" },
      puntos: [
        { lat: -32.9315995, lng: -60.8322629, nombre: "Lumina Funes" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {
        comprar: {
          respaldo: "abierta",
          fuente: "Brochure (carpeta de ventas): casas de dos plantas para familias. No publica condiciones de venta ni unidades disponibles.",
          aviso: { es: "Condiciones de venta a confirmar", en: "Sale terms to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      logo: "img/proyectos/lumina-funes/logo.webp",
      logoCaja: [283, 96],
      descripcion: [
        {
          es: "Condominio boutique de 16 viviendas de dos plantas, con pileta privada, parrilla, cochera pergolada, acceso controlado y seguridad, en un lote de 3.834 m² rodeado de naturaleza.",
          en: "Boutique condominium of 16 two-story homes, with private pool, grill, pergola carport, controlled access and security, on a 3,834 m² lot surrounded by nature."
        }
      ],
      datos: [
        {
          valor: { es: "16", en: "16" },
          etiqueta: { es: "Viviendas", en: "Homes" },
          temas: ["viviendas"],
          fuente: "Brochure y masterplan 2026"
        },
        {
          valor: { es: "127 m²", en: "127 m²" },
          etiqueta: { es: "Cubiertos c/u", en: "Covered each" },
          temas: ["superficie"],
          fuente: "Ficha web"
        },
        {
          valor: { es: "3.834 m²", en: "3,834 m²" },
          etiqueta: { es: "Lote", en: "Lot" },
          temas: ["lote"],
          fuente: "Plano de superficies: predio de 90,00 × 42,60 m"
        }
      ],
      etapas: [],
      videos: [
        {
          id: "rfGq7MpTTsg",
          url: "https://www.youtube.com/watch?v=rfGq7MpTTsg",
          titulo: { es: "Avance de obra", en: "Construction progress" },
          poster: "img/proyectos/lumina-funes/video-rfGq7MpTTsg.webp"
        }
      ],
      galeria: [
        { src: "img/proyectos/lumina-funes/galeria-01.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-02.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-03.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-04.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-05.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-06.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-07.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-08.webp", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-09.jpg", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-10.jpg", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-11.jpg", alt: "Lumina Funes" },
        { src: "img/proyectos/lumina-funes/galeria-12.jpg", alt: "Lumina Funes" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_d2fdebd7f30f461b8833108380da40ca.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_fd796daed1ec4f0e98f0f073c761cff5.pdf"
          },
          archivo: "lumina-funes.pdf",
          publico: []
        },
        {
          tipo: "web",
          etiqueta: { es: "Visitar sitio web", en: "Visit website" },
          url: "https://luminafunes.com"
        }
      ],
      acompanan: [
        { nombre: "Qala", logo: "img/acompanan/qala.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-lumina"
    },
    {
      id: "condo-funes",
      ancla: "p-girasoles",
      nombre: "Condo Funes",
      alias: ["condo funes", "condo", "girasoles"],
      sector: "resid",
      sectorEtiqueta: { es: "Residenciales · ZLT Home", en: "Residential · ZLT Home" },
      activos: ["casa"],
      regiones: ["funes"],
      ubicacion: { es: "Funes · Santa Fe, Argentina", en: "Funes · Santa Fe, Argentina" },
      puntos: [
        { lat: -32.9123722, lng: -60.8023272, nombre: "Condo Funes" }
      ],
      estado: { es: "Terminado", en: "Completed", clase: "done" },
      modalidades: {
        comprar: {
          respaldo: "abierta",
          fuente: "Brochure (carpeta de ventas): viviendas en condominio. Estado publicado «Terminado»: no publica unidades disponibles.",
          aviso: { es: "Condiciones de venta a confirmar", en: "Sale terms to be confirmed" }
        }
      },
      disponibilidad: "a-consultar",
      descripcion: [
        {
          es: "Condominio de casas de diseño en Funes, con espacios funcionales, seguridad y contacto con la naturaleza.",
          en: "Condominium of design homes in Funes, with functional spaces, security and a close connection with nature."
        }
      ],
      datos: [],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/condo-funes/galeria-01.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-02.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-03.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-04.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-05.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-06.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-07.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-08.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-09.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-10.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-11.jpg", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-12.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-13.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-14.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-15.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-16.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-17.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-18.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-19.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-20.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-21.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-22.webp", alt: "Condo Funes" },
        { src: "img/proyectos/condo-funes/galeria-23.webp", alt: "Condo Funes" }
      ],
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Brochure", en: "Brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_48d2f542d564449595588a12cb6787f7.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_662ecba05cb74a3cb0d53761266ea7c6.pdf"
          },
          archivo: "condo-funes.pdf",
          publico: []
        }
      ],
      acompanan: [],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-girasoles"
    },
    {
      id: "onix",
      ancla: "p-onix",
      nombre: "Onix",
      alias: ["onix", "edificio onix"],
      sector: "resid",
      sectorEtiqueta: { es: "Residenciales · ZLT Home", en: "Residential · ZLT Home" },
      activos: ["departamento"],
      regiones: ["rosario"],
      ubicacion: { es: "Rosario · Santa Fe, Argentina", en: "Rosario · Santa Fe, Argentina" },
      puntos: [
        { lat: -32.95, lng: -60.64, nombre: "Onix" }
      ],
      estado: { es: "En ejecución", en: "Under construction", clase: "adv" },
      modalidades: {},
      disponibilidad: "a-consultar",
      descripcion: [
        {
          es: "Edificio de 10 pisos con unidades de 1, 2 y 3 dormitorios, amplios espacios comunes y amenities, a metros del shopping Alto Rosario.",
          en: "10-story building with 1, 2 and 3-bedroom units, ample common areas and amenities, steps from the Alto Rosario shopping mall."
        }
      ],
      datos: [],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/onix/galeria-01.jpg", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-02.jpg", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-03.webp", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-04.webp", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-05.webp", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-06.webp", alt: "Onix" },
        { src: "img/proyectos/onix/galeria-07.webp", alt: "Onix" }
      ],
      materiales: [],
      acompanan: [
        { nombre: "Qala", logo: "img/acompanan/qala.webp" }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-onix"
    },
    {
      id: "zlt-home",
      ancla: "p-zlthome",
      nombre: "ZLT Home",
      alias: ["zlt home", "french", "don mateo", "la barra"],
      sector: "resid",
      sectorEtiqueta: { es: "Residenciales · ZLT Home", en: "Residential · ZLT Home" },
      activos: ["casa"],
      regiones: ["rosario", "funes", "punta-del-este"],
      puntos: [
        { lat: -34.92, lng: -54.86, nombre: "ZLT Home · La Barra" }
      ],
      estado: { es: "Terminado", en: "Completed", clase: "done" },
      modalidades: {},
      relaciones: {
        antecedente: { activos: ["casa", "departamento"], objetivos: ["comprar", ""] },
        razon: {
          es: "Antecedente: viviendas propias de ZLT, construidas y en renta. No están a la venta",
          en: "Track record: ZLT-owned homes, built and rented. Not for sale"
        }
      },
      descripcion: [
        {
          es: "Nuestra línea de viviendas propias, construidas y en renta, en Argentina y Uruguay.",
          en: "Our own line of homes, built and rented, in Argentina and Uruguay."
        }
      ],
      datos: [],
      etapas: [],
      videos: [],
      galeria: [
        { src: "img/proyectos/zlt-home/french-01.jpg", alt: "French" },
        { src: "img/proyectos/zlt-home/french-02.jpg", alt: "French" },
        { src: "img/proyectos/zlt-home/don-mateo-i-01.jpg", alt: "Don Mateo I" },
        { src: "img/proyectos/zlt-home/don-mateo-i-02.jpg", alt: "Don Mateo I" },
        { src: "img/proyectos/zlt-home/don-mateo-ii-01.webp", alt: "Don Mateo II" },
        { src: "img/proyectos/zlt-home/don-mateo-ii-02.webp", alt: "Don Mateo II" },
        { src: "img/proyectos/zlt-home/la-barra-01.webp", alt: "La Barra" },
        { src: "img/proyectos/zlt-home/la-barra-02.jpg", alt: "La Barra" }
      ],
      materiales: [],
      acompanan: [],
      sedes: [
        {
          id: "french",
          nombre: "French",
          ubicacion: "Rosario · Santa Fe",
          region: "rosario",
          galeria: [
            { src: "img/proyectos/zlt-home/french-01.jpg", alt: "French" },
            { src: "img/proyectos/zlt-home/french-02.jpg", alt: "French" },
            { src: "img/proyectos/zlt-home/french-03.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-04.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-05.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-06.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-07.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-08.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-09.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-10.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-11.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-12.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-13.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-14.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-15.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-16.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-17.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-18.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-19.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-20.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-21.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-22.webp", alt: "French" },
            { src: "img/proyectos/zlt-home/french-23.webp", alt: "French" }
          ]
        },
        {
          id: "don-mateo-i",
          nombre: "Don Mateo I",
          ubicacion: "Funes · Santa Fe",
          region: "funes",
          galeria: [
            { src: "img/proyectos/zlt-home/don-mateo-i-01.jpg", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-02.jpg", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-03.jpg", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-04.webp", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-05.jpg", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-06.webp", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-07.webp", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-08.jpg", alt: "Don Mateo I" },
            { src: "img/proyectos/zlt-home/don-mateo-i-09.jpg", alt: "Don Mateo I" }
          ]
        },
        {
          id: "don-mateo-ii",
          nombre: "Don Mateo II",
          ubicacion: "Funes · Santa Fe",
          region: "funes",
          galeria: [
            { src: "img/proyectos/zlt-home/don-mateo-ii-01.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-02.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-03.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-04.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-05.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-06.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-07.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-08.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-09.webp", alt: "Don Mateo II" },
            { src: "img/proyectos/zlt-home/don-mateo-ii-10.webp", alt: "Don Mateo II" }
          ]
        },
        {
          id: "la-barra",
          nombre: "La Barra",
          ubicacion: "Punta del Este · Uruguay",
          region: "punta-del-este",
          galeria: [
            { src: "img/proyectos/zlt-home/la-barra-01.webp", alt: "La Barra" },
            { src: "img/proyectos/zlt-home/la-barra-02.jpg", alt: "La Barra" },
            { src: "img/proyectos/zlt-home/la-barra-03.webp", alt: "La Barra" },
            { src: "img/proyectos/zlt-home/la-barra-04.webp", alt: "La Barra" },
            { src: "img/proyectos/zlt-home/la-barra-05.webp", alt: "La Barra" }
          ]
        }
      ],
      origen: "https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com/portfolio#p-zlthome"
    }
  ],
  institucional: {
    marca: { logo: "img/marca/zlt.webp", lema: "Negocios Rentables", copy: "© 2026 ZLT · Negocios Rentables" },
    portada: {
      antetitulo: { es: "Desarrollo & gestión de inversiones", en: "Investment development & management" },
      titulo: [
        { es: "Inversiones y desarrollo en", en: "Investment and development in" },
        { es: "infraestructura estratégica", en: "strategic infrastructure" }
      ],
      pilares: [
        { es: "Inversiones en la economía real", en: "Investments in the real economy" },
        { es: "Desarrollos de proyectos rentables", en: "Profitable project developments" },
        { es: "Gestión y control de tu inversión", en: "Management and control of your investment" }
      ],
      poster: "img/institucional/portada.webp",
      video: "UaCc6y0a1Dg",
      materiales: [
        {
          tipo: "brochure",
          etiqueta: { es: "Descargar brochure", en: "Download brochure" },
          url: {
            es: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_05dcdb23a1024f3cb3fc2c1f22735060.pdf",
            en: "https://3f8c8f9d-3e2e-4491-80bf-0fde113c9ee6.usrfiles.com/ugd/b9624d_9c9da34e021c496aabd533fa41b1cdb0.pdf"
          },
          archivo: "zlt-corporativo.pdf",
          publico: []
        },
        {
          tipo: "video",
          etiqueta: { es: "Video oficial", en: "Official video" },
          url: "https://www.youtube.com/watch?v=KwHP60YPEhk"
        }
      ]
    },
    nosotros: {
      antetitulo: { es: "Nosotros", en: "About us" },
      titulo: { es: "El nexo entre los inversores y la economía real.", en: "The link between investors and the real economy." },
      parrafos: [
        {
          es: "Somos una empresa especializada en el desarrollo y gestión de oportunidades de inversión en la economía real, en Argentina y el exterior.",
          en: "We are a company specialized in developing and managing investment opportunities in the real economy, in Argentina and abroad."
        },
        {
          es: "Operamos en sectores estratégicos vinculados al crecimiento productivo —oil & gas, minería, logística, retail y desarrollos residenciales— consolidando proyectos con visión de largo plazo y generación sostenida de valor.",
          en: "We operate in strategic sectors tied to productive growth —oil & gas, mining, logistics, retail and residential developments— consolidating projects with a long-term vision and sustained value creation."
        },
        {
          es: "Nuestro portfolio integra activos en polos de expansión como Vaca Muerta y en provincias con fuerte dinamismo urbano y empresarial.",
          en: "Our portfolio integrates assets in expansion hubs such as Vaca Muerta and in provinces with strong urban and business momentum."
        },
        {
          es: "Creamos alianzas estratégicas y modelos de negocio sólidos, donde la rentabilidad es consecuencia de la planificación y la ejecución eficiente.",
          en: "We create strategic alliances and solid business models, where profitability is the result of planning and efficient execution."
        }
      ]
    },
    equipo: {
      antetitulo: { es: "Nuestro equipo", en: "Our team" },
      metricas: [
        {
          valor: "+30",
          etiqueta: { es: "Empleados", en: "Employees" }
        },
        {
          valor: "10",
          etiqueta: { es: "Áreas especializadas", en: "Specialized areas" }
        },
        {
          valor: "3",
          etiqueta: { es: "Países · AR · UY · USA", en: "Countries · AR · UY · USA" }
        },
        {
          valor: "17",
          etiqueta: { es: "Proyectos desarrollados", en: "Projects developed" }
        }
      ]
    },
    directorio: {
      antetitulo: { es: "Directorio", en: "Board" },
      titulo: { es: "Quienes lideran ZLT.", en: "The people leading ZLT." },
      personas: [
        { nombre: "Gino Zavanella", foto: "img/institucional/gino-zavanella.webp", linkedin: "https://www.linkedin.com/in/gino-zavanella-7a24288a/" },
        { nombre: "Manuel Turner", foto: "img/institucional/manuel-turner.webp", linkedin: "https://www.linkedin.com/in/manuel-turner/" },
        { nombre: "Luis Laorden", foto: "img/institucional/luis-laorden.webp", linkedin: "https://www.linkedin.com/in/luis-laorden-768428153/" }
      ]
    },
    sectores: {
      antetitulo: { es: "Portfolio", en: "Portfolio" },
      titulo: { es: "Sectores estratégicos.", en: "Strategic sectors." },
      lista: [
        {
          id: "oilgas",
          nombre: { es: "Oil & Gas", en: "Oil & Gas" },
          corto: { es: "Oil & Gas", en: "Oil & Gas" },
          descripcion: {
            es: "Infraestructura y vivienda corporativa en el corazón de Vaca Muerta.",
            en: "Infrastructure and corporate housing at the heart of Vaca Muerta."
          }
        },
        {
          id: "mineria",
          nombre: { es: "Minería", en: "Mining" },
          corto: { es: "Minería", en: "Mining" },
          descripcion: { es: "Infraestructura logística para el desarrollo minero argentino.", en: "Logistics infrastructure for Argentina's mining development." }
        },
        {
          id: "logistica",
          nombre: { es: "Logística", en: "Logistics" },
          corto: { es: "Logística", en: "Logistics" },
          descripcion: {
            es: "Parques logísticos, naves AAA y cross docking de estándar internacional.",
            en: "Logistics parks, AAA warehouses and cross docking of international standard."
          }
        },
        {
          id: "retail",
          nombre: { es: "Retail", en: "Retail" },
          corto: { es: "Retail", en: "Retail" },
          descripcion: { es: "Centros comerciales que crean nueva demanda.", en: "Shopping centers that create new demand." }
        },
        {
          id: "resid",
          nombre: { es: "Residenciales · ZLT Home", en: "Residential · ZLT Home" },
          corto: { es: "Residenciales", en: "Residential" },
          descripcion: { es: "Desarrollos residenciales de diseño y alta rentabilidad.", en: "Residential developments with design and high returns." }
        }
      ]
    },
    presencia: {
      antetitulo: { es: "Presencia", en: "Presence" },
      titulo: { es: "Expansión territorial de ZLT.", en: "ZLT's territorial expansion." },
      texto: { es: "Proyectos en Argentina, Uruguay y Estados Unidos.", en: "Projects across Argentina, Uruguay and the United States." }
    },
    creditos: {
      desarrolla: { es: "Desarrolla", en: "Developed by" },
      acompanan: { es: "Acompañan", en: "Partners" }
    },
    contacto: {
      antetitulo: { es: "Contacto", en: "Contact" },
      titulo: { es: "Hablemos de tu próxima inversión.", en: "Let's talk about your next investment." },
      medios: [
        { tipo: "whatsapp", texto: "+54 9 341 316 5100", detalle: "WhatsApp", url: "https://wa.me/+5493413165100" },
        { tipo: "email", texto: "contacto@somoszlt.com", detalle: "Email", url: "mailto:contacto@somoszlt.com" },
        { tipo: "direccion", texto: "Junín 191, piso 10 · Alto Buró", detalle: "Rosario, Santa Fe", url: "https://maps.app.goo.gl/3AuuZPgQaYErafuSA" }
      ],
      redes: [
        { nombre: "Sitio web", url: "https://somoszlt.com/" },
        { nombre: "LinkedIn", url: "https://www.linkedin.com/company/somoszlt" },
        { nombre: "Instagram", url: "https://www.instagram.com/somos.zlt/" },
        { nombre: "YouTube", url: "https://www.youtube.com/@somoszlt" }
      ]
    },
    legal: {
      es: "La información, imágenes, planos y equipamiento presentados son ilustrativos y no constituyen oferta contractual. Las especificaciones pueden modificarse sin previo aviso.",
      en: "The information, images, plans and equipment shown are illustrative and do not constitute a contractual offer. Specifications may change without notice."
    }
  }
};
