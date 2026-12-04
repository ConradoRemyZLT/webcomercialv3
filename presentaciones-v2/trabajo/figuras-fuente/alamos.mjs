// Álamos de Añelo en estilo anatomy: el barrio armándose por etapas (Etapa 1, 2 y 3, club y próximas etapas),
// con un módulo de Etapa 3 en corte, ampliado 8 veces, para ver cómo está hecho.
// Implantación: «Plano general Álamos» (10/11/2026) e «Implantación alamos 09-26», puestos en escala con los lados
// acotados del lote (192,40 · 178,38 · 99,82 · 100,36 m). Casa de Etapa 1: plano municipal (Arquitectura 01-03 y 02-03)
// y «Vivienda 01/02 46 m²». Etapa 2: conforme a obra (Arquitectura 01 a 03) y replanteo de fundaciones EST0200. Etapa 3:
// plano municipal (plantas, vistas y cortes), replanteo del bloque tipo, «Corte y vista Alamos 3» y planilla de
// vinculaciones. Corregida el 17-18/11/2026 según la auditoría contra los planos (ver trabajo\auditorias).
// Quincho del club: plano «Fachada Quincho». Pasos y cantidades: cronograma de Etapa 1, Gantt de Etapa 2, cómputo
// definitivo, listado in situ y pliego de Etapa 3 (solo tareas y cantidades), memoria descriptiva, brochures y ficha.
// Sin precios, montos ni avances. Lo que no figura en esas fuentes va en DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, unit, desplazar, franjaX, camaraGirada, ordenarCajas } from "./comun.mjs";

export const ID = "alamos-de-anelo", TITULO = "Álamos de Añelo";
export const ACENTO = "#163B2D", ACENTO_CARAS = ["#8EA59E", "#5E7A72"];      // verdes del brochure (a confirmar con la marca)
export const ETIQUETA = "Álamos de Añelo: barrio de 165 viviendas para equipos de Vaca Muerta, armándose en sus tres etapas, con un módulo de Etapa 3 en corte.";
export const VISTA = { w: 1600, h: 720 };
// Vistas giradas de a 90°. En el modelo x crece del canal (sur) a la Ruta 17 (norte) e y del club (oeste) al fondo (este):
// así lo dicen las fachadas norte y sur del municipal de Etapa 3 y el plano general. La placa, la regla, el pedestal y el
// módulo en corte (una lámina) quedan fijos; el barrio, con el taller, gira en el lugar. En las vistas impares la placa pasa
// a 270 × 236 m y el pedestal se corre con su frente.
export const VISTAS = [
  { giro: 0, nombre: "Fondo y lado del canal" },
  { giro: 1, nombre: "Lado del canal y club" },
  { giro: 2, nombre: "Club y Ruta 17" },
  { giro: 3, nombre: "Ruta 17 y fondo" },
];
export const TRAZO = 0.8;

export const STEPS = [
  ["Predio sobre Ruta 17", "Lote de 2 hectáreas sobre la Ruta 17, km 158,15.", 2.4],
  ["Relleno y compactación", "Etapa 3: 80,3 m³ de terraplén y 21,9 m³ de relleno junto a las fundaciones.", 2.4],
  ["Calles internas", "Calles internas asfaltadas de 8, 10 y 12 m de ancho.", 2.6],
  ["Agua y salas de máquinas", "Agua por perforación; 3 salas de máquinas y 30 tanques de reserva.", 2.2],
  ["Planta de tratamiento", "Planta cloacal propia: dos líneas de 4 tanques de 2,0 a 2,3 m de diámetro.", 2.0],
  ["Etapa 1 · Vigas de fundación", "Vigas de 0,20 × 0,30 m de hormigón armado, con dados de 40 × 40 × 40 cm.", 2.6],
  ["Etapa 1 · Estructura en taller", "La estructura de cada tanda de casas se arma en el taller.", 2.4],
  ["Etapa 1 · Cerramientos en taller", "Panelería OSB en laterales, piso y techo.", 2.2],
  ["Etapa 1 · Terminaciones en taller", "Placas de yeso en paredes y cielorraso, y pintura.", 2.2],
  ["Etapa 1 · Montaje en Añelo", "Las casas llegan terminadas y se posicionan sobre las vigas.", 3.2],
  ["Etapa 1 · Patios y cocheras", "Patio de 2,98 m al fondo con parrillero; 60 cocheras descubiertas al frente.", 2.6],
  ["Etapa 1 terminada", "60 casas de 2 dormitorios y 46 m², en dos módulos con techo de chapa a un agua.", 2.2],
  ["Etapa 2 · Cocheras", "52 cocheras de 7,30 m de fondo; columna y puntal inclinado cada 3,00 m.", 2.4],
  ["Etapa 2 · Producción en taller", "9 bloques producidos en 3 tandas.", 2.4],
  ["Etapa 2 · Traslado y montaje", "54 departamentos y 6 escaleras; planta alta a 2,97 m y 7,15 m de alto.", 3.2],
  ["Etapa 2 terminada", "52 unidades de 2 dormitorios y 2 de 1 dormitorio.", 2.2],
  ["Etapa 3 · Pilotes", "123 pilotes de 0,30 m de diámetro y 4,50 m, armados con tubing de 2 7/8\".", 2.6],
  ["Etapa 3 · Cabezales", "109 cabezales: 80 simples de 0,40 × 0,60 × 0,50 m y 29 dobles; 60 m³ con los pilotes.", 2.4],
  ["Etapa 3 · Placas de anclaje", "Placas base de 300 × 280 y 200 × 240 × 19 mm con grout; columna inclinada bajo cada voladizo.", 2.0],
  ["Etapa 3 · Chasis metálico", "Marco de doble caño estructural de 80 × 80 × 3,2 mm.", 2.6],
  ["Etapa 3 · Piso del módulo", "Vigas reticuladas de piso bajo doble placa OSB de 15 y 11 mm.", 2.6],
  ["Etapa 3 · Aislación", "Celulosa: 70 mm en muros, 100 mm en techo y 140 mm en piso.", 2.4],
  ["Etapa 3 · Envolvente", "Siding OSB de 9,5 mm sobre barrera de viento y agua.", 2.6],
  ["Etapa 3 · Cubierta", "Chapa sinusoidal: 3 % y 12 % en las torres; 5 % en los cuerpos bajos.", 2.4],
  ["Etapa 3 · Interiores", "1.935,12 m² de piso vinílico en rollo y cielorraso de PVC.", 2.6],
  ["Etapa 3 · Aberturas", "Aluminio negro con DVH 3+4+3; 51 puertas de ingreso con vidrio 3+3.", 2.2],
  ["Etapa 3 · Climatización", "135 equipos de aire frío-calor de 3.000 W; módulos solo eléctricos.", 2.2],
  ["Etapa 3 · Transporte y montaje", "59 viajes de módulos desde la fábrica, montados con grúa de 80 toneladas.", 3.4],
  ["Etapa 3 · Escaleras y cocheras", "8 escaleras metálicas de dos tramos de 0,90 m y 15 cocheras cubiertas.", 2.4],
  ["Etapa 3 terminada", "7 bloques tipo y 1 esquina: 22 unidades de 1 dormitorio y 29 de 2.", 2.2],
  ["Álamos Club", "Club lindero de 5.000 m², en ejecución: 2 canchas de fútbol, 2 de paddle, pileta de 225 m² y quincho con parrilleros.", 3.2],
  ["Barrio en funcionamiento", "165 unidades entregadas. Próximas etapas: Álamos Hotel y Álamos Business Center.", 3.6],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio y calles", "Lote de 2 hectáreas; calles internas asfaltadas de 8, 10 y 12 m de ancho."],
  ["servicios", "Servicios", "Planta cloacal de dos líneas de 4 tanques, agua por perforación, 3 salas de máquinas y 30 tanques."],
  ["etapa1", "Etapa 1", "60 casas de 2 dormitorios en dos módulos, hechas en taller y montadas sobre vigas; patio con parrillero."],
  ["etapa2", "Etapa 2", "52 unidades de 2 dormitorios y 2 de 1, en 9 bloques; la planta alta, sobre columna y puntal, cubre las 52 cocheras."],
  ["fundaciones", "Etapa 3 · Fundaciones", "123 pilotes de 0,30 × 4,50 m y 109 cabezales; 60 m³ de hormigón."],
  ["estructura", "Etapa 3 · Estructura", "Marco de doble caño de 80 × 80 × 3,2 mm, piso de vigas reticuladas con doble OSB y columnas inclinadas bajo el voladizo."],
  ["fachada", "Etapa 3 · Envolvente", "7 torres de 3 niveles, 7 cuerpos bajos y 1 esquina; siding OSB de 9,5 mm y celulosa de 70 mm en muros."],
  ["cubierta", "Etapa 3 · Cubierta", "Chapa sinusoidal sobre celulosa de 100 mm: 3 % y 12 % en las torres, 5 % en los cuerpos bajos."],
  ["interior", "Etapa 3 · Interior", "Piso vinílico, cielorraso de PVC, aberturas de aluminio con DVH y aire frío-calor de 3.000 W."],
  ["club", "Álamos Club", "5.000 m²: 2 canchas de fútbol, 2 de paddle, pileta de 225 m², gimnasio, vestuarios y quincho con parrilleros."],
  ["proxima", "Próximas etapas", "Álamos Hotel, de 80 habitaciones, y Álamos Business Center."],
];
export const EXPLODE = { fundaciones: [0, 0, -8], estructura: [0, 0, 0], interior: [0, 0, 4], fachada: [0, 0, 11], cubierta: [0, 0, 22], club: [0, -14, 0], proxima: [14, 0, 0] };
const grupoDe = (step) => {
  if (step <= 2) return "terreno"; if (step <= 4) return "servicios"; if (step <= 11) return "etapa1"; if (step <= 15) return "etapa2";
  if (step <= 17) return "fundaciones"; if (step <= 20) return "estructura"; if (step <= 22) return "fachada"; if (step === 23) return "cubierta";
  if (step <= 26) return "interior"; if (step <= 29) return "estructura"; if (step === 30) return "club"; return "proxima";
};

export const TIRA = [2, 5, 10, 14, 17, 22, 27, 31];
export const CORTE = "Sobre el pedestal, en corte y ampliado 8 veces, un módulo de planta baja de Etapa 3 (cuerpo bajo con techo propio al 5 %): fundación, chasis, piso, aislación, envolvente e interior.";
export const FICHA = [
  ["Unidades entregadas", "165", "En tres etapas"],
  ["Etapa 1", "60", "2 dormitorios"],
  ["Etapa 2", "54", "52 de 2 dormitorios y 2 de 1"],
  ["Etapa 3", "51", "29 de 2 dormitorios y 22 de 1"],
  ["Certificación", "EDGE Advance", "Ahorro energético"],
  ["Club lindero", "5.000 m²", "En ejecución"],
];
export const FUENTES = [
  "Implantación de casas, bloques, calles, planta de tratamiento, tanques, club, hotel y business center: «2026-11-11_Masterplan Club alamos.pdf» (Plano general Álamos, 10/11/2026) e «Implantación alamos 09-26.pdf», en escala con los lados acotados del lote.",
  "Casa de Etapa 1 (lote de 6,00 × 12,00 m; dos módulos de 3,00 m de ancho: dormitorios y baños de 10,58 m desde el fondo y cocina-comedor de 4,80 m; patio de 2,98 m al fondo y frente libre de 4,22 y 1,42 m; piso a +0,20; techo de chapa a un agua de +3,30 en el fondo a +2,96 en el frente, y de +3,19 a +3,01 en la cocina; vigas de fundación de 0,20 × 0,30 m): plano municipal «FIDEICOMISO 369 AÑELO Arquitectura 01-03 y 02-03» (silueta, planta, planta de techos y corte A-A) y «ALAMOS 1_PLANTA.pdf» (Vivienda 01/02, 46 m²).",
  "Quincho del club (planta de 11,0 × 23,7 m, muros de bloque, cubierta metálica reticulada a +2,60 m, isla de parrilleros): «Fachada Quincho.pdf».",
  "Etapa 2 (conforme a obra, «ARQUITECTURA 01, 02 y 03 CONFORME A OBRA»): planta baja de 10,00 × 81,16 m con cocheras de 7,30 m de fondo a cada lado; planta alta de dos tiras de 9,88 m con pasarela central de 2,20 m, balcones de 1,20 m y cruce de 2,82 m; planta alta a 2,97 m sobre una columna y un puntal inclinado por lado (corte B-B y vista lateral); faldones de 11,30 m que suben hacia la pasarela; altura máxima de 7,15 m (rótulo).",
  "Etapa 2: pórticos cada 3,00 m sobre las 28 bases transversales de «CITITEK EST0200 Replanteo vigas de fundación R4»; escaleras de 1,33 y 1,36 m de ancho: «CT 174 Escalera Central» y «Escalera Lateral».",
  "Etapa 3 (plano municipal «ED_CT-LA3 Plantas» y «Vistas y cortes», lote 1, manzana 9a): 22 módulos en planta baja; 7 bloques tipo (torre de 2 módulos de 3 niveles y un módulo de planta baja con techo propio al 5 % y la escalera delante) y 1 bloque esquina, con un solo módulo en el piso 1, en el extremo opuesto al club (plano general); niveles +2,90 y +5,80; 9,15 m de alto; pisos altos de 13,52 m de fondo sobre una planta baja de 7,92 m; cubierta de las torres al 12 % en la faja del fondo y al 3 % en el faldón largo.",
  "Etapa 3: ejes cada 3,30 m y filas de apoyo A–B 2,72 m, B–C 5,02 m, C–C1 1,36 m y C1–D 2,36 m: «CT209-SITIO Replanteo BLOQUE TIPO». Columna inclinada bajo el voladizo: planta baja municipal, corte de «Corte y vista Alamos 3.pdf» y planilla «CT 209 VINCULACIONES REV04» (cabezal, cartela y fijación de columna inclinada). Escaleras de dos tramos de 0,90 m: pliego CT 209.",
  "Planta de tratamiento: «LAY OUT-Ampliación de PTEC ALAMOS» (dos líneas de 4 tanques de 2,0 a 2,3 m de diámetro) y «P23123-1 Memoria descriptiva PTEC ALAMOS» (conforme a obra). Salas y tanques: plano general (1 sala con 5 tanques en una manzana de Etapa 1, 2 salas con 10 en la otra y 15 tanques en la tira del canal).",
  "Lote, unidades por etapa, club y próximas etapas: brochure general (p. 7, 35 y 37) y ficha publicada en la web.",
  "Etapa 1: «CRONOGRAMA GENERAL ALAMOS_ETAPA_01.pdf» (tareas de taller y de obra) y memoria descriptiva.",
  "Etapa 2: «GANTT ALAMOS ANELO.xlsx» (9 bloques, 54 departamentos) y memoria descriptiva.",
  "Etapa 3: «Listado de tareas y materiales In situ Alamos 3.xlsx» (123 pilotes, 109 cabezales, placas, terraplén y relleno), «Computo_Definitivo_Alamos_3.xlsx» y pliego CT 209 (solo tareas y cantidades).",
];
export const DEDUCIDAS = [
  "Escala de la implantación: 12,42 px por metro sobre el plano general, comprobada con los lados de 192,40, 178,38, 99,82 y 100,36 m; las posiciones se midieron sobre ese plano.",
  "El club se dibuja alineado a los ejes del barrio; en el plano está girado unos 4°.",
  "Superficie del lote: el polígono dibujado (lados acotados del plano general) da unos 18.190 m²; la ficha publica 2 hectáreas, del brochure. Se deja el dato publicado.",
  "Manzanas de Etapa 1 según el plano general de 2026 (12 filas de pares y 2 casas giradas en la punta del club); el municipal de 2023 muestra 13 filas sin casas giradas.",
  "Techo de Etapa 1: las cotas de la planta de techos (+3,30 a +2,96 en 10,58 m) dan 3,2 % de pendiente; el rótulo del mismo plano dice 12 %. Se dibuja con las cotas. Las casas giradas se dibujan con el mismo techo.",
  "Etapa 2: el faldón se dibuja a 5,9 m en el borde exterior (medido en el corte B-B, 1:50) y sube hasta 7,15 m (altura máxima del rótulo) junto a la pasarela; la planta baja, de 2,83 m entre el contrapiso y la planta alta.",
  "Etapa 2: columna a 1,98 m del borde exterior de la planta alta, medida en el corte B-B; el puntal sale de su base y llega a ese borde.",
  "Escaleras de Etapa 2: 2 a mitad de la barra y 4 en las puntas, según el plano general; el ancho es leído y la forma de los tramos, ilustrativa.",
  "Etapa 3: 22 módulos de 3,30 m entre ejes (72,6 m), con el extremo del bloque esquina donde el plano general termina la tira; la primera escalera queda fuera de la planta baja, del lado del club, como en la planta municipal.",
  "Etapa 3: bajo cada eje de los voladizos (23 ejes) se dibuja una columna inclinada que nace en la fila D, a 3,62 m de la planta baja, y llega al piso 1 a 1,60 m de ella: es el trazo que la planta baja municipal dibuja bajo cada eje y la diagonal del corte de «Corte y vista Alamos 3.pdf» (1:100). El cómputo lista 17 cabezales de columna inclinada simples y 8 dobles. El corte muestra además un elemento vertical a unos 3,7 m que puede ser columna o poste de escalera: no se dibuja.",
  "Etapa 3: descansos de escalera a +1,45 y +4,35 m delante y a +2,90 y +5,80 m junto a los módulos, medidos en la vista de «Corte y vista Alamos 3.pdf».",
  "Etapa 3: el techo de los cuerpos bajos cae hacia el frente, como en «Cartelas PBT M1 inclinado» (taller, 27/10/2025); la planta de techos municipal marca la flecha hacia el fondo. Alto del cuerpo bajo: 2,75 m en el frente y 3,15 m en el fondo (5 % en 7,92 m).",
  "Pilotes dibujados: 92 (filas A, B y C en los 23 ejes y fila D bajo los voladizos), todos con cabezal simple. El listado da 123 pilotes y 109 cabezales (80 simples, 15 dobles de 1,10 m y 14 de 1,30 m), sin plano de ubicación de cada tipo a la vista.",
  "Módulo en corte: 7,92 × 3,12 m interior (anexo de unidades); 3,30 m entre ejes (replanteo). El orden interior sigue la planta municipal: dormitorio al fondo, baño al medio y comedor hacia el ingreso. La celulosa se deja a la vista; el pliego indica Plakimbre de 12 mm y placa de yeso RH en baños.",
  "Planta de tratamiento: las dos líneas de 4 tanques se dibujan dentro de la huella del plano general (9,5 × 12,2 m); el lay out mide 9,85 × 17,6 m con el tanque de cloro, el de lodos y la cámara de efluentes, que no se dibujan. Altura de los tanques: 2,2 m (sin dato).",
  "Tanques de reserva: posiciones medidas sobre el plano general (diámetro de 1,7 m los grandes y 1,05 m los chicos); altura de 2,3 m (sin dato). En la segunda manzana de Etapa 1 la punta opuesta al club la ocupan 2 salas de máquinas; la pérgola con mesas queda solo en la primera.",
  "Altura del edificio de restaurante y de la tira de recepción y oficinas del club: 3,2 m, igual a la del quincho.",
  "Huella del hotel y del business center: la del plano general; cantidad de pisos sin dato (se dibujan solo en planta).",
  "Vistas giradas, orientación: en el modelo x va del canal (sur) a la Ruta 17 (norte) e y del club (oeste) al fondo (este). Sale de las fachadas del municipal de Etapa 3 (la sur es la de las escaleras; el bloque esquina queda al este) y del plano general.",
  "Vistas giradas: la placa, la regla, el pedestal con su rótulo y el módulo en corte no giran; el barrio gira en el lugar con el taller, que está pegado a su lado este (el rótulo TALLER se escribe en ejes de la placa). En las vistas 2 y 4 la placa pasa a 270 × 236 m, el pedestal se corre 38 m hacia el frente con ella y el dibujo sale al 90 %. En las giradas la Ruta 17 se dibuja recortada al largo del lote.",
  "Vistas giradas: las caras que la vista original ya mostraba (sur y este) se dibujan igual que allí en todas las vistas. Lo nuevo sale de los planos; donde un plano y la vista original no coinciden, se dejó lo de la vista original y se anota acá: el frente del dormitorio de Etapa 1 lleva ventana (en la planta municipal las ventanas de los dormitorios van en el lateral), los testeros este de Etapa 2 llevan ventanas de 1,50 m (la vista lateral del conforme a obra las dibuja de 0,57 m y la planta, ciegos), el lateral este de las torres de Etapa 3 no tiene la V2 ni el ventiluz del corte B-B, y el bloque esquina tiene ventanas al este (la fachada este del municipal es ciega).",
  "Vistas giradas, Etapa 1 (planta y corte A-A municipales): ventanas V2 de 0,60 × 1,50 sobre antepecho de 0,57 en el lateral oeste del dormitorio, a 2,17 m del fondo (sobre el patio) y a 7,85 m (delante de la cocina); puerta y ventana de la cocina al patio en todas las casas, como las de las casas del canal en la vista original; frente del dormitorio ciego, con dos juntas de placa. Casas giradas de las puntas: la ventana de la punta exterior se repite espejada en la casa del lado norte, y la espalda (oeste), sin dato, lleva el despiece de la placa cada 1,20 m.",
  "Vistas giradas, Etapa 2 («ARQUITECTURA 03 CONFORME A OBRA»): fachada norte con una V1 de 0,80 × 1,50 (dintel a 2,35) por módulo en planta baja, sin puertas, y PV1 de 0,80 × 2,35 con V1 en la planta alta, en la posición de la vista norte; testeros oeste con las ventanas de la vista lateral (tres de 0,57 × 1,32 por tira y tres de 0,60 × 1,30 en la planta baja), aunque la planta del mismo legajo los dibuja ciegos. Las caras del cruce, que la planta conforme a obra no tiene, llevan las mismas ventanas de testero.",
  "Vistas giradas, Etapa 3 (municipal «Vistas y cortes»): fachada norte con una V3 de 0,95 m centrada por módulo y por nivel, también en planta baja y en los cuerpos bajos; lateral oeste de cada módulo que da a una escalera con la V2 de 1,10 m, el ventiluz del baño (0,47 × 1,20) y la puerta P1 de 0,80 del corte B-B, con siding horizontal; planta baja del extremo oeste ciega, con siding.",
  "Vistas giradas, club y servicios: sin aberturas ubicables en los planos («Fachada Quincho» trae una sola fachada sin orientación): las caras nuevas del quincho llevan las hiladas del muro de bloque y las de los demás edificios, el despiece del cerramiento cada 3 m. La puerta de las salas de máquinas va solo en la cara sur, donde la puso la vista original.",
  "Vistas giradas, vehículos: se pintan siempre encima. En las vistas 2 y 3, que miran desde el club, los recorridos de la calle del fondo pasan a la calle del lado del club (y = 60,2), libre en esos pasos porque el club se arma después, y las máquinas se dibujan espejadas: ruedas y ventanas del lado que se ve y la pluma de la grúa hacia la Etapa 3. En las vistas 1 y 4 van por la calle del fondo, como en la original.",
  "Vistas giradas: el orden de pintado sale de la caja de cada pieza, sin claves a mano; por eso las casas, la planta baja y la planta alta de Etapa 2 y los balcones se parten en módulos de 3 m. La línea punteada al pedestal parte del punto de la franja este de la Etapa 3 más cercano en pantalla. En la vista explotada, el club y las próximas etapas se separan en ejes del predio, como en la original.",
];
export const SIN_DATO = [
  "Volumen de relleno y compactación de Etapas 1 y 2.",
  "Cantidades de obra de Etapa 1 y de Etapa 2, salvo las vigas y bases leídas en los planos.",
  "Perfiles de las columnas y puntales de Etapa 2 y de las columnas de Etapa 3 (se dibujan de 0,10 a 0,12 m).",
  "Altura de los muros de división de patios de Etapa 1 (se dibujan de 2,0 m).",
  "Ubicación de la sala de máquinas de Etapa 3 (platea de 40 m² con 8 placas, listado in situ) y de la sala de bombeo de Etapa 2: no figuran en el plano general; no se dibujan.",
  "Cobertizo de la planta de tratamiento (pliego GDS): sin ubicación en el plano general; no se dibuja.",
  "Alturas de los edificios del club, salvo el quincho.",
  "Años de inicio y fin de cada etapa (los rótulos dan fechas de planos, no de obra).",
];

export const L = 200;
const YB = 57;                                                       // el borde club–barrio queda en y ≈ 57
const xr = (y) => 156.3 + 0.2365 * y;                                // línea del lote y del club sobre la Ruta 17
const xb = (y) => 170.5 + ((y - 58.2) * 22.5) / 97.3, xe = (y) => 156.2 + ((y - 0.1) * 13.4) / 55.5;   // bordes exactos del lote y del club
const xc = (y) => -7.9 + (y - 56.8) * 0.08;                           // línea del lote sobre el canal
const LOTE = [[-7.9, 56.8], [170.5, 58.2], [193.0, 155.5], [0, 155.5]];
const CLUB = [[57.2, 7.6], [156.2, 0.1], [169.6, 55.6], [60.75, 54.7]];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const H = 2.8;                                                        // altura por nivel (deducida)

export function build({ width = 1600, height = 720, azimuth = 118, elevation = 36, pad = 20, giro = 0 } = {}) {
  // Dos cámaras: P0 para el soporte (placa, regla, pedestal, rótulos y módulo en corte, fijos en pantalla) y P, la misma
  // girada GQ × 90° sobre el centro del barrio, para el predio. Con giro 0 son la misma y el dibujo es el revisado.
  // En las vistas impares el barrio (224 × 183 m con la ruta y el taller) queda con su lado largo en profundidad: la placa
  // pasa a 236 m de fondo y el pedestal se corre 38 m hacia el frente, con ella.
  const GQ = ((giro % 4) + 4) % 4, par = GQ % 2 === 0;
  const LOT = par ? { x: -18, y: -8, w: 270, d: 198, r: 3 } : { x: -18, y: -8, w: 270, d: 236, r: 3 };
  const CS = [95.45, 87.5], CT = par ? CS : [88, 106], DY = par ? 0 : 38;     // centro del barrio en el predio y sobre el soporte
  const aSoporte = ([x, y, z = 0]) => { const dx = x - CS[0], dy = y - CS[1], [u, v] = [[dx, dy], [dy, -dx], [-dx, -dy], [-dy, dx]][GQ]; return [CT[0] + u, CT[1] + v, z]; };
  const P0 = GQ === 0 ? k.fitProjection([...k.boxCorners(LOT, -3, 0), [0, 60, 12], [140, 70, 12], [245, 96, 34], [245, 156, 34]], width, height, { pad, azimuth, elevation })
    : k.fitProjection([...k.boxCorners(LOT, -3, 0), ...[[-15, -4, 12], [206, -4, 12], [-15, 179, 12], [206, 179, 12]].map(aSoporte), [245, 96 + DY, 34], [245, 156 + DY, 34]], width, height, { pad, azimuth, elevation });
  const P = camaraGirada(P0, GQ, CS, CT);
  const TS = herramientas(P0), T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, sheet, lines, poli, cyl, hcyl, cono, plano, grupo } = T;
  const LAYER = { ground: -9e6, bed: -8e6, pad: -7e6, marks: -6e6, mid: 0, top: 8e6 };
  // put ya anota la capa y la caja envolvente de cada pieza (comun.mjs): en las vistas giradas, todo lo de la capa "mid"
  // se ordena con sus cajas [x0, x1, y0, y1, z0, z1] (ordenarCajas, también en comun.mjs). En la vista original la caja
  // no se usa y el dibujo queda tal cual.
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  // ---- lo que depende de la cámara ----
  const VV = G.viewOf(P);
  const ve = { S: VV[0] < 0, N: VV[0] > 0, O: VV[1] < 0, E: VV[1] > 0 };   // caras que dan a la cámara: sur (−x, canal), norte (+x, ruta), oeste (−y, club), este (+y, fondo)
  // partes de un conjunto armado en un solo put: [[punto de referencia], svg]. En la vista original quedan en el orden dado;
  // en las giradas se ordenan de atrás hacia adelante
  const porProf = (items) => (GQ === 0 ? items : [...items].sort((a, b) => depth(a[0]) - depth(b[0]))).map((it) => it[1]).join("");
  const si = (c, svg) => (c ? svg : "");
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "none" };
  // volumen de techo inclinado: planta [x0,x1]×[y0,y1], piso z0; techo de zA a zB (cunaX: zA en x0 y zB en x1; cunaY: en y0 y en y1)
  const cunaX = (x0, x1, y0, y1, z0, zA, zB, st) => Sd(G.prismOf(G.frameOf([0, y0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), [[z0, x0], [zA, x0], [zB, x1], [z0, x1]], 0, y1 - y0, P), st);
  const cunaY = (x0, x1, y0, y1, z0, zA, zB, st) => Sd(G.prismOf(G.frameOf([x0, 0, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]), [[z0, -y0], [zA, -y0], [zB, -y1], [z0, -y1]], 0, x1 - x0, P), st);
  // rayado de un polígono convexo con líneas paralelas a x
  const rayas = (poly, paso, z) => { const ys = poly.map((p) => p[1]), out = [];
    for (let y = Math.min(...ys) + paso / 2; y < Math.max(...ys); y += paso) { const xs = [];
      for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; if ((a[1] - y) * (b[1] - y) < 0) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); }
      if (xs.length >= 2 && Math.max(...xs) - Math.min(...xs) > 1.5) out.push([[Math.min(...xs) + 0.4, y, z], [Math.max(...xs) - 0.4, y, z]]); }
    return out; };

  // ---- base: placa con regla cada 5 m; Ruta 17 sobre el lado oblicuo ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -4.4, 2.4, P0)}"/>`);
  for (const [x, y] of k.corners(LOT, 6).sort((a, b) => TS.depth([a[0], a[1], 0]) - TS.depth([b[0], b[1], 0]))) base.push(TS.Sd(k.cylinder(x, y, 3.2, -4.4, 1.4, P0, 24), { tone: "lo" }));
  base.push(TS.Sd(k.slabOf(LOT, -3, 3, P0, 8, 0.5), { tone: "mid" }), TS.Ln(k.planOutline(k.insetPlan(LOT, 2.6), 0, P0, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 6.2, t = k.topTicks(-12, 244, 5, 4, yr, 0.1, [1.1, 2.4], P0);
    base.push(TS.Sd(k.slabOf({ x: -14, y: yr, w: 262, d: 4, r: 0.4 }, 0, 0.1, P0, 2), { tone: "lo", crease: "none" }), TS.Ln(t.minor, { tone: "lo" }), TS.Ln(t.major, { tone: "mid" }));
    base.push(TS.D_(k.corners(LOT, 2).map(([x, y]) => TS.at([x, y, 0])), { size: 0.8 })); }
  // Ruta 17 (en las vistas giradas, recortada al largo del lote para que el barrio girado entre en la placa)
  { const [r0, r1, l0, l1] = GQ === 0 ? [-6.5, 180, -5.4, 179] : [-4, 162, -4, 162];
    base.push(plano([[xr(r0) + 3, r0], [xr(r0) + 11, r0], [xr(r1) + 11, r1], [xr(r1) + 3, r1]], 0.03, GQ === 0 ? { clase: "g3" } : { clase: "g3", borde: "faint" }), lines([[[xr(l0) + 7, l0, 0.06], [xr(l1) + 7, l1, 0.06]]], { tone: "faint", dashed: true })); }
  base.push(plano(LOTE, 0.04, { tono: 2, borde: "mid" }), plano(CLUB, 0.04, { tono: 2, borde: "lo" }));
  // taller (las unidades se fabrican en taller y viajan terminadas): gira con el barrio; el rótulo se escribe en ejes del
  // soporte, sobre la esquina del taller que queda adelante a la izquierda, para que se lea derecho en las cuatro vistas
  const TX = 4, TY = 161, TW = 66, TD = 18;
  { let esq = [TX + 1.6, TY + TD - 1.2];
    if (GQ !== 0) { const cs = [[TX, TY], [TX + TW, TY], [TX, TY + TD], [TX + TW, TY + TD]].map((p) => aSoporte(p)); esq = [Math.min(...cs.map((p) => p[0])) + 1.6, Math.max(...cs.map((p) => p[1])) - 1.2]; }
    base.push(box(TX, TY, TW, TD, 0, 0.25, { tone: "lo" }) + k.faceTextSvg(k.topMatrix(esq, 0.27, P0, "x"), "TALLER", { size: 1.7, tone: "lo" })); }
  // pedestal del módulo en corte (soporte: no gira)
  const s = 8, LMOD = 7.92, WMOD = 3.12, ox = 218, oy = 92 + DY, zb = 0.6;      // módulo de 1 dormitorio, ampliado 8 veces
  base.push(TS.box(ox - 2.5, oy - 2.5, WMOD * s + 5, LMOD * s + 10, 0, zb, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([ox - 1.6, oy + LMOD * s + 3.3], zb + 0.02, P0, "x"), "MÓDULO DE ETAPA 3 EN CORTE", { size: 1.35, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([ox - 1.6, oy + LMOD * s + 5.6], zb + 0.02, P0, "x"), "AMPLIADO 8 VECES", { size: 1.2, tone: "lo" }));

  // ---- 0 Predio: estacas y línea del lote ----
  {
    const st = S["Predio sobre Ruta 17"], fuera = START[S["Calles internas"]] + 1;
    [...LOTE, ...CLUB].forEach(([x, y]) => put("mid", st, box(x - 0.3, y - 0.3, 0.6, 0.6, 0, 1.8, { tone: "hi" }), { x, key: kd(x, y), t1: fuera, bb: [x - 0.3, x + 0.3, y - 0.3, y + 0.3, 0, 1.8] }));
    put("marks", st, poli(LOTE, 0.2, { tone: "lo", dashed: true }, true), { x: 0, t1: fuera, frac: 0.1 });
  }
  // ---- 1 Relleno y compactación ----
  {
    const st = S["Relleno y compactación"];
    for (let i = 0; i < 11; i++) { const p = franjaX(LOTE, -10 + i * 19, 9 + i * 19); if (p.length < 3) continue;
      put("ground", st, plano(p, 0.1, { tono: 1 }), { x: i * 19, key: i });
      put("ground", st, lines(rayas(p, 3, 0.12), { tone: "faint" }), { x: i * 19, key: i + 0.5, t1: tAt(S["Calles internas"], i * 19) + 0.4 }); }
  }
  // ---- 2 Calles internas: asfalto en todo el vial (las manzanas van encima) ----
  const CANAL = [[-7.3, 57.6], [10.4, 57.6], [10.4, 148], [-0.4, 148]], M1 = rect(19.5, 63.3, 48.5, 150), M2 = rect(55.1, 63.3, 84.1, 150), ME2 = rect(90.7, 63.3, 119.7, 150);
  const M4 = [[126.4, 63.3], [162.4, 63.3], [181.7, 150], [126.4, 150]];
  {
    const st = S["Calles internas"], dentro = desplazar(LOTE, -0.8);
    for (let i = 0; i < 11; i++) { const p = franjaX(dentro, -10 + i * 19, 9 + i * 19); if (p.length < 3) continue;
      put("bed", st, plano(p, 0.16, { clase: "g4" }), { x: i * 19, key: i }); }
    put("marks", st, lines([15.5, 51.8, 87.4, 123].map((x) => [[x, 60.7, 0.2], [x, 152.8, 0.2]]).concat([152.8, 60.7].map((y) => [[xc(y), y, 0.2], [xb(y), y, 0.2]])), { tone: "faint" }), { x: 100, key: 5 });
    // cocheras sobre el frente de la Ruta 17
    put("marks", st, lines(Array.from({ length: 34 }, (_, j) => { const y = 66 + j * 2.6; return [[xb(y) - 5.2, y, 0.2], [xb(y), y, 0.2]]; }).concat([[[xb(66) - 5.2, 66, 0.2], [xb(151.8) - 5.2, 151.8, 0.2]]]), { tone: "faint" }), { x: 170, key: 6 });
  }
  // ---- 3–4 Servicios: perforación, tanques, 3 salas de máquinas y planta de tratamiento (en la tira del canal) ----
  const tanque = (x, y, r = 1.0, h = 2.3) => cyl(x, y, r, 0.3, h, { tone: "hi", crease: "lo" }, 18) + cyl(x, y, r + 0.05, 0.3 + h, 0.12, { tone: "mid" }, 18);
  {
    const st = S["Agua y salas de máquinas"];
    put("pad", st, plano(CANAL, 0.22, { tono: 3, borde: "lo" }), { x: 0, key: 0 });
    // salas de máquinas del plano general: 1 en la primera manzana de Etapa 1 y 2 en la segunda, cada una con 5 tanques
    // la puerta de la sala va en la cara −x (la única que dibujaba la vista original; el plano general no la ubica): en las
    // vistas que no ven esa cara no se dibuja
    const sala = (x, y, w, d, i) => put("mid", st, box(x, y, w, d, 0.26, 2.6, { tone: "mid", className: "dk", crease: "lo" }) + si(GQ === 0 || ve.S, box(x - 0.06, y + 0.6, 0.06, 1.0, 0.3, 2.0, { tone: "lo", crease: "none" })), { x, key: kd(x + w / 2, y + d / 2, 1.3), t0: tAt(st, x) + i * 0.2, bb: [x - 0.06, x + w, y, y + d, 0.26, 2.86] });
    sala(31.4, 143.3, 2.4, 3.8, 0); sala(67.0, 143.3, 2.4, 3.8, 1); sala(77.6, 143.3, 2.4, 3.8, 2);
    // tira del canal: recinto con 5 tanques en fila y 10 tanques en dos columnas (posiciones del plano general)
    put("pad", st, plano(rect(0.3, 127.6, 10.0, 131.9), 0.27, { clase: "g1", borde: "lo" }), { x: 4, key: 1 });
    const tq = [[0.9, 128.8, 0.53], [2.6, 128.8], [4.75, 128.8], [6.9, 128.8], [9.15, 128.8], [2.2, 133.3, 0.53], [6.3, 133.8, 0.53]];
    for (let j = 0; j < 4; j++) tq.push([2.2, 135.0 + j * 2.17], [6.35, 135.6 + j * 2.17]);
    for (const mx of [0, 35.6, 46.2]) for (const [dx, dy] of [[0, 0], [2.2, 0], [4.4, 0], [1.1, 1.9], [3.3, 1.9]]) tq.push([25.6 + mx + dx, 144.2 + dy]);
    tq.sort((a, b) => kd(a[0], a[1]) - kd(b[0], b[1])).forEach(([x, y, r = 0.82], i) => put("mid", st, tanque(x, y, r), { x, key: kd(x, y, 1.2), t0: tAt(st, x) + 0.5 + (i % 6) * 0.08, bb: [x - r - 0.05, x + r + 0.05, y - r - 0.05, y + r + 0.05, 0.3, 2.72] }));
    put("mid", st, box(3.5, 144.6, 2.2, 1.8, 0.22, 0.12, { tone: "lo", crease: "none" }) + lines([[[4.6, 145.2, 4.6], [4.6, 145.2, 5.2]], [[3.5, 144.6, 0.34], [4.6, 145.2, 4.6]], [[5.7, 144.6, 0.34], [4.6, 145.2, 4.6]], [[4.6, 146.4, 0.34], [4.6, 145.2, 4.6]]], { tone: "mid" }) + D_([at([4.6, 145.2, 5.3])], { size: 0.7, tone: "hi" }), { x: 4, key: kd(4.6, 145.2, 2.5), t0: tAt(st, 4) + 0.9, bb: [3.5, 5.7, 144.6, 146.4, 0.22, 5.4] });
    // planta de tratamiento (lay out de la ampliación): dos líneas de 4 tanques, de 2,3 m la línea original y de 2,3 y 2,0 m la ampliación
    const sp = S["Planta de tratamiento"], [x, y] = [0.3, 112];
    put("pad", sp, box(x, y, 9.5, 12.2, 0.22, 0.2, { tone: "lo" }) + lines([[[x + 0.3, y + 0.3, 0.42], [x + 9.2, y + 0.3, 0.42]], [[x + 0.3, y + 11.9, 0.42], [x + 9.2, y + 11.9, 0.42]]], { tone: "faint" }), { x, key: 3 });
    const cubas = [];
    for (let j = 0; j < 4; j++) cubas.push([x + 1.77, y + 1.6 + j * 2.8, 1.15], [x + 8.0, y + 1.6 + j * 2.8, j < 2 ? 1.15 : 1.0]);
    cubas.sort((a, b) => kd(a[0], a[1]) - kd(b[0], b[1])).forEach(([cx, cy, r], i) => put("mid", sp, cyl(cx, cy, r, 0.42, 2.2, { tone: "hi", crease: "lo" }, 22) + cyl(cx, cy, r * 0.35, 2.62, 0.12, { tone: "mid" }, 12), { x, key: kd(cx, cy, 1.1), t0: tAt(sp) + 0.3 + i * 0.12, bb: [cx - r, cx + r, cy - r, cy + r, 0.42, 2.74] }));
    put("mid", sp, box(x + 4.6, y + 4.8, 0.5, 0.4, 0.42, 1.4, { tone: "mid", className: "g3", crease: "lo" }), { x, key: kd(x + 4.85, y + 5, 0.7), t0: tAt(sp) + 1.2, bb: [x + 4.6, x + 5.1, y + 4.8, y + 5.2, 0.42, 1.82] });
  }
  // ---- Etapa 1: 60 casas de 46 m² (26 + 26 en las dos manzanas y 8 sobre el canal) ----
  // cada casa ocupa un lote de 6,00 × 12,00 m (plano municipal): un módulo de dormitorios y baños de 3,00 × 10,58 m desde la
  // medianera del fondo y, al lado, la cocina-comedor de 3,00 × 4,80 m, con el patio de 2,98 m atrás y la cochera de 4,22 m adelante.
  const casas = [];
  for (const mc of [34.0, 69.6]) for (let j = 0; j < 12; j++) for (const cara of [-1, 1]) casas.push({ mc, y: 70.7 + j * 6, cara });
  for (let j = 0; j < 8; j++) casas.push({ mc: -1.4, y: 57.7 + j * 6.04, cara: 1, canal: true });
  // volumen de una casa: (a, b) = distancia a la medianera
  const tramo = (c, a, b) => (c.cara > 0 ? [c.mc + a, c.mc + b] : [c.mc - b, c.mc - a]);
  // techo de chapa a un agua, del fondo al frente: +3,30 a +2,96 en los dormitorios y +3,19 a +3,01 en la cocina (piso a +0,20)
  const E1 = { dorm: [0.06, 10.58, 3.0, 5.97, 3.10, 2.76], coc: [2.98, 7.78, 0.03, 2.97, 2.99, 2.81] };
  const piezaCasa = (c, [a, b, ya, yb, hf, hr]) => { const [x0, x1] = tramo(c, a, b); return { x0, x1, ya: c.y + ya, yb: c.y + yb, hf, hr }; };
  // un módulo de la casa (volumen a un agua, chapa y ondas)
  function moduloCasa(c, z, p, tono = "hi") {
    const st = { tone: tono, crease: "lo" }, ch = { tone: "mid", crease: "none" };
    const [zA, zB] = c.cara > 0 ? [p.hf, p.hr] : [p.hr, p.hf], L = p.x1 - p.x0, s = (zB - zA) / L;   // altura en x0 y en x1
    let o = cunaX(p.x0, p.x1, p.ya, p.yb, z, z + zA - 0.08, z + zB - 0.08, st);
    // chapa con 0,10 m de vuelo al frente y ondas a lo largo de la pendiente
    const v0 = c.cara > 0 ? 0 : 0.1, v1 = c.cara > 0 ? 0.1 : 0, xa = p.x0 - v0, xb = p.x1 + v1, za = z + zA - s * v0, zb = z + zB + s * v1;
    o += sheet([xa, p.ya - 0.05, za - 0.08], [xb - xa, 0, zb - za], [0, p.yb - p.ya + 0.1, 0], 0.08, ch);
    o += lines([0.75, 1.5, 2.25].map((dy) => [[xa + 0.05, p.ya + dy, za + 0.01 + s * 0.05], [xb - 0.05, p.ya + dy, zb + 0.01 - s * 0.05]]), { tone: "faint" });
    return o;
  }
  function cuerpoCasa(c, z, tono = "hi") {
    return [E1.dorm, E1.coc].map((e) => piezaCasa(c, e)).sort((p, q) => kd((p.x0 + p.x1) / 2, (p.ya + p.yb) / 2) - kd((q.x0 + q.x1) / 2, (q.ya + q.yb) / 2)).map((p) => moduloCasa(c, z, p, tono)).join("");
  }
  // abertura (caja de 6 cm) sobre una cara x = X que mira hacia +x (mas) o hacia −x
  const abX = (X, mas, y0, w, z, h, st) => box(mas ? X : X - 0.06, y0, 0.06, w, z, h, st);
  const verX = (mas) => (mas ? ve.N : ve.S);
  // Casa de Etapa 1 en las vistas giradas: dormitorios y cocina-comedor por separado, cada uno con su caja, y en cada cara que
  // da a la cámara las aberturas de la planta y el corte A-A municipales (Arquitectura 02-03): la cocina, puerta de 0,80 y
  // ventana al frente y al patio; los dormitorios, ventana V2 de 0,60 × 1,50 sobre antepecho de 0,57 en el lateral que da a la
  // propia cocina, una sobre el patio (a 2,17 m del fondo) y otra delante de la cocina (a 7,85 m). Frente y fondo de los
  // dormitorios, ciegos (placa cementicia). Las caras que la vista original ya mostraba quedan como allí.
  function casaVistas(c, z0, paso, tx, t0 = null) {
    const mas = c.cara > 0, fr = (a) => (mas ? c.mc + a : c.mc - a), yd = c.y + 3;
    const pd = piezaCasa(c, E1.dorm), pc = piezaCasa(c, E1.coc);
    let od = moduloCasa(c, z0, pd);
    if (verX(mas)) od += mas ? lines([0.9, 2.1].map((dy) => [[fr(10.58), yd + dy, z0 + 0.05], [fr(10.58), yd + dy, z0 + 2.64]]), { tone: "faint" }) : abX(fr(10.58), false, yd + 1.2, 0.6, z0 + 0.57, 1.5, vid);
    if (c.canal && verX(!mas)) od += abX(fr(0.06), false, yd + 1.2, 0.6, z0 + 0.57, 1.5, vid);
    if (ve.O) od += [2.17, 7.85].map((a) => box(Math.min(fr(a), fr(a + 0.6)), yd - 0.06, 0.6, 0.06, z0 + 0.57, 1.5, vid)).join("");
    put("mid", paso, od, { x: tx, t0, bb: [Math.min(pd.x0, pd.x1) - (mas ? 0.06 : 0.16), Math.max(pd.x0, pd.x1) + (mas ? 0.16 : 0.06), c.y + 2.94, c.y + 5.97, z0, z0 + 3.4] });
    let oc = moduloCasa(c, z0, pc);
    if (verX(mas)) oc += abX(fr(7.78), mas, c.y + 0.4, 0.8, z0, 2.05, osc) + abX(fr(7.78), mas, c.y + 1.7, 0.8, z0 + 0.57, 1.5, vid);
    if (verX(!mas)) oc += abX(fr(2.98), !mas, c.y + 0.4, 0.8, z0, 2.05, osc) + abX(fr(2.98), !mas, c.y + 1.7, 0.8, z0 + 0.57, 1.5, vid);
    put("mid", paso, oc, { x: tx, t0, bb: [Math.min(pc.x0, pc.x1) - 0.16, Math.max(pc.x0, pc.x1) + 0.16, c.y + 0.03, c.y + 2.94, z0, z0 + 3.4] });
  }
  {
    const sv = S["Etapa 1 · Vigas de fundación"], sm = S["Etapa 1 · Montaje en Añelo"], sp = S["Etapa 1 · Patios y cocheras"], sf = S["Etapa 1 terminada"], z0 = 0.42;
    [M1, M2].forEach((t, i) => put("pad", sv, plano(t, 0.22, { tono: 3, borde: "lo" }), { x: t[0][0], key: i + 1 }));
    const orden = (c) => kd(c.mc + c.cara * 5, c.y + 3);
    casas.sort((a, b) => orden(a) - orden(b)).forEach((c) => {
      const [x0, x1] = tramo(c, 0.06, 10.58), [m0, m1] = tramo(c, 2.98, 7.78), yd = c.y + 3, tx = c.canal ? 0 : c.mc;
      // vigas de fundación de 0,20 × 0,30 m bajo el contorno de los dos módulos, con dados
      const vg = [[[x0, yd, 0.3], [x1, yd, 0.3]], [[x0, yd + 2.97, 0.3], [x1, yd + 2.97, 0.3]], [[x0, yd, 0.3], [x0, yd + 2.97, 0.3]], [[x1, yd, 0.3], [x1, yd + 2.97, 0.3]], [[m0, c.y + 0.03, 0.3], [m1, c.y + 0.03, 0.3]], [[m0, c.y + 0.03, 0.3], [m0, yd, 0.3]], [[m1, c.y + 0.03, 0.3], [m1, yd, 0.3]]];
      put("marks", sv, lines(vg, { tone: "mid" }) + D_([[x0, yd], [x1, yd], [x0, yd + 2.97], [x1, yd + 2.97], [m0, c.y + 0.03], [m1, c.y + 0.03]].map(([x, y]) => at([x, y, 0.3])), { size: 0.55, tone: "hi" }), { x: tx, key: 10 + orden(c) * 1e-3 });
      // casa: dos módulos; aberturas en las caras que se ven (−x): ventana de 1,50 m de alto sobre antepecho de 0,57 y puerta de 2,05
      if (GQ === 0) {
        let o = cuerpoCasa(c, z0);
        const fx = (a) => (c.cara > 0 ? c.mc + a : c.mc - a) - 0.06;                         // cara −x de un volumen
        if (c.cara < 0) o += box(fx(10.58), yd + 1.2, 0.06, 0.6, z0 + 0.57, 1.5, vid) + box(fx(7.78), c.y + 0.4, 0.06, 0.8, z0, 2.05, osc) + box(fx(7.78), c.y + 1.7, 0.06, 0.8, z0 + 0.57, 1.5, vid);
        else if (c.canal) o += box(fx(0.06), yd + 1.2, 0.06, 0.6, z0 + 0.57, 1.5, vid) + box(fx(2.98), c.y + 0.4, 0.06, 0.8, z0, 2.05, osc) + box(fx(2.98), c.y + 1.7, 0.06, 0.8, z0 + 0.57, 1.5, vid);
        put("mid", sm, o, { x: tx, key: orden(c) + 3 });
      } else casaVistas(c, z0, sm, tx);
      // patio al fondo, con parrilla contra la medianera, y cochera descubierta al frente
      const [p0, p1] = tramo(c, 0.08, 2.98), [g0] = tramo(c, 0.12, 0.82), [c0, c1] = tramo(c, 7.78, 11.82), [j0, j1] = tramo(c, 10.58, 11.82);
      put("marks", sp, plano(rect(p0, c.y + 0.05, p1, c.y + 2.97), 0.27, { clase: "g1", borde: "lo" }) + plano(rect(c0, c.y + 0.2, c1, c.y + 2.9), 0.25, { clase: "g2", borde: "lo" }) + plano(rect(j0, yd + 0.1, j1, yd + 2.9), 0.25, { clase: "acc", borde: "lo" }), { x: tx, key: 20 + orden(c) * 1e-3 });
      put("mid", sp, box(g0, c.y + 1.05, 0.7, 0.95, 0.27, 0.95, { tone: "mid", className: "g3", crease: "lo" }) + box(g0 + 0.15, c.y + 1.3, 0.4, 0.45, 1.22, 1.5, { tone: "mid", className: "g3", crease: "none" }) + box(g0 + 0.08, c.y + 1.22, 0.54, 0.6, 2.72, 0.1, { tone: "lo", className: "dk", crease: "none" }), { x: tx, key: orden(c) + 2.2 + (c.cara > 0 ? -1.5 : 0), bb: [Math.min(g0, g0 + 0.7), Math.max(g0, g0 + 0.7), c.y + 1.05, c.y + 2.0, 0.27, 2.82] });
      // medianera compartida: una pared por patio (la casa del canal cierra su fondo con su propia pared)
      if (c.cara < 0 || c.canal) put("mid", sp, box(c.mc - 0.08, c.y, 0.16, 3.0, 0.27, 2.0, { tone: "hi", crease: "lo" }), { x: tx, key: kd(c.mc, c.y + 1.5, 1) + (c.canal ? -3 : 0), bb: [c.mc - 0.08, c.mc + 0.08, c.y, c.y + 2.9, 0.27, 2.27] });
    });
    // punta de cada manzana del lado del club: 2 casas giradas, con el mismo techo a un agua hacia su frente (+y);
    // punta opuesta de la primera manzana: mesas bajo pérgola (en la segunda están las 2 salas de máquinas)
    for (const mc of [34.0, 69.6]) {
      for (const sg of [-1, 1]) { const x = sg < 0 ? mc - 10.5 : mc + 0.3, s = 0.34 / 10.58;
        // en las vistas giradas: la ventana de la punta exterior en la cara que da a la cámara (en la casa del lado +x, la
        // misma ventana espejada), puerta y ventanas del frente (+y) solo si se ve, y despiece de la placa en la espalda (−y)
        if (GQ !== 0) { put("mid", sm, cunaY(x, x + 10.2, 65.5, 70.2, z0, z0 + 2.94, z0 + 2.94 - s * 4.7, { tone: "hi", crease: "lo" })
            + si(sg < 0 && ve.S, box(x - 0.06, 66.4, 0.06, 0.6, z0 + 0.57, 1.5, vid)) + si(sg > 0 && ve.N, box(x + 10.2, 66.4, 0.06, 0.6, z0 + 0.57, 1.5, vid))
            + si(ve.O, lines(Array.from({ length: 8 }, (_, j) => [[x + 0.9 + j * 1.2, 65.5, z0 + 0.05], [x + 0.9 + j * 1.2, 65.5, z0 + 2.8]]), { tone: "faint" }))
            + sheet([x - 0.1, 65.45, z0 + 3.02], [0, 4.85, -s * 4.85], [10.4, 0, 0], 0.08, { tone: "mid", crease: "none" })
            + lines([1.3, 2.6, 3.9, 5.2, 6.5, 7.8, 9.1].map((dx) => [[x + dx, 65.5, z0 + 3.025 - s * 0.05], [x + dx, 70.25, z0 + 3.025 - s * 4.8]]), { tone: "faint" })
            + si(ve.E, box(x + 1.4, 70.2, 0.8, 0.06, z0, 2.05, osc) + box(x + 3.4, 70.2, 0.6, 0.06, z0 + 0.57, 1.5, vid) + box(x + 6.6, 70.2, 0.6, 0.06, z0 + 0.57, 1.5, vid)), { x: mc, bb: [x - 0.16, x + 10.36, 65.44, 70.26, z0, z0 + 3.1] });
          continue; }
        put("mid", sm, cunaY(x, x + 10.2, 65.5, 70.2, z0, z0 + 2.94, z0 + 2.94 - s * 4.7, { tone: "hi", crease: "lo" }) + (sg < 0 ? box(x - 0.06, 66.4, 0.06, 0.6, z0 + 0.57, 1.5, vid) : "")
          + sheet([x - 0.1, 65.45, z0 + 3.02], [0, 4.85, -s * 4.85], [10.4, 0, 0], 0.08, { tone: "mid", crease: "none" })
          + lines([1.3, 2.6, 3.9, 5.2, 6.5, 7.8, 9.1].map((dx) => [[x + dx, 65.5, z0 + 3.025 - s * 0.05], [x + dx, 70.25, z0 + 3.025 - s * 4.8]]), { tone: "faint" })
          + box(x + 1.4, 70.2, 0.8, 0.06, z0, 2.05, osc) + box(x + 3.4, 70.2, 0.6, 0.06, z0 + 0.57, 1.5, vid) + box(x + 6.6, 70.2, 0.6, 0.06, z0 + 0.57, 1.5, vid), { x: mc, key: kd(x + 5, 67.8, 1.5) }); }
      if (mc > 50) continue;
      const px = mc + 2.2;
      put("mid", sf, plano(rect(px, 143.4, px + 8, 147.4), 0.27, { clase: "g1", borde: "lo" }) + [0.8, 3.3, 5.8].map((dx) => box(px + dx, 144.6, 1.5, 0.8, 0.9, 0.08, { tone: "hi", crease: "none" }) + lines([[[px + dx + 0.2, 145, 0.27], [px + dx + 0.2, 145, 0.9]], [[px + dx + 1.3, 145, 0.27], [px + dx + 1.3, 145, 0.9]]], { tone: "mid" })).join("")
        + lines([[px, 143.4], [px + 8, 143.4], [px, 147.4], [px + 8, 147.4]].map(([x, y]) => [[x, y, 0.27], [x, y, 2.5]]).concat([[[px, 143.4, 2.5], [px + 8, 143.4, 2.5]], [[px, 147.4, 2.5], [px + 8, 147.4, 2.5]], [[px, 143.4, 2.5], [px, 147.4, 2.5]], [[px + 8, 143.4, 2.5], [px + 8, 147.4, 2.5]], [[px + 2.7, 143.4, 2.5], [px + 2.7, 147.4, 2.5]], [[px + 5.3, 143.4, 2.5], [px + 5.3, 147.4, 2.5]]]), { tone: "lo" }), { x: mc, key: kd(px + 4, 145.4, 1.2), bb: [px, px + 8, 143.4, 147.4, 0.27, 2.5] });
    }
    put("marks", sf, lines([M1, M2].flatMap((t) => [[[t[0][0] + 0.6, 64, 0.3], [t[1][0] - 0.6, 64, 0.3]], [[t[0][0] + 0.6, 149.4, 0.3], [t[1][0] - 0.6, 149.4, 0.3]], [[t[0][0] + 0.6, 64, 0.3], [t[0][0] + 0.6, 149.4, 0.3]], [[t[1][0] - 0.6, 64, 0.3], [t[1][0] - 0.6, 149.4, 0.3]]]), { tone: "mid" }), { x: 40, key: 31 });
  }
  // ---- Etapa 2 (conforme a obra): planta baja de 10,00 m con cocheras de 7,30 m de fondo a cada lado; la planta alta son dos
  //      tiras de 9,88 m con pasarela central de 2,20 m y balcones de 1,20 m, a 2,97 m del contrapiso, sobre una columna y un
  //      puntal inclinado por lado cada 3,00 m: ella es el techo de las cocheras. Faldones de 11,30 m que suben hasta 7,15 m ----
  if (GQ === 0) {
    const sc = S["Etapa 2 · Cocheras"], sm = S["Etapa 2 · Traslado y montaje"], sf = S["Etapa 2 terminada"], y0 = 66.3, pb = 9, z0 = 0.3, y1 = y0 + 81, zc = 0.26;
    const XO = 92.5, XE = 117.1, XB0 = 99.8, XB1 = 109.8, z1 = zc + 2.97;
    const FILAS = [[93.82, 103.7, true], [105.9, 115.78, false]], COCH = [[XO, XB0, true], [XB1, XE, false]];
    const RB = [92.45, 103.75, 105.85, 117.15], zLo = 5.9, zHi = 7.15;             // bordes de los faldones y del techo de la pasarela
    const zf = (x) => (x < 104.8 ? zLo + ((x - RB[0]) * (zHi - zLo)) / (RB[1] - RB[0]) : zLo + ((RB[3] - x) * (zHi - zLo)) / (RB[3] - RB[2]));
    const KB = (y) => kd(105, y, 0);
    put("pad", sc, plano(ME2, 0.22, { tono: 3, borde: "lo" }), { x: 96, key: 40 });
    // contrapiso de cocheras y pórticos: por lado, una columna a 1,98 m del borde de la planta alta y un puntal inclinado que
    // sale de su base y llega a ese borde (corte B-B), sobre las 28 bases transversales cada 3,00 m
    for (const [c0, c1, oeste] of COCH) for (let i = 0; i <= 27; i++) { const y = y0 + i * 3, xc = oeste ? 95.8 : 113.8, xb = oeste ? 93.88 : 115.72;
      let o = i < 27 ? plano(rect(c0, y, c1, y + 3), 0.26, { clase: "g2", borde: "lo" }) : "";
      const col = box(xc - 0.06, y - 0.06, 0.12, 0.12, zc, z1 - zc, { tone: "mid", crease: "none" }), pun = bar([xc, y, zc + 0.06], [xb, y, z1 - 0.03], 0.1, 0.1, [0, 1, 0], { tone: "mid", crease: "none" });
      o += box(xc - 0.3, y - 0.2, 0.6, 0.4, zc - 0.03, 0.03, { tone: "lo", crease: "none" }) + (oeste ? col + pun : pun + col);
      put("mid", sc, o, { x: 100, key: KB(y0 + Math.min(8, Math.floor(i / 3)) * pb) + (oeste ? 1.0 : 0.0) + i * 0.001, t0: tAt(sc, 100) + i * 0.05 }); }
    for (let j = 0; j < 9; j++) { const y = y0 + j * pb, t = tAt(sm, 100) + j * 0.24;
      // módulos inferiores: barra de planta baja
      put("mid", sm, box(XB0, y + 0.05, XB1 - XB0, pb - 0.1, z0, z1 - z0 - 0.05, { tone: "hi", crease: "lo" }) + [0.4, 3.4, 6.4].map((dy) => box(XB0 - 0.06, y + dy, 0.06, 0.9, z0, 2.05, osc) + box(XB0 - 0.06, y + dy + 1.3, 0.06, 1.2, z0 + 1.0, 1.1, vid)).join("")
        + (j === 8 ? [1.5, 6.5].map((dx) => box(XB0 + dx, y + pb - 0.05, 1.5, 0.06, z0 + 1.0, 1.1, vid)).join("") : ""), { x: 100, key: KB(y) + 0.5, t0: t });
      // módulos superiores: dos tiras sobre los pórticos, con balcón exterior; en el bloque del medio queda el cruce de 2,82 m
      for (const [x0, x1, oeste] of FILAS) { const tramos = j === 4 ? [[y, y + 3.09], [y + 5.91, y + pb]] : [[y, y + pb]];
        let o = "";
        for (const [a, b] of tramos) { o += cunaX(x0, x1, a + 0.05, b - 0.05, z1, zf(x0) - 0.12, zf(x1) - 0.12, { tone: "hi", crease: "lo" });
          if (oeste) for (let m = a; m < b - 0.1; m += 3) o += box(x0 - 0.06, m + 0.4, 0.06, 0.9, z1, 2.05, osc) + box(x0 - 0.06, m + 1.7, 0.06, 1.1, z1 + 1.0, 1.1, vid);
          if (j === 8 || (j === 4 && b < y + 4)) o += [1.4, 6.6].map((dx) => box(x0 + dx, b - 0.05, 1.5, 0.06, z1 + 1.0, 1.1, vid)).join(""); }
        const bx = oeste ? XO + 0.12 : x1, bb = oeste ? XO + 0.12 : x1 + 1.2;        // balcón exterior de 1,20 m con baranda
        o += box(bx, y, 1.2, pb, z1 - 0.12, 0.12, { tone: "lo" }) + lines([[[bb, y, z1 + 1.0], [bb, y + pb, z1 + 1.0]]].concat([0, 1.5, 3, 4.5, 6, 7.5, 9].map((dy) => [[bb, y + dy, z1], [bb, y + dy, z1 + 1.0]])), { tone: "mid" });
        put("mid", sm, o, { x: 100, key: KB(y) + (oeste ? 2.0 : 1.5), t0: t + 0.5 }); }
      put("mid", sm, box(103.7, y, 2.2, pb, z1 - 0.12, 0.12, { tone: "lo" }), { x: 100, key: KB(y) + 1.4, t0: t + 0.5 });       // pasarela central
      // techo: dos faldones de chapa que suben hacia la pasarela, cubren los balcones, y techo de la pasarela a 7,15 m
      const ond = (xa, xb) => lines([1.5, 3, 4.5, 6, 7.5].map((dy) => [[xa, y + dy, zf(xa) + 0.01], [xb, y + dy, zf(xb) + 0.01]]), { tone: "faint" });
      put("mid", sm, sheet([RB[3], y + pb, zLo - 0.1], [RB[2] - RB[3], 0, zHi - zLo], [0, -pb, 0], 0.1, { tone: "hi", crease: "none" }) + ond(RB[2] + 0.1, RB[3] - 0.1)
        + box(RB[1], y, RB[2] - RB[1], pb, zHi - 0.1, 0.1, { tone: "mid", crease: "none" })
        + sheet([RB[0], y, zLo - 0.1], [RB[1] - RB[0], 0, zHi - zLo], [0, pb, 0], 0.1, { tone: "mid", crease: "none" }) + ond(RB[0] + 0.1, RB[1] - 0.1), { x: 100, key: KB(y) + 2.6, t0: t + 0.9, g: "etapa2" });
    }
    // 6 escaleras (1,33 m la central y 1,36 m las laterales): 2 a mitad de la barra, con su paso transversal, y 4 en las puntas
    { const y = y0 + 4 * pb + 3;
      put("mid", sm, escaleraX(XO + 0.75, y + 0.9, z0, z1, 1, 4.25, 1.33) + escaleraX(XE - 0.3, y + 0.9, z0, z1, -1, 4.25, 1.33) + box(97.5, y + 0.1, 15.1, 2.8, z1 - 0.12, 0.12, { tone: "lo" }), { x: 100, key: KB(y) + 2.2, t0: tAt(sm, 100) + 2.4 }); }
    for (const [ya, yb, kk] of [[y0 - 1.5, y0, -0.3], [y1, y1 + 1.5, 2.3]])
      put("mid", sm, box(98.9, ya, 12.3, 1.5, z1 - 0.12, 0.12, { tone: "lo" }) + lines([[[98.9, ya < y0 ? ya : yb, z1 + 1.0], [111.2, ya < y0 ? ya : yb, z1 + 1.0]]], { tone: "mid" }) + escaleraX(95.0, ya + 0.07, z0, z1, 1, 3.9, 1.36) + escaleraX(115.1, ya + 0.07, z0, z1, -1, 3.9, 1.36), { x: 100, key: KB(ya < y0 ? y0 : y1 - 9) + kk, t0: tAt(sm, 100) + 2.6 });
    put("marks", sf, lines([[[91.3, 64, 0.3], [119.1, 64, 0.3]], [[91.3, 149.4, 0.3], [119.1, 149.4, 0.3]], [[91.3, 64, 0.3], [91.3, 149.4, 0.3]], [[119.1, 64, 0.3], [119.1, 149.4, 0.3]]], { tone: "mid" }), { x: 110, key: 45 });
    const auto = (x, y) => box(x - 2.4, y - 0.9, 4.8, 1.8, 0.45, 0.7, { tone: "mid", className: "g3" }) + box(x - 1.1, y - 0.85, 2.0, 1.7, 1.15, 0.65, { tone: "hi", className: "glass", crease: "lo" });
    [[95.9, 70.8], [95.9, 85.8], [95.9, 121.8], [95.9, 139.8], [114, 76.8], [114, 130.8]].forEach(([x, y], i) => put("mid", sf, auto(x, y), { x: 100, key: KB(y - 1.5) + (x < 100 ? 1.05 : 0.05), t0: tAt(sf, 100) + 0.3 + i * 0.2 }));
  } else {
    // Etapa 2 en las vistas giradas: la misma obra partida en piezas con caja (pórticos, planta baja, cada tramo de planta alta,
    // balcones, pasarela, techo, escaleras y descansos) y con las aberturas de la cara que da a la cámara. La cara sur (−x) y
    // los testeros este (+y) quedan como en la vista original. Lo nuevo sale de «ARQUITECTURA 03 CONFORME A OBRA»: vista norte
    // (planta baja con una V1 de 0,80 × 1,50 por módulo, sin puertas; planta alta con PV1 de 0,80 × 2,35 y V1), y vista lateral
    // para los testeros oeste (−y): tres ventanas de 0,57 × 1,32 por tira y tres de 0,60 × 1,30 en la planta baja.
    const sc = S["Etapa 2 · Cocheras"], sm = S["Etapa 2 · Traslado y montaje"], sf = S["Etapa 2 terminada"], y0 = 66.3, pb = 9, z0 = 0.3, y1 = y0 + 81, zc = 0.26;
    const XO = 92.5, XE = 117.1, XB0 = 99.8, XB1 = 109.8, z1 = zc + 2.97;
    const FILAS = [[93.82, 103.7, true], [105.9, 115.78, false]], COCH = [[XO, XB0, true], [XB1, XE, false]];
    const RB = [92.45, 103.75, 105.85, 117.15], zLo = 5.9, zHi = 7.15;
    const zf = (x) => (x < 104.8 ? zLo + ((x - RB[0]) * (zHi - zLo)) / (RB[1] - RB[0]) : zLo + ((RB[3] - x) * (zHi - zLo)) / (RB[3] - RB[2]));
    const v1 = (X, mas, yy, z) => abX(X, mas, yy, 0.8, z + 0.85, 1.5, vid), p1 = (X, mas, yy, z) => abX(X, mas, yy, 0.8, z, 2.35, osc);
    const vt = (x, Y, z, w, h, sz) => box(x, Y - 0.06, w, 0.06, z + sz, h, vid);          // ventana de testero en una cara y = Y que mira a −y
    put("pad", sc, plano(ME2, 0.22, { tono: 3, borde: "lo" }), { x: 96, key: 40 });
    for (const [c0, c1, oeste] of COCH) for (let i = 0; i <= 27; i++) { const y = y0 + i * 3, xc = oeste ? 95.8 : 113.8, xb = oeste ? 93.88 : 115.72, t0 = tAt(sc, 100) + i * 0.05;
      if (i < 27) put("marks", sc, plano(rect(c0, y, c1, y + 3), 0.26, { clase: "g2", borde: "lo" }), { x: 100, key: 44 + i * 0.001, t0 });
      const col = box(xc - 0.06, y - 0.06, 0.12, 0.12, zc, z1 - zc, { tone: "mid", crease: "none" }), pun = bar([xc, y, zc + 0.06], [xb, y, z1 - 0.03], 0.1, 0.1, [0, 1, 0], { tone: "mid", crease: "none" });
      const pz = [[xc, col], [(xc + xb) / 2, pun]].sort((a, b) => (ve.S ? b[0] - a[0] : a[0] - b[0])).map((p) => p[1]).join("");
      put("mid", sc, box(xc - 0.3, y - 0.2, 0.6, 0.4, zc - 0.03, 0.03, { tone: "lo", crease: "none" }) + pz, { x: 100, t0, bb: [Math.min(xc - 0.3, xb - 0.05), Math.max(xc + 0.3, xb + 0.05), y - 0.07, y + 0.07, zc - 0.03, z1 - 0.005] }); }
    for (let j = 0; j < 9; j++) { const y = y0 + j * pb, t = tAt(sm, 100) + j * 0.24;
      // planta baja, módulo por módulo (3,00 m: una caja larga de 9 m arma ciclos con los pórticos y la planta alta): al sur,
      // puertas y ventanas como en la vista original; al norte, una V1 por módulo; testeros
      for (const [m, p0, p1m] of (j === 4 ? [[0, 0, 3.11], [1, 3.11, 5.89], [2, 5.89, 9]] : [[0, 0, 3], [1, 3, 6], [2, 6, 9]])) { const ym = y + 3 * m, a = y + p0 + (m === 0 ? 0.05 : 0), b = y + p1m - (m === 2 ? 0.05 : 0), enO = ve.O && j === 0 && m === 0, enE = ve.E && j === 8 && m === 2;
        let o = box(XB0, a, XB1 - XB0, b - a, z0, z1 - z0 - 0.05, { tone: "hi", crease: "lo" });
        if (ve.S) o += box(XB0 - 0.06, ym + 0.4, 0.06, 0.9, z0, 2.05, osc) + box(XB0 - 0.06, ym + 1.7, 0.06, 1.2, z0 + 1.0, 1.1, vid);
        if (ve.N) o += [1.1, 4.95, 7.1].filter((d) => d >= p0 && d < p1m).map((d) => v1(XB1, true, y + d, z0)).join("");
        if (enE) o += [1.5, 6.5].map((dx) => box(XB0 + dx, y + pb - 0.05, 1.5, 0.06, z0 + 1.0, 1.1, vid)).join("");
        if (enO) o += [0.09, 3.03, 9.11].map((d) => vt(XB1 - d - 0.6, y + 0.05, z0, 0.6, 1.3, 0.75)).join("");
        put("mid", sm, o, { x: 100, t0: t, bb: [XB0 - 0.06, XB1 + 0.06, a - (enO ? 0.06 : 0), b + (enE ? 0.06 : 0), z0, z1 - 0.05] }); }
      // planta alta: módulo por módulo (en el bloque del medio, los dos tramos del cruce), cada uno con su caja
      for (const [x0, x1, oeste] of FILAS) { const tramos = j === 4 ? [[y, y + 3.09, true, true], [y + 5.91, y + pb, true, true]] : [0, 1, 2].map((m) => [y + 3 * m, y + 3 * m + 3, m === 0, m === 2]);
        for (const [a0, b0, ini, fin] of tramos) { const a = a0 + (ini ? 0.05 : 0), b = b0 - (fin ? 0.05 : 0);
          const enO = ve.O && ini && (j === 0 || (j === 4 && a0 > y + 4)), enE = ve.E && fin && (j === 8 || (j === 4 && b0 < y + 4));
          let o = cunaX(x0, x1, a, b, z1, zf(x0) - 0.12, zf(x1) - 0.12, { tone: "hi", crease: "lo" });
          if (oeste && ve.S) for (let m = a0; m < b0 - 0.1; m += 3) o += box(x0 - 0.06, m + 0.4, 0.06, 0.9, z1, 2.05, osc) + box(x0 - 0.06, m + 1.7, 0.06, 1.1, z1 + 1.0, 1.1, vid);
          if (!oeste && ve.N) o += [[1.1, v1], [1.95, p1], [4.95, v1], [6.28, p1], [7.1, v1]].filter(([d]) => y + d >= a0 && y + d + 0.8 <= b0).map(([d, f]) => f(x1, true, y + d, z1)).join("");
          if (enE) o += [1.4, 6.6].map((dx) => box(x0 + dx, b, 1.5, 0.06, z1 + 1.0, 1.1, vid)).join("");
          if (enO) o += [0.1, 3.06, 9.14].map((d) => vt(oeste ? x0 + d : x1 - d - 0.57, a, z1, 0.57, 1.32, 0.77)).join("");
          put("mid", sm, o, { x: 100, t0: t + 0.5, bb: [x0, x1, a - (enO ? 0.06 : 0), b + (enE ? 0.06 : 0), z1, zf(oeste ? x1 : x0) - 0.11] }); }
        // balcón exterior de 1,20 m con baranda (en el bloque del cruce, de a 3 m entre postes, por la escalera que pasa debajo)
        const bx = oeste ? XO + 0.12 : x1, bb = oeste ? XO + 0.12 : x1 + 1.2;
        for (const [a, b] of j === 4 ? [[y, y + 3], [y + 3, y + 6], [y + 6, y + pb]] : [[y, y + pb]])
          put("mid", sm, box(bx, a, 1.2, b - a, z1 - 0.12, 0.12, { tone: "lo" }) + lines([[[bb, a, z1 + 1.0], [bb, b, z1 + 1.0]]].concat([0, 1.5, 3, 4.5, 6, 7.5, 9].filter((dy) => y + dy >= a - 0.01 && y + dy <= b + 0.01).map((dy) => [[bb, y + dy, z1], [bb, y + dy, z1 + 1.0]])), { tone: "mid" }), { x: 100, t0: t + 0.5, bb: [bx, bx + 1.2, a, b, z1 - 0.12, z1 + 1.0] }); }
      put("mid", sm, box(103.7, y, 2.2, pb, z1 - 0.12, 0.12, { tone: "lo" }), { x: 100, t0: t + 0.5, bb: [103.7, 105.9, y, y + pb, z1 - 0.12, z1] });       // pasarela central
      // techo: la caja se declara por encima de la planta alta (el faldón baja hacia los balcones, pero no tiene nada encima)
      const ond = (xa, xb) => lines([1.5, 3, 4.5, 6, 7.5].map((dy) => [[xa, y + dy, zf(xa) + 0.01], [xb, y + dy, zf(xb) + 0.01]]), { tone: "faint" });
      put("mid", sm, sheet([RB[3], y + pb, zLo - 0.1], [RB[2] - RB[3], 0, zHi - zLo], [0, -pb, 0], 0.1, { tone: "hi", crease: "none" }) + ond(RB[2] + 0.1, RB[3] - 0.1)
        + box(RB[1], y, RB[2] - RB[1], pb, zHi - 0.1, 0.1, { tone: "mid", crease: "none" })
        + sheet([RB[0], y, zLo - 0.1], [RB[1] - RB[0], 0, zHi - zLo], [0, pb, 0], 0.1, { tone: "mid", crease: "none" }) + ond(RB[0] + 0.1, RB[1] - 0.1), { x: 100, t0: t + 0.9, g: "etapa2", bb: [RB[0], RB[3], y, y + pb, zf(103.7) - 0.1, zHi + 0.05] });
    }
    // escaleras: 2 a mitad de la barra con su paso transversal y 2 en cada punta con su descanso, cada una con su caja (las
    // cajas de las escaleras empiezan donde termina el balcón que tienen encima: debajo del balcón la escalera está a ras del suelo)
    { const y = y0 + 4 * pb + 3;
      put("mid", sm, escaleraX(XO + 0.75, y + 0.9, z0, z1, 1, 4.25, 1.33), { x: 100, t0: tAt(sm, 100) + 2.4, bb: [93.83, XO + 5.0, y + 0.9, y + 2.23, z0 - 0.06, z1 + 1.0] });
      put("mid", sm, escaleraX(XE - 0.3, y + 0.9, z0, z1, -1, 4.25, 1.33), { x: 100, t0: tAt(sm, 100) + 2.4, bb: [XE - 4.55, 115.77, y + 0.9, y + 2.23, z0 - 0.06, z1 + 1.0] });
      put("mid", sm, box(97.5, y + 0.1, 15.1, 2.8, z1 - 0.12, 0.12, { tone: "lo" }), { x: 100, t0: tAt(sm, 100) + 2.4, bb: [97.5, 112.6, y + 0.1, y + 2.9, z1 - 0.12, z1] }); }
    for (const [ya, yb] of [[y0 - 1.5, y0], [y1, y1 + 1.5]]) { const t0 = tAt(sm, 100) + 2.6;
      put("mid", sm, box(98.9, ya, 12.3, 1.5, z1 - 0.12, 0.12, { tone: "lo" }) + lines([[[98.9, ya < y0 ? ya : yb, z1 + 1.0], [111.2, ya < y0 ? ya : yb, z1 + 1.0]]], { tone: "mid" }), { x: 100, t0, bb: [98.9, 111.2, ya, yb, z1 - 0.12, z1 + 1.0] });
      put("mid", sm, escaleraX(95.0, ya + 0.07, z0, z1, 1, 3.9, 1.36), { x: 100, t0, bb: [94.85, 98.9, ya + 0.07, ya + 1.43, z0 - 0.06, z1 + 1.0] });
      put("mid", sm, escaleraX(115.1, ya + 0.07, z0, z1, -1, 3.9, 1.36), { x: 100, t0, bb: [111.2, 115.25, ya + 0.07, ya + 1.43, z0 - 0.06, z1 + 1.0] }); }
    put("marks", sf, lines([[[91.3, 64, 0.3], [119.1, 64, 0.3]], [[91.3, 149.4, 0.3], [119.1, 149.4, 0.3]], [[91.3, 64, 0.3], [91.3, 149.4, 0.3]], [[119.1, 64, 0.3], [119.1, 149.4, 0.3]]], { tone: "mid" }), { x: 110, key: 45 });
    const auto = (x, y) => box(x - 2.4, y - 0.9, 4.8, 1.8, 0.45, 0.7, { tone: "mid", className: "g3" }) + box(x - 1.1, y - 0.85, 2.0, 1.7, 1.15, 0.65, { tone: "hi", className: "glass", crease: "lo" });
    [[95.9, 70.8], [95.9, 85.8], [95.9, 121.8], [95.9, 139.8], [114, 76.8], [114, 130.8]].forEach(([x, y], i) => put("mid", sf, auto(x, y), { x: 100, t0: tAt(sf, 100) + 0.3 + i * 0.2, bb: [Math.max(x - 2.4, 93.83), Math.min(x + 2.4, 115.77), y - 0.9, y + 0.9, 0.45, 1.8] }));   // la caja no entra bajo el balcón (el auto apenas asoma)
  }
  // ---- Etapa 3 (plano municipal y replanteo del bloque tipo): 22 módulos de planta baja de 7,92 m de fondo, cada 3,30 m. 7 bloques
  //      tipo: una torre de 2 módulos con pisos 1 y 2 de 13,52 m de fondo (voladizo de 5,60 m sobre las cocheras) y un cuerpo bajo de
  //      planta baja con techo propio al 5 % y la escalera delante; al final, el bloque esquina, con un solo módulo en el piso 1.
  //      Niveles +2,90 y +5,80; 9,15 m de alto. La primera escalera queda fuera de la planta baja, del lado del club ----
  const XW = 128.2, XS = 133.8, XE3 = 141.72, A3 = 3.3, Y3 = 147.2 - 22 * A3, H3 = 2.9;
  const tipo3 = (i) => (i === 21 ? "S" : i % 3 === 2 ? "V" : "T");
  // volumen de perfil quebrado a lo largo de x (techo de dos pendientes): perfil = [[x, z], …] de menor a mayor x
  const prismaX = (perfil, y0, y1, z0, st) => Sd(G.prismOf(G.frameOf([0, y0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), [[z0, perfil[0][0]], ...perfil.map(([x, z]) => [z, x]), [z0, perfil.at(-1)[0]]], 0, y1 - y0, P), st);
  {
    const sp = S["Etapa 3 · Pilotes"], sc = S["Etapa 3 · Cabezales"], sa = S["Etapa 3 · Placas de anclaje"], sm = S["Etapa 3 · Transporte y montaje"], se = S["Etapa 3 · Escaleras y cocheras"], sf = S["Etapa 3 terminada"];
    const zp = 0.38, z1 = zp + H3, z2 = zp + 2 * H3, KS = (i) => kd(135, Y3 + A3 * i + 1.65, 0), yi = (i) => Y3 + A3 * i;
    const FA = 141.63, FB = FA - 2.72, FC = FB - 5.02, FD = FC - 1.36 - 2.36, XI = XS - 1.6;     // filas de apoyo A, B, C y D; llegada de la columna inclinada al piso 1
    const ejesD = []; for (let b = 0; b < 7; b++) for (let k = 0; k < 3; k++) ejesD.push(3 * b + k); ejesD.push(21, 22);
    put("pad", sp, plano(M4, 0.22, { tono: 3, borde: "lo" }), { x: 137, key: 50 });
    // pilotes de 0,30 m, cabezales de 0,40 × 0,60 y placas base (dobles de 300 × 280 en los ejes interiores, simples de 200 × 240
    // en los extremos y de pórtico de 220 × 340 en la fila D); en la fila D, la columna inclinada que llega al piso 1 a 1,60 m de la planta baja
    const apoyos = []; for (let k = 0; k <= 22; k++) for (const x of [FA, FB, FC]) apoyos.push([x, k, k === 0 || k === 22 ? [0.2, 0.24] : [0.28, 0.3]]);
    for (const k of ejesD) apoyos.push([FD, k, [0.22, 0.34]]);
    apoyos.forEach(([x, k, [pw, pd]]) => { const y = yi(k), kk = KS(k) - 1.65 * 0.7 - (x - 128) * 0.002, dt = k * 0.07;
      put("marks", sp, cyl(x, y, 0.15, 0.22, 0.06, { tone: "mid" }, 12) + D_([at([x, y, 0.29])], { size: 0.4, tone: "hi" }), { x, key: 60 + kk * 1e-3, t0: tAt(sp, 100) + dt, t1: tAt(sc, 100) + dt + 0.3 });
      put("marks", sc, box(x - 0.3, y - 0.2, 0.6, 0.4, 0.22, 0.1, { tone: "lo" }), { x, key: 61 + kk * 1e-3, t0: tAt(sc, 100) + dt });
      let o = box(x - pw / 2, y - pd / 2, pw, pd, 0.32, 0.03, { tone: "hi", crease: "none" });
      if (x === FD) o += bar([x, y, 0.35], [XI, y, z1 - 0.03], 0.12, 0.12, [0, 1, 0], { tone: "mid", crease: "none" });
      if (GQ === 0) put("mid", sa, o, { x, key: x === FD ? KS(k) + 0.15 : kk, t0: tAt(sa, 100) + k * 0.05, g: "estructura" });
      else {   // giradas: las placas (chatas) van con las marcas del piso; la de la fila D, con su columna inclinada y la caja de la columna
        if (x !== FD) put("marks", sa, o, { x, key: 62 + kk * 1e-3, t0: tAt(sa, 100) + k * 0.05, g: "estructura" });
        else put("mid", sa, o, { x, t0: tAt(sa, 100) + k * 0.05, g: "estructura", bb: [FD - 0.08, XI + 0.08, ve.O ? y - 0.07 : y + 0.035, ve.O ? y - 0.035 : y + 0.07, 0.3, z1 - 0.005] }); } });
    const roofZ = (zt) => { const xp = XE3 - 2.82, pk = zt + 0.12 * 3.02; return (x) => (x <= xp ? pk - 0.03 * (xp - x) : pk - 0.12 * (x - xp)); };
    if (GQ !== 0) for (let i = 0; i < 22; i++) { const t = tipo3(i), y = yi(i), ya = y + 0.03, yb = y + A3 - 0.03, tm = tAt(sm, 100) - 0.9 + i * 0.07;
      // Etapa 3 en las vistas giradas: cada nivel de cada módulo con su caja y con las aberturas de la cara que da a la cámara.
      // Frente sur (−x) y lateral este (+y), como en la vista original. Lo nuevo, del municipal «Vistas y cortes»: fachada norte
      // (+x) con una V3 de 0,95 m centrada por módulo y por nivel; corte B-B para el lateral oeste (−y) de los módulos que dan a
      // una escalera (V2 de 1,10 m, ventiluz del baño y puerta P1 de 0,80 desde el descanso) y siding horizontal.
      const v3 = (z) => box(XE3, y + 1.175, 0.06, 0.95, z + 0.05, 1.9, vid);
      const sidingO = (x0, z) => lines([0.6, 1.2, 1.8, 2.4].map((dz) => [[x0 + 0.1, ya, z + dz], [XE3 - 0.1, ya, z + dz]]).concat([x0 + 0.1, XE3 - 0.1].map((x) => [[x, ya, z + 0.05], [x, ya, z + 2.6]])), { tone: "faint" });   // con cantoneras en los extremos de la cara plana (la caja tiene las esquinas redondeadas)   // los extremos, donde termina la cara plana (la caja tiene las esquinas redondeadas)
      const ladoO = (z) => box(XE3 - 7.27, ya - 0.06, 1.08, 0.06, z + 0.05, 1.95, vid) + box(XE3 - 7.8, ya - 0.06, 0.47, 0.06, z + 0.15, 1.2, vid) + box(XE3 - 8.75, ya - 0.06, 0.81, 0.06, z, 2.05, osc);
      let pb = t === "V" ? cunaX(XS, XE3, ya, yb, zp, zp + 2.75, zp + 3.15, { tone: "hi", crease: "lo" }) : box(XS, ya, XE3 - XS, yb - ya, zp, H3 - 0.02, { tone: "hi", crease: "lo" });
      if (ve.S) pb += box(XS - 0.06, y + 0.45, 0.06, 0.82, zp, 2.05, osc) + box(XS - 0.06, y + 1.55, 0.06, 1.1, zp + 1.0, 1.1, vid) + box(XS - 0.4, y + 2.45, 0.34, 0.65, zp + 0.1, 0.55, { tone: "mid", className: "g3", crease: "none" });
      if (ve.N) pb += v3(zp);
      if (ve.E && t === "S") pb += box(XS + 1.0, yb, 0.82, 0.06, zp, 2.05, osc) + box(XS + 4.4, yb, 1.1, 0.06, zp + 1.0, 1.1, vid);
      if (ve.O && i === 0) pb += sidingO(XS, zp);
      put("mid", sm, pb, { x: 135, t0: tm, g: "fachada", bb: [XS - 0.06, XE3 + 0.06, ya - (ve.O ? 0.06 : 0), yb + (ve.E ? 0.06 : 0), zp, zp + (t === "V" ? 3.15 : H3 - 0.02)] });
      if (t === "V") {
        const s5 = 0.4 / (XE3 - XS), o = sheet([XS - 0.15, ya - 0.02, zp + 2.75 - 0.15 * s5], [XE3 - XS + 0.3, 0, (XE3 - XS + 0.3) * s5], [0, yb - ya + 0.04, 0], 0.08, { tone: "mid", crease: "none" })
          + lines([0.55, 1.1, 1.65, 2.2, 2.75].map((dy) => [[XS - 0.1, ya + dy, zp + 2.83 - 0.1 * s5], [XE3 + 0.1, ya + dy, zp + 3.23 + 0.1 * s5]]), { tone: "faint" });
        put("mid", sm, o, { x: 135, t0: tm + 0.6, g: "cubierta", bb: [XS - 0.06, XE3 + 0.15, ya, yb, zp + 3.16, zp + 3.35] }); continue; }
      const niveles = t === "S" ? [z1] : [z1, z2], ztop = niveles.at(-1) + H3 - 0.1, rz = roofZ(ztop + 0.02), xp = XE3 - 2.82;
      const conO = i === 0 || tipo3(i - 1) === "V", conE = t === "S" || tipo3(i + 1) === "V";
      niveles.forEach((z, n) => { const ultimo = n === niveles.length - 1;
        let o = ultimo ? prismaX([[XW, rz(XW) - 0.1], [xp, rz(xp) - 0.1], [XE3, rz(XE3) - 0.1]], ya, yb, z, { tone: "hi", crease: "lo" }) : box(XW, ya, XE3 - XW, yb - ya, z, H3 - 0.02, { tone: "hi", crease: "lo" });
        if (ve.S) o += box(XW - 0.06, y + 1.1, 0.06, 1.1, z + 1.0, 1.1, vid);
        if (ve.N) o += v3(z);
        if (ve.E && conE) {
          o += lines(Array.from({ length: 9 }, (_, j) => [[XW + 1.3 + j * 1.3, yb, z + 0.05], [XW + 1.3 + j * 1.3, yb, z + 2.6]]), { tone: "faint" });
          if (t === "S") o += box(XW + 2.2, yb, 1.1, 0.06, z + 1.0, 1.1, vid) + box(XW + 8.0, yb, 1.1, 0.06, z + 1.0, 1.1, vid);
          else o += box(XS - 0.92, yb, 0.82, 0.06, z, 2.05, osc); }
        if (ve.O && conO) o += sidingO(XW, z) + ladoO(z);
        put("mid", sm, o, { x: 135, t0: tm + 0.25 + n * 0.2, g: "fachada", bb: [XW - 0.06, XE3 + 0.06, ya - (ve.O ? 0.06 : 0), yb + (ve.E ? 0.06 : 0), z, ultimo ? rz(xp) - 0.095 : z + H3 - 0.02] }); });
      if (t === "T" && i % 3 === 1) continue;
      const y0t = t === "S" ? ya - 0.02 : yi(i) + 0.01, y1t = t === "S" ? yb + 0.02 : yi(i) + 2 * A3 - 0.01, w = y1t - y0t, xf = XW - 0.2, xb = XE3 + 0.2;
      const o = sheet([xb, y1t, rz(xb) - 0.1], [xp - xb, 0, rz(xp) - rz(xb)], [0, -w, 0], 0.1, { tone: "hi", crease: "none" })
        + sheet([xf, y0t, rz(xf) - 0.1], [xp - xf, 0, rz(xp) - rz(xf)], [0, w, 0], 0.1, { tone: "mid", crease: "none" })
        + lines(Array.from({ length: Math.round(w / 1.1) - 1 }, (_, j) => [[xf + 0.05, y0t + (j + 1) * 1.1, rz(xf + 0.05) + 0.005], [xp - 0.05, y0t + (j + 1) * 1.1, rz(xp - 0.05) + 0.005]]), { tone: "faint" })
        + box(xf - 0.16, y0t, 0.16, w, rz(xf) - 0.24, 0.16, { tone: "lo", crease: "none" });
      put("mid", sm, o, { x: 135, t0: tm + 0.7, g: "cubierta", bb: [xf - 0.16, xb, y0t, y1t, rz(xp) - 0.09, rz(xp) + 0.05] });
    }
    else for (let i = 0; i < 22; i++) { const t = tipo3(i), y = yi(i), ya = y + 0.03, yb = y + A3 - 0.03, K = KS(i), tm = tAt(sm, 100) - 0.9 + i * 0.07;
      // planta baja (7,92 m): puerta, ventana y equipo de aire hacia el frente; el cuerpo bajo, con techo propio al 5 % que cae hacia el frente
      let pb = t === "V" ? cunaX(XS, XE3, ya, yb, zp, zp + 2.75, zp + 3.15, { tone: "hi", crease: "lo" }) : box(XS, ya, XE3 - XS, yb - ya, zp, H3 - 0.02, { tone: "hi", crease: "lo" });
      pb += box(XS - 0.06, y + 0.45, 0.06, 0.82, zp, 2.05, osc) + box(XS - 0.06, y + 1.55, 0.06, 1.1, zp + 1.0, 1.1, vid) + box(XS - 0.4, y + 2.45, 0.34, 0.65, zp + 0.1, 0.55, { tone: "mid", className: "g3", crease: "none" });
      if (t === "S") pb += box(XS + 1.0, yb, 0.82, 0.06, zp, 2.05, osc) + box(XS + 4.4, yb, 1.1, 0.06, zp + 1.0, 1.1, vid);
      put("mid", sm, pb, { x: 135, key: K + 0.1, t0: tm, g: "fachada" });
      if (t === "V") {                                                                       // chapa del cuerpo bajo, al 5 %
        const s5 = 0.4 / (XE3 - XS), o = sheet([XS - 0.15, ya - 0.02, zp + 2.75 - 0.15 * s5], [XE3 - XS + 0.3, 0, (XE3 - XS + 0.3) * s5], [0, yb - ya + 0.04, 0], 0.08, { tone: "mid", crease: "none" })
          + lines([0.55, 1.1, 1.65, 2.2, 2.75].map((dy) => [[XS - 0.1, ya + dy, zp + 2.83 - 0.1 * s5], [XE3 + 0.1, ya + dy, zp + 3.23 + 0.1 * s5]]), { tone: "faint" });
        put("mid", sm, o, { x: 135, key: K + 0.12, t0: tm + 0.6, g: "cubierta" }); continue; }
      // pisos altos de 13,52 m (dos en las torres, uno en el bloque esquina); el último sigue la cubierta de dos pendientes
      const niveles = t === "S" ? [z1] : [z1, z2], ztop = niveles.at(-1) + H3 - 0.1, rz = roofZ(ztop + 0.02);
      niveles.forEach((z, n) => { const ultimo = n === niveles.length - 1;
        let o = ultimo ? prismaX([[XW, rz(XW) - 0.1], [XE3 - 2.82, rz(XE3 - 2.82) - 0.1], [XE3, rz(XE3) - 0.1]], ya, yb, z, { tone: "hi", crease: "lo" }) : box(XW, ya, XE3 - XW, yb - ya, z, H3 - 0.02, { tone: "hi", crease: "lo" });
        o += box(XW - 0.06, y + 1.1, 0.06, 1.1, z + 1.0, 1.1, vid);
        // lateral que da al cuerpo bajo siguiente (o al extremo): siding y puerta de ingreso desde el descanso
        if (t === "S" || tipo3(i + 1) === "V") {
          o += lines(Array.from({ length: 9 }, (_, j) => [[XW + 1.3 + j * 1.3, yb, z + 0.05], [XW + 1.3 + j * 1.3, yb, z + 2.6]]), { tone: "faint" });
          if (t === "S") o += box(XW + 2.2, yb, 1.1, 0.06, z + 1.0, 1.1, vid) + box(XW + 8.0, yb, 1.1, 0.06, z + 1.0, 1.1, vid);
          else o += box(XS - 0.92, yb, 0.82, 0.06, z, 2.05, osc); }
        put("mid", sm, o, { x: 135, key: K + 0.2 + n * 0.1, t0: tm + 0.25 + n * 0.2, g: "fachada" }); });
      // cubierta de chapa sinusoidal: faja del fondo al 12 % y faldón largo al 3 % hacia el frente, con canaleta
      if (t === "T" && i % 3 === 1) continue;                                                  // la torre lleva un solo techo
      const y0t = t === "S" ? ya - 0.02 : yi(i) + 0.01, y1t = t === "S" ? yb + 0.02 : yi(i) + 2 * A3 - 0.01, w = y1t - y0t;
      const xp = XE3 - 2.82, xf = XW - 0.2, xb = XE3 + 0.2;
      const o = sheet([xb, y1t, rz(xb) - 0.1], [xp - xb, 0, rz(xp) - rz(xb)], [0, -w, 0], 0.1, { tone: "hi", crease: "none" })
        + sheet([xf, y0t, rz(xf) - 0.1], [xp - xf, 0, rz(xp) - rz(xf)], [0, w, 0], 0.1, { tone: "mid", crease: "none" })
        + lines(Array.from({ length: Math.round(w / 1.1) - 1 }, (_, j) => [[xf + 0.05, y0t + (j + 1) * 1.1, rz(xf + 0.05) + 0.005], [xp - 0.05, y0t + (j + 1) * 1.1, rz(xp - 0.05) + 0.005]]), { tone: "faint" })
        + box(xf - 0.16, y0t, 0.16, w, rz(xf) - 0.24, 0.16, { tone: "lo", crease: "none" });
      put("top", sm, o, { x: 135, key: 30 + i * 0.1, t0: tm + 0.7, g: "cubierta" });
    }
    // 8 escaleras metálicas de dos tramos de 0,90 m: descansos a +1,45 y +4,35 delante, y a +2,90 y +5,80 junto a los módulos
    const esc3 = (yS) => {
      const yA = yS + 0.45, yB = yS + 1.95, xn = XS - 1.2, xf = XS - 3.1, m1 = zp + 1.45, m2 = zp + 4.35;
      const des = (x0, x1, z) => box(x0, yS + 0.3, x1 - x0, 2.7, z - 0.1, 0.1, { tone: "lo" });
      const post = [[XS - 4.15, yS + 0.35], [XS - 3.15, yS + 0.35], [XS - 4.15, yS + 2.95], [XS - 3.15, yS + 2.95]];
      return post.map(([x, y]) => box(x - 0.09, y - 0.09, 0.18, 0.17, 0.22, 0.03, { tone: "lo", crease: "none" })).join("")
        + escaleraX(xn, yA, 0.22, m1, -1, xn - xf, 0.9) + des(XS - 4.2, xf, m1) + escaleraX(xf, yB, m1, z1, 1, xn - xf, 0.9) + des(xn, XS - 0.03, z1)
        + escaleraX(xn, yA, z1, m2, -1, xn - xf, 0.9) + lines(post.map(([x, y]) => [[x, y, 0.25], [x, y, m2 - 0.1]]), { tone: "lo" }) + des(XS - 4.2, xf, m2) + escaleraX(xf, yB, m2, z2, 1, xn - xf, 0.9) + des(xn, XS - 0.03, z2)
        + lines([[[XS - 4.2, yS + 0.3, m2 + 1.0], [XS - 4.2, yS + 3.0, m2 + 1.0]], [[XS - 4.2, yS + 0.3, m2], [XS - 4.2, yS + 0.3, m2 + 1.0]], [[XS - 4.2, yS + 3.0, m2], [XS - 4.2, yS + 3.0, m2 + 1.0]]], { tone: "mid" });
    };
    [-1, 2, 5, 8, 11, 14, 17, 20].forEach((i, n) => put("mid", se, esc3(yi(i)), { x: 135, key: KS(i) + 0.25, t0: tAt(se, 100) + n * 0.18, g: "estructura", bb: [XS - 4.24, XS - 0.06, yi(i) + 0.26, yi(i) + 3.04, 0.22, z2 + 1.0] }));
    // 15 cocheras cubiertas bajo los voladizos (una por módulo alto)
    put("marks", se, lines([...ejesD.map((k) => [[XW + 0.3, yi(k), 0.24], [FD - 0.35, yi(k), 0.24]])], { tone: "mid" }), { x: 140, key: 65 });
    put("marks", sf, plano(rect(142.2, Y3, 143.8, 147.2), 0.24, { clase: "g1", borde: "lo" }) + lines([[[127, 64, 0.3], [161.6, 64, 0.3]], [[127, 149.4, 0.3], [180.6, 149.4, 0.3]], [[127, 64, 0.3], [127, 149.4, 0.3]], [[161.6, 64, 0.3], [180.6, 149.4, 0.3]]], { tone: "mid" }), { x: 140, key: 66 });
    const pick = (x, y) => box(x - 0.95, y - 2.6, 1.9, 5.2, 0.45, 0.75, { tone: "mid", className: "g3" }) + box(x - 0.9, y - 1.4, 1.8, 2.0, 1.2, 0.75, { tone: "hi", className: "glass", crease: "lo" });
    [[146.5, 108], [146.5, 113], [146.5, 121]].forEach(([x, y], i) => put("mid", sf, pick(x, y), { x, key: kd(x, y, 1), t0: tAt(sf, 100) + 0.3 + i * 0.3, bb: [x - 0.95, x + 0.95, y - 2.6, y + 2.6, 0.45, 1.95] }));
  }
  // ---- módulo de Etapa 3 en corte, ampliado 8 veces: eje largo sobre y, abierto hacia −x y +y ----
  // línea de referencia desde la tira de Etapa 3 hasta el pedestal. En las giradas une dos cámaras: va en pantalla, del punto
  // del predio (cámara P) al borde del pedestal (cámara P0) más cercano, con un punto en cada extremo
  if (GQ === 0) put("marks", S["Etapa 3 · Chasis metálico"], grupo("lacc", lines([[[142.4, 132.35, 0.3], [ox - 2.5, 132.35, 0.3]]], { tone: "mid", dashed: true })), { x: 150, key: 90, g: "estructura" });
  else { const cand = [0.2, 0.4, 0.6, 0.8].flatMap((f) => [[ox - 2.5, oy - 2.5 + f * (LMOD * s + 10)], [ox - 2.5 + f * (WMOD * s + 5), oy - 2.5]]);
    // el par más cercano en pantalla entre la franja de atrás de la Etapa 3 (x = 142,4) y el borde del pedestal
    let pc = null, pe = null, dm = Infinity;
    for (let yy = 77; yy <= 145; yy += 4) { const p = at([142.4, yy, 0.3]); for (const q of cand) { const r = TS.at([...q, zb]), d = Math.hypot(r[0] - p[0], r[1] - p[1]); if (d < dm) { dm = d; pc = p; pe = q; } } }
    put("marks", S["Etapa 3 · Chasis metálico"], grupo("lacc", Ln(k.pathOf([pc, TS.at([...pe, zb])]), { tone: "mid", dashed: true })) + D_([pc], { size: 0.7, tone: "mid" }), { x: 150, key: 90, g: "estructura" });
    put("top", S["Etapa 3 · Chasis metálico"], TS.D_([TS.at([...pe, zb])], { size: 0.7, tone: "mid" }), { key: 99, g: "estructura" }); }
  {
    // lámina sobre el pedestal: se dibuja con la cámara del soporte, que no gira (en la vista original es la misma)
    const { box, lines, bar, cyl, sheet, at, D_ } = TS;
    const su = (s * LMOD) / 7.3, sv = (s * WMOD) / 3.4;
    const WX = (v) => ox + (3.4 - v) * sv, WY = (u) => oy + u * su, WZ = (z) => zb + z * s, W = (u, v, z) => [WX(v), WY(u), WZ(z)];
    const M = (u, v, lu, lv, z, h, st) => box(WX(v + lv), WY(u), lv * sv, lu * su, WZ(z), h * s, st);
    const ML = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const MB = (a, b, w, h, side, st = { tone: "mid" }) => bar(W(...a), W(...b), w * s, h * s, side, st);
    const g = (n) => S["Etapa 3 · " + n], dK = (u, v) => 20 + (10 * (0.52 * v + 0.66 * u)) / 6.586;
    const det = (paso, key, svg, grupoPieza, dt = 0) => put("top", paso, svg, { key: 100 + key, t0: tAt(paso) + dt, g: grupoPieza });
    const zc = 0.56, zf = zc + 0.505, zw = zc + 0.16, AP = [0.15, 2.55, 7.15].flatMap((u) => [0.2, 3.2].map((v) => [u, v]));     // filas A, B y C del replanteo, sobre los dos bordes
    // fundación: cabeza del pilote, cabezal y placa base doble de 300 × 280 (el borde del módulo es eje compartido) con anclajes
    AP.forEach(([u, v], i) => {
      det(g("Pilotes"), 1 + i * 0.01, cyl(WX(v), WY(u), 0.15 * s, zb, 0.1 * s, { tone: "mid" }, 20) + D_([at(W(u, v, 0.11))], { size: 0.9, tone: "hi" }), "fundaciones", i * 0.25);
      det(g("Cabezales"), 2 + dK(u, v) * 0.01, M(u - 0.3, v - 0.2, 0.6, 0.4, 0, 0.5, { tone: "lo", crease: "lo" }), "fundaciones", i * 0.25);
      det(g("Placas de anclaje"), 3 + dK(u, v) * 0.01, M(u - 0.13, v - 0.165, 0.26, 0.33, 0.5, 0.03, { tone: "hi", crease: "none" }) + D_([[-0.09, -0.12], [0.09, -0.12], [-0.09, 0.12], [0.09, 0.12]].map(([a, b]) => at(W(u + a, v + b, 0.535))), { size: 0.5, tone: "hi" }), "estructura", i * 0.2);
    });
    // chasis: marco inferior y superior de doble caño de 80 × 80, y parantes
    const marco = (z) => MB([0, 0.04, z], [7.3, 0.04, z], 0.08, 0.16, [1, 0, 0]) + MB([0.04, 0, z], [0.04, 3.4, z], 0.08, 0.16, [0, 1, 0]) + MB([2.55, 0, z], [2.55, 3.4, z], 0.08, 0.16, [0, 1, 0]) + MB([7.26, 0, z], [7.26, 3.4, z], 0.08, 0.16, [0, 1, 0]) + MB([0, 3.36, z], [7.3, 3.36, z], 0.08, 0.16, [1, 0, 0]);
    det(g("Chasis metálico"), 4, marco(zc + 0.08), "estructura");
    [[0, 0], [2.55, 0], [7.3, 0], [0, 3.4], [2.55, 3.4], [7.3, 3.4]].forEach(([u, v], i) => { const uu = Math.min(Math.max(u, 0.04), 7.26), vv = Math.min(Math.max(v, 0.08), 3.32);
      det(g("Chasis metálico"), dK(u, v) + 0.3, MB([uu, vv, zw], [uu, vv, zw + 2.6], 0.16, 0.08, [1, 0, 0]), "estructura", 0.5 + i * 0.2); });
    det(g("Chasis metálico"), 34, marco(zw + 2.6 + 0.08), "estructura", 1.8);
    // piso: vigas reticuladas cada 60 cm y doble placa OSB (se deja un tramo a la vista)
    for (let i = 0; i < 12; i++) { const u = 0.35 + i * 0.6, a = zc + 0.16, b = zc + 0.44, zz = [];
      for (let j = 0; j < 8; j++) zz.push([[u, 0.1 + j * 0.4, j % 2 ? b : a], [u, 0.5 + j * 0.4, j % 2 ? a : b]]);
      det(g("Piso del módulo"), 6 + i * 0.01, ML([[[u, 0.08, a], [u, 3.32, a]], [[u, 0.08, b], [u, 3.32, b]], [[u, 0.08, a], [u, 0.08, b]], [[u, 3.32, a], [u, 3.32, b]], ...zz], { tone: "lo" }), "estructura", i * 0.1); }
    det(g("Piso del módulo"), 7, M(0, 0, 6.1, 3.4, zc + 0.45, 0.03, { tone: "mid", crease: "lo" }) + M(0, 0, 5.8, 3.4, zc + 0.48, 0.025, { tone: "hi", crease: "lo" }), "estructura", 1.4);
    // aislación de celulosa: 140 mm en piso y 70 mm en muros (con los montantes a la vista)
    det(g("Aislación"), 5.5, M(0.1, 0.1, 6.5, 3.2, zc + 0.2, 0.14, { tone: "lo", className: "g1", crease: "none" }), "estructura");
    det(g("Aislación"), 11, M(0.07, 0, 6.63, 0.07, zw, 2.6, { tone: "hi", className: "g1", crease: "none" }) + ML(Array.from({ length: 11 }, (_, i) => [[0.6 + i * 0.6, 0.072, zw], [0.6 + i * 0.6, 0.072, zw + 2.6]]), { tone: "lo" }), "fachada", 0.5);
    det(g("Aislación"), 11.1, M(0, 0.07, 0.07, 2.63, zw, 2.6, { tone: "hi", className: "g1", crease: "none" }) + ML([0.6, 1.2, 1.8, 2.4].map((v) => [[0.072, v, zw], [0.072, v, zw + 2.6]]), { tone: "lo" }), "fachada", 1.0);
    // envolvente: siding OSB de 9,5 mm sobre barrera de viento y agua (se ven en el borde del corte)
    det(g("Envolvente"), 9, M(0, -0.045, 7.3, 0.033, zc, 2.92, { tone: "hi", crease: "lo" }) + M(-0.045, -0.045, 0.033, 3.445, zc, 2.92, { tone: "hi", crease: "lo" })
      + ML(Array.from({ length: 14 }, (_, i) => [[7.0, -0.011, zc + 0.2 + i * 0.19], [7.3, -0.011, zc + 0.2 + i * 0.19]]).concat(Array.from({ length: 14 }, (_, i) => [[-0.011, 3.05, zc + 0.2 + i * 0.19], [-0.011, 3.4, zc + 0.2 + i * 0.19]])), { tone: "lo" }), "fachada");
    det(g("Envolvente"), 10, M(0, -0.012, 7.0, 0.012, zc, 2.92, { tone: "mid", className: "g2", crease: "none" }) + M(-0.012, 0, 0.012, 3.05, zc, 2.92, { tone: "mid", className: "g2", crease: "none" }), "fachada", 0.8);
    // interiores: piso vinílico símil madera; dormitorio al fondo, baño y placard al medio, estar y cocina adelante
    det(g("Interiores"), 8, M(0, 0, 5.5, 3.4, zf, 0.012, { tone: "hi", className: "g1", crease: "none" }) + ML(Array.from({ length: 16 }, (_, i) => [[0.08, 0.2 + i * 0.2, zf + 0.014], [5.5, 0.2 + i * 0.2, zf + 0.014]]), { tone: "faint" }), "interior");
    const tab = (u, v, lu, lv) => M(u, v, lu, lv, zf, 1.2, { tone: "hi", crease: "lo" }) + M(u, v, lu, lv, zf + 1.2, 0.012, { tone: "lo", className: "dk", crease: "none" });
    const mueble = (u, v, svg, dt) => det(g("Interiores"), dK(u, v), svg, "interior", dt);
    mueble(0.2, 0.2, M(0.25, 0.12, 1.9, 0.95, zf, 0.3, { tone: "mid" }) + M(0.25, 0.12, 1.9, 0.95, zf + 0.3, 0.17, { tone: "hi", crease: "lo" }) + M(0.3, 0.2, 0.42, 0.8, zf + 0.47, 0.1, { tone: "hi", className: "g1", crease: "lo" }), 0.4);
    mueble(0.2, 2.2, M(0.25, 2.2, 1.9, 0.95, zf, 0.3, { tone: "mid" }) + M(0.25, 2.2, 1.9, 0.95, zf + 0.3, 0.17, { tone: "hi", crease: "lo" }) + M(0.3, 2.28, 0.42, 0.8, zf + 0.47, 0.1, { tone: "hi", className: "g1", crease: "lo" }), 0.5);
    mueble(2.6, 1.0, tab(2.6, 0.07, 0.08, 2.3), 0.7);
    mueble(2.7, 0.3, cyl(WX(0.45), WY(3.05), 0.2 * s, WZ(zf), 0.4 * s, { tone: "hi" }, 16) + M(2.7, 0.3, 0.18, 0.4, zf, 0.8, { tone: "hi", crease: "lo" }), 0.8);
    mueble(3.4, 0.1, M(3.4, 0.1, 0.75, 0.75, zf, 0.06, { tone: "mid" }) + ML([[[3.44, 0.82, zf + 0.07], [3.44, 0.82, zf + 2.0]], [[3.44, 0.82, zf + 2.0], [3.6, 0.82, zf + 2.0]]], { tone: "mid" }), 0.85);
    mueble(2.72, 1.05, M(2.7, 1.1, 0.5, 0.42, zf, 0.85, { tone: "hi", crease: "lo" }) + M(2.77, 1.16, 0.36, 0.3, zf + 0.85, 0.02, { tone: "lo", className: "glass", crease: "none" }), 0.9);
    mueble(3.4, 1.6, tab(2.68, 1.6, 1.54, 0.08), 0.95); mueble(4.2, 0.8, tab(4.2, 0.07, 0.08, 1.61), 1.0);
    mueble(2.75, 1.75, M(2.72, 1.72, 0.6, 1.3, zf, 2.0, { tone: "hi", crease: "lo" }) + ML([[[3.322, 2.37, zf], [3.322, 2.37, zf + 2.0]]], { tone: "lo" }), 1.05);
    mueble(4.4, 0.1, M(4.4, 0.09, 1.7, 0.6, zf, 0.9, { tone: "hi", crease: "lo" }) + M(4.55, 0.2, 0.55, 0.4, zf + 0.9, 0.02, { tone: "lo", className: "dk", crease: "none" }) + M(5.35, 0.2, 0.5, 0.4, zf + 0.9, 0.02, { tone: "lo", className: "g2", crease: "none" }) + ML([[[4.4, 0.69, zf + 0.45], [6.1, 0.69, zf + 0.45]], [[5.25, 0.69, zf], [5.25, 0.69, zf + 0.9]]], { tone: "faint" }), 1.2);
    mueble(6.15, 0.1, M(6.15, 0.09, 0.6, 0.62, zf, 1.75, { tone: "hi", crease: "lo" }) + ML([[[6.15, 0.712, zf + 1.1], [6.75, 0.712, zf + 1.1]]], { tone: "lo" }), 1.3);
    mueble(4.6, 2.1, M(4.55, 2.15, 0.42, 0.42, zf, 0.45, { tone: "mid" }) + M(4.55, 2.15, 0.05, 0.42, zf + 0.45, 0.45, { tone: "mid" }), 1.4);
    mueble(5.2, 2.0, M(5.1, 1.95, 0.8, 0.8, zf + 0.7, 0.05, { tone: "hi", crease: "lo" }) + [[5.15, 2.0], [5.85, 2.0], [5.15, 2.7], [5.85, 2.7]].map(([a, b]) => M(a - 0.025, b - 0.025, 0.05, 0.05, zf, 0.7, { tone: "mid", crease: "none" })).join(""), 1.45);
    mueble(6.0, 2.1, M(6.03, 2.15, 0.42, 0.42, zf, 0.45, { tone: "mid" }) + M(6.4, 2.15, 0.05, 0.42, zf + 0.45, 0.45, { tone: "mid" }), 1.5);
    det(g("Interiores"), 40, M(0, 0, 2.9, 3.4, zw + 2.57, 0.03, { tone: "hi", crease: "lo" }) + ML(Array.from({ length: 13 }, (_, i) => [[0, 0.25 + i * 0.25, zw + 2.602], [2.9, 0.25 + i * 0.25, zw + 2.602]]), { tone: "faint" }), "interior", 1.9);
    // aberturas: aluminio negro con doble vidrio, y puerta de ingreso hacia la galería
    const vent = (u, lu, z, h) => M(u - 0.05, 0.07, lu + 0.1, 0.012, zf + z - 0.05, h + 0.1, { tone: "lo", className: "dk", crease: "none" }) + M(u, 0.082, lu, 0.012, zf + z, h, { tone: "hi", className: "glass", crease: "none" }) + ML([[[u + lu / 2, 0.095, zf + z], [u + lu / 2, 0.095, zf + z + h]]], { tone: "mid" });
    det(g("Aberturas"), 12, vent(4.7, 1.2, 1.1, 1.0), "interior");
    det(g("Aberturas"), 12.2, M(0.07, 1.2, 0.012, 1.1, zf + 0.95, 1.2, { tone: "lo", className: "dk", crease: "none" }) + M(0.082, 1.25, 0.012, 1.0, zf + 1.0, 1.1, { tone: "hi", className: "glass", crease: "none" }), "interior", 0.4);
    det(g("Aberturas"), dK(7.3, 0.6) + 0.5, MB([7.26, 0.12, zf], [7.26, 0.12, zf + 2.1], 0.06, 0.06, [1, 0, 0], { tone: "lo", className: "dk" }) + MB([7.26, 1.06, zf], [7.26, 1.06, zf + 2.1], 0.06, 0.06, [1, 0, 0], { tone: "lo", className: "dk" }) + M(7.22, 0.15, 0.05, 0.88, zf, 2.05, { tone: "hi", crease: "lo" }) + D_([at(W(7.28, 0.92, zf + 1.0))], { size: 0.8, tone: "hi" }), "interior", 0.8);
    // climatización: equipos split frío-calor de 3.000 W
    det(g("Climatización"), 12.5, M(4.9, 0.085, 0.8, 0.2, zf + 2.2, 0.28, { tone: "hi", lit: true, crease: "lo" }) + ML([[[4.92, 0.29, zf + 2.24], [5.68, 0.29, zf + 2.24]]], { tone: "lo" }), "interior");
    det(g("Climatización"), 12.6, M(0.085, 0.3, 0.2, 0.8, zf + 2.2, 0.28, { tone: "hi", lit: true, crease: "lo" }), "interior", 0.5);
    // cubierta del cuerpo bajo: celulosa de 100 mm y chapa sinusoidal al 5 %, que cae hacia el frente (cubre solo un tramo, para dejar ver el interior)
    det(g("Cubierta"), 41, M(0, 0, 2.65, 3.4, zw + 2.76, 0.1, { tone: "hi", className: "g1", crease: "lo" }), "cubierta");
    { const zh = zw + 2.76 + 0.3, p = 0.05 * (LMOD / 7.3), zr = (u) => zh + 0.04 - p * (u + 0.2);   // 5 %: u en unidades del módulo (7,3 = 7,92 m)
      det(g("Cubierta"), 42, sheet(W(-0.2, 3.6, zh + 0.04), [0, 2.8 * su, -p * 2.8 * s], [3.8 * sv, 0, 0], 0.04 * s, { tone: "mid", crease: "lo" })
        + ML(Array.from({ length: 13 }, (_, i) => [[-0.2, 3.5 - i * 0.3, zr(-0.2) + 0.002], [2.6, 3.5 - i * 0.3, zr(2.6) + 0.002]]), { tone: "faint" }), "cubierta", 0.7); }
  }
  // ---- taller: tandas de casas de Etapa 1 y bloques de Etapa 2 en producción (después viajan a Añelo) ----
  const casaTaller = (x, y, tono) => cuerpoCasa({ mc: x, y, cara: 1 }, 0.3, tono);
  {
    const se = S["Etapa 1 · Estructura en taller"], sce = S["Etapa 1 · Cerramientos en taller"], ste = S["Etapa 1 · Terminaciones en taller"], sm = S["Etapa 1 · Montaje en Añelo"];
    for (let i = 0; i < 4; i++) { const x = TX + 4 + i * 15.5, y = TY + 5.5, f = i * 0.3, zt = 0.3 + 2.68;
      const caja = (x0, y0, w, d) => [[0, 0], [w, 0], [w, d], [0, d]].flatMap(([a, b], j, arr) => { const [c, e] = arr[(j + 1) % 4]; return [[[x0 + a, y0 + b, 0.3], [x0 + a, y0 + b, zt]], [[x0 + a, y0 + b, zt], [x0 + c, y0 + e, zt]], [[x0 + a, y0 + b, 0.3], [x0 + c, y0 + e, 0.3]]]; });
      const mont = [1.5, 3, 4.5, 6, 7.5, 9].flatMap((u) => [[[x + u, y + 5.97, 0.3], [x + u, y + 5.97, zt]]]);
      put("mid", se, lines([...caja(x + 2.98, y + 0.03, 4.8, 2.94), ...caja(x + 0.06, y + 3, 10.52, 2.97)], { tone: "mid" }) + lines(mont, { tone: "lo" }), { key: kd(x + 5, y + 3, 1), t0: tAt(se) + f, t1: tAt(sce) + f + 0.3, bb: [x, x + 10.6, y, y + 6, 0.3, zt] });
      put("mid", sce, casaTaller(x, y, "lo"), { key: kd(x + 5, y + 3, 1), t0: tAt(sce) + f, t1: tAt(ste) + f + 0.3, bb: [x, x + 10.7, y, y + 6, 0.3, 3.5] });
      // terminada en el taller: en las giradas, las aberturas de la cara que se ve (las de la casa del barrio)
      const ab = GQ === 0 ? box(x + 2.92, y + 0.4, 0.06, 0.8, 0.3, 2.05, osc) + box(x + 2.92, y + 1.7, 0.06, 0.8, 0.87, 1.5, vid)
        : si(ve.S, box(x + 2.92, y + 0.4, 0.06, 0.8, 0.3, 2.05, osc) + box(x + 2.92, y + 1.7, 0.06, 0.8, 0.87, 1.5, vid)) + si(ve.N, box(x + 7.78, y + 0.4, 0.06, 0.8, 0.3, 2.05, osc) + box(x + 7.78, y + 1.7, 0.06, 0.8, 0.87, 1.5, vid))
          + si(ve.O, [2.17, 7.85].map((a) => box(x + a, y + 2.94, 0.6, 0.06, 0.87, 1.5, vid)).join(""));
      put("mid", ste, casaTaller(x, y, "hi") + ab, { key: kd(x + 5, y + 3, 1), t0: tAt(ste) + f, t1: tAt(sm, 20) + 0.4 + i * 0.5, bb: [x, x + 10.7, y, y + 6, 0.3, 3.5] }); }
    const s2 = S["Etapa 2 · Producción en taller"], m2 = S["Etapa 2 · Traslado y montaje"];
    if (GQ !== 0) for (let i = 0; i < 3; i++) { const x = TX + 5 + i * 20, y = TY + 3;     // giradas: los tres módulos ordenados de atrás hacia adelante; la puerta y la ventana, en la punta que se ve
      put("mid", s2, porProf([0, 3.05, 6.1].map((dx) => [[x + dx + 1.5, y + 5, 1.7], box(x + dx, y, 3, 10, 0.3, H, { tone: "hi", crease: "lo" }) + si(ve.E, box(x + dx + 0.5, y + 10, 0.9, 0.06, 0.3, 2.05, osc) + box(x + dx + 1.7, y + 10, 1.0, 0.06, 1.3, 1.1, vid))
        + si(ve.O, box(x + dx + 0.5, y - 0.06, 0.9, 0.06, 0.3, 2.05, osc) + box(x + dx + 1.7, y - 0.06, 1.0, 0.06, 1.3, 1.1, vid))])), { t0: tAt(s2) + i * 0.5, t1: tAt(m2, 100) + 0.4 + i * 0.6, bb: [x, x + 9.1, y - 0.06, y + 10.06, 0.3, 0.3 + H] }); }
    else for (let i = 0; i < 3; i++) { const x = TX + 5 + i * 20, y = TY + 3;
      put("mid", s2, [0, 3.05, 6.1].map((dx) => box(x + dx, y, 3, 10, 0.3, H, { tone: "hi", crease: "lo" }) + box(x + dx + 0.5, y + 10, 0.9, 0.06, 0.3, 2.05, osc) + box(x + dx + 1.7, y + 10, 1.0, 0.06, 1.3, 1.1, vid)).join(""), { key: kd(x + 4, y + 6, 1), t0: tAt(s2) + i * 0.5, t1: tAt(m2, 100) + 0.4 + i * 0.6 }); }
  }
  // ---- 30 Álamos Club (plano general): canchas, gimnasio, paddle, quincho y vestuarios, pileta, edificios ----
  {
    const st = S["Álamos Club"], z = 0.18;
    put("pad", st, plano(CLUB, 0.1, { tono: 3, borde: "mid" }), { x: 100, key: 70, frac: 0.1 });
    for (const [x0, y0, x1, y1] of [[61.2, 6.4, 93.3, 25.8], [63.6, 32.6, 96.8, 53.0]]) { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const area = (x, sg) => [[[x, cy - 5, z], [x + sg * 4.5, cy - 5, z]], [[x + sg * 4.5, cy - 5, z], [x + sg * 4.5, cy + 5, z]], [[x + sg * 4.5, cy + 5, z], [x, cy + 5, z]]];
      put("marks", st, plano(rect(x0, y0, x1, y1), 0.14, { clase: "acc", borde: "hi" }) + lines([[[cx, y0 + 1, z], [cx, y1 - 1, z]], ...area(x0 + 1, 1), ...area(x1 - 1, -1), [[x0 + 1, y0 + 1, z], [x1 - 1, y0 + 1, z]], [[x0 + 1, y1 - 1, z], [x1 - 1, y1 - 1, z]], [[x0 + 1, y0 + 1, z], [x0 + 1, y1 - 1, z]], [[x1 - 1, y0 + 1, z], [x1 - 1, y1 - 1, z]]], { tone: "hi" }) + Ln(k.planOutline({ x: cx - 3.6, y: cy - 3.6, w: 7.2, d: 7.2, r: 3.6 }, z, P, 16), { tone: "hi" }), { x: cx, key: 71 });
      put("mid", st, lines([[x0 + 1, cy - 1.5], [x0 + 1, cy + 1.5], [x1 - 1, cy - 1.5], [x1 - 1, cy + 1.5]].map(([x, y]) => [[x, y, 0.14], [x, y, 2.2]]).concat([[[x0 + 1, cy - 1.5, 2.2], [x0 + 1, cy + 1.5, 2.2]], [[x1 - 1, cy - 1.5, 2.2], [x1 - 1, cy + 1.5, 2.2]]]), { tone: "mid" }), { x: cx, key: kd(cx, cy, 1), bb: [x0 + 1, x1 - 1, cy - 1.5, cy + 1.5, 0.14, 2.2] }); }
    // gimnasio (platea al aire libre)
    put("marks", st, plano(rect(95.6, 4.8, 107.8, 26.3), 0.14, { clase: "g1", borde: "lo" }) + plano(rect(99, 22.5, 107, 25.6), 0.16, { clase: "g3", borde: "lo" }), { x: 100, key: 72 });
    for (const [x0, y0, x1, y1] of [[109.9, 5.0, 121.9, 25.8], [123.0, 4.0, 135.0, 24.9]]) { const cy = (y0 + y1) / 2, cx = (x0 + x1) / 2;
      put("marks", st, plano(rect(x0, y0, x1, y1), 0.14, { clase: "g2", borde: "hi" }) + lines([[[x0, cy, z], [x1, cy, z]], [[cx, y0 + 3.5, z], [cx, y1 - 3.5, z]], [[x0, y0 + 3.5, z], [x1, y0 + 3.5, z]], [[x0, y1 - 3.5, z], [x1, y1 - 3.5, z]]], { tone: "hi" }), { x: x0, key: 73 });
      put("mid", st, lines([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [[x, y, 0.14], [x, y, 3.2]]).concat([[[x0, y0, 3.2], [x1, y0, 3.2]], [[x1, y0, 3.2], [x1, y1, 3.2]], [[x1, y1, 3.2], [x0, y1, 3.2]], [[x0, y1, 3.2], [x0, y0, 3.2]], [[x0, cy, 0.14], [x0, cy, 1.0]], [[x1, cy, 0.14], [x1, cy, 1.0]], [[x0, cy, 1.0], [x1, cy, 1.0]]]), { tone: "lo" }), { x: x0, key: kd(cx, cy, 1.6), bb: [x0, x1, y0, y1, 0.14, 3.2] }); }
    // quincho con parrilleros, vestuarios y vivienda del intendente: 11,0 × 23,7 m, muros de bloque y cubierta metálica reticulada
    if (GQ !== 0) { const [x0, y0, w, d] = [98.9, 30.7, 11.0, 23.7], zt = 2.75, t0 = tAt(st, 100) + 0.8;
      // quincho en las vistas giradas: cada pieza con su caja. Las caras que la vista original mostraba (−x y +y) quedan como
      // allí; las otras, sin aberturas ubicables en «Fachada Quincho.pdf» (una sola fachada, sin orientación), con el despiece
      // de los muros de bloque
      const hil = (pts) => lines([0.6, 1.1, 1.6, 2.1].flatMap((dz) => pts.map(([a, b]) => [[...a, 0.15 + dz], [...b, 0.15 + dz]])), { tone: "faint" });
      put("mid", st, box(x0 + 0.6, y0 + 9.2, w - 1.2, d - 9.8, 0.15, 2.6, { tone: "hi", crease: "lo" })
        + si(ve.S, hil([[[x0 + 0.58, y0 + 9.2], [x0 + 0.58, y0 + d - 0.6]]]) + [10.2, 13.6, 20.0].map((dy) => box(x0 + 0.54, y0 + dy, 0.06, 0.9, 0.15, 2.05, osc)).join("") + box(x0 + 0.54, y0 + 17.0, 0.06, 1.6, 1.3, 0.8, vid))
        + si(ve.E, hil([[[x0 + 0.6, y0 + d - 0.58], [x0 + w - 0.6, y0 + d - 0.58]]]) + box(x0 + 2.2, y0 + d - 0.6, 3.2, 0.06, 0.4, 2.0, { tone: "lo", className: "g2", crease: "none" }))
        + si(ve.N, hil([[[x0 + w - 0.58, y0 + 9.2], [x0 + w - 0.58, y0 + d - 0.6]]])) + si(ve.O, hil([[[x0 + 0.6, y0 + 9.18], [x0 + w - 0.6, y0 + 9.18]]])),
        { x: x0, t0, bb: [x0 + 0.54, x0 + w - 0.56, y0 + 9.18, y0 + d - 0.54, 0.15, zt] });
      put("mid", st, box(x0 + 0.6, y0 + 0.6, 0.3, 8.6, 0.15, 2.6, { tone: "hi", crease: "lo" }), { x: x0, t0, bb: [x0 + 0.6, x0 + 0.9, y0 + 0.6, y0 + 9.2, 0.15, zt] });
      put("mid", st, box(x0 + 0.6, y0 + 0.6, w - 1.2, 0.3, 0.15, 2.6, { tone: "hi", crease: "lo" }), { x: x0, t0, bb: [x0 + 0.9, x0 + w - 0.6, y0 + 0.6, y0 + 0.9, 0.15, zt] });
      put("mid", st, box(x0 + 6.0, y0 + 2.2, 0.8, 4.7, 0.15, 0.95, { tone: "mid", className: "g3", crease: "lo" }) + porProf([3.3, 5.2].map((dy) => [[x0 + 6.4, y0 + dy + 0.3, 2.3], box(x0 + 6.1, y0 + dy, 0.6, 0.6, 1.1, 2.4, { tone: "mid", className: "g3", crease: "none" })])), { x: x0, t0, bb: [x0 + 6.0, x0 + 6.8, y0 + 2.2, y0 + 6.9, 0.15, zt] });
      for (const dy of [2.0, 4.6, 7.0]) put("mid", st, box(x0 + 2.2, y0 + dy, 2.2, 0.9, 0.9, 0.08, { tone: "hi", crease: "none" }) + lines([[[x0 + 2.5, y0 + dy + 0.45, 0.15], [x0 + 2.5, y0 + dy + 0.45, 0.9]], [[x0 + 4.1, y0 + dy + 0.45, 0.15], [x0 + 4.1, y0 + dy + 0.45, 0.9]]], { tone: "mid" }), { x: x0, t0, bb: [x0 + 2.2, x0 + 4.4, y0 + dy, y0 + dy + 0.9, 0.15, 0.98] });
      for (const [x, y] of [[x0 + 0.7, y0 + 9.0], [x0 + w - 0.7, y0 + 0.8], [x0 + w - 0.7, y0 + 9.0]]) put("mid", st, lines([[[x, y, 0.15], [x, y, zt]]], { tone: "mid" }), { x: x0, t0, bb: [x - 0.03, x + 0.03, y - 0.03, y + 0.03, 0.15, zt] });
      const cer = [], zz = (i) => (i % 2 ? [zt + 0.6, zt] : [zt, zt + 0.6]);
      if (ve.S || ve.N) { const xx = ve.S ? x0 - 0.02 : x0 + w + 0.02; for (let i = 0; i < 20; i++) { const [za, zb2] = zz(i); cer.push([[xx, y0 + (i * d) / 20, za], [xx, y0 + ((i + 1) * d) / 20, zb2]]); } }
      if (ve.E || ve.O) { const yy = ve.E ? y0 + d + 0.02 : y0 - 0.02; for (let i = 0; i < 10; i++) { const [za, zb2] = zz(i); cer.push([[x0 + (i * w) / 10, yy, za], [x0 + ((i + 1) * w) / 10, yy, zb2]]); } }
      put("mid", st, box(x0, y0, w, d, zt, 0.6, { tone: "mid", crease: "lo" }) + lines(cer, { tone: "lo" }) + lines(Array.from({ length: 10 }, (_, i) => [[x0 + 1 + i, y0, zt + 0.61], [x0 + 1 + i, y0 + d, zt + 0.61]]), { tone: "faint" }), { x: x0, t0, bb: [x0 - 0.02, x0 + w + 0.02, y0 - 0.02, y0 + d + 0.02, zt, zt + 0.62] }); }
    else { const [x0, y0, w, d] = [98.9, 30.7, 11.0, 23.7], zt = 2.75;
      let o = box(x0 + 0.6, y0 + 9.2, w - 1.2, d - 9.8, 0.15, 2.6, { tone: "hi", crease: "lo" })                                        // vestuarios y vivienda (cerrado)
        + lines([0.6, 1.1, 1.6, 2.1].flatMap((dz) => [[[x0 + 0.58, y0 + 9.2, 0.15 + dz], [x0 + 0.58, y0 + d - 0.6, 0.15 + dz]], [[x0 + 0.6, y0 + d - 0.58, 0.15 + dz], [x0 + w - 0.6, y0 + d - 0.58, 0.15 + dz]]]), { tone: "faint" })
        + [10.2, 13.6, 20.0].map((dy) => box(x0 + 0.54, y0 + dy, 0.06, 0.9, 0.15, 2.05, osc)).join("") + box(x0 + 0.54, y0 + 17.0, 0.06, 1.6, 1.3, 0.8, vid) + box(x0 + 2.2, y0 + d - 0.6, 3.2, 0.06, 0.4, 2.0, { tone: "lo", className: "g2", crease: "none" })
        + box(x0 + 0.6, y0 + 0.6, 0.3, 8.6, 0.15, 2.6, { tone: "hi", crease: "lo" }) + box(x0 + 0.6, y0 + 0.6, w - 1.2, 0.3, 0.15, 2.6, { tone: "hi", crease: "lo" })   // quincho: dos muros y el resto abierto
        + box(x0 + 6.0, y0 + 2.2, 0.8, 4.7, 0.15, 0.95, { tone: "mid", className: "g3", crease: "lo" }) + box(x0 + 6.1, y0 + 3.3, 0.6, 0.6, 1.1, 2.4, { tone: "mid", className: "g3", crease: "none" }) + box(x0 + 6.1, y0 + 5.2, 0.6, 0.6, 1.1, 2.4, { tone: "mid", className: "g3", crease: "none" })  // isla de parrilleros
        + [2.0, 4.6, 7.0].map((dy) => box(x0 + 2.2, y0 + dy, 2.2, 0.9, 0.9, 0.08, { tone: "hi", crease: "none" }) + lines([[[x0 + 2.5, y0 + dy + 0.45, 0.15], [x0 + 2.5, y0 + dy + 0.45, 0.9]], [[x0 + 4.1, y0 + dy + 0.45, 0.15], [x0 + 4.1, y0 + dy + 0.45, 0.9]]], { tone: "mid" })).join("")
        + lines([[x0 + 0.7, y0 + 9.0], [x0 + w - 0.7, y0 + 0.8], [x0 + w - 0.7, y0 + 9.0]].map(([x, y]) => [[x, y, 0.15], [x, y, zt]]), { tone: "mid" });
      // cubierta: reticulado de 0,60 m con chapa
      const cer = []; for (let i = 0; i < 20; i++) { const a = y0 + (i * d) / 20, b = y0 + ((i + 1) * d) / 20; cer.push([[x0 - 0.02, a, i % 2 ? zt + 0.6 : zt], [x0 - 0.02, b, i % 2 ? zt : zt + 0.6]]); }
      for (let i = 0; i < 10; i++) { const a = x0 + (i * w) / 10, b = x0 + ((i + 1) * w) / 10; cer.push([[a, y0 + d + 0.02, i % 2 ? zt + 0.6 : zt], [b, y0 + d + 0.02, i % 2 ? zt : zt + 0.6]]); }
      o += box(x0, y0, w, d, zt, 0.6, { tone: "mid", crease: "lo" }) + lines(cer, { tone: "lo" }) + lines(Array.from({ length: 10 }, (_, i) => [[x0 + 1 + i, y0, zt + 0.61], [x0 + 1 + i, y0 + d, zt + 0.61]]), { tone: "faint" });
      put("mid", st, o, { x: x0, key: kd(x0 + w / 2, y0 + d / 2, 2), t0: tAt(st, 100) + 0.8 }); }
    { const a = [115.0, 36.4], b = [128.4, 53.7];                    // pileta de 225 m²
      put("marks", st, plano(rect(111.3, 31.2, 129.8, 54.6), 0.14, { tono: "top", borde: "lo" }) + plano(rect(a[0], a[1], b[0], b[1]), 0.16, { clase: "glass", borde: "hi" }) + lines([4, 8.5, 13].map((dy) => [[a[0], a[1] + dy, 0.2], [b[0], a[1] + dy, 0.2]]), { tone: "faint" }), { x: a[0], key: 74 }); }
    // recepción, baños, oficinas y depósito; edificio de restaurante y SUM
    // en las giradas, las ventanas y la puerta de la cara −x solo si se ve; en las caras norte (+x) y oeste (−y), sin dato de
    // aberturas, el despiece del cerramiento cada 3 m (en el edificio de borde oblicuo, solo en su cara oeste)
    const despiece = (x0, y0, w, d, h, pts) => si(ve.N && !pts, lines(Array.from({ length: Math.floor(d / 3) }, (_, j) => [[x0 + w, y0 + 1.5 + j * 3, 0.2], [x0 + w, y0 + 1.5 + j * 3, h + 0.1]]), { tone: "faint" }))
      + si(ve.O, lines(Array.from({ length: Math.floor(w / 3) }, (_, j) => [[x0 + 1.5 + j * 3, y0, 0.2], [x0 + 1.5 + j * 3, y0, h + 0.1]]), { tone: "faint" }));
    const edif = (pts, x0, y0, w, d, h, kk) => put("mid", st, (pts ? T.prisma(pts, 0.15, h, { tone: "hi", crease: "lo" }) : box(x0, y0, w, d, 0.15, h, { tone: "hi", crease: "lo" })) + si(GQ === 0 || ve.S, box(x0 - 0.06, y0 + d * 0.2, 0.06, 2.4, 0.9, 1.5, vid) + box(x0 - 0.06, y0 + d * 0.55, 0.06, 2.4, 0.9, 1.5, vid) + box(x0 - 0.06, y0 + d * 0.8, 0.06, 1.0, 0.15, 2.1, osc)) + si(GQ !== 0, despiece(x0, y0, w, d, h, pts)), { x: x0, key: kd(x0 + w / 2, y0 + d / 2, 2) + kk, t0: tAt(st, 100) + 1.2, bb: [x0 - 0.06, pts ? Math.max(...pts.map((p) => p[0])) : x0 + w, y0, y0 + d, 0.15, 0.15 + h] });
    edif(null, 132.2, 28.6, 5.3, 26.5, 3.2, 0); edif(null, 137.6, 2.2, 13.4, 41, 3.2, 0);
    edif([[137.6, 43.3], [xr(43.3) - 5.2, 43.3], [xr(55.4) - 5.2, 55.4], [137.6, 55.4]], 137.6, 43.3, 26, 12.1, 3.2, 0.5);
    put("marks", st, lines(Array.from({ length: 20 }, (_, j) => { const y = 4 + j * 2.6; return [[xe(y) - 4.6, y, 0.16], [xe(y), y, 0.16]]; }).concat([[[xe(4) - 4.6, 4, 0.16], [xe(53.4) - 4.6, 53.4, 0.16]]]), { tone: "lo" }), { x: 160, key: 75 });
    // ingreso desde la Ruta 17, en la esquina del club
    put("mid", st, GQ === 0 ? box(164.2, 58.6, 2.6, 2.6, 0.2, 2.8, { tone: "hi", crease: "lo" }) + box(164.14, 59.2, 0.06, 1.4, 1.2, 1.1, vid) + lines([[[166.9, 61.6, 1.1], [169.6, 62.3, 1.1]]], { tone: "mid" })
      : box(164.2, 58.6, 2.6, 2.6, 0.2, 2.8, { tone: "hi", crease: "lo" }) + si(ve.S, box(164.14, 59.2, 0.06, 1.4, 1.2, 1.1, vid)) + lines([[[166.8, 61.6, 1.1], [169.6, 62.3, 1.1]]], { tone: "mid" }) + D_([at([169.6, 62.3, 1.1])], { size: 0.6, tone: "mid" }), { x: 164, key: kd(165.5, 60, 1.5), bb: [164.14, 169.6, 58.6, 62.3, 0.2, 3.0] });
    // álamos: cortina sobre el canal y al fondo
    const arb = []; for (let y = 60; y < 156; y += 9) arb.push([xc(y) - 5.5, y]); for (let x = -4; x < 56; x += 5.5) arb.push([x, 51]);
    arb.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("mid", st, cono(x, y, 0.05, 1.6, 11, { tone: "mid", crease: "none" }), { x: 0, key: kd(x, y, 5), t0: tAt(st, 100) + 1.6, bb: [x - 1.6, x + 1.6, y - 1.6, y + 1.6, 0.05, 11.05] }));
  }
  // ---- 31 Barrio en funcionamiento: próximas etapas en planta, cerco, luminarias y camionetas ----
  {
    const st = S["Barrio en funcionamiento"];
    put("marks", st, grupo("prox", plano(rect(149.1, 67, 162.4, 98.9), 0.3, { tono: "top", borde: "mid", costura: false }) + plano(rect(149.1, 131, 176.1, 146.8), 0.3, { tono: "top", borde: "mid", costura: false })), { x: 160, key: 80, g: "proxima" });
    const lum = []; for (let y = 68; y < 150; y += 13.5) for (const x of [14.2, 51.8, 87.4, 123.2]) lum.push([x, y]);
    lum.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("mid", st, box(x - 0.25, y - 0.25, 0.5, 0.5, 0.16, 0.3, { tone: "lo", crease: "none" }) + lines([[[x, y, 0.46], [x, y, 6]], [[x, y, 6], [x + 1.2, y, 6.2]]], { tone: "mid" }) + D_([at([x + 1.2, y, 6.1])], { size: 0.7, tone: "lit" }), { x, key: kd(x, y, 3), g: "terreno", bb: [x - 0.25, x + 1.25, y - 0.25, y + 0.25, 0.16, 6.2] }));
    const postes = [], riel = [];
    for (let i = 0; i < LOTE.length; i++) { const a = LOTE[i], b = LOTE[(i + 1) % LOTE.length], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3), tramo = [];
      const cerrar = () => { if (!tramo.length) return; const ps = tramo.flat(); put("mid", st, lines(tramo.flatMap(([p, q]) => [[[p[0], p[1], 0.1], [p[0], p[1], 1.9]], [[q[0], q[1], 0.1], [q[0], q[1], 1.9]]]), { tone: "lo" }) + lines(tramo.map(([p, q]) => [[p[0], p[1], 1.9], [q[0], q[1], 1.9]]), { tone: "lo" }), { x: 0, frac: 0.2, g: "terreno", t0: tAt(st, 0, 0.2), bb: [Math.min(...ps.map((v) => v[0])) - 0.02, Math.max(...ps.map((v) => v[0])) + 0.02, Math.min(...ps.map((v) => v[1])) - 0.02, Math.max(...ps.map((v) => v[1])) + 0.02, 0.1, 1.9] }); tramo.length = 0; };
      for (let j = 0; j < n; j++) { const p = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], q = [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n];
        if (p[1] < 64 && p[0] > 166) { if (GQ !== 0) cerrar(); continue; }                         // ingreso
        postes.push([[p[0], p[1], 0.1], [p[0], p[1], 1.9]], [[q[0], q[1], 0.1], [q[0], q[1], 1.9]]); riel.push([[p[0], p[1], 1.9], [q[0], q[1], 1.9]]);
        // en las giradas, el cerco va en tramos de 6 paños (unos 18 m), cada uno con su caja: así el cerco del lado de la
        // cámara queda delante de lo que encierra
        if (GQ !== 0) { tramo.push([p, q]); if (tramo.length === 6) cerrar(); } }
      if (GQ !== 0) cerrar(); }
    if (GQ === 0) put("mid", st, lines(postes, { tone: "lo" }) + lines(riel, { tone: "lo" }), { x: 0, key: -5e5, frac: 0.2, g: "terreno" });
    const pick = (x, y) => box(x - 0.95, y - 2.6, 1.9, 5.2, 0.45, 0.75, { tone: "mid", className: "g3" }) + box(x - 0.9, y - 1.4, 1.8, 2.0, 1.2, 0.75, { tone: "hi", className: "glass", crease: "lo" });
    [[52.9, 96], [50.7, 120], [88.5, 84], [124.3, 140], [86.3, 138]].forEach(([x, y], i) => put(GQ === 0 ? "top" : "mid", st, pick(x, y), { x, key: 50 + kd(x, y, 1) * 1e-3, t0: tAt(st, x) + 0.6 + i * 0.3, g: "terreno", bb: [x - 0.95, x + 0.95, y - 2.6, y + 2.6, 0.45, 1.95] }));
  }

  // ---- vehículos: circulan por la calle interna del frente (y = 152,8) ----
  const veh = {};
  const rueda = (x, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, 0.95, r], [0, 1, 0]), P), { tone: "lo" });
  veh.rodillo = hcyl([1.8, -1.1, 0.8], [0, 1, 0], 0.8, 2.2, { tone: "hi" }) + box(-2.6, -1, 3.4, 2, 0.5, 1.0, { tone: "mid" }) + box(-2.2, -0.8, 1.5, 1.6, 1.5, 1.4, { tone: "hi", crease: "lo" }) + rueda(-2, 0.55);
  veh.terminadora = box(-3, -1.8, 6, 3.6, 0.5, 1.2, { tone: "mid" }) + box(-0.8, -1.1, 2, 2.2, 1.7, 1.5, { tone: "hi", crease: "lo" }) + box(-3.9, -2.6, 1, 5.2, 0.2, 0.7, { tone: "lo", className: "dk" });
  veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.7, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.5], [0.6, 1.25], [3.4, 1.25], [5.2, 0.6], [5.3, 0.01]], G.frameAlong([-1.9, 0, 2.2], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-4.6, -1.2, 2.2, 2.4, 1.3, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6) + rueda(2.2) + rueda(3.4);
  const carreton = box(-3.5, -1.3, 10, 2.6, 0.9, 0.3, { tone: "lo" }) + box(-6.4, -1.25, 2.4, 2.5, 0.6, 2.6, { tone: "mid" });
  const ruedasC = rueda(-5.6) + rueda(3.0) + rueda(4.2) + rueda(5.4);
  veh.carreton = carreton + box(-1.6, -1.56, 7.92, 3.12, 1.2, 2.88, { tone: "hi", crease: "lo" }) + box(0.2, 1.7, 1.3, 0.06, 2.1, 1.2, vid) + ruedasC;
  veh.casa = carreton + cuerpoCasa({ mc: -3.6, y: -3, cara: 1 }, 1.2) + ruedasC;
  veh.bloque = carreton + box(-3.2, -1.5, 10, 3, 1.2, H, { tone: "hi", crease: "lo" }) + box(-1.5, 1.5, 1.1, 0.06, 2.2, 1.1, vid) + ruedasC;
  { const mast = [0.2, 0, 3.0], tip = [0.2, -15, 19], cel = [];
    for (let j = 0; j < 9; j++) { const p = mast.map((v, i) => v + ((tip[i] - v) * j) / 9), q = mast.map((v, i) => v + ((tip[i] - v) * (j + 1)) / 9); cel.push([[p[0] + 0.4, p[1], p[2]], [q[0] - 0.4, q[1], q[2]]], [[p[0] - 0.4, p[1], p[2]], [q[0] + 0.4, q[1], q[2]]]); }
    veh.grua = box(-3.7, -16.6, 7.92, 3.12, 9.6, 2.88, { tone: "hi", lit: true, crease: "lo" }) + lines([[[0.2, -15, 19], [0.2, -15, 12.4]], [[0.2, -15, 12.4], [-1.4, -16.8, 12.4]], [[0.2, -15, 12.4], [5.5, -14, 12.4]]], { tone: "lo" })
      + bar([mast[0] + 0.4, mast[1], mast[2]], [tip[0] + 0.4, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + bar([mast[0] - 0.4, mast[1], mast[2]], [tip[0] - 0.4, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + lines(cel, { tone: "lo" })
      + box(-5, -1.3, 10, 2.6, 0.8, 1.2, { tone: "mid" }) + box(-5, -1.2, 1.6, 2.4, 2.0, 1.8, { tone: "hi", crease: "lo" }) + box(-1.5, -1.1, 3.4, 2.2, 2.0, 1.6, { tone: "hi", crease: "lo" }) + [-3.8, -1.8, 1.8, 3.8].map((x) => rueda(x, 0.6)).join("")
      + lines([[[-4.4, 1.3, 0.9], [-4.4, 2.6, 0.2]], [[4.4, 1.3, 0.9], [4.4, 2.6, 0.2]]], { tone: "mid" }); }
  // Vistas giradas. Los vehículos se pintan siempre encima de todo: en las vistas que miran desde el club (−y) la calle del
  // fondo queda detrás de las manzanas y los recorridos pasan a la calle del lado del club (y = 60,2), que en esos pasos
  // todavía está libre (el club se arma después). Ahí las máquinas se dibujan espejadas en y: ruedas y ventanas del lado que
  // se ve, y la pluma de la grúa hacia la Etapa 3. Las partes de cada máquina se ordenan de atrás hacia adelante.
  const YCALLE = ve.O ? 60.2 : 152.8;
  if (GQ !== 0) {
    const sy = ve.O ? -1 : 1, Y = (y, d = 0) => (sy > 0 ? y : -y - d);
    const B = (x, y, w, d, z, h, st) => [[x + w / 2, Y(y, d) + d / 2, z + h / 2], box(x, Y(y, d), w, d, z, h, st)];
    const rueda2 = (x, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, sy > 0 ? 0.95 : -1.25, r], [0, 1, 0]), P), { tone: "lo" });
    veh.rodillo = porProf([[[1.8, 0, 0.8], hcyl([1.8, -1.1, 0.8], [0, 1, 0], 0.8, 2.2, { tone: "hi" })], B(-2.6, -1, 3.4, 2, 0.5, 1.0, { tone: "mid" }), B(-2.2, -0.8, 1.5, 1.6, 1.5, 1.4, { tone: "hi", crease: "lo" })]) + rueda2(-2, 0.55);
    veh.terminadora = porProf([B(-3, -1.8, 6, 3.6, 0.5, 1.2, { tone: "mid" }), B(-3.9, -2.6, 1, 5.2, 0.2, 0.7, { tone: "lo", className: "dk" })]) + box(-0.8, -1.1, 2, 2.2, 1.7, 1.5, { tone: "hi", crease: "lo" });
    veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.7, 0.6, { tone: "lo" }) + porProf([[[0.8, 0, 3.0], Sd(G.solidOf([[0, 0.5], [0.6, 1.25], [3.4, 1.25], [5.2, 0.6], [5.3, 0.01]], G.frameAlong([-1.9, 0, 2.2], unit([1, 0, 0.3])), P), { tone: "hi" })], B(-4.6, -1.2, 2.2, 2.4, 1.3, 2.0, { tone: "hi", crease: "lo" })]) + rueda2(-3.6) + rueda2(2.2) + rueda2(3.4);
    const carreton2 = porProf([B(-3.5, -1.3, 10, 2.6, 0.9, 0.3, { tone: "lo" }), B(-6.4, -1.25, 2.4, 2.5, 0.6, 2.6, { tone: "mid" })]);
    const ruedasC2 = rueda2(-5.6) + rueda2(3.0) + rueda2(4.2) + rueda2(5.4);
    veh.carreton = carreton2 + box(-1.6, -1.56, 7.92, 3.12, 1.2, 2.88, { tone: "hi", crease: "lo" }) + B(0.2, 1.7, 1.3, 0.06, 2.1, 1.2, vid)[1] + ruedasC2;
    veh.casa = carreton2 + cuerpoCasa({ mc: -3.6, y: -3, cara: 1 }, 1.2) + ruedasC2;
    veh.bloque = carreton2 + box(-3.2, -1.5, 10, 3, 1.2, H, { tone: "hi", crease: "lo" }) + B(-1.5, 1.5, 1.1, 0.06, 2.2, 1.1, vid)[1] + ruedasC2;
    { const mast = [0.2, 0, 3.0], tip = [0.2, sy * -15, 19], cel = [];
      for (let j = 0; j < 9; j++) { const p = mast.map((v, i) => v + ((tip[i] - v) * j) / 9), q = mast.map((v, i) => v + ((tip[i] - v) * (j + 1)) / 9); cel.push([[p[0] + 0.4, p[1], p[2]], [q[0] - 0.4, q[1], q[2]]], [[p[0] - 0.4, p[1], p[2]], [q[0] + 0.4, q[1], q[2]]]); }
      veh.grua = B(-3.7, -16.6, 7.92, 3.12, 9.6, 2.88, { tone: "hi", lit: true, crease: "lo" })[1] + lines([[[0.2, sy * -15, 19], [0.2, sy * -15, 12.4]], [[0.2, sy * -15, 12.4], [-1.4, sy * -16.8, 12.4]], [[0.2, sy * -15, 12.4], [5.5, sy * -14, 12.4]]], { tone: "lo" })
        + porProf([B(-5, -1.3, 10, 2.6, 0.8, 1.2, { tone: "mid" }), B(-5, -1.2, 1.6, 2.4, 2.0, 1.8, { tone: "hi", crease: "lo" }), B(-1.5, -1.1, 3.4, 2.2, 2.0, 1.6, { tone: "hi", crease: "lo" })])
        + bar([mast[0] + 0.4, mast[1], mast[2]], [tip[0] + 0.4, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + bar([mast[0] - 0.4, mast[1], mast[2]], [tip[0] - 0.4, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + lines(cel, { tone: "lo" })
        + [-3.8, -1.8, 1.8, 3.8].map((x) => rueda2(x, 0.6)).join("") + lines([[[-4.4, sy * 1.3, 0.9], [-4.4, sy * 2.6, 0.2]], [[4.4, sy * 1.3, 0.9], [4.4, sy * 2.6, 0.2]]], { tone: "mid" }); }
  }
  const TR = [["rodillo", "Relleno y compactación", 108, 14, 150, 0.7], ["terminadora", "Calles internas", 152.8, 14, 150, 0.7], ["mixer", "Etapa 1 · Vigas de fundación", 152.8, 182, 30, 0.6], ["casa", "Etapa 1 · Montaje en Añelo", 152.8, 182, 22, 0.6],
    ["bloque", "Etapa 2 · Traslado y montaje", 152.8, 182, 104, 0.5], ["mixer", "Etapa 3 · Pilotes", 152.8, 182, 140, 0.5], ["mixer", "Etapa 3 · Cabezales", 152.8, 182, 140, 0.5], ["carreton", "Etapa 3 · Transporte y montaje", 152.8, 184, 152, 0.4], ["grua", "Etapa 3 · Transporte y montaje", 152.8, 178, 138, 0.25]];
  const tracks = TR.map(([v, st, y, x0, x1, fr]) => { const i = S[st]; return { v, y: y === 152.8 ? YCALLE : y, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  if (GQ !== 0) ordenarCajas(parts.filter((p) => p.capa === "mid"), VV, LAYER.mid, { STEPS });
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, sx: k.axisVector(P0, [1, 0, 0]), sy: k.axisVector(P0, [0, 1, 0]), largo: L, START, TOTAL, width, height };

  // escalera metálica exterior de dos tramos a lo largo de y: zancas, escalones y pasamanos
  function escalera(x, y) {
    const o = [];
    for (let i = 0; i < 2; i++) { const za = i ? H : 0.3, zb2 = (i + 1) * H, ya = y + i * 4.2, yb = ya + 3.5;
      o.push([[x + 0.15, ya, za], [x + 0.15, yb, zb2]], [[x + 1.25, ya, za], [x + 1.25, yb, zb2]], [[x + 0.15, ya, za + 1.0], [x + 0.15, yb, zb2 + 1.0]]);
      for (let e = 1; e < 8; e++) { const u = e / 8; o.push([[x + 0.15, ya + (yb - ya) * u, za + (zb2 - za) * u], [x + 1.25, ya + (yb - ya) * u, za + (zb2 - za) * u]]); }
      o.push([[x + 0.15, yb, zb2], [x + 0.15, yb, zb2 + 1.0]], [[x + 0.15, ya, za], [x + 0.15, ya, za + 1.0]]); }
    return lines(o, { tone: "mid" }) + lines([[[x + 0.15, y + 3.5, 0.3], [x + 0.15, y + 3.5, H]], [[x + 0.15, y + 7.7, 0.3], [x + 0.15, y + 7.7, 2 * H]]], { tone: "lo" });
  }
  // escalera de un tramo a lo largo de x (núcleos de Etapa 2)
  function escaleraX(x, y, za, zb2, sg = 1, run = 3.6, an = 1.2) {
    const xe = x + sg * run, o = [[[x, y, za], [xe, y, zb2]], [[x, y + an, za], [xe, y + an, zb2]], [[x, y + an, za + 1.0], [xe, y + an, zb2 + 1.0]], [[xe, y + an, zb2], [xe, y + an, zb2 + 1.0]], [[x, y + an, za], [x, y + an, za + 1.0]]];
    const n = Math.max(5, Math.round(Math.abs(zb2 - za) / 0.18));
    for (let e = 1; e < n; e++) { const u = e / n; o.push([[x + sg * run * u, y, za + (zb2 - za) * u], [x + sg * run * u, y + an, za + (zb2 - za) * u]]); }
    return (za < 1 ? box(x - 0.15, y, 0.3, an, za - 0.06, 0.06, { tone: "lo", crease: "none" }) : "") + lines(o, { tone: "mid" });
  }
}
