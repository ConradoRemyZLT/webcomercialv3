// Parque Industrial Vaca Muerta en estilo anatomy: el parque armándose por etapas, en el orden planificado de obra.
// Planta: mensura del parque (datos/pivm_mensura.json: polígono, manzanas, canteros y divisorias, en metros).
// Cantidades: cómputo definitivo de infraestructura (solo tareas y cantidades), planos del pliego y del legajo por rubro,
// DXF de la red eléctrica, planos del pórtico y brochure del parque. Sin precios, montos, avances ni titulares de lotes.
// Corregido el 18/11/2026 con la auditoría contra los planos (trabajo/auditorias/auditoria_pivm_2026-11-18.md).
// Lo que no sale de una fuente (lado exacto de cada red, altura de árboles y módulos) está en DEDUCIDAS / SIN_DATO.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { k, G, tiempos, herramientas, piezas, desplazar, franjaX, franjasX, alLargo, repartir, limpiar, largoPoli, unit, camaraGirada } from "./comun.mjs";

export const ID = "pivm", TITULO = "Parque Industrial Vaca Muerta";
export const ACENTO = "#2C3E50", ACENTO_CARAS = ["#3D5871", "#2C3E50"];      // azul petróleo del brochure (a confirmar con la marca)
export const ETIQUETA = "Parque Industrial Vaca Muerta, Añelo: 34 hectáreas y 103 lotes industriales, armándose por etapas en el orden planificado de obra.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.55;   // el parque mide 1,2 km: la línea va más fina que en una nave
// Vistas giradas de a 90°. La placa y la regla quedan fijas (en las vistas impares la placa cambia de medida, porque el
// parque girado ocupa otro rectángulo) y el predio gira en el lugar. x crece hacia el oeste e y hacia la ruta (norte).
export const VISTAS = [
  { giro: 0, nombre: "Frente a la Ruta 17 y lateral oeste" },
  { giro: 1, nombre: "Lateral este y frente a la Ruta 17" },
  { giro: 2, nombre: "Fondo y lateral este" },
  { giro: 3, nombre: "Lateral oeste y fondo" },
];

// ---------------- pasos de obra (orden del plan de trabajos) ----------------
export const STEPS = [
  ["Replanteo con GPS", "Predio de 34 ha replanteado con receptores GPS de alta precisión.", 2.4],
  ["Limpieza y retiro de suelo vegetal", "Cantidad: sin dato en el cómputo definitivo.", 2.6],
  ["Excavación para nivelación", "10.357 m³ de excavación masiva en el extremo sureste.", 2.6],
  ["Alteo de lotes", "39.624,27 m³ de alteo: a cota 483,65 en el centro y a cota variable en el este.", 3.0],
  ["Apertura de caja de calles", "17.177,32 m³ en la calzada principal y 2.445,10 m³ en la de ronda.", 2.6],
  ["Compactación de subrasante", "26.728,11 m² en la calzada principal y 7.819,50 m² en la de ronda.", 2.4],
  ["Cerco perimetral olímpico", "3.084 m de tejido de 2 m con 3 hileras de púa: 713 postes intermedios, 119 de refuerzo y 16 esquineros.", 3.0],
  ["Portones del cerco", "2 portones de 6 × 2 m, de dos hojas, en los ingresos secundarios.", 1.8],
  ["Perforación y planta de agua", "Perforación (160 m según cómputo) y platea H-30 de 8,90 × 8,40 m con 2 cisternas de 80 m³.", 2.4],
  ["Red de agua", "3.000 m de caño de PVC Ø75 clase 6 a un lado de cada calle, con 22 válvulas esclusa.", 2.8],
  ["Red de incendio", "13 hidrantes a resorte de 75 mm.", 2.0],
  ["Conexiones de agua", "116 conexiones domiciliarias con caja de medidor.", 2.2],
  ["Red cloacal", "2.780 m de caño de PVC Ø160 bajo la calzada, con pendiente de 0,3 %.", 2.8],
  ["Bocas de registro", "30 bocas de registro premoldeadas de 1,60 m de diámetro exterior.", 2.0],
  ["Planta de tratamiento", "Platea de 14,77 × 8,09 m con 2 ecualizadores de 25 m³, 2 módulos, clorador y fosa de bombeo.", 2.0],
  ["Cunetas y drenaje pluvial", "11.588,28 m³ de cunetas con talud 1:2, alcantarilla cajón de 22 m y entubado Ø700 en el ingreso.", 2.4],
  ["Subbase granular", "5.345,62 m³ de subbase de 20 cm en la calzada principal.", 2.6],
  ["Cordón cuneta", "6.547,80 m de cordón cuneta y cordón simple en hormigón H-30.", 2.6],
  ["Badenes", "12 badenes de hormigón armado; 293,90 m² según cómputo.", 1.8],
  ["Base granular", "Base granular de 20 cm sobre la subbase.", 2.4],
  ["Media tensión", "Línea aérea de 13,2 kV por las calles internas (4.586,67 m) y 2.360 m de cable subterráneo en la llegada.", 2.8],
  ["Subestaciones", "8 subestaciones transformadoras junto a los lotes que alimentan y 1 gabinete de alumbrado.", 2.2],
  ["Baja tensión", "5.310 m de tendido aéreo en 135 columnas metálicas, a un lado de cada calle.", 2.6],
  ["Fibra óptica", "4.949 m de fibra de 24 hilos en tritubo, con 50 cajas de empalme.", 2.4],
  ["Riego de imprimación", "22.313,66 m² imprimados (cantidad proyectada).", 2.2],
  ["Carpeta asfáltica", "22.313,66 m² de concreto asfáltico en caliente (cantidad proyectada).", 3.0],
  ["Calzada de ronda", "1.525 m³ de ripio gris de 15 cm en una calzada de 3,50 m con banquinas.", 2.4],
  ["Alumbrado público", "129 luminarias LED de 140 W en las columnas de la baja tensión.", 2.8],
  ["Pórtico de ingreso", "34,40 m de ancho y 12,50 m de alto, con garita en dos niveles.", 2.8],
  ["Cortina forestal y espacios verdes", "2.920 m de fresnos rojos cada 7 m junto al cerco y espacios verdes de 455 y 752 m².", 3.0],
  ["Señalización", "40 carteles de señalización vertical.", 2.0],
  ["Lotes listos", "103 lotes escriturables. Próxima etapa, 2027: Service Center en un predio de 6.000 m².", 3.6],
];
const { START, TOTAL, S } = tiempos(STEPS);

// capas que se pueden sacar, poner y explotar con el parque terminado
export const GROUPS = [
  ["suelos", "Movimiento de suelos", "10.357 m³ de excavación en el sureste y 39.624,27 m³ de alteo en dos zonas."],
  ["lotes", "Lotes", "103 lotes escriturables que suman 24 ha, de 1.002,96 a 26.732,70 m² según la mensura."],
  ["calles", "Calles", "22.313,66 m² de carpeta asfáltica proyectada sobre subbase y base de 20 cm, y 6.547,80 m de cordón cuneta."],
  ["agua", "Agua e incendio", "3.000 m de PVC Ø75, 13 hidrantes, perforación y 2 cisternas de 80 m³."],
  ["cloaca", "Cloaca y pluvial", "2.780 m de PVC Ø160, 30 bocas de registro, planta de tratamiento y 11.588,28 m³ de cunetas."],
  ["electrica", "Red eléctrica y fibra", "Media tensión por las calles internas, 8 subestaciones, baja tensión de 5.310 m y 4.949 m de fibra óptica."],
  ["alumbrado", "Alumbrado y señalización", "129 luminarias LED de 140 W en 135 columnas y 40 carteles de señalización vertical."],
  ["cerco", "Cerco y pórtico", "3.084 m de cerco olímpico de 2 m, 2 portones y pórtico de 34,40 × 12,50 m."],
  ["verde", "Forestación", "Cortina de 2.920 m de fresnos rojos y espacios verdes de 455 y 752 m²."],
  ["proxima", "Próxima etapa", "Service Center, inicio 2027: predio de 6.000 m² y 3.000 m² de locales cubiertos."],
];
// cuánto se separa cada capa al explotar, en metros (x, y, z)
export const EXPLODE = { suelos: [0, 0, -76], cloaca: [0, 0, -38], agua: [0, 0, -38], calles: [0, 0, 0], lotes: [0, 0, 0], cerco: [0, 0, 0], verde: [0, 0, 38], alumbrado: [0, 0, 38], electrica: [0, 0, 76], proxima: [0, 60, 0] };
// la próxima etapa se separa hacia quien mira (ejes del soporte), cualquiera sea la vista girada
export const EXPLODE_SOPORTE = ["proxima"];
const grupoDe = (step) => {
  if (step <= 2) return "suelos"; if (step === 3) return "lotes"; if (step <= 5) return "calles"; if (step <= 7) return "cerco";
  if (step <= 11) return "agua"; if (step <= 15) return "cloaca"; if (step <= 19) return "calles"; if (step <= 23) return "electrica";
  if (step <= 26) return "calles"; if (step === 27) return "alumbrado"; if (step === 28) return "cerco"; if (step === 29) return "verde";
  if (step === 30) return "alumbrado"; return "lotes";
};

export const TIRA = [1, 3, 6, 12, 17, 22, 25, 31];
export const CORTE = "Las redes enterradas se dibujan como trazas sobre la calle; en la vista explotada bajan a su nivel.";
export const FICHA = [
  ["Superficie", "34 ha", "Predio total"],
  ["Lotes industriales", "103", "Escriturables"],
  ["Superficie de lotes", "24 ha", "Desde 1.350 m²"],
  ["Cerco perimetral", "3.084 m", "Olímpico de 2 m"],
  ["Calles", "22.313,66 m²", "Carpeta asfáltica"],
  ["Alumbrado", "129 LED", "De 140 W"],
];
export const FUENTES = [
  "Planta del parque, manzanas, canteros y divisorias de lotes: mensura (06_Agrimensura, «poligono mensura.kml»), pasada a metros; superficies de lotes: mensura del conjunto inmobiliario rev2 (octubre 2025), lámina 2.",
  "Cantidades de movimiento de suelos, calles, cerco, agua, incendio, cloaca, pluvial, electricidad, fibra, alumbrado y señalización: «PIVM_Computo_Definitivo.xlsx», hoja Computo_Definitivo (solo tareas y cantidades).",
  "Orden de los pasos: columna «Inicio del plan» de «PIVM- gantt.xlsx» (orden planificado, no ejecutado).",
  "Perfiles de calle, ronda, espesores, cordón y badén: planos 200 y 201 del pliego («PLANOS PIVM.pdf»). Zonas de excavación y alteo: plano 100.",
  "Red de agua, hidrantes y lado de la cañería en cada calle: plano 300 (mayo 2025). Cloaca y bocas de registro: planos 400 y 401.",
  "Planta de agua: plano 503 «Planta de agua» (mayo 2026) y fichas «Tanque1.pdf» y «Tanque 2.pdf». Ubicación de las dos plantas: «PIVM_Extension_Red_Agua.pdf» (mayo 2026).",
  "Planta de tratamiento: «LAY OUT ZLT - CROQUIS VERSION III - REV AA.pdf» (platea de 14,77 × 8,085 m).",
  "Media tensión: DXF «epen- modif» (diciembre 2025, capa LMT proy) y memoria eléctrica del anteproyecto (2021). Subestaciones: DXF «ELECTRICA.V2» (noviembre 2025, capa TEXTO-08). Columnas de BT y alumbrado: cómputo y memoria eléctrica.",
  "Pluviales: planos 203 (sistema pluvial central), 204 (alcantarilla cajón) y 202.2 (escurrimiento y badenes B1 a B12).",
  "Cerco: detalles tipo «0801-L-CP-400-A» (postes T1, T2 y T3) y plano 600 (mayo 2025, superado: tramos con portón); «Ingreso secundario» del plano general.",
  "Pórtico: planos PIVM900.REV4, PIVM901.REV4 (ventanas V1 a V4) y PIVM902.REV5 (vistas, cartel de 4,19 × 2,50 m y tiras de LED de 34,65 y 31,45 m).",
  "Cortina forestal y espacios verdes: plano 801.3 «Parquización» (enero 2026) y «ETP- RIEGO.pdf».",
  "Superficie, cantidad de lotes y Service Center: ficha publicada en la web y brochures del parque (p. 13) y del Service Center (p. 4 y 8).",
];
export const DEDUCIDAS = [
  "Coordenadas del parque: latitud y longitud de la mensura proyectadas a metros y giradas 11,25° para alinear el lado largo. Los DXF eléctricos se pasaron a esas coordenadas con una sola traslación: los vértices de sus lotes caen a 1,3 m RMS de la mensura.",
  "Superficie: la ficha publicada dice 34 ha; la hoja «Datos Parque» del cómputo da 33,26 ha (interior 311.649,71 m² más frente 20.967,36 m²). Lote mínimo: la ficha dice «desde 1.350 m²»; la mensura rev2 tiene cinco lotes más chicos, el menor de 1.002,96 m² (UF 103). Se deja la ficha como está publicada.",
  "Calles: seis ejes. La calle 2 junto a la calle Domingo F. Sarmiento y la calle de cierre del este son de borde (perfil tipo 2: vereda de 5,00 m, calzada de 7,00 m y 3,00 m al cerco); su eje se trazó a 8,50 m de la línea de edificación de la mensura. Veredas de 2,50 m (perfil 1) dibujadas en todas las manzanas.",
  "Lado de las redes en cada calle: el de la cañería de agua del plano 300 (calle 3 norte: lado de los lotes 28 a 52; calle 3 sur: lotes 73 a 92; calle 2: lotes 53 a 72; bulevar: lado este). Distancias desde la línea de edificación: perfil 1 del plano 201 (agua 4,00 m, cloaca 4,50 m, columnas 1,80 m, fibra 0,40 m); en las calles de borde, agua a 5,50 m (plano 300), columnas a 4,30 m (perfil 2) y cloaca a 6,00 m (0,50 m más adentro que el agua, como en el perfil 1).",
  "Ubicación de los 13 hidrantes, las 22 válvulas, las 30 bocas de registro, las 50 cajas de fibra, los 40 carteles y las 116 conexiones: repartidos en forma pareja sobre las trazas; la cantidad es la del cómputo. Los planos cuentan otra cosa: el plano 400 dice 28 bocas, el plano 202.2 suma unos 364 m² en 12 badenes (cómputo: 293,90 m²) y el plano 500 tiene 24 + 52 cámaras de fibra (cómputo: 15 + 30).",
  "Media tensión: calles del DXF de diciembre 2025 (ronda norte, frente de los lotes 9 a 11, bulevar, calle 2, calle 3 norte hasta el lote 32 y calle 3 sur hasta el lote 88). El DXF no da el lado de cada línea con precisión (una cae sobre la calzada): se dibuja en la vereda opuesta a las redes, a 1,30 m de la línea de edificación (perfil 1 del plano 201), y en la calle 2 a 1,50 m del cerco. Postes de 12 m cada 62 m (2.777 m de línea troncal / 45 columnas del cómputo; la memoria pide columnas de 11, 12 y 13 m).",
  "Media tensión, llegada: el DXF corta la línea aérea externa unos 605 m antes del parque; ese hueco coincide con los 590 m de zanja del cómputo (2.360 m de cable / 4 conductores). Se dibuja como tramo subterráneo por la banquina de la colectora hasta el poste de transición sobre la ronda norte. El cruce bajo la Ruta 17 queda 1,5 km al este, fuera de la placa.",
  "Subestaciones: sobre plataforma de dos columnas (lámina eléctrica 2021), junto al poste de media tensión más cercano a cada rótulo «SET Nº» del DXF de noviembre 2025, con la bajada al poste. El gabinete de alumbrado N.º 9 va en el frente del lote 103.",
  "Columnas de BT y alumbrado: 135 (72 de 9 m con brazo, 63 de 7,5 m, 57 de ellas con brazo de 2 m) repartidas a lo largo de cada calle en proporción a su largo, en una fila. El perfil del bulevar muestra columnas en las dos veredas; se dibuja una sola fila con el total del cómputo.",
  "Planta de agua y planta de tratamiento: ubicadas midiendo a escala el plano «Extensión red de agua a PA» (mayo 2026): la de tratamiento junto al bulevar y la de agua unos 86 m al este, en el descubierto común junto al lote 103. Las dos plateas se orientan con el recinto del presurizador y la fosa hacia la calle (interpretación: por ahí llegan el agua y la cloaca).",
  "Planta de agua: tanques de Ø4,00 m con centros a 4,46 m, cuerpo de 6,35 m y techo hasta 7,15 m (fichas de tanque); recinto del presurizador de 3,40 × 2,60 m a escala del plano 503; perforación a 10,0 m de la platea y 5,1 m al costado. La torre de perforación solo se ve durante su paso.",
  "Planta de tratamiento: tanques ecualizadores de Ø3,20 m y módulos de 6,88 × 2,63 m medidos a escala con la cota de 14.770 mm; alto de los ecualizadores, 3,10 m (25 m³ / área de la base). Fosa de bombeo de Ø1,50 m (lay out: 1,3 m³; cómputo: pozo de 2 m³).",
  "Pluviales: cámara de limpieza y entubado Ø700 de 13 m bajo la isla del pórtico, cuneta en los dos canteros del bulevar, alcantarilla cajón de 22 m entre los canteros (en el cruce con las calles 2 y 3), cruce de la calle sur en caño, y cuneta triangular junto al cerco sur (plano 203). Cunetas de la ronda a 2,00 m del cerco (perfil de ronda del plano 201).",
  "Badenes B1 a B12: posiciones del plano 202.2 (mayo 2025, con otra numeración de lotes) llevadas a las esquinas del loteo de la mensura; cada uno es una faja que cruza la calzada, de ancho igual al área del plano dividida por el ancho de calzada, entre 1 y 4 m.",
  "Calzada de ronda: 3,50 m de ripio con banquinas de 0,75 m, con su eje a 6,00 m del cerco (perfil tipo 1 de ronda), en el norte, el oeste de los lotes 1 a 11, el este de los lotes 12 a 27 y el sur. En el sudoeste y en el este de los lotes 28 a 103 va la calle de borde, y frente al espacio de las plantas no hay ronda.",
  "Movimiento de suelos: contornos de las tres zonas del plano 100 (mayo 2025, loteo anterior) pasados al modelo con una afinidad de tres puntos; error estimado de 10 a 20 m. Las manzanas se dibujan a +1,20 m como plataforma terminada de los lotes; en las zonas de alteo se marcan las curvas a modificar.",
  "Cerco: 848 postes (713 T1, 119 T2 y 16 T3 del cómputo) repartidos parejo; uno de cada siete es un T2 con dos puntales; los T3 van en los quiebres del cerco. Portones R-A (esquina noroeste) y M-N (extremo este), los dos sobre la colectora, según la tabla de tramos del plano 600 (superado) y el plano general.",
  "Espacios verdes: espacio 1 del plano 801.3 dibujado como las fajas A1 (245 m²) y A2 (120 m²) a los lados del acceso y A3 (90 m²) en la isla del pórtico; espacio 2 en el cantero central (752 m²); espacio 3 con el camino oval de 1,50 m entre las dos plantas.",
  "Pórtico: la curva de la viga y la del arco se trazaron sobre la vista del plano 902.REV5; el resto de las medidas (torre de 2,00 × 3,80 m, oficina de 2,70 × 3,80 m, garita de 10,00 × 5,00 m, cubierta de 5,00 m de fondo) está leído de los planos 900.REV4 y 902.REV5. La tira de LED de abajo se dibuja a lo largo del arco, de la columna a la garita.",
  "Pórtico, ventanas: V3 de 1,45 × 0,90 m entre 0,97 y 2,43 m del fondo, con antepecho de 0,90 m sobre el terreno (planta 901.REV4 y vista oeste 902.REV5). Paños V1: la planilla da 2,80 m de alto, más que la altura del piso; se dibujan de 2,65 m en planta baja y 2,20 m en planta alta. En el frente, tres V1 en planta baja (1,55 + 1,55 + 1,17 m) y una en planta alta, en la esquina este.",
  "Huella del Service Center dentro de la franja de frente: ubicación ilustrativa; el brochure no fija qué lotes de frente ocupa.",
  "Colectora y Ruta Provincial 17: tomadas del render del masterplan del brochure (p. 13).",
  "Vistas giradas: la placa y la regla no giran; el parque gira en el lugar sobre el centro del lote. En las vistas 2 y 4 la placa pasa a 432 × 1.320 m y el dibujo sale más chico, porque el lado largo del parque queda en profundidad.",
  "Vistas giradas, pórtico: los planos 900.REV4, 901.REV4 y 902.REV5 no tienen vista posterior. Atrás de la torre y del tramo de escalera de la garita se dibuja solo el despiece de la chapa; el isotipo PIVM y el cartel PARQUE INDUSTRIAL VACA MUERTA van solo en el frente.",
  "Vistas giradas, pórtico: la oficina de control se dibuja vidriada en las cuatro caras (planta 900.REV4). En la garita, el lado este lleva 3 + 3 paños V1 de 1,55 m y el fondo la puerta P1 (0,80 × 2,05 m) y las ventanas V2 (1,00 × 0,90 m) y V4 (1,55 × 0,90 m), ubicadas sobre la planta 901.REV4; el antepecho de V2 y V4 (1,00 m sobre cada piso) se toma de la V3.",
  "Vistas giradas: las máquinas de obra recorren las mismas calles en todas las vistas (en el parque no hay edificios que las tapen) y muestran las ruedas del costado que da a la cámara. Las piezas con detalle de un solo lado (escalera de los tanques, juntas, vidrios) lo llevan en la cara que da a la cámara.",
  "Vistas giradas: en la vista explotada la próxima etapa se separa siempre hacia quien mira.",
];
export const SIN_DATO = [
  "Volumen de limpieza y retiro de suelo vegetal.",
  "Altura de los fresnos de la cortina forestal y de los sauces (se dibujan esquemáticos, de 5,4 y 4,5 m).",
  "Potencia de cada subestación: el cómputo (septiembre 2025) da 9 transformadores, 6 de 400, 1 de 315, 1 de 250 y 1 rural de 10 kVA; el DXF «ELECTRICA.V2» (noviembre 2025) da 8 subestaciones, 4 de 400, 1 de 315, 1 de 250 y 2 de 160 kVA, y un gabinete de alumbrado sin transformador. Se dibujan las 8 del DXF, sin potencia: falta saber cuál vale.",
  "Alto de los módulos de tratamiento, del clorador y del recinto del presurizador: los planos son plantas sin corte (se dibujan de 2,60, 1,60 y 2,40 m).",
  "Barreras de las calzadas del pórtico: no figuran en los planos 900, 901 ni 902; no se dibujan.",
  "Altura de las naves llave en mano: se marca solo la huella de la tipología 1 (24,00 × 25,43 m).",
  "Medidas de la estación de servicio del Service Center.",
];

// ---------------- geometría de la mensura ----------------
const aqui = dirname(fileURLToPath(import.meta.url));
const kml = JSON.parse(readFileSync(join(aqui, "datos", "pivm_mensura.json"), "utf8"));
const A = (11.25 * Math.PI) / 180, ca = Math.cos(A), sa = Math.sin(A);
const rot = ([x, y]) => [x * ca - y * sa, x * sa + y * ca];
const crudo = kml.polilineas.map((p) => p.pts.map(rot));
const X1 = Math.max(...crudo.flat().map((p) => p[0])), Y0 = Math.min(...crudo.flat().map((p) => p[1]));
// el kit usa x a la derecha, y hacia quien mira: se mira desde la ruta (norte), con el este a la izquierda
const PL = crudo.map((p) => p.map(([x, y]) => [X1 - x, y - Y0]));
const cerr = (i) => limpiar(PL[i]);
export const L = 1232, DY = 353;
const INTERIOR = cerr(163), FRENTE = cerr(164);
const MANZ = [cerr(15), cerr(35), cerr(1), cerr(68), cerr(51)];
const CANTERO_S = cerr(66), CANTERO_N = cerr(106), VERDE = cerr(59), LOTE_GRANDE = cerr(110);
// divisorias de lotes: todas las polilíneas cortas, sin repetir
const divis = []; { const visto = new Set();
  PL.forEach((p, i) => { if ([163, 164, 15, 35, 1, 68, 51, 66, 106, 59].includes(i)) return;
    for (let j = 0; j < p.length - 1; j++) { const a = p[j], b = p[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 8 || l > 800) continue;
      const kx = [Math.round((a[0] + b[0]) / 4), Math.round((a[1] + b[1]) / 4)].join(","); if (visto.has(kx)) continue; visto.add(kx); divis.push([a, b]); } }); }
// desplaza una polilínea abierta d metros a su izquierda (según el sentido en que está escrita)
const lado = (eje, d) => eje.map((p, i) => { const a = eje[Math.max(0, i - 1)], b = eje[Math.min(eje.length - 1, i + 1)], u = unit([b[0] - a[0], b[1] - a[1]]); return [p[0] - u[1] * d, p[1] + u[0] * d]; });
// punto y dirección a la distancia s a lo largo de una polilínea; n puntos parejos incluidos los extremos
const enS = (l, s) => { let r = s; for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1], ln = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= ln || i === l.length - 2) { const t = ln ? Math.min(1, r / ln) : 0, d = unit([b[0] - a[0], b[1] - a[1]]); return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d }; } r -= ln; } };
const parejos = (l, n) => { const ln = largoPoli(l); return Array.from({ length: n }, (_, i) => ({ ...enS(l, (ln * i) / (n - 1)), s: (ln * i) / (n - 1) })); };
const cerca = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---- ejes de calle (línea media entre manzanas enfrentadas) ----
// calle 3 norte, calle 3 sur, calle 2 entre los lotes 1–11 y 53–72, bulevar, calle 2 junto a la calle Domingo F. Sarmiento
// (sube por el oeste hasta la otra calle 2) y calle de cierre del este. Las dos últimas son calles de borde (perfil tipo 2).
const EJE_S3 = [[789, 200.0], [52, 241.6]], EJE_S4 = [[790, 82.6], [34.6, 125.2]], EJE_S1 = [[815.8, 204.2], [1081.3, 257.5], [1215.2, 259.6]], EJE_BV = [[795, 286], [798, 200], [793, 88]];
const EJE_S2 = [[1215.2, 259.6], [1219.4, 244], [1213.1, 151.4], [841.6, 76.4], [830, 74.2]], EJE_S5 = [[46.9, 241.0], [8.6, 29.0]];
const EJES = [EJE_S3, EJE_S4, EJE_S1, EJE_BV, EJE_S2, EJE_S5];
const mS3 = (241.6 - 200.0) / (52 - 789), yS3 = 200.0 - mS3 * 789, mS4 = (125.2 - 82.6) / (34.6 - 790), yS4 = 82.6 - mS4 * 790;
const PORTAL = [795, 287];
// líneas de edificación del bulevar: oeste (lotes 1–11 y 53–72) y este (lotes 12–27 y 28–52)
const LE_BV_O = [[801.4, 277.1], [814.3, 211.6], [817.3, 196.8], [839.4, 84.9]], LE_BV_E = [[777.7, 278.4], [786.5, 234.2], [784.9, 207.8], [793.4, 192.2], [787.6, 90.2]];
// redes de cada calle (plano 201 y plano 300): s = de qué lado del eje está la línea de edificación de las redes, le = su
// distancia al eje; agua, cloaca, columnas y fibra = distancia desde esa línea de edificación
const P1 = { agua: 4.0, cloaca: 4.5, col: 1.8, fib: 0.4, perfil: 1 }, P2 = { agua: 5.5, cloaca: 6.0, col: 4.3, fib: 0.4, perfil: 2 };
const CALLES = [
  { eje: EJE_S3, s: 1, le: 7.5, ...P1 }, { eje: EJE_S4, s: -1, le: 7.5, ...P1 }, { eje: EJE_S1, s: -1, le: 7.5, ...P1 },
  { eje: LE_BV_E, s: -1, le: 0, ...P1, col: 2.4 }, { eje: EJE_S2, s: -1, le: 8.5, ...P2 }, { eje: EJE_S5, s: 1, le: 8.5, ...P2 },
];
const red = (c, d) => lado(c.eje, c.s * (c.le - d));
// media tensión (DXF «epen- modif», diciembre 2025): un nudo en el bulevar junto al pórtico (J), de ahí la ronda norte, el
// frente de los lotes 9–11 y el bulevar; del bulevar salen la calle 2, la calle 3 norte, la calle 3 sur y la calle 2 sur
const R_BV = lado(LE_BV_O, -1.3), J = R_BV[0], Kn = R_BV[1], Ks = R_BV[2], Q = R_BV[3];
const MT = [
  [J, [777.77, 279.6], [171.47, 313.8]],                                        // ronda norte, del bulevar a la transición
  [J, ...lado([[801.4, 277.1], [840, 274.9], [897.1, 286.4]], 1.2).slice(1)],   // frente de los lotes 9 a 11
  R_BV,                                                                          // bulevar, vereda oeste
  [Kn, lado([[815.8, 204.2], [996.1, 240.4]], 6.2)[1]],                          // calle 2 (lotes 1–11 / 53–72) hasta el lote 57
  [Ks, ...lado([[789, 200], [284.3, 228.5]], -6.2)],                             // calle 3 norte hasta el lote 32
  [Q, ...lado([[790, 82.6], [245.6, 113.3]], 6.2)],                              // calle 3 sur hasta el lote 88
  [Q, ...lado([[841.6, 76.4], [1050, 118.5]], -5.3)],                            // calle 2 sur, junto al cerco
];
const SUBT = [[-24, 333.5], [171.5, 325.5], [171.47, 313.8]];                   // llegada subterránea por la banquina de la colectora
// rótulos «SET Nº» del DXF «ELECTRICA.V2» en coordenadas del modelo, y el gabinete de alumbrado N.º 9
const SET_TXT = [[1, 611.9, 282.3], [2, 914.6, 284.7], [3, 667.5, 194.0], [4, 308.1, 213.7], [5, 1003.7, 224.2], [6, 633.2, 110.8], [7, 255.7, 130.6], [8, 1058.3, 146.4]];
const GAB9 = [665.4, 82.9];
// plantas (plano «Extensión red de agua a PA», mayo 2026): platea de la de agua centrada en PA; la de tratamiento, con su
// esquina noroeste en PT
const PA = [685, 66], PT = [791.4, 71.6];
// zonas del plano 100: alteo a 483,65 (centro), alteo variable (este) y excavación a 485,25 (extremo sureste)
const ZONA_A1 = [[782, 207], [769, 246], [738, 276], [683, 286], [605, 279], [575, 242], [567, 177], [603, 121], [710, 94], [767, 155]];
const ZONA_A2 = [[296, 245], [231, 298], [115, 312], [46, 316], [52, 229], [159, 196], [251, 215]];
const ZONA_EX = [[160, 14], [150, 60], [100, 100], [40, 108], [22, 105], [8, 40], [12, 20], [60, 10], [115, 6]];
// portones R-A (esquina noroeste) y M-N (extremo este), sobre la línea del cerco
const PORTONES = [{ c: [1228.35, 320.45], d: [-0.9977, 0.0693] }, { c: [20.24, 327.71], d: [0.273, 0.961] }];
// badenes B1 a B12 (plano 202.2): punto, dirección de la calle, ancho de calzada y área del plano
const BADENES = [[[818.5, 205.0], [0.98, 0.197], 10, 36.95], [[788.5, 200.5], [-0.998, 0.056], 10, 71.6], [[813.5, 191.5], [0.19, -0.98], 7, 13.0],
  [[795.5, 203.5], [0.15, -0.99], 7, 11.8], [[830.0, 80.5], [0.98, 0.198], 7, 101.85], [[52.0, 239.0], [-0.998, 0.056], 10, 20.3], [[33.0, 123.5], [-0.998, 0.056], 10, 38.5],
  [[668.0, 89.6], [-0.998, 0.056], 10, 10.0], [[44.0, 226.0], [-0.175, -0.985], 7, 10.0], [[1217.0, 250.0], [0.26, -0.966], 7, 15.2], [[805.0, 281.5], [0.998, -0.057], 3.5, 35.3], [[781.0, 282.0], [-0.998, 0.056], 3.5, 10.1]];

// geometría de las redes en planta (también la usa la comparación con los planos: planta_modelo2.mjs)
export function redes() {
  const agua = CALLES.map((c) => red(c, c.agua)), cloaca = CALLES.map((c) => red(c, c.cloaca)), fibra = CALLES.map((c) => red(c, c.fib)), colL = CALLES.map((c) => red(c, c.col));
  // 135 columnas: en proporción al largo de cada calle, con columnas en los dos extremos
  const Ls = colL.map((l) => largoPoli(l)), tot = Ls.reduce((a, b) => a + b, 0), nc = Ls.map((l) => Math.max(2, Math.round((135 * l) / tot)));
  while (nc.reduce((a, b) => a + b, 0) !== 135) { const dif = 135 - nc.reduce((a, b) => a + b, 0), i = Ls.indexOf(Math.max(...Ls)); nc[i] += Math.sign(dif); }
  const cols = colL.flatMap((l, ci) => parejos(l, nc[ci]).map((q) => ({ ...q, ci })));
  // postes de media tensión: cada unos 62 m en cada tramo, sin repetir los nudos
  const postes = [];
  MT.forEach((r, ri) => { const ln = largoPoli(r), n = Math.max(2, Math.ceil(ln / 62) + 1);
    parejos(r, n).forEach((q, i) => { const ya = postes.find((p) => cerca(p.p, q.p) < 3); if (ya) { ya.tramos.push([ri, i]); return; } postes.push({ ...q, ri, i, tramos: [[ri, i]] }); }); });
  // subestaciones: el poste intermedio más cercano a cada rótulo se corre a la proyección del rótulo sobre su tramo, y la
  // subestación va 3,4 m más allá a lo largo de la línea
  const sets = SET_TXT.map(([n, x, y]) => { const libres = postes.filter((p) => p.tramos.length === 1), p = (libres.length ? libres : postes).reduce((a, b) => (cerca(b.p, [x, y]) < cerca(a.p, [x, y]) ? b : a));
    const r = MT[p.ri], ln = largoPoli(r); let best = null;
    for (let s = 6; s <= ln - 6; s += 0.5) { const q = enS(r, s), dd = cerca(q.p, [x, y]); if (!best || dd < best.dd) best = { ...q, s, dd }; }
    if (best && p.tramos.length === 1 && p.i > 0) { p.p = best.p; p.d = best.d; }
    const sg = p.i > 0 && p.s + 3.4 > ln - 1 ? -1 : 1;
    return { n, poste: p, c: [p.p[0] + p.d[0] * 3.4 * sg, p.p[1] + p.d[1] * 3.4 * sg], d: p.d }; });
  return { agua, cloaca, fibra, colL, cols, postes, sets, MT, SUBT, CALLES, EJES, PA, PT, GAB9, PORTONES, BADENES, ZONA_A1, ZONA_A2, ZONA_EX };
}

export function build({ width = 1600, height = 720, azimuth = 62, elevation = 40, pad = 22, giro = 0 } = {}) {
  // Dos cámaras: P0 para el soporte (placa y regla, fijos en pantalla) y P, la misma girada GQ × 90° sobre el centro del
  // predio, para el parque. Con giro 0 son la misma. En las vistas impares la placa pasa a 432 × 1320 m (el parque girado
  // ocupa 432 × 1300 y quedan 20 m al frente para la regla, que así no pisa la ruta).
  const GQ = ((giro % 4) + 4) % 4, par = GQ % 2 === 0;
  const LOT = par ? { x: -34, y: -24, w: L + 68, d: 432, r: 6 } : { x: -34, y: -24, w: 432, d: L + 88, r: 6 };
  const CS = [L / 2, 192], CT = par ? CS : [LOT.x + 216, LOT.y + (L + 68) / 2];      // centro del lote: en el predio y sobre el soporte
  const aSoporte = ([x, y, z]) => { const dx = x - CS[0], dy = y - CS[1], [u, v] = [[dx, dy], [dy, -dx], [-dx, -dy], [-dy, dx]][GQ]; return [CT[0] + u, CT[1] + v, z]; };
  const P0 = k.fitProjection([...k.boxCorners(LOT, -9, 0), ...[[0, 0, 22], [L, 0, 22], [L / 2, DY, 22]].map(aSoporte)], width, height, { pad, azimuth, elevation });
  const P = camaraGirada(P0, GQ, CS, CT);
  const TS = herramientas(P0), T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, cono, plano, grupo } = T;
  // ---- lo que depende de la cámara ----
  const VV = G.viewOf(P);
  const ve = { O: VV[0] > 0, E: VV[0] < 0, N: VV[1] > 0, S: VV[1] < 0 };   // caras que dan a la cámara: oeste (+x), este (−x), norte/ruta (+y), sur/fondo (−y)
  // partes de un conjunto armado en un solo put: [[punto de referencia], svg]. En la vista original quedan en el orden
  // dado; en las giradas se ordenan de atrás hacia adelante. "ultimas" (ruedas, detalles de una cara) van siempre al final.
  const orden = (items, ultimas = "") => (GQ === 0 ? items : [...items].sort((a, b) => depth(a[0]) - depth(b[0]))).map((it) => it[1]).join("") + ultimas;
  // lo mismo, pero ordenado por profundidad en todas las vistas (para las piezas nuevas, que no tienen un orden revisado)
  const ordenD = (items) => [...items].sort((a, b) => depth(a[0]) - depth(b[0])).map((it) => it[1]).join("");
  const osc = { tone: "lo", className: "dk", crease: "none" };
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, bed2: -6.8e6, vereda: -6e6, lot: -5e6, lotl: -4e6, net: -3e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const fin = (n) => START[S[n]] + STEPS[S[n]][2];
  const NB = 14, bw = L / NB, franjas = (pol) => Array.from({ length: NB }, (_, i) => franjasX(pol, i * bw - 0.05, (i + 1) * bw + 0.05).map((p) => ({ i, x: (i + 0.5) * bw, p }))).flat().filter((f) => f.p.length >= 3);   // franjasX separa los lóbulos de un lote cóncavo
  const VIAL = desplazar(INTERIOR, -10);                       // interior menos la calzada de ronda (10 m)
  const VEREDAS = MANZ.map((m) => desplazar(m, 2.5));
  const R = redes();
  const xMin = (l) => Math.min(...l.map((p) => p[0]));
  // dirección horizontal hacia la cámara (para el detalle de un solo lado de una pieza redonda)
  const hacia = unit([VV[0], VV[1]]);
  const arbusto = (x, y, z, r = 0.45) => Sd(G.sphereOf([x, y, z + r], r, P), { tone: "mid" });

  // ---- base: placa con regla cada 20 m, franja de frente, colectora y ruta ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -12, 6, P0)}"/>`);
  for (const [x, y] of k.corners(LOT, 16).sort((a, b) => TS.depth([...a, 0]) - TS.depth([...b, 0]))) base.push(TS.Sd(k.cylinder(x, y, 9, -12, 3, P0, 24), { tone: "lo" }));
  base.push(TS.Sd(k.slabOf(LOT, -9, 9, P0, 8, 1.2), { tone: "mid" }), TS.Ln(k.planOutline(k.insetPlan(LOT, 8), 0, P0, 8), { tone: "lo" }));
  const regla = []; { const t = k.topTicks(LOT.x + 14, LOT.x + LOT.w - 14, 20, 5, LOT.y + LOT.d - 15, 0, [3, 7], P0);
    regla.push(TS.Sd(k.slabOf({ x: LOT.x + 8, y: LOT.y + LOT.d - 17, w: LOT.w - 16, d: 11, r: 1 }, 0, 0.3, P0, 2), { tone: "lo", crease: "none" }), TS.Ln(t.minor, { tone: "lo" }), TS.Ln(t.major, { tone: "mid" }));
    regla.push(TS.D_(k.corners(LOT, 6).map(([x, y]) => TS.at([x, y, 0])), { size: 0.9 })); }
  base.push(...regla);
  // colectora y Ruta Provincial 17 (existentes), por delante de la franja de frente
  { const arco = [[-30, 333], [300, 322], [466, 318], [524, 318.6], [581, 327], [636, 343], [686, 357], [736, 364], [787, 364], [840, 360], [1074, 344], [1262, 333]];
    const banda = (d0, d1) => [...arco.map(([x, y]) => [x, y + d0]), ...arco.map(([x, y]) => [x, y + d1]).reverse()];
    base.push(plano(banda(0, 9), 0.05, { clase: "g3" }), poli(arco.map(([x, y]) => [x, y + 4.5]), 0.1, { tone: "faint", dashed: true }));
    base.push(plano(banda(24, 36), 0.05, { clase: "g4" }), poli(arco.map(([x, y]) => [x, y + 30]), 0.1, { tone: "faint", dashed: true }));
    base.push(plano(FRENTE, 0.04, { tono: 2, borde: "lo" })); }
  // terreno del parque (polígono de mensura)
  base.push(plano(INTERIOR, 0.06, { tono: 2, borde: "mid" }));

  // ---- 0 Replanteo: estacas en los vértices de la mensura y de las manzanas, hilos sobre las líneas ----
  {
    const s = S["Replanteo con GPS"], fuera = START[S["Alteo de lotes"]];
    const est = [...INTERIOR, ...MANZ.flat()];
    est.sort((a, b) => depth([...a, 0]) - depth([...b, 0])).forEach(([x, y]) => put("mid", s, box(x - 0.9, y - 0.9, 1.8, 1.8, 0, 4.5, { tone: "hi" }), { x, key: depth([x, y, 0]), t1: fuera }));
    put("net", s, poli(INTERIOR, 0.4, { tone: "lo", dashed: true }, true), { x: 0, t1: fuera, frac: 0.1 });
    MANZ.forEach((m, i) => put("net", s, poli(m, 0.4, { tone: "faint", dashed: true }, true), { x: m[0][0], key: i + 1, t1: fuera }));
    // estación GPS sobre trípode
    put("top", s, lines([[[640, 160, 0], [640, 160, 5]], [[637, 158, 0], [640, 160, 4]], [[643, 158, 0], [640, 160, 4]], [[640, 163.5, 0], [640, 160, 4]]], { tone: "mid" }) + Sd(G.sphereOf([640, 160, 5.6], 1.1, P), { tone: "hi", lit: true }), { x: 640, t1: fuera });
  }
  // ---- 1 Suelo vegetal: monte bajo desde el inicio, se retira en franjas ----
  {
    const s = S["Limpieza y retiro de suelo vegetal"];
    for (const f of franjas(INTERIOR)) {
      const matas = []; for (let a = 0; a < 46; a++) { const px = f.i * bw + 2 + ((a * 37.3) % (bw - 4)), py = 4 + ((a * 61.7 + f.i * 13) % 330); matas.push([[px, py, 0.3], [px + 1.6, py + 0.6, 1.6]], [[px + 1.8, py, 0.3], [px + 0.9, py + 0.4, 1.9]]); }
      put("ground", s, plano(f.p, 0.12, { tono: 3 }) + lines(matas.filter(([p]) => dentro(INTERIOR, p)), { tone: "lo" }), { key: GQ === 0 ? f.i : depth([f.x, 170, 0]) * 1e-3, t0: 0, t1: tAt(s, f.x) });   // franjas de atrás hacia adelante
    }
  }
  // ---- 2 Excavación: solo en la zona del extremo sureste del plano 100 (excavación a 485,25) ----
  {
    const s = S["Excavación para nivelación"];
    const h = []; for (let y = 8; y < 112; y += 6) h.push([[0, y, 0.16], [165, y, 0.16]]);
    put("earth", s, plano(ZONA_EX, 0.14, { tono: 1, borde: "lo" }) + lines(recortar(h, ZONA_EX), { tone: "faint" }), { x: 80, key: 1 });
  }
  // ---- 3 Alteo: plataformas de las cinco manzanas (lotes terminados a +1,20) y curvas a modificar de las dos zonas de alteo ----
  {
    const s = S["Alteo de lotes"];
    MANZ.forEach((m, mi) => { for (const f of franjas(m)) put("lot", s, plano(f.p, 1.2, { tono: "top" }), { x: f.x, key: mi * 100 + f.i }); });
    MANZ.forEach((m, mi) => put("lotl", s, poli(m, 1.25, { tone: "mid" }, true), { x: Math.max(...m.map((p) => p[0])), key: mi }));
    [ZONA_A1, ZONA_A2].forEach((z, zi) => put("lotl", s, grupo("lacc", [0, -9, -18].map((d) => poli(d ? desplazar(z, d) : z, 1.3, { tone: "mid", dashed: true }, true)).join("")), { x: z[0][0], key: 20 + zi, g: "suelos", t1: START[S["Apertura de caja de calles"]] + 1.2 }));
  }
  // ---- 4–5, 16, 19, 24–26 Paquete de calles: caja, subrasante, subbase, base, imprimación, carpeta, ronda ----
  {
    const capas = [["Apertura de caja de calles", "g2", 0.16], ["Compactación de subrasante", "g1", 0.2], ["Subbase granular", "g2", 0.4], ["Base granular", "g3", 0.6], ["Riego de imprimación", "g4", 0.62], ["Carpeta asfáltica", "dk", 0.66]];
    // calzadas de las dos calles de borde (llegan hasta 3 m del cerco, fuera del interior menos la ronda)
    const borde = [EJE_S2, EJE_S5].map((e) => [...lado(e, 3.6), ...lado(e, -3.6).reverse()]);
    capas.forEach(([n, clase, z], ci) => { const s = S[n], sig = capas[ci + 1];
      for (const f of franjas(VIAL)) put("bed", s, plano(f.p, z, { clase }), { x: f.x, key: ci * 100 + f.i, t1: sig ? tAt(S[sig[0]], f.x) + 0.5 : null });
      borde.forEach((b, bi) => { const x = bi ? 30 : 1000; put("bed", s, plano(b, z, { clase }), { x, key: ci * 100 + 60 + bi, t1: sig ? tAt(S[sig[0]], x) + 0.5 : null }); }); });
    // huellas del rodillo sobre la subrasante
    { const s = S["Compactación de subrasante"]; EJES.forEach((e, i) => put("bed2", s, poli(lado(e, 2.4), 0.24, { tone: "faint" }) + poli(lado(e, -2.4), 0.24, { tone: "faint" }), { x: e[0][0], key: i, t1: tAt(S["Subbase granular"], e[0][0]) })); }
    // eje pintado de la carpeta y acceso bajo el pórtico hasta la colectora
    { const s = S["Carpeta asfáltica"];
      put("bed2", s, plano([[785, 286], [805, 286], [805, 363.5], [785, 363.5]], 0.66, { clase: "dk" }), { x: 795, key: 1 });
      EJES.forEach((e, i) => put("bed2", s, poli(e, 0.7, { tone: "faint", dashed: true }) + D_([at([...e[0], 0.7]), at([...e.at(-1), 0.7])], { size: 0.35, tone: "faint" }), { x: xMin(e), key: 10 + i })); }
    // calzada de ronda (perfil tipo 1 de ronda): 3,50 m de ripio con banquinas de 0,75 m, eje a 6,00 m del cerco
    { const s = S["Calzada de ronda"];
      tramosRonda(desplazar(INTERIOR, -6), 2).forEach((t, ti) => { for (let a = 0; a < t.length - 1; a += 20) { const c = t.slice(a, Math.min(t.length, a + 21)); if (c.length < 2) continue; const x = c[Math.floor(c.length / 2)][0];
        const banda = (d0, d1) => [...lado(c, d0), ...lado(c, d1).reverse()];
        put("bed2", s, plano(banda(-2.5, -1.75), 0.28, { clase: "g3" }) + plano(banda(1.75, 2.5), 0.28, { clase: "g3" }) + plano(banda(-1.75, 1.75), 0.3, { clase: "g1" }), { x, key: 50 + ti + a * 1e-4 }); } }); }
  }
  // ---- 6–7 Cerco olímpico (plano CP-400: T1 con remate a 45°, T2 con dos puntales, T3 esquinero) y portones ----
  {
    const s = S["Cerco perimetral olímpico"], linea = desplazar(INTERIOR, -0.8), largo = largoPoli(linea, true);
    const hueco = (p) => cerca(p, PORTAL) < 13 || PORTONES.some((o) => cerca(p, o.c) < 3.4);
    const postes = alLargo(linea, largo / 848, { cerrada: true }).filter((q) => !hueco(q.p) && !linea.some((v) => cerca(v, q.p) < 1.2));
    const afuera = (q) => { const n = [q.d[1], -q.d[0]]; return dentro(INTERIOR, [q.p[0] + n[0] * 2, q.p[1] + n[1] * 2]) ? [-n[0], -n[1]] : n; };
    for (let i = 0; i < NB; i++) { const mios = postes.filter((q) => q.p[0] >= i * bw && q.p[0] < (i + 1) * bw); if (!mios.length) continue;
      const pl = [], al = [];
      mios.forEach((q, j) => { const o = afuera(q), r = [q.p[0] + o[0] * 0.3, q.p[1] + o[1] * 0.3];
        pl.push([[...q.p, 0.3], [...q.p, 2.15]], [[...q.p, 2.15], [...r, 2.45]]);
        if (Math.round(q.s / (largo / 848)) % 7 === 3) pl.push([[...q.p, 1.7], [q.p[0] + q.d[0] * 1.2, q.p[1] + q.d[1] * 1.2, 0.3]], [[...q.p, 1.7], [q.p[0] - q.d[0] * 1.2, q.p[1] - q.d[1] * 1.2, 0.3]]); });
      for (let j = 0; j < mios.length - 1; j++) { const a = mios[j], b = mios[j + 1]; if (Math.abs(b.s - a.s) > 6) continue; const oa = afuera(a), ob = afuera(b);
        al.push([[...a.p, 2.0], [...b.p, 2.0]], [[...a.p, 0.5], [...b.p, 0.5]], [[a.p[0] + oa[0] * 0.3, a.p[1] + oa[1] * 0.3, 2.45], [b.p[0] + ob[0] * 0.3, b.p[1] + ob[1] * 0.3, 2.45]]); }
      // esquineros T3 en los quiebres del cerco
      const esq = linea.filter((v) => v[0] >= i * bw && v[0] < (i + 1) * bw && !hueco(v)).map((v) => box(v[0] - 0.08, v[1] - 0.08, 0.16, 0.16, 0.3, 2.1, { tone: "mid" })).join("");
      put("mid", s, lines(pl, { tone: "mid" }) + lines(al, { tone: "lo" }) + esq, { x: (i + 0.5) * bw, key: -4e5 + i }); }
    const sp = S["Portones del cerco"];
    for (const { c, d } of PORTONES) { const at2 = (u, z) => [c[0] + d[0] * u, c[1] + d[1] * u, z];
      put("mid", sp, ordenD([[at2(-3.25, 1), cajaGirada([c[0] - d[0] * 3.25, c[1] - d[1] * 3.25], d, 0.4, 0.4, 0.3, 2.4, { tone: "hi" })], [at2(3.25, 1), cajaGirada([c[0] + d[0] * 3.25, c[1] + d[1] * 3.25], d, 0.4, 0.4, 0.3, 2.4, { tone: "hi" })],
        [at2(0, 1), lines([[at2(-3.05, 2.3), at2(3.05, 2.3)], [at2(-3.05, 0.45), at2(3.05, 0.45)], [at2(0, 0.45), at2(0, 2.3)], [at2(-3.05, 0.45), at2(0, 2.3)], [at2(3.05, 0.45), at2(0, 2.3)]], { tone: "mid" })]]), { x: c[0], key: depth([...c, 0]) }); }
  }
  // ---- 8 Perforación y planta de agua (plano 503): platea de 8,90 × 8,40 m, dos cisternas de Ø4,00 m, presurizador ----
  {
    const s = S["Perforación y planta de agua"], [px, py] = PA, x0 = px - 4.45, y0 = py - 4.2, ty = y0 + 2.5, ts = [x0 + 2.19, x0 + 6.65];
    const tanque = (x) => { const a = Math.atan2(hacia[1], hacia[0]), esc = [-0.13, 0.13].map((da) => [x + 2.06 * Math.cos(a + da), ty + 2.06 * Math.sin(a + da)]), pel = [];
      for (let z = 1.1; z < 6.8; z += 0.6) pel.push([[...esc[0], z], [...esc[1], z]]);
      return cyl(x, ty, 2, 0.5, 6.35, { tone: "hi", crease: "lo" }, 28) + Sd(G.solidOf([[0, 2.0], [0.45, 1.55], [0.8, 0.05]], G.frameAlong([x, ty, 6.85], [0, 0, 1]), P), { tone: "hi", crease: "none" })
        + lines([[[...esc[0], 0.5], [...esc[0], 6.85]], [[...esc[1], 0.5], [...esc[1], 6.85]], ...pel], { tone: "lo" }); };
    put("mid", s, box(x0, y0, 8.9, 8.4, 0.3, 0.2, { tone: "lo" }) + ordenD([[[ts[0], ty, 3.5], tanque(ts[0])], [[ts[1], ty, 3.5], tanque(ts[1])],
      [[(ts[0] + ts[1]) / 2, ty, 0.8], T.hcyl([ts[0] + 1.98, ty, 0.8], [1, 0, 0], 0.08, ts[1] - ts[0] - 3.96, { tone: "mid" })],
      [[x0 + 2.67, y0 + 6.8, 1.6], box(x0 + 0.98, y0 + 5.68, 3.4, 2.6, 0.5, 2.4, { tone: "mid", crease: "lo" })], [[x0 + 0.5, y0 + 5.2, 1], cyl(x0 + 0.5, y0 + 5.2, 0.35, 0.5, 1.2, { tone: "hi" }, 12)]]), { x: px, key: depth([px, py, 2]) });
    // perforación existente a 10,0 m de la platea y 5,1 m al costado, unida a la platea con PVC Ø110 (enterrado)
    const pozo = [x0 + 11.69, y0 - 10.05];
    put("mid", s, cyl(pozo[0], pozo[1], 0.35, 0.1, 0.6, { tone: "mid" }, 12), { x: px, key: depth([...pozo, 0.4]) });
    put("net", s, poli([pozo, [x0 + 7.55, pozo[1]], [x0 + 6.65, y0 - 1.8], [x0 + 6.65, y0]], 0.3, { tone: "hi", dashed: true }) + D_([at([...pozo, 0.3]), at([x0 + 6.65, y0, 0.3])], { size: 0.45, tone: "hi" }), { x: px, key: 90 });
    // torre de perforación: solo mientras se perfora
    const [tx, tyy] = pozo;
    put("mid", s, box(tx - 1.5, tyy - 1.5, 3, 3, 0.3, 2.4, { tone: "mid" }) + lines([[[tx, tyy, 2.7], [tx, tyy, 9]], [[tx - 1.5, tyy - 1.5, 0.3], [tx, tyy, 9]], [[tx + 1.5, tyy + 1.5, 0.3], [tx, tyy, 9]]], { tone: "lo" }) + D_([at([tx, tyy, 9])], { size: 0.6, tone: "hi" }), { x: px, key: depth([tx, tyy, 2]) + 0.1, t0: tAt(s, px) + 0.3, t1: START[S["Red de incendio"]] + 1.0 });
  }
  // ---- 9–11 Red de agua, hidrantes y conexiones (a un lado de cada calle, plano 300) ----
  {
    const s = S["Red de agua"], tr = R.agua;
    tr.forEach((e, i) => put("net", s, grupo("lacc", poli(e, 0.9, { tone: "hi", dashed: true })) + D_([at([...e[0], 1.0]), at([...e.at(-1), 1.0])], { size: 0.6, tone: "hi" }), { x: xMin(e), key: 100 + i }));
    // extensión a la planta de agua (a 1,20 m del borde del espacio verde) desde la red de la calle 3 sur
    const t0e = enS(tr[1], 12).p, ext = [t0e, [777.6, 74.4], [690, 79.3], [PA[0] - 1.8, 79.5], [PA[0] - 1.8, PA[1] + 4.2]];
    put("net", s, grupo("lacc", poli(ext, 0.9, { tone: "hi", dashed: true })) + D_([at([...ext[0], 1.0]), at([...ext.at(-1), 0.9])], { size: 0.6, tone: "hi" }), { x: 760, key: 110 });
    const val = repartir(tr, 22); put("net", s, D_(val.map((q) => at([...q.p, 1.0])), { size: 0.75, tone: "hi" }), { x: 300, key: 120, frac: 0.9 });
    const sh = S["Red de incendio"];
    // hidrantes: sobre la vereda, junto a la cañería
    let k0 = 0; tr.forEach((l, li) => { const c = CALLES[li], n = Math.round((13 * largoPoli(l)) / tr.reduce((t, x) => t + largoPoli(x), 0)), m = li === tr.length - 1 ? 13 - k0 : n; k0 += m;
      for (let j = 0; j < m; j++) { const q = enS(l, (largoPoli(l) * (j + 0.5)) / m), nn = [-q.d[1], q.d[0]], dd = c.s * (c.agua - 1.2), h = [q.p[0] + nn[0] * dd, q.p[1] + nn[1] * dd];
        put("mid", sh, grupo("acc", cyl(h[0], h[1], 0.3, 0.72, 0.9, { tone: "mid" }, 12)) + D_([at([...h, 1.8])], { size: 0.55, tone: "lit" }), { x: h[0], key: depth([...h, 1]) }); } });
    // conexiones: hasta la caja de medidor, a 0,60 m de la línea municipal, a los dos lados en las calles con lotes enfrentados
    const sc = S["Conexiones de agua"], con = [];
    let k1 = 0; tr.forEach((l, li) => { const c = CALLES[li], n = li === tr.length - 1 ? 116 - k1 : Math.round((116 * largoPoli(l)) / tr.reduce((t, x) => t + largoPoli(x), 0)); k1 += n;
      for (let j = 0; j < n; j++) { const q = enS(l, (largoPoli(l) * (j + 0.5)) / n), nn = [-q.d[1], q.d[0]], dos = c.perfil === 1 && c.le > 0 && j % 2, dd = c.s * (dos ? c.agua - 2 * c.le + 0.6 : c.agua - 0.6);
        con.push([q.p, [q.p[0] + nn[0] * dd, q.p[1] + nn[1] * dd]]); } });
    for (let i = 0; i < NB; i++) { const mios = con.filter(([p]) => p[0] >= i * bw && p[0] < (i + 1) * bw); if (!mios.length) continue;
      put("net", sc, lines(mios.map(([a, b]) => [[...a, 0.95], [...b, 0.95]]), { tone: "mid" }) + D_(mios.map(([, b]) => at([...b, 1.3])), { size: 0.5, tone: "mid" }), { x: (i + 0.5) * bw, key: 130 + i }); }
  }
  // ---- 12–15 Cloaca, bocas de registro, planta de tratamiento y pluviales ----
  {
    const s = S["Red cloacal"], tr = R.cloaca;
    tr.forEach((e, i) => put("net", s, poli(e, 0.85, { tone: "mid", dotted: true }), { x: xMin(e), key: 200 + i }));
    // del extremo sur del bulevar a la fosa de la planta de tratamiento (boca BR 25 del plano 400)
    const fosa = [PT[0] + 1.26, PT[1] + 1.52], bajada = [tr[3].at(-1), [812, 80.2], fosa];
    put("net", s, poli(bajada, 0.85, { tone: "mid", dotted: true }), { x: 800, key: 210 });
    // bocas de registro: Ø exterior 1,60 m; en los dos extremos de cada traza y el resto repartidas
    const sb = S["Bocas de registro"], bocas = [...tr.flatMap((e) => [e[0], e.at(-1)]).map((p) => ({ p })), ...repartir(tr, 30 - 2 * tr.length)];
    bocas.forEach((q) => put("net", sb, cyl(q.p[0], q.p[1], 0.8, 0.6, 0.35, { tone: "hi" }, 16), { x: q.p[0], key: 300 + depth([...q.p, 0]) * 1e-3 }));
    // planta de tratamiento (lay out REV AA): platea de 14,77 × 8,085 m con un rebaje en la esquina noreste, fosa afuera
    const st = S["Planta de tratamiento"], [ox, oy] = PT, m = (u, v) => [ox - u, oy - v];
    const caja = (u0, v0, u1, v1, z, h, est) => box(ox - u1, oy - v1, u1 - u0, v1 - v0, z, h, est);
    const piezasPT = [
      [[...m(2.10, 1.88), 1.6], cyl(...m(2.10, 1.88), 1.6, 0.5, 3.1, { tone: "hi", crease: "lo" }, 24)], [[...m(2.10, 6.17), 1.6], cyl(...m(2.10, 6.17), 1.6, 0.5, 3.1, { tone: "hi", crease: "lo" }, 24)],
      [[...m(7.63, 2.19), 1.8], caja(4.19, 0.87, 11.07, 3.5, 0.5, 2.6, { tone: "hi", crease: "lo" })], [[...m(7.63, 5.9), 1.8], caja(4.19, 4.6, 11.07, 7.21, 0.5, 2.6, { tone: "hi", crease: "lo" })],
      [[...m(6.08, 4.02), 2.7], caja(1.08, 3.55, 11.07, 4.49, 2.62, 0.08, { tone: "mid" })],
      ...[0, 1, 2, 3].map((i) => [[...m(11.07 + (i + 0.5) * 0.68, 4.02), 0.5 + 1.1 * (4 - i) / 4], caja(11.07 + i * 0.68, 3.55, 11.07 + (i + 1) * 0.68, 4.49, 0.5, (2.2 * (4 - i)) / 4, { tone: "mid" })]),
      [[...m(0.75, 4.02), 1.3], caja(0.6, 3.72, 0.9, 4.32, 0.5, 1.6, { tone: "lo" })], [[...m(12.41, 6.3), 1.3], caja(11.66, 5.33, 13.16, 7.31, 0.5, 1.6, { tone: "mid", crease: "lo" })],
    ];
    put("mid", st, caja(0, 0, 11.97, 8.085, 0.3, 0.2, { tone: "lo" }) + caja(11.97, 2.53, 14.77, 8.085, 0.3, 0.2, { tone: "lo" }) + ordenD(piezasPT), { x: ox, key: depth([ox - 7, oy - 4, 1]) });
    put("mid", st, cyl(fosa[0], fosa[1], 0.75, 0.05, 0.4, { tone: "mid" }, 16) + D_([at([...fosa, 0.75])], { size: 0.45, tone: "lo" }), { x: ox, key: depth([...fosa, 0.3]) });
    // pluviales (plano 203): cámara de limpieza y entubado Ø700 de 13 m bajo la isla del pórtico, cunetas en los canteros,
    // alcantarilla cajón de 22 m entre los canteros, cruce de la calle sur y cuneta triangular junto al cerco sur
    const sc = S["Cunetas y drenaje pluvial"];
    const cam = [788.4, 297.2], cabN = [788.4, 283.6], ejeN = [cabN, [791.3, 268], [802.2, 213.3]], cajon = [[802.6, 211], [806.1, 189.3]], ejeS = [[806.1, 188.6], [811.4, 108], [811.5, 96]];
    const cruce = [[811.5, 96], [812, 66.2]], tri = recorrer(desplazar(INTERIOR, -1.5), (p, e) => (e === 4 || e === 5) && p[0] > 680 && p[0] < 812.5);
    const nCaj = unit([cajon[1][0] - cajon[0][0], cajon[1][1] - cajon[0][1]]), w = [-nCaj[1] * 0.9, nCaj[0] * 0.9];
    put("net", sc, box(cam[0] - 0.6, cam[1] - 0.6, 1.2, 1.2, 0.1, 0.55, { tone: "mid" }) + poli([cam, cabN], 0.35, { tone: "lo", dashed: true }) + D_([at([...cabN, 0.4])], { size: 0.6, tone: "lo" })
      + poli(ejeN, 0.78, { tone: "lo" }) + D_([at([...ejeN.at(-1), 0.8])], { size: 0.5, tone: "lo" }) + poli(ejeS, 0.78, { tone: "lo" }) + D_([at([...ejeS[0], 0.8]), at([...ejeS.at(-1), 0.8])], { size: 0.5, tone: "lo" })
      + poli(cruce, 0.7, { tone: "lo", dashed: true }) + D_([at([...cruce.at(-1), 0.6])], { size: 0.5, tone: "lo" }), { x: 800, key: 400 });
    put("net", sc, plano([[cajon[0][0] + w[0], cajon[0][1] + w[1]], [cajon[1][0] + w[0], cajon[1][1] + w[1]], [cajon[1][0] - w[0], cajon[1][1] - w[1]], [cajon[0][0] - w[0], cajon[0][1] - w[1]]], 0.69, { tono: 1, borde: "lo" }), { x: 804, key: 402 });
    for (const t of tri) put("net", sc, poli(t, 0.12, { tone: "lo", dashed: true }) + D_([at([...t[0], 0.15]), at([...t.at(-1), 0.15])], { size: 0.45, tone: "lo" }), { x: 740, key: 403 });
    // cunetas de la ronda, a 2,00 m del cerco
    tramosRonda(desplazar(INTERIOR, -2), 3).forEach((t, i) => put("net", sc, poli(t, 0.1, { tone: "lo" }) + D_([at([...t[0], 0.12]), at([...t.at(-1), 0.12])], { size: 0.4, tone: "lo" }), { x: t[0][0], key: 410 + i, frac: 0.3 }));
  }
  // ---- 17–18 Cordón cuneta, veredas y badenes ----
  {
    const s = S["Cordón cuneta"];
    VEREDAS.forEach((v, vi) => { for (const f of franjas(v)) put("vereda", s, plano(f.p, 0.72, { tono: 3 }), { x: f.x, key: vi * 100 + f.i }); put("lotl", s, poli(v, 0.78, { tone: "hi" }, true), { x: Math.max(...v.map((p) => p[0])), key: 50 + vi }); });
    for (const [c, vi] of [[CANTERO_S, 0], [CANTERO_N, 1]]) put("vereda", s, plano(c, 0.74, { tono: 3, borde: "hi" }), { x: c[0][0], key: 900 + vi });
    // badenes B1 a B12: fajas de hormigón que cruzan la calzada
    const sb = S["Badenes"];
    BADENES.forEach(([p, d, ac, area], i) => { const u = unit(d), n = [-u[1], u[0]], w = Math.max(1, Math.min(4, area / ac)) / 2, h = ac / 2, z = ac < 5 ? 0.36 : 0.7;
      const c4 = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => [p[0] + u[0] * a + n[0] * b, p[1] + u[1] * a + n[1] * b]);
      put("bed2", sb, plano(c4, z, { tono: "top", borde: "lo" }), { x: p[0], key: 5 + i * 1e-3 }); });
  }
  // ---- 20–23 Media tensión, subestaciones, baja tensión y fibra ----
  {
    const s = S["Media tensión"], TP = 0.3 + 10.8;                       // columna de 12 m empotrada el 10 %
    R.postes.forEach((q) => { const n = [-q.d[1], q.d[0]];
      put("mid", s, cyl(q.p[0], q.p[1], 0.35, 0.3, 10.8, { tone: "mid" }, 8) + lines([[[q.p[0] - n[0] * 1.6, q.p[1] - n[1] * 1.6, TP - 0.4], [q.p[0] + n[0] * 1.6, q.p[1] + n[1] * 1.6, TP - 0.4]]], { tone: "mid" }) + D_([at([q.p[0] - n[0] * 1.6, q.p[1] - n[1] * 1.6, TP - 0.1]), at([...q.p, TP + 0.2]), at([q.p[0] + n[0] * 1.6, q.p[1] + n[1] * 1.6, TP - 0.1])], { size: 0.45, tone: "hi" }), { x: q.p[0], key: depth([...q.p, 5]) }); });
    // conductores entre postes vecinos de cada tramo
    R.MT.forEach((r, ri) => { const pr = R.postes.filter((p) => p.tramos.some(([a]) => a === ri)).map((p) => ({ p: p.p, i: p.tramos.find(([a]) => a === ri)[1] })).sort((a, b) => a.i - b.i);
      for (let i = 1; i < pr.length; i++) { const a = pr[i - 1].p, b = pr[i].p, mm = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, TP];
        put("mid", s, lines([[[...a, TP + 0.1], [...b, TP + 0.1]]], { tone: "lo" }), { x: Math.max(a[0], b[0]), key: depth(mm) + 0.3, g: "electrica" }); } });
    // llegada subterránea por la banquina de la colectora, con su cámara al borde de la placa
    put("net", s, box(SUBT[0][0] - 0.6, SUBT[0][1] - 0.6, 1.2, 1.2, 0.05, 0.4, { tone: "mid" }) + poli(SUBT, 0.2, { tone: "mid", dashed: true }) + D_([at([...SUBT.at(-1), 0.3])], { size: 0.6, tone: "mid" }), { x: 80, key: 500, frac: 0.2 });
    // subestaciones sobre plataforma de dos columnas, con la bajada desde el poste
    const st = S["Subestaciones"];
    R.sets.forEach(({ c, d, poste }) => { const n = [-poste.d[1], poste.d[0]], tip = [poste.p[0] + n[0] * 1.6, poste.p[1] + n[1] * 1.6, TP - 0.4];
      put("mid", st, ordenD([[[c[0] - d[0] * 1.3, c[1] - d[1] * 1.3, 4], cyl(c[0] - d[0] * 1.3, c[1] - d[1] * 1.3, 0.3, 0.3, 8, { tone: "mid" }, 8)], [[c[0] + d[0] * 1.3, c[1] + d[1] * 1.3, 4], cyl(c[0] + d[0] * 1.3, c[1] + d[1] * 1.3, 0.3, 0.3, 8, { tone: "mid" }, 8)],
        [[...c, 5.4], cajaGirada(c, d, 3.4, 1.8, 4.2, 2.4, { tone: "hi", crease: "lo" })]]) + lines([[tip, [...c, 6.6]]], { tone: "lo" }) + D_([at([...c, 6.65])], { size: 0.45, tone: "hi" }), { x: c[0], key: depth([...c, 4]) + 0.5 }); });
    put("mid", st, box(GAB9[0] - 0.4, GAB9[1] - 0.2, 0.8, 0.4, 0.75, 1.4, { tone: "hi", crease: "lo" }), { x: GAB9[0], key: depth([...GAB9, 1]) });
    // baja tensión: 135 columnas metálicas (72 de 9 m, 63 de 7,5 m) en una fila por calle, conductor a 6,20 m
    const sb = S["Baja tensión"], sa = S["Alumbrado público"];
    const tipo = R.cols.map((_, i) => (Math.floor(((i + 1) * 72) / 135) > Math.floor((i * 72) / 135) ? 9 : 7.5));
    let k2 = 0; const conLuz = tipo.map((h) => { if (h === 9) return true; const j = k2++; return !(Math.floor(((j + 1) * 6) / 63) > Math.floor((j * 6) / 63)); });
    R.cols.forEach((q, i) => { const h = tipo[i], c = CALLES[q.ci], n = [-q.d[1], q.d[0]], bz = [q.p[0] - n[0] * 2 * c.s, q.p[1] - n[1] * 2 * c.s];
      put("mid", sb, lines([[[...q.p, 0.75], [...q.p, h]]], { tone: "mid" }) + D_([at([...q.p, h])], { size: 0.4, tone: "mid" }), { x: q.p[0], key: depth([...q.p, h / 2]) });
      if (conLuz[i]) put("mid", sa, lines([[[...q.p, h - 0.3], [...bz, h]]], { tone: "mid" }) + D_([at([...bz, h - 0.1])], { size: 0.7, tone: "lit" }), { x: q.p[0], key: depth([...q.p, h / 2]) + 0.05 }); });
    for (let i = 1; i < R.cols.length; i++) { const a = R.cols[i - 1], b = R.cols[i]; if (a.ci !== b.ci) continue;
      put("mid", sb, lines([[[...a.p, 6.2], [...b.p, 6.2]]], { tone: "lo" }), { x: Math.min(a.p[0], b.p[0]), key: depth([(a.p[0] + b.p[0]) / 2, (a.p[1] + b.p[1]) / 2, 6.2]) + 0.02, g: "electrica" }); }
    // fibra óptica en tritubo, al borde de la vereda; 50 cajas: en los extremos de cada traza y el resto repartidas
    const sf = S["Fibra óptica"], trf = R.fibra;
    trf.forEach((e, i) => put("net", sf, poli(e, 0.92, { tone: "lo", dotted: true }), { x: xMin(e), key: 600 + i }));
    put("net", sf, D_([...trf.flatMap((e) => [e[0], e.at(-1)]), ...repartir(trf, 50 - 2 * trf.length).map((q) => q.p)].map((p) => at([...p, 1.0])), { size: 0.55, tone: "lo" }), { x: 300, key: 610, frac: 0.9 });
  }
  // ---- 28 Pórtico de ingreso (planos 900.REV4 y 902.REV5): torre, oficina de control en la isla, garita de dos niveles,
  //      viga-cenefa azul de 1,50 × 5,00 m que baja en curva de 9,50 a 7,00 m, y arco por debajo ----
  {
    const s = S["Pórtico de ingreso"], [cx, cy] = PORTAL, x0 = cx - 17.2, y0 = cy - 2.5, zg = 0.3, vid = { tone: "lo", className: "glass", crease: "none" };
    const zTop = (u) => (u <= 14.5 ? 9.5 : u >= 27 ? 7.0 : 9.5 - 2.5 * (0.5 - 0.5 * Math.cos((Math.PI * (u - 14.5)) / 12.5)));
    const chapa = (xa, xb, y, za, zb2, paso = 0.5) => lines(Array.from({ length: Math.floor((xb - xa) / paso) }, (_, j) => [[xa + (j + 0.5) * paso, y, za], [xa + (j + 0.5) * paso, y, zb2]]), { tone: "faint" });
    // frente de la garita en planta baja: tres paños V1 (1,55 + 1,55 + 1,17 m); en planta alta, uno de 1,55 m en la esquina este
    const v1Frente = (y) => [[24.44, 1.55], [26.0, 1.55], [27.56, 1.17]].map(([u, a]) => box(x0 + u, y, a, 0.08, zg + 0.25, 2.65, vid)).join("") + box(x0 + 24.44, y, 1.55, 0.08, zg + 3.1, 2.2, vid);
    // cartel de 4,19 × 2,50 m a 1,55 m del piso, sobre el panel azul (902.REV5)
    const cartel = box(x0 + 29.48, y0 + 5.0, 4.19, 0.06, zg + 1.55, 2.5, osc) + k.faceTextSvg(k.sideMatrix([x0 + 29.75, y0 + 5.08], zg + 3.3, P, "left"), "PARQUE INDUSTRIAL", { size: 0.42, tone: "hi" }) + k.faceTextSvg(k.sideMatrix([x0 + 29.75, y0 + 5.08], zg + 2.4, P, "left"), "VACA MUERTA", { size: 0.42, tone: "hi" });
    const v3 = box(x0 + 34.4, y0 + 0.97, 0.08, 1.46, zg + 0.9, 0.9, vid);               // V3: 0,97 a 2,43 m del fondo (901.REV4 y vista oeste)
    // arco: puntos del borde inferior; tira de LED de abajo a lo largo del arco
    const thA = (a2) => (Math.asin((24.4 - 13.57) / 15.19) * a2) / 8, arcoPt = (a2, y) => [x0 + 13.57 + 15.19 * Math.sin(thA(a2)), y, zg + 8 * Math.cos(thA(a2)) - 0.09];
    const tiraArco = (y) => T.poli(Array.from({ length: 9 }, (_, j) => arcoPt(j, y)), 0, { tone: "lit" });
    // isla central y veredas (dos calzadas de 7,00 m)
    put("lotl", s, plano([[x0 + 10.0, y0 - 6], [x0 + 14.4, y0 - 6], [x0 + 14.4, y0 + 11], [x0 + 10.0, y0 + 11]], 0.34, { clase: "g1", borde: "lo" }) + plano([[x0 + 21.4, y0 - 2], [x0 + 34.9, y0 - 2], [x0 + 34.9, y0 + 7], [x0 + 21.4, y0 + 7]], 0.34, { clase: "g1", borde: "lo" }), { x: cx, key: 9e5 });
    // torre de chapa cincalum (2,00 × 3,80 × 12,50 m) con el isotipo
    if (GQ === 0) {                                                       // vista original, tal como se revisó
    put("mid", s, box(x0 + 0.5, y0 + 0.6, 2.0, 3.8, zg, 12.5, { tone: "hi", crease: "lo" }) + chapa(x0 + 0.5, x0 + 2.5, y0 + 4.42, zg + 0.2, zg + 12.4, 0.4)
      + k.faceTextSvg(k.sideMatrix([x0 + 0.62, y0 + 4.46], zg + 11.6, P, "left"), "PIVM", { size: 0.62, tone: "hi" }), { x: cx - 15, key: depth([x0 + 1.5, cy, 6]) });
    // oficina de control en la isla (2,70 × 3,80 m) y su columna revestida hasta la viga
    put("mid", s, box(x0 + 10.87, y0 + 0.6, 2.7, 3.8, zg, 8.0, { tone: "hi", crease: "lo" }) + chapa(x0 + 10.87, x0 + 13.57, y0 + 4.42, zg + 2.9, zg + 7.9, 0.45)
      + box(x0 + 11.05, y0 + 4.4, 2.34, 0.08, zg + 1.0, 1.5, vid) + box(x0 + 13.57, y0 + 0.9, 0.08, 3.2, zg + 1.0, 1.5, vid) + lines([[[x0 + 10.87, y0 + 4.42, zg + 2.8], [x0 + 13.57, y0 + 4.42, zg + 2.8]]], { tone: "mid" }), { x: cx - 5, key: depth([x0 + 12.2, cy, 4]) });
    // garita de dos niveles (10,00 × 5,00 × 5,50 m): tramo vidriado bajo el arco y panel azul con el cartel
    const arco = Array.from({ length: 9 }, (_, i) => { const th = Math.asin((24.4 - 13.57) / 15.19) + ((Math.PI / 2 - Math.asin((24.4 - 13.57) / 15.19)) * i) / 8; return [x0 + 13.57 + 15.19 * Math.sin(th), y0 + 5.05, zg + 8 * Math.cos(th)]; });
    const oeste = Array.from({ length: 9 }, (_, i) => { const th = (Math.PI / 2) * (i / 8); return [x0 + 34.45, y0 + 4.0 * (1 - Math.sin(th)), zg + 5.5 * (1 - Math.cos(th))]; });
    put("mid", s, box(x0 + 24.4, y0, 4.36, 5.0, zg, 5.5, { tone: "hi", crease: "lo" }) + v1Frente(y0 + 5.0)
      + grupo("acc", box(x0 + 28.76, y0, 5.64, 5.0, zg, 5.5, { tone: "mid", crease: "lo" })) + chapa(x0 + 28.76, x0 + 34.4, y0 + 5.02, zg + 0.2, zg + 5.4, 0.47) + cartel
      + v3 + grupo("lacc", T.poli(arco, 0, { tone: "mid" }) + T.poli(oeste, 0, { tone: "mid" })), { x: cx + 12, key: depth([x0 + 29.4, cy, 3]) });
    // arco inferior: chapa curva de 5,00 m de fondo, de la columna central al borde de la garita, con la tira de LED de 31,45 m
    for (let j = 0; j < 8; j++) { const th = (a2) => (Math.asin((24.4 - 13.57) / 15.19) * a2) / 8, pa = [x0 + 13.57 + 15.19 * Math.sin(th(j)), cy, zg + 8 * Math.cos(th(j))], pb = [x0 + 13.57 + 15.19 * Math.sin(th(j + 1)), cy, zg + 8 * Math.cos(th(j + 1))];
      put("top", s, bar(pa, pb, 5.0, 0.18, [0, 1, 0], { tone: "hi", crease: "none" }), { x: pa[0], key: 9e4 + j, t0: tAt(s, cx) + 0.4 + j * 0.05, g: "cerco" }); }
    put("top", s, tiraArco(y0 + 5.0), { x: cx, key: 9.9e4, t0: tAt(s, cx) + 1.4, g: "cerco" });
    // viga-cenefa de chapa azul: recta hasta los 14,5 m y en curva hasta la garita
    const cortes = [0, 4.8, 9.6, 14.5]; for (let j = 1; j <= 10; j++) cortes.push(14.5 + (12.5 * j) / 10); cortes.push(30.7, 34.4);
    for (let j = 0; j < cortes.length - 1; j++) { const ua = cortes[j], ub = cortes[j + 1], za = zTop(ua) - 0.75, zb2 = zTop(ub) - 0.75;
      put("top", s, grupo("acc", bar([x0 + ua, cy, zg + za], [x0 + ub, cy, zg + zb2], 5.0, 1.5, [0, 1, 0], { tone: "mid", crease: "none" }))
        + lines(Array.from({ length: Math.max(1, Math.round((ub - ua) / 0.6)) }, (_, i) => { const u = ua + ((i + 0.5) * (ub - ua)) / Math.max(1, Math.round((ub - ua) / 0.6)), z = zg + zTop(u); return [[x0 + u, y0 + 5.03, z - 1.45], [x0 + u, y0 + 5.03, z - 0.05]]; }), { tone: "faint" }), { x: x0 + ua, key: 1e5 + j, t0: tAt(s, cx) + 0.6 + j * 0.05, g: "cerco" }); }
    // tira de LED de 34,65 m en el borde superior de la viga
    put("top", s, T.poli(Array.from({ length: 70 }, (_, i) => { const u = (34.4 * i) / 69; return [x0 + u, y0 + 5.0, zg + zTop(u)]; }), 0, { tone: "lit" }), { x: cx, key: 2e5, t0: tAt(s, cx) + 1.4, g: "cerco" });
    } else {
      // Vistas giradas: el pórtico es un conjunto en la capa "mid", con una sola clave (la de su centro) y sus piezas en
      // orden a lo largo de x, de la punta lejana a la cercana. La viga va después de todo lo que tiene debajo; la torre
      // la atraviesa, así que se parte en dos a la altura de la cara superior de la viga (+9,80 m).
      // Las caras que no se dibujaban (atrás y lado este) llevan las aberturas de las plantas 900.REV4 y 901.REV4.
      const sg = VV[0] >= 0 ? 1 : -1, fy = (yN, yS, d = 0) => (ve.N ? yN + d : yS - d), pz = [];
      const pieza = (u0, u1, tipo, svg, x, t0 = null) => pz.push({ u0, u1, tipo, svg, x, t0, r: sg * (u0 + u1) / 2 });
      const vidY = (xa, w, yN, yS, z, h) => box(xa, fy(yN, yS - 0.08), w, 0.08, z, h, vid);
      const zV = zg + 9.5;                                                 // cara superior de la viga sobre la torre
      // torre: tramo bajo (hasta la cara superior de la viga) y tramo alto con el isotipo (solo en el frente: la vista
      // este del plano 902 y la planta de techos no muestran isotipo atrás)
      pieza(0.5, 2.5, "bajo", box(x0 + 0.5, y0 + 0.6, 2.0, 3.8, zg, 9.5, { tone: "hi", crease: "lo" }) + chapa(x0 + 0.5, x0 + 2.5, fy(y0 + 4.42, y0 + 0.58), zg + 0.2, zV - 0.1, 0.4), cx - 15);
      pieza(0.5, 2.5, "alto", box(x0 + 0.5, y0 + 0.6, 2.0, 3.8, zV, 12.5 - 9.5, { tone: "hi", crease: "lo" }) + chapa(x0 + 0.5, x0 + 2.5, fy(y0 + 4.42, y0 + 0.58), zV + 0.1, zg + 12.4, 0.4)
        + (ve.N ? k.faceTextSvg(k.sideMatrix([x0 + 0.62, y0 + 4.46], zg + 11.6, P, "left"), "PIVM", { size: 0.62, tone: "hi" }) : ""), cx - 15);
      // oficina de control: la planta 900.REV4 la muestra vidriada en las cuatro caras (corredizas en los lados cortos)
      pieza(10.87, 13.57, "bajo", box(x0 + 10.87, y0 + 0.6, 2.7, 3.8, zg, 8.0, { tone: "hi", crease: "lo" }) + chapa(x0 + 10.87, x0 + 13.57, fy(y0 + 4.42, y0 + 0.58), zg + 2.9, zg + 7.9, 0.45)
        + vidY(x0 + 11.05, 2.34, y0 + 4.4, y0 + 0.6, zg + 1.0, 1.5) + box(ve.O ? x0 + 13.57 : x0 + 10.79, y0 + 0.9, 0.08, 3.2, zg + 1.0, 1.5, vid)
        + lines([[[x0 + 10.87, fy(y0 + 4.42, y0 + 0.58), zg + 2.8], [x0 + 13.57, fy(y0 + 4.42, y0 + 0.58), zg + 2.8]]], { tone: "mid" }), cx - 5);
      // garita: tramo vidriado (bajo el arco) y tramo azul con el cartel
      const arcoEn = (y) => Array.from({ length: 9 }, (_, i) => { const th = Math.asin((24.4 - 13.57) / 15.19) + ((Math.PI / 2 - Math.asin((24.4 - 13.57) / 15.19)) * i) / 8; return [x0 + 13.57 + 15.19 * Math.sin(th), y, zg + 8 * Math.cos(th)]; });
      const oeste = Array.from({ length: 9 }, (_, i) => { const th = (Math.PI / 2) * (i / 8); return [x0 + 34.45, y0 + 4.0 * (1 - Math.sin(th)), zg + 5.5 * (1 - Math.cos(th))]; });
      let gv = box(x0 + 24.4, y0, 4.36, 5.0, zg, 5.5, { tone: "hi", crease: "lo" });
      if (ve.N) gv += v1Frente(y0 + 5.0);
      else gv += chapa(x0 + 24.4, x0 + 28.76, y0 - 0.02, zg + 0.2, zg + 5.4, 0.47);          // atrás: muro de la escalera, sin aberturas en la planta
      if (ve.E) for (let i = 0; i < 3; i++) gv += box(x0 + 24.32, y0 + 0.1 + i * 1.62, 0.08, 1.55, zg + 0.25, 2.65, vid) + box(x0 + 24.32, y0 + 0.1 + i * 1.62, 0.08, 1.55, zg + 3.1, 2.2, vid);   // lado este: 3 + 3 paños V1
      gv += grupo("lacc", T.poli(arcoEn(fy(y0 + 5.05, y0 - 0.05)), 0, { tone: "mid" }));
      pieza(24.4, 28.76, "bajo", gv, cx + 12);
      let ga = grupo("acc", box(x0 + 28.76, y0, 5.64, 5.0, zg, 5.5, { tone: "mid", crease: "lo" })) + chapa(x0 + 28.76, x0 + 34.4, fy(y0 + 5.02, y0 - 0.02), zg + 0.2, zg + 5.4, 0.47);
      if (ve.N) ga += cartel;
      else ga += box(x0 + 30.24, y0 - 0.08, 0.8, 0.08, zg + 0.2, 2.05, osc) + box(x0 + 31.4, y0 - 0.08, 1.0, 0.08, zg + 1.2, 0.9, vid) + box(x0 + 31.1, y0 - 0.08, 1.55, 0.08, zg + 4.0, 0.9, vid);   // atrás: puerta P1, ventana V2 y, arriba, V4
      if (ve.O) ga += v3 + grupo("lacc", T.poli(oeste, 0, { tone: "mid" }));
      pieza(28.76, 34.4, "bajo", ga, cx + 12);
      // arco inferior y viga-cenefa (con el despiece de la chapa y las tiras de LED en la cara que da a la cámara)
      for (let j = 0; j < 8; j++) { const th = (a2) => (Math.asin((24.4 - 13.57) / 15.19) * a2) / 8, pa = [x0 + 13.57 + 15.19 * Math.sin(th(j)), cy, zg + 8 * Math.cos(th(j))], pb = [x0 + 13.57 + 15.19 * Math.sin(th(j + 1)), cy, zg + 8 * Math.cos(th(j + 1))];
        pieza(pa[0] - x0, pb[0] - x0, "bajo", bar(pa, pb, 5.0, 0.18, [0, 1, 0], { tone: "hi", crease: "none" }) + T.poli([arcoPt(j, fy(y0 + 5.0, y0)), arcoPt(j + 1, fy(y0 + 5.0, y0))], 0, { tone: "lit" }), pa[0], tAt(s, cx) + 0.4 + j * 0.05); }
      const cortes = [0, 4.8, 9.6, 14.5]; for (let j = 1; j <= 10; j++) cortes.push(14.5 + (12.5 * j) / 10); cortes.push(30.7, 34.4);
      for (let j = 0; j < cortes.length - 1; j++) { const ua = cortes[j], ub = cortes[j + 1], za = zTop(ua) - 0.75, zb2 = zTop(ub) - 0.75, n = Math.max(1, Math.round((ub - ua) / 0.6)), yr = fy(y0 + 5.03, y0 - 0.03), yt = fy(y0 + 5.0, y0);
        pieza(ua, ub, "viga", grupo("acc", bar([x0 + ua, cy, zg + za], [x0 + ub, cy, zg + zb2], 5.0, 1.5, [0, 1, 0], { tone: "mid", crease: "none" }))
          + lines(Array.from({ length: n }, (_, i) => { const u = ua + ((i + 0.5) * (ub - ua)) / n, z = zg + zTop(u); return [[x0 + u, yr, z - 1.45], [x0 + u, yr, z - 0.05]]; }), { tone: "faint" })
          + T.poli(Array.from({ length: n + 1 }, (_, i) => { const u = ua + ((ub - ua) * i) / n; return [x0 + u, yt, zg + zTop(u)]; }), 0, { tone: "lit" }), x0 + ua, tAt(s, cx) + 0.6 + j * 0.05); }
      // orden: la viga después de lo que tiene debajo; el tramo alto de la torre, después de la viga que atraviesa
      for (const v of pz.filter((p) => p.tipo === "viga")) v.r = Math.max(v.r, ...pz.filter((p) => p.tipo === "bajo" && p.u0 < v.u1 - 0.01 && p.u1 > v.u0 + 0.01).map((p) => p.r + 1e-3));
      const alto = pz.find((p) => p.tipo === "alto"); alto.r = Math.max(alto.r, ...pz.filter((p) => p.tipo === "viga" && p.u0 < 2.5 && p.u1 > 0.5).map((p) => p.r + 1e-3));
      const KP = depth([x0 + 17.2, cy, 4]);
      pz.sort((a, b) => a.r - b.r).forEach((p, i) => put("mid", p.step ?? s, p.svg, { x: p.x, key: KP + i * 1e-4, t0: p.t0, g: p.g ?? "cerco" }));
    }
  }
  // ---- 29 Cortina forestal (fresno rojo cada 7 m a 0,80 m del cerco, plano 801.3) y espacios verdes ----
  {
    const s = S["Cortina forestal y espacios verdes"], hilera = desplazar(INTERIOR, -1.6);
    alLargo(hilera, 7, { cerrada: true }).filter((q) => cerca(q.p, PORTAL) > 20 && PORTONES.every((o) => cerca(q.p, o.c) > 6))
      .sort((a, b) => depth([...a.p, 0]) - depth([...b.p, 0]))
      .forEach((q) => put("mid", s, lines([[[...q.p, 0.3], [...q.p, 2.2]]], { tone: "lo" }) + cono(q.p[0], q.p[1], 1.6, 2.3, 5.4, { tone: "mid", crease: "none" }), { x: q.p[0], key: depth([...q.p, 3]) + 0.2 }));
    // espacio 1: A1 y A2 a los lados del acceso y A3 en la isla del pórtico; espacio 2: cantero central; espacio 3: entre las plantas
    const A1 = [[805.5, 290.5], [809.5, 290.5], [809.5, 352], [805.5, 352]], A2 = [[781, 290.5], [783, 290.5], [783, 350.5], [781, 350.5]], A3 = CANTERO_N.filter((p) => p[1] >= 289);
    [[A1, 0], [A2, 1], [A3, 2], [CANTERO_S, 3], [VERDE, 4]].forEach(([v, i]) => put("vereda", s, plano(v, 0.8, { clase: "g1", borde: "lo" }), { x: v[0][0], key: 950 + i }));
    const mata = (l, n, z = 0.8) => parejos(l, n).map((q) => [[...q.p, z + 0.4], arbusto(q.p[0], q.p[1], z)]);
    // cada arbusto con su propia clave: los de la isla quedan detrás del pórtico cuando la cámara mira desde el fondo
    [...mata([[807.5, 293], [807.5, 349]], 12), ...mata([[782, 293], [782, 348]], 6), ...mata([[788.4, 300.5], [789.3, 312.5]], 7),
      ...mata([[805.2, 184], [809.2, 110]], 16), ...mata([[808.9, 186], [814.2, 112]], 16)].forEach(([p, svg]) => put("mid", s, svg, { x: p[0], key: depth(p) }));
    // espacio 3: camino oval de piedra partida de 1,50 m y 9 sauces
    const estadio = (r) => [...Array.from({ length: 13 }, (_, i) => { const t = -Math.PI / 2 + (Math.PI * i) / 12; return [765 + r * Math.cos(t), 65 + r * Math.sin(t)]; }), ...Array.from({ length: 13 }, (_, i) => { const t = Math.PI / 2 + (Math.PI * i) / 12; return [705 + r * Math.cos(t), 65 + r * Math.sin(t)]; })];
    put("vereda", s, plano(estadio(6.5), 0.82, { clase: "g3", borde: "lo" }) + plano(estadio(5.0), 0.84, { clase: "g1", borde: "lo" }), { x: 735, key: 960 });
    const sauces = [[699, 65], [702, 59.5], [702, 70.5], [771, 65], [768, 59.5], [768, 70.5], [735, 74.5], [720, 74.8], [750, 74.2]];
    sauces.sort((a, b) => depth([...a, 0]) - depth([...b, 0])).forEach(([x, y]) => put("mid", s, lines([[[x, y, 0.85], [x, y, 2.3]]], { tone: "lo" }) + Sd(G.sphereOf([x, y, 3.4], 1.6, P), { tone: "mid" }), { x, key: depth([x, y, 3]) + 0.2 }));
  }
  // ---- 30 Señalización vertical: 40 carteles ----
  {
    const s = S["Señalización"];
    repartir(CALLES.map((c) => red(c, c.perfil === 2 ? 3.4 : 2.3)), 40).forEach((q) => put("mid", s, lines([[[...q.p, 0.75], [...q.p, 3]]], { tone: "mid" }) + cajaGirada(q.p, [-q.d[1], q.d[0]], 0.9, 0.12, 2.2, 0.9, { tone: "hi", lit: true }), { x: q.p[0], key: depth([...q.p, 2]) + 0.1 }));
  }
  // ---- 31 Lotes listos: divisorias, mojones, huellas de nave llave en mano, y la próxima etapa ----
  {
    const s = S["Lotes listos"];
    for (let i = 0; i < NB; i++) { const mias = divis.filter(([a, b]) => { const x = (a[0] + b[0]) / 2; return x >= i * bw && x < (i + 1) * bw; }); if (!mias.length) continue;
      put("lotl", s, lines(mias.map(([a, b]) => [[...a, 1.26], [...b, 1.26]]), { tone: "lo" }) + D_(mias.flatMap(([a, b]) => [at([...a, 1.3]), at([...b, 1.3])]), { size: 0.5, tone: "mid" }), { x: (i + 0.5) * bw, key: 200 + i }); }
    put("lotl", s, poli(LOTE_GRANDE, 1.26, { tone: "lo" }, true), { x: 300, key: 250 });
    // huella de la nave tipología 1 (24,00 × 25,43 m), a pedido, sobre tres lotes de 38 × 57 m
    for (const [x, y] of [[1150, 210], [1113, 202], [1076, 195]]) put("lotl", s, grupo("prox", plano([[x - 12, y - 12.7], [x + 12, y - 12.7], [x + 12, y + 12.7], [x - 12, y + 12.7]].map(([a, b]) => girar([a, b], [x, y], 0.2)), 1.3, { tono: "top", borde: "mid", costura: false })), { x, key: 300, t0: tAt(s, x) + 1.2, g: "proxima" });
    // Service Center (inicio 2027): predio de 6.000 m² en la franja de frente
    const sc = [[814, 290], [840, 288.5], [950, 310.5], [950, 338], [814, 347]];
    put("net", s, grupo("prox", plano(sc, 0.3, { tono: "top", borde: "mid", costura: false }) + lines([[[846, 297, 0.4], [918, 311.4, 0.4]], [[846, 297, 0.4], [843, 311.7, 0.4]], [[918, 311.4, 0.4], [915, 326.1, 0.4]], [[843, 311.7, 0.4], [915, 326.1, 0.4]]], { tone: "mid" })), { x: 880, key: 700, t0: tAt(s, 880) + 1.6, g: "proxima" });
    // camiones ingresando
    const camion = (x, y, dir) => orden([[[x, y, 3.3], cajaGirada([x, y], dir, 12.5, 2.6, 1.9, 2.8, { tone: "hi", crease: "lo" })], [[x + dir[0] * 8.2, y + dir[1] * 8.2, 2.55], cajaGirada([x + dir[0] * 8.2, y + dir[1] * 8.2], dir, 2.6, 2.5, 1.2, 2.7, { tone: "mid" })]]);
    [[797, 250, [0, -1]], [600, 210.7, unit([-1, -mS3])], [330, 110, unit([-1, -mS4])], [980, 237, unit([1, 0.2])]].forEach(([x, y, d], i) => put("top", s, camion(x, y, d), { x, key: depth([x, y, 2]), t0: tAt(s, x) + 0.6 + i * 0.3, g: "lotes" }));
  }

  // ---- máquinas de obra (se mueven a lo largo de la calle central, que va en diagonal) ----
  const veh = {};
  // las ruedas van en el costado que da a la cámara (en la vista original, como se revisó) y se pintan al final;
  // las demás partes de cada máquina se ordenan por profundidad en las vistas giradas (orden)
  const ry = (y) => (GQ === 0 || ve.S ? y : -y - 0.5);
  const rueda = (x, y, r = 0.9) => Sd(G.disc(0, 0.5, r, G.frameAlong([x, ry(y), r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = orden([[[0, 0, 1.7], box(-3, -1.8, 6, 3.6, 0.9, 1.6, { tone: "mid" })], [[-0.3, 0, 3.5], box(-1.6, -1.4, 2.6, 2.8, 2.5, 2.0, { tone: "hi", crease: "lo" })], [[3.45, 0, 1.35], box(3.2, -2.4, 0.5, 4.8, 0.4, 1.9, { tone: "lo" })],
    [[0, -1.85, 0.8], box(-3.2, -2.2, 6.4, 0.7, 0.3, 1.0, { tone: "lo" })], [[0, 1.85, 0.8], box(-3.2, 1.5, 6.4, 0.7, 0.3, 1.0, { tone: "lo" })]]);
  veh.moto = orden([[[0, 0, 2], box(-5, -1.2, 10, 2.4, 1.5, 1.0, { tone: "mid" })], [[-2.9, 0, 3.6], box(-4.2, -1.3, 2.6, 2.6, 2.5, 2.2, { tone: "hi", crease: "lo" })], [[0.55, 0, -1], bar([-0.5, -2.6, 0.9], [1.6, 2.6, 0.9], 0.4, 1.0, [0, 0, 1], { tone: "lo" })]],
    rueda(-4, -1.5) + rueda(-2.2, -1.5) + rueda(4.4, -1.5));
  veh.rodillo = orden([[[2.2, 0, 1.1], T.hcyl([2.2, -1.5, 1.1], [0, 1, 0], 1.1, 3.0, { tone: "hi" })], [[-1.1, 0, 1.55], box(-3.4, -1.3, 4.6, 2.6, 0.9, 1.3, { tone: "mid" })], [[-1.8, 0, 3.15], box(-2.8, -1.0, 2, 2, 2.2, 1.9, { tone: "hi", crease: "lo" })]], rueda(-2.6, -1.6, 0.8));
  veh.retro = orden([[[0, 0, 1.6], box(-2.6, -1.3, 5.2, 2.6, 0.9, 1.4, { tone: "mid" })], [[-0.1, 0, 3.3], box(-1.2, -1.1, 2.2, 2.2, 2.3, 2.0, { tone: "hi", crease: "lo" })], [[3.3, 0, 4.0], bar([1.4, 0, 2.6], [5.2, 0, 5.4], 0.45, 0.6, [0, 1, 0], { tone: "mid" })],
    [[6.2, 0, 3.3], bar([5.2, 0, 5.4], [7.2, 0, 1.2], 0.4, 0.5, [0, 1, 0], { tone: "lo" })]], rueda(-1.8, -1.6) + rueda(1.6, -1.6));
  veh.volcador = orden([[[-1.3, 0, 2.6], box(-4.4, -1.3, 6.2, 2.6, 1.6, 2.0, { tone: "hi", crease: "lo" })], [[3.4, 0, 2.25], box(2.2, -1.25, 2.4, 2.5, 1.0, 2.5, { tone: "mid" })], [[0.1, 0, -9], box(-4.6, -1.2, 9.4, 2.4, 0.8, 0.5, { tone: "lo" })]],
    rueda(-3.4, -1.5) + rueda(-2.0, -1.5) + rueda(3.2, -1.5));
  veh.terminadora = orden([[[0, 0, 1.45], box(-3.6, -2.2, 7.2, 4.4, 0.7, 1.5, { tone: "mid" })], [[0.2, 0, 3.1], box(-1, -1.4, 2.4, 2.8, 2.2, 1.8, { tone: "hi", crease: "lo" })], [[-4, 0, 0.75], box(-4.6, -3.2, 1.2, 6.4, 0.3, 0.9, { tone: "lo", className: "dk" })],
    [[3.4, 0, 2.65], box(2.6, -2.0, 1.6, 4.0, 2.2, 0.9, { tone: "lo" })]]);
  veh.hidrogrua = orden([[[0, 0, -9], box(-4.2, -1.25, 8.4, 2.5, 0.9, 0.8, { tone: "lo" })], [[3.5, 0, 2.35], box(2.4, -1.2, 2.2, 2.4, 1.2, 2.3, { tone: "mid" })], [[-3.2, 0, 5.6], bar([-1.6, 0, 1.8], [-4.8, 0, 9.4], 0.4, 0.5, [0, 1, 0], { tone: "mid" })],
    [[-4.8, 0, 9.8], box(-5.6, -0.8, 1.6, 1.6, 9.2, 1.2, { tone: "hi", lit: true })]], rueda(-3.2, -1.5) + rueda(3.2, -1.5));
  const TR = [
    ["topadora", "Limpieza y retiro de suelo vegetal", 3], ["moto", "Excavación para nivelación", 3], ["moto", "Alteo de lotes", 3], ["topadora", "Alteo de lotes", 4],
    ["moto", "Apertura de caja de calles", 3], ["rodillo", "Compactación de subrasante", 3], ["rodillo", "Compactación de subrasante", 4],
    ["retro", "Red de agua", 3], ["retro", "Red cloacal", 4], ["retro", "Red cloacal", 3], ["volcador", "Subbase granular", 3], ["rodillo", "Subbase granular", 4],
    ["volcador", "Base granular", 3], ["moto", "Base granular", 4], ["terminadora", "Carpeta asfáltica", 3], ["rodillo", "Carpeta asfáltica", 4], ["hidrogrua", "Alumbrado público", 3], ["hidrogrua", "Media tensión", 4],
  ];
  const tracks = TR.map(([v, st, calle]) => { const i = S[st], c3 = calle === 3; return { v, y: c3 ? yS3 : yS4, m: c3 ? mS3 : mS4, x0: 60, x1: 770, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * 0.72 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, sx: k.axisVector(P0, [1, 0, 0]), sy: k.axisVector(P0, [0, 1, 0]), largo: L, START, TOTAL, width, height };
}

// ---- utilidades de planta ----
function dentro(pol, p) { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const a = pol[i], b = pol[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
// deja solo los tramos de cada segmento horizontal que caen dentro del polígono
function recortar(segs, pol) {
  const out = [];
  for (const [a, b] of segs) { const n = 12; let ini = null;
    for (let i = 0; i <= n; i++) { const p = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, a[2]], d = dentro(pol, p);
      if (d && !ini) ini = p; if ((!d || i === n) && ini) { const fin = d ? p : [a[0] + ((b[0] - a[0]) * (i - 1)) / n, a[1] + ((b[1] - a[1]) * (i - 1)) / n, a[2]]; if (Math.hypot(fin[0] - ini[0], fin[1] - ini[1]) > 1) out.push([ini, fin]); ini = null; } } }
  return out;
}
function girar([x, y], [cx, cy], ang) { const c = Math.cos(ang), s = Math.sin(ang), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c]; }
// borde del cerco más cercano a un punto (índice del lado de INTERIOR que empieza en el vértice i)
function ladoCerco(p) { let best = 0, bd = 1e9; for (let i = 0; i < INTERIOR.length; i++) { const a = INTERIOR[i], b = INTERIOR[(i + 1) % INTERIOR.length], ab = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2))), d = Math.hypot(a[0] + ab[0] * t - p[0], a[1] + ab[1] * t - p[1]); if (d < bd) { bd = d; best = i; } } return best; }
// tramos de una línea paralela al cerco (cerrada) donde se cumple una condición sobre el punto y el lado del cerco más cercano
function recorrer(linea, cond, paso = 2) {
  const out = []; let act = [];
  for (const q of alLargo(linea, paso, { cerrada: true })) { if (cond(q.p, ladoCerco(q.p))) act.push(q.p); else { if (act.length > 2) out.push(act); act = []; } }
  if (act.length > 2) { if (out.length && cond(alLargo(linea, paso, { cerrada: true })[0].p, ladoCerco(alLargo(linea, paso, { cerrada: true })[0].p))) out[0] = [...act, ...out[0]]; else out.push(act); }
  return out;
}
// dónde va la calzada de ronda: no en el sudoeste ni en el oeste de los lotes 53 a 72 (calle 2), ni en el este de los
// lotes 28 a 103 (calle de cierre), ni frente al espacio de las plantas, ni en el bulevar
function tramosRonda(linea, paso) {
  return recorrer(linea, (p, e) => !(e === 4 || (e === 3 && p[1] < 262) || e === 12 || (e === 5 && p[0] > 672) || (p[0] > 776 && p[0] < 806 && p[1] > 270)), paso);
}
