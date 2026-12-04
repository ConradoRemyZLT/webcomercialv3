// Parque Industrial Minero (Ruta Nacional 20, km 572,8, San Juan) en estilo anatomy: el parque armándose sobre su
// anteproyecto, con la nave ancla de Mercado Libre (en obra) primero, la Etapa 1 después y la Etapa 2 como masterplan,
// y el acceso desde la RN 20 en corte, ampliado 4 veces, sobre un pedestal.
// Planta: «Anteproyecto_PARQUE_SJ-PRUEBA 02_27.08.pdf» (05_Parque_industrial), leída de los vectores del PDF: terrenos,
// manzanas, divisorias, retiros y etiquetas de los 50 lotes. Escala 1:4500 (1 pt = 1,5876 m), deducida de las superficies
// de los terrenos 2, 3 y 4 y comprobada con las de los lotes. Lote de la nave ancla y nave: «Anteproyecto_SJ_Meli.v3»
// (ARQ-001, planta general 1:500) y ARQ-004/005 rev1 (niveles). Acceso: «VIA-002 Plantas y cortes» y su memoria
// descriptiva (Vialidad Nacional). Movimiento de suelos y calzadas: presupuestos de movimiento de suelo (solo tareas y
// cantidades). Sin precios, montos, avances ni titulares. Lo que no sale de una fuente está en DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, franjaX, franjasX, alLargo, repartir, unit, areaPoli, desplazar } from "./comun.mjs";

export const ID = "parque-industrial-minero", TITULO = "Parque Industrial Minero";
export const ACENTO = "#F28A2D", ACENTO_CARAS = ["#F5A55E", "#D2711F"];      // naranja de la marca PIM (styles.css del sitio del parque)
export const ETIQUETA = "Parque Industrial Minero, sobre la Ruta Nacional 20 en San Juan: 50 hectáreas y 50 lotes en dos etapas, con la nave ancla de Mercado Libre en obra y el acceso desde la ruta en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.55;

// masterplan en metros (X hacia el sur, Y hacia el oeste; la RN 20 queda adelante a la derecha)
const MP = {"terrenos":{"t1":[[1557.8,325.4],[1633,263.3],[1416.2,153.2],[1375.8,232.8]],"t2":[[1400.6,455.3],[1245.3,377.2],[1192.2,476.7],[1305.1,534.2]],"t3":[[1400.6,455.3],[1557.8,325.4],[1375.8,232.8],[1416.2,153.2],[1155.6,20.8],[824.7,26.5],[718.4,235.5],[1192.2,476.7],[1245.3,377.2]],"t4":[[1305.1,534.2],[718.4,235.5],[824.7,26.5],[104.1,39.2],[19.7,172.4],[221.3,256.6],[269.5,179.7],[1175.6,641.3]]},"manzanas":[{"p":[[940.7,485],[947.5,504.9],[1098.3,581.7],[1116.7,576],[1220.7,380.9],[1214.8,360.7],[1063.7,283.9],[1044.2,289.9]],"lotes":[{"n":"24","m2":6006,"et":1,"p":[[1139.1,322.1],[1063.7,283.9],[1044.2,289.9],[1022.4,330.9],[1109.9,377.4]],"r":[[1135.9,326.1],[1063.4,289.3],[1047.5,294.2],[1027.8,331.5],[1110,375.1]]},{"n":"23","m2":6173,"et":1,"p":[[1197.7,423.9],[1220.7,380.9],[1214.8,360.7],[1139.1,322.1],[1109.9,377.4]],"r":[[1194.2,419.9],[1215.1,380.2],[1210.7,364.2],[1137.8,327],[1111.8,376.1]]},{"n":"22","m2":6189,"et":1,"p":[[1080.7,432.5],[1109.9,377.4],[1022.4,330.9],[993.2,386.1]],"r":[[1025.9,335],[998.4,386.6],[1080.7,430.4],[1108.1,378.8]]},{"n":"7","m2":6189,"et":2,"p":[[1051.3,487.7],[1080.7,432.5],[993.2,386.1],[964,441.2]],"r":[[996.7,390.2],[969.2,441.8],[1051.3,485.5],[1078.8,433.7]]},{"n":"5","m2":6159,"et":2,"p":[[940.7,485],[947.5,504.9],[1021.9,542.8],[1051.3,487.7],[964,441.2]],"r":[[967.3,445.5],[946.1,485.5],[953,505.5],[1022.3,540.7],[1049.7,489]]},{"n":"21","m2":6189,"et":1,"p":[[1168.5,479],[1197.7,423.9],[1109.9,377.4],[1080.7,432.5]],"r":[[1164.7,475],[1192.3,423.3],[1109.9,379.8],[1082.4,431.4]]},{"n":"6","m2":6189,"et":2,"p":[[1138.9,534.2],[1168.5,479],[1080.7,432.5],[1051.3,487.7]],"r":[[1080.7,434.7],[1053.2,486.4],[1135.5,529.9],[1162.8,478.3]]},{"n":"4","m2":6011,"et":2,"p":[[1021.9,542.8],[1098.3,581.7],[1116.7,576],[1138.9,534.2],[1051.3,487.7]],"r":[[1024,541.4],[1094.7,577.6],[1113.2,571.7],[1133.5,533.6],[1051.3,489.9]]}]},{"p":[[747,122.6],[727,128.9],[626.8,325.6],[633.5,344.8],[895.1,478.2],[914.5,472.6],[1017.8,277.5],[1011.3,257]],"lotes":[{"n":"25","m2":10157,"et":1,"p":[[894.1,337.5],[966.5,374.4],[1017.8,277.5],[1011.3,257],[950.8,226.2]],"r":[[962.6,371.3],[1012.6,277.2],[1007.2,260.7],[950.2,231.6],[896.4,337.5]]},{"n":"26","m2":10143,"et":1,"p":[[821.7,300.5],[894.1,337.5],[950.8,226.2],[878.4,189.4]],"r":[[946.8,229.7],[877.9,194.6],[824,300.7],[892.9,335.6]]},{"n":"27","m2":10143,"et":1,"p":[[749.3,263.7],[821.7,300.5],[878.4,189.4],[806,152.6]],"r":[[874.5,193.1],[805.5,158],[751.6,263.9],[820.5,298.9]]},{"n":"28","m2":10049,"et":2,"p":[[747,122.6],[727,128.9],[677,226.9],[749.3,263.7],[806,152.6]],"r":[[802.1,156.1],[746.5,127.8],[730.3,133.2],[681.7,228.3],[748.1,262]]},{"n":"8","m2":9913,"et":2,"p":[[837.5,448.8],[895.1,478.2],[914.5,472.6],[966.5,374.4],[894.1,337.5]],"r":[[841.4,445.2],[895.7,472.8],[911,468.5],[961.6,373.1],[895.6,339.3]]},{"n":"9","m2":10143,"et":2,"p":[[765.1,411.8],[837.5,448.8],[894.1,337.5],[821.7,300.5]],"r":[[823.2,302.6],[769,408.5],[837.9,443.6],[891.9,337.5]]},{"n":"10","m2":10143,"et":2,"p":[[692.7,375],[765.1,411.8],[821.7,300.5],[749.3,263.7]],"r":[[750.8,265.6],[696.6,371.5],[765.5,406.6],[819.5,300.7]]},{"n":"11","m2":10039,"et":2,"p":[[677,226.9],[626.8,325.6],[633.5,344.8],[692.7,375],[749.3,263.7]],"r":[[681.1,230.2],[632,325.9],[637.6,341.3],[693.1,369.8],[747.1,263.9]]}]},{"p":[[750.9,81.9],[757.4,101.9],[1023,237.2],[1042.6,230.8],[1153.1,22.7],[777.6,29.4]],"lotes":[{"n":"D","m2":7715,"et":2,"p":[[750.9,81.9],[757.4,101.9],[817,132.2],[870.5,27.6],[777.6,29.4]],"r":null},{"n":"C","m2":11406,"et":1,"p":[[817,132.2],[890,169.4],[963,26],[870.5,27.6]],"r":null},{"n":"39","m2":14934,"et":1,"p":[[890,169.4],[962.9,206.5],[1055.8,24.4],[963,26]],"r":[[963.4,201.1],[1052.3,26.5],[964.3,27.9],[894,165.9]]},{"n":"38","m2":5303,"et":1,"p":[[1113.2,98],[1153.1,22.7],[1055.8,24.4],[1037.8,59.5]],"r":[[1055.8,26.5],[1039.6,58.3],[1109.7,94],[1146.4,24.8]]},{"n":"37","m2":4579,"et":1,"p":[[1087.3,146.5],[1113.2,98],[1037.8,59.5],[1012.9,108.6]],"r":[[1107.8,97.5],[1037.8,61.8],[1014.6,107.3],[1084,142.6]]},{"n":"36","m2":4579,"et":1,"p":[[1061.6,195.1],[1087.3,146.5],[1012.9,108.6],[988,157.5]],"r":[[1082.1,146.1],[1012.9,110.8],[989.7,156.2],[1058,191.1]]},{"n":"35","m2":4422,"et":1,"p":[[962.9,206.5],[1023,237.2],[1042.6,230.8],[1061.6,195.1],[988,157.5]],"r":[[1056.4,194.6],[988,159.9],[966.1,202.6],[1023.4,231.8],[1039.2,226.7]]}]},{"p":[[1379.8,154.9],[1185.1,55.6],[1165.5,61.3],[1068.9,243.2],[1075.4,263.9],[1272.9,364.5],[1292.1,357.8],[1386,173.5]],"lotes":[{"n":"42","m2":6550,"et":1,"p":[[1244.2,85.7],[1185.1,55.6],[1165.5,61.3],[1116.9,152.9],[1190.9,190.7]],"r":[[1240.2,89.4],[1184.5,61],[1168.9,65.6],[1121.8,154.3],[1189.4,188.8]]},{"n":"41","m2":6768,"et":1,"p":[[1318.2,123.5],[1244.2,85.7],[1190.9,190.7],[1264.8,228.3]],"r":[[1314.2,127],[1243.7,91.1],[1193.1,190.7],[1263.6,226.6]]},{"n":"40","m2":6670,"et":1,"p":[[1379.8,154.9],[1318.2,123.5],[1264.8,228.3],[1338.8,265.9],[1386,173.5]],"r":[[1317.7,128.8],[1267.1,228.5],[1337.6,264.2],[1381.7,177.2],[1375.7,158.3]]},{"n":"34","m2":6768,"et":1,"p":[[1116.9,152.9],[1068.9,243.2],[1075.4,263.9],[1137.5,295.5],[1190.9,190.7]],"r":[[1120.8,156.2],[1074.2,243.9],[1079.6,260.4],[1137.8,290.2],[1188.5,190.7]]},{"n":"33","m2":6768,"et":1,"p":[[1137.5,295.5],[1211.5,333.1],[1264.8,228.3],[1190.9,190.7]],"r":[[1141.5,291.8],[1212,327.8],[1262.6,228.3],[1192.1,192.4]]},{"n":"32","m2":6664,"et":1,"p":[[1211.5,333.1],[1272.9,364.5],[1292.1,357.8],[1338.8,265.9],[1264.8,228.3]],"r":[[1215.5,329.6],[1273.1,359.1],[1292.8,352.3],[1336.6,265.9],[1266.1,230.2]]}]},{"p":[[586.8,321],[275.9,162.9],[342,55.1],[610.7,50.3],[701.2,96.2],[707.9,115.4],[606.1,315.3]],"lotes":[{"n":"15","m2":12572,"et":2,"p":[[356.9,204],[275.9,162.9],[342,55.1],[433.7,53.5]],"r":[[428.8,58.4],[357.4,198.8],[283.1,160.8],[344.8,60]]},{"n":"14","m2":17554,"et":2,"p":[[438,245.3],[356.9,204],[433.7,53.5],[536.6,51.6]],"r":[[361,200.7],[433.4,58.4],[531.7,56.8],[438.3,239.9]]},{"n":"13","m2":21772,"et":2,"p":[[518.8,286.6],[438,245.3],[536.6,51.6],[610.7,50.3],[633.3,61.8]],"r":[[536.3,56.5],[609.6,55.2],[629.2,65.4],[519.3,281.2],[442,241.8]]},{"n":"12","m2":22707,"et":2,"p":[[586.8,321],[518.8,286.6],[633.3,61.8],[701.2,96.2],[707.9,115.4],[606.1,315.3]],"r":[[632.8,67],[697,99.9],[702.5,115.3],[602.7,311.2],[587.1,315.6],[523,282.9]]}]},{"p":[[115.7,59.1],[323.1,55.4],[261.6,155.6],[245.4,147.5],[210.8,204.2],[195.8,209.2],[59.1,152.1],[57.3,146.7],[111.1,61.6]],"lotes":[{"n":"19","m2":5069,"et":2,"p":[[115.7,59.1],[238.1,57],[197.7,123],[102.9,74.8],[111.1,61.6]],"r":[[232.6,61.9],[196.4,121.1],[108,76.2],[114.8,65.4],[117.2,64]]},{"n":"20","m2":6987,"et":2,"p":[[238.1,57],[323.1,55.4],[261.6,155.6],[245.4,147.5],[245.4,147.5],[197.7,123]],"r":[[200,123],[237.3,61.9],[313.9,60.6],[259.7,148.9],[246.4,142.1],[244.3,145.6]]},{"n":"18","m2":4615,"et":2,"p":[[105.1,171.3],[59.1,152.1],[57.3,146.7],[102.9,74.8],[149.7,98.6]],"r":[[106.8,78],[147.3,98.4],[105.9,166.1],[63,148.3],[62.9,147.5]]},{"n":"17","m2":4446,"et":2,"p":[[155.3,192.3],[105.1,171.3],[149.7,98.6],[197.7,123]],"r":[[109.7,167.7],[150.8,100.2],[195.3,122.9],[155.9,187]]},{"n":"16","m2":4192,"et":2,"p":[[245.4,147.5],[210.8,204.2],[195.8,209.2],[155.3,192.3],[197.7,123]],"r":[[159.7,188.6],[198.8,124.8],[243.2,147.3],[211.8,198.8],[196.2,203.8]]}]},{"p":[[751.6,29.8],[728.9,74.5],[709.2,80.2],[614.9,32.2]],"lotes":[{"n":"F","m2":3763,"et":2,"p":[[751.6,29.8],[728.9,74.5],[709.2,80.2],[614.9,32.2]],"r":null}]},{"p":[[1375,399.8],[1414.9,419.9],[1540,316.4],[1375.8,232.7],[1308.2,365.9],[1313.9,385.5],[1368.2,413.1]],"lotes":[{"n":"31","m2":4096,"et":1,"p":[[1442.5,266.7],[1375.8,232.7],[1351,281.6],[1417.7,315.5]],"r":[[1356.4,282.1],[1417.7,313.4],[1440.4,268.9],[1378.8,237.8]]},{"n":"30","m2":4096,"et":1,"p":[[1351,281.6],[1326.3,330.4],[1393,364.2],[1417.7,315.5]],"r":[[1331.7,330.7],[1393,362],[1416,316.9],[1354.5,285.6]]},{"n":"29","m2":3995,"et":1,"p":[[1326.3,330.4],[1308.2,365.9],[1313.9,385.5],[1368.2,413.1],[1368.2,413.1],[1393,364.2]],"r":[[1391.2,365.6],[1329.8,334.3],[1313.6,366.4],[1318,382],[1369.5,408]]},{"n":"B","m2":6937,"et":1,"p":[[1477.4,368.2],[1540,316.4],[1442.5,266.7],[1408.8,333.2]],"r":null},{"n":"A","m2":4530,"et":1,"p":[[1375,399.8],[1414.9,419.9],[1477.4,368.2],[1408.8,333.2],[1368.2,413.1]],"r":null}]},{"p":[[1301.7,532.5],[1287.1,525],[1376.1,452.1],[1375,442.3],[1254,381.7],[1239.3,388.3],[1192.1,476.6],[1119.7,612.7],[1172.8,639.8],[1183.2,630.9],[1222.6,598.5],[1239.9,584.1],[1249.1,576.1],[1265.2,562]],"lotes":[{"n":"41","m2":8411,"et":"t2","p":[[1307.7,408.5],[1254,381.7],[1239.3,388.3],[1192.1,476.6],[1192.1,476.6],[1254.7,508.5]],"r":[[1303.6,412.1],[1254,387.1],[1242.8,392.3],[1197.5,477.2],[1253.7,505.8]]},{"n":"H","m2":4062,"et":"t2","p":[[1335,485.8],[1376.1,452.1],[1375,442.3],[1307.7,408.5],[1281.2,458.7]],"r":null},{"n":"G","m2":2735,"et":"t2","p":[[1301.7,532.5],[1287.1,525],[1335,485.8],[1281.2,458.7],[1254.7,508.5],[1301.7,532.5]],"r":null},{"n":"3","m2":5760,"et":2,"p":[[1192.1,476.6],[1168,522],[1258.3,568],[1265.2,562],[1301.7,532.5]],"r":[[1257.5,565.5],[1173.6,522.6],[1195.1,481.7],[1296.1,533.1]]},{"n":"2","m2":4681,"et":2,"p":[[1168,522],[1143.9,567.4],[1215.9,604.1],[1222.6,598.5],[1239.9,584.1],[1249.1,576.1],[1258.3,568]],"r":[[1171.6,526],[1254,568],[1214.5,601.1],[1149.3,567.9]]},{"n":"1","m2":3606,"et":2,"p":[[1143.9,567.4],[1119.7,612.7],[1172.8,639.8],[1183.2,630.9],[1215.9,604.1]],"r":[[1147.4,571.4],[1211.2,603.9],[1172.3,636.2],[1125.4,612.3]]}]}],"drenes":{"santori":[[1166.1,27],[908.1,506.4]],"virazoro":[[1155.8,19.8],[350.9,28.6],[222.3,254],[20.6,171.5]]},"borde":[[1633,263.3],[1175.6,641.3],[269.5,179.7],[221.3,256.6],[19.7,172.4],[104.1,39.2],[1155.6,20.8]],"rn20":[[1633,263.3],[1175.6,641.3]]};

export const STEPS = [
  ["Predio sobre la RN 20", "504.292,06 m² en cuatro terrenos con frente a la Ruta Nacional 20, km 572,8.", 2.6],
  ["Terreno de la nave ancla", "Terreno 1: 97,50 m de frente sobre la ruta, 204,43 y 242,10 m de fondo y 89,49 m al contrafrente.", 2.4],
  ["Limpieza y nivelación", "25 ha: 11,37 ha de parral y 2,6 ha de tocones de olivo a extraer, y 13,63 ha de terreno inculto a rastrear.", 2.8],
  ["Terraplén de la nave", "Excavación de 0,30 m en 5.067 m², pedraplén de 0,30 m y terraplén de 0,80 m en 4 capas de 0,20 m.", 2.6],
  ["Nave ancla", "Nave de 4.370 m² para Mercado Libre: 71,16 × 60 m, piso a +1,00 m del terreno y cumbrera a 11,51 m. En obra.", 3.4],
  ["Oficinas y docks", "Oficinas al frente, 2 docks y lugar para 3 docks futuros bajo un alero de 36 m.", 2.6],
  ["Playa de maniobras", "Playón de hormigón H-30 de 20 cm sobre 20 cm de base granular: 3.376 m².", 2.6],
  ["Incendio", "Platea de tanques, sala de bombas y tableros sobre el lateral; red de hidrantes y rociadores.", 2.4],
  ["Acceso desde la RN 20", "Calzada de 9 m con radios de 15 m, hormigón H-30 de 20 cm sobre 15 cm de suelo-cemento y banquinas de 3 m.", 3.0],
  ["Puente sobre el canal de riego", "Puente de acceso sobre la servidumbre de riego de 3 m, con permiso de Hidráulica.", 2.4],
  ["Cerco, portón y garita", "Cerco perimetral olímpico de 2,40 m, portón corredizo de 9 m y garita de seguridad.", 2.8],
  ["Espacio verde", "Espacio verde de 32,15 × 14,80 m frente a las oficinas. Especies y cantidad: sin dato.", 2.2],
  ["Expansión Mercado Libre", "Futura ampliación de la nave hacia el contrafrente del terreno. Superficie: sin dato.", 2.4],
  ["Etapa 1 · replanteo", "Terreno 3: 230.000 m² junto a la nave ancla, con 24 lotes.", 2.4],
  ["Etapa 1 · caja de calles", "Retiro de 20 cm de suelo en 32.200 m² de calzadas, que siguen las curvas de nivel por debajo de los lotes.", 2.6],
  ["Etapa 1 · calzadas de hormigón", "32.200 m² de hormigón H-30 de 20 cm sobre 20 cm de ripio de cantera.", 2.8],
  ["Etapa 1 · cordón cuneta y veredas", "Calles de 23 y 29 m entre líneas municipales, con cordón cuneta. Longitud: sin dato.", 2.4],
  ["Drenes y caminos de servicio", "Dren Santori por el bulevar central y Dren Virazoro por el borde este, con su camino de servicio.", 2.6],
  ["Red de agua", "Red de agua del parque. Longitud y diámetros: sin dato.", 2.2],
  ["Red eléctrica y alumbrado", "Red eléctrica y alumbrado público. Cantidades: sin dato.", 2.4],
  ["Cloacas", "Red de cloacas. Longitud: sin dato.", 2.0],
  ["Fibra óptica", "Red de fibra óptica. Longitud: sin dato.", 2.0],
  ["Etapa 1 · lotes", "24 lotes de 3.995 a 14.934 m², 164.065 m² en total, con retiros de edificación.", 3.0],
  ["Terreno 2", "17.010,75 m² sobre la ruta, entre las dos etapas: lotes 41, G y H.", 2.4],
  ["Etapa 2 · calles", "Terreno 4: 257.281,31 m² hacia el Aeropuerto de San Juan, con calles del mismo tipo.", 2.8],
  ["Etapa 2 · lotes", "23 lotes de 3.606 a 22.707 m², 200.274 m² en total.", 3.0],
  ["Masterplan completo", "50 lotes en 389.059 m² (77 % del predio); vialidad y retiros, 115.233,06 m² (23 %).", 2.6],
  ["Servicios previstos", "Según el brochure: seguridad privada 24 h, calles de hormigón, red de agua, energía, cloacas, fibra óptica y alumbrado.", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio", "504.292,06 m² en cuatro terrenos, con 25 ha a limpiar y nivelar."],
  ["nave", "Nave ancla", "Nave de 4.370 m² para Mercado Libre, en obra, con su playón y su ampliación futura."],
  ["acceso", "Acceso y cerco", "Acceso de 9 m desde la RN 20, puente sobre el canal de riego, cerco olímpico, portón y garita."],
  ["calles", "Calles Etapa 1", "32.200 m² de calzadas de hormigón H-30, cordón cuneta, veredas y drenes."],
  ["redes", "Redes", "Agua, energía, alumbrado, cloacas y fibra óptica: trazas esquemáticas, sin cantidades."],
  ["etapa1", "Lotes Etapa 1", "24 lotes, 164.065 m², en el terreno 3."],
  ["etapa2", "Etapa 2 (masterplan)", "Terrenos 2 y 4: 26 lotes y sus calles, todavía en anteproyecto."],
  ["detalles", "Detalles ampliados", "Nave ancla ampliada 2,6 veces y acceso desde la RN 20 en corte, ampliado 20 veces."],
];
export const EXPLODE = { terreno: [0, 0, -60], nave: [0, 0, 70], acceso: [0, 0, 0], calles: [0, 0, 0], redes: [0, 0, -30], etapa1: [0, 0, 40], etapa2: [0, 0, 75], detalles: [0, 0, 0] };
const GRUPO = ["terreno", "nave", "terreno", "nave", "nave", "nave", "nave", "nave", "acceso", "acceso", "acceso", "nave", "nave",
  "calles", "calles", "calles", "calles", "calles", "redes", "redes", "redes", "redes", "etapa1", "etapa2", "etapa2", "etapa2", "etapa2", "redes"];
const grupoDe = (step) => GRUPO[step];

export const TIRA = [0, 3, 4, 8, 10, 15, 22, 26];
export const CORTE = "Adelante a la izquierda, el acceso desde la RN 20 en corte longitudinal, ampliado 26 veces: calzada de hormigón sobre suelo-cemento en pendiente, banquinas, puente sobre el canal de riego, cerco olímpico con portón corredizo, garita y el paquete del playón.";
export const FICHA = [
  ["Superficie", "50 ha", "Ficha web; 504.292,06 m² en el anteproyecto"],
  ["Desarrollo", "2 etapas", "Terreno 3 (Etapa 1) y terrenos 2 y 4 (Etapa 2)"],
  ["Lotes", "50", "Anteproyecto: 389.059 m², 77 % del predio"],
  ["Acceso", "RN N°20", "km 572,8, margen norte"],
  ["Nave ancla", "4.370 m²", "Mercado Libre, en obra"],
  ["Calzadas Etapa 1", "32.200 m²", "Hormigón H-30 de 20 cm"],
];
export const FUENTES = [
  "Terrenos, manzanas, divisorias, retiros y número y superficie de los 50 lotes: «Anteproyecto_PARQUE_SJ-PRUEBA 02_27.08.pdf» (Técnica, 05_Parque_industrial), leídos de los vectores del PDF. Totales del mismo plano: 504.292,06 m², 50 lotes en 389.059 m² y vialidad y retiros en 115.233,06 m².",
  "Etapas: brochure del parque (masterplan «Etapa 1», «Etapa 2» y «Expansión Mercado Libre») e implantación general del ARQ-001 (terrenos 1 a 4).",
  "Terreno 1, nave de 71,16 × 60 m, oficinas, docks 1 y 2 y futuros 3 a 5, alero de 36 m, playa de maniobras, espacio verde de 32,15 × 14,80 m, incendio y futura ampliación: «Anteproyecto_SJ_Meli.v3.pdf» (ARQ-001 r00, planta general 1:500). Niveles +617,20, +618,20, +625,99 y +629,71: ARQ-004 y ARQ-005 rev1.",
  "Acceso: «VIA-002 Plantas y cortes» r02 (calzada de 9 m, banquinas de 3 m, radios de 15 m, 27,64 m hasta la línea de edificación, cotas +618,88 y +617,57, puente sobre la servidumbre de riego de 3 m, cerco olímpico de 2,40 m, portón corredizo de 9 m y garita) y «Memoria descriptiva» del acceso (paquete H-30 de 20 cm sobre 15 cm de suelo-cemento, banquinas de 15 cm, km 572,8).",
  "Limpieza (25 ha, 11,37 ha de parral, 2,6 ha de olivos, 13,63 ha inculto), terraplén de la nave (5.067 m², 0,30 + 0,30 + 0,80 m), playón (3.376 m², H-30 de 20 cm sobre 20 cm de base granular) y calzadas internas de la Etapa 1 (32.200 m² en el sector de 23 ha, H-30 de 20 cm sobre 20 cm de ripio, por debajo de los lotes): presupuestos de movimiento de suelo de 06, 07 y 08/2026 (solo tareas y cantidades).",
  "Nave en obra: fotos de seguimiento de obra de octubre de 2026 (movimiento de suelo y armaduras).",
  "Servicios (agua, energía, cloacas, fibra óptica, calles de hormigón, cordón cuneta, alumbrado, seguridad 24 h) y nave ancla de 4.370 m²: brochure y ficha publicada.",
];
export const DEDUCIDAS = [
  "Escala del anteproyecto: 1 pt = 1,5876 m (1:4500). Sale de las superficies de los terrenos 2, 3 y 4 (17.010,75, 230.000 y 257.281,31 m²), que dan 1,5882, 1,5876 y 1,5875 m/pt; las 50 parcelas medidas difieren menos de 0,5 % de su etiqueta, salvo la manzana de los lotes 32 a 42 (ver dudas).",
  "Etapa de cada lote: según en qué terreno cae su centro (terreno 3 = Etapa 1, terreno 4 = Etapa 2; el terreno 2 se dibuja con la Etapa 2). El brochure no tiene cotas; la línea entre terrenos es la del anteproyecto.",
  "Anchos de calle: 23 y 29 m entre líneas municipales, con vereda de 3 a 4 m y cordón a 0,8 m, medidos sobre el anteproyecto (no tiene cotas). La calzada se dibuja llenando el espacio entre veredas.",
  "Nave, oficinas y playón ubicados en el terreno 1 midiendo el ARQ-001 (error de unos 2 m). Playón: 84,89 m del plano por 30,5 m más el frente de docks, para sumar los 3.376 m² del presupuesto.",
  "Alturas de la nave: piso +618,20, alero +625,99 y cumbrera +629,71 (ARQ-004/005), sobre terreno a +617,20. Cubierta a dos aguas con la cumbrera al medio de los 71,16 m y alero de docks de 4 m a +5,25 m, como en la nave del mismo tipo de Gualeguaychú.",
  "Posición de los docks (62,1 y 56,2 m; futuros 50,5, 44,6 y 38,7 m desde la esquina de oficinas): los de la nave tipo de Gualeguaychú, que el ARQ-001 de San Juan repite.",
  "Futura ampliación: 71,16 m de ancho y 81 m de fondo detrás de la nave, medidos sobre el ARQ-001 (contorno naranja).",
  "Ruta: eje a 40,05 m de la línea de edificación (27,64 + 12,41 m del corte longitudinal); carriles de 3,65 m.",
  "Garita de 2,4 × 3,3 m, medida sobre la planimetría 1:250 del VIA-002.",
  "Trazas de agua, energía, alumbrado, cloacas y fibra: dibujadas a distancia fija de las líneas municipales (en las veredas y en la calzada); columnas de alumbrado cada 40 m; postes del cerco cada 3 m; árboles cada 8 m en el espacio verde.",
  "Ejes de los drenes Santori y Virazoro, leídos sobre las líneas a trazos del anteproyecto.",
];
export const SIN_DATO = [
  "Cómputo del loteo: no hay cantidades de redes (agua, cloacas, energía, alumbrado, fibra), de cordón cuneta ni de veredas.",
  "Cerco perimetral, pórtico y control de acceso del parque (el render del brochure muestra un pórtico, sin planos ni medidas): se dibuja solo el cerco del terreno 1.",
  "Forestación del parque: el anteproyecto no tiene arbolado; solo se dibuja el espacio verde del terreno 1.",
  "Área de servicios del brochure («proyecto a definir»): no figura en el anteproyecto.",
  "Naves en los lotes del parque: el anteproyecto no las define; los lotes se dibujan vacíos con su línea de retiro.",
  "Profundidad del canal de riego y sección del puente (se dibujan esquemáticos en el corte).",
  "Superficie de la futura ampliación de la nave y ubicación de los 25 ha de limpieza sobre el predio.",
  "Ancho de la calzada de la RN 20.",
];

// ---------------- utilidades de planta ----------------
function dentro(pol, p) { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const a = pol[i], b = pol[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
const centro = (p) => [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const orientar = (p) => (areaPoli(p) < 0 ? [...p].reverse() : p);
// recorta un polígono por un semiplano (lado izquierdo de a→b)
function semiplano(pol, a, b) { const s = (q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]); const o = [];
  for (let i = 0; i < pol.length; i++) { const p = pol[i], q = pol[(i + 1) % pol.length], sp = s(p), sq = s(q); if (sp >= 0) o.push(p); if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); o.push(lerp(p, q, t)); } } return o; }
const rect = (pol, x0, y0, x1, y1) => [[[x0, y0], [x0, y1]], [[x0, y1], [x1, y1]], [[x1, y1], [x1, y0]], [[x1, y0], [x0, y0]]].reduce((p, [a, b]) => (p.length > 2 ? semiplano(p, b, a) : p), pol);

// ---------------- geometría ----------------
export const L = 1650;
const OUT = orientar(MP.borde), T1 = orientar(MP.terrenos.t1), T2 = orientar(MP.terrenos.t2), T3 = orientar(MP.terrenos.t3), T4 = orientar(MP.terrenos.t4);
const MANZ = MP.manzanas.map((m) => ({ p: orientar(m.p), lotes: m.lotes.map((l) => ({ ...l, p: orientar(l.p), r: l.r ? orientar(l.r) : null })) }));
for (const m of MANZ) { const a = {}; for (const l of m.lotes) a[l.et] = (a[l.et] || 0) + Math.abs(areaPoli(l.p)); m.et = a[1] ? 1 : 2; }     // una manzana con algún lote de la Etapa 1 se urbaniza con la Etapa 1
// terreno 1: marco propio (u a lo largo del frente, n hacia adentro), en metros
const FL = MP.terrenos.t1[0], FR = MP.terrenos.t1[1];
const UU = unit([FR[0] - FL[0], FR[1] - FL[1]]);
const NN = (() => { const n = [-UU[1], UU[0]], c = centro(T1); return (c[0] - FL[0]) * n[0] + (c[1] - FL[1]) * n[1] > 0 ? n : [-n[0], -n[1]]; })();
const LT = (a, b) => [FL[0] + UU[0] * a + NN[0] * b, FL[1] + UU[1] * a + NN[1] * b];
// nave: esquina de oficinas en (a, b) = (−10,5; 55,8), frente a lo largo de E (0,924; 0,383) en el marco del terreno
const EE = [0.924, 0.383], FF = [-0.383, 0.924];
const NV = (e, f) => LT(-10.5 + EE[0] * e + FF[0] * f, 55.8 + EE[1] * e + FF[1] * f);
const eW = unit([NV(1, 0)[0] - NV(0, 0)[0], NV(1, 0)[1] - NV(0, 0)[1]]), fW = unit([NV(0, 1)[0] - NV(0, 0)[0], NV(0, 1)[1] - NV(0, 0)[1]]);
const NAVE = orientar([NV(0, 0), NV(71.16, 0), NV(71.16, 60), NV(0, 60)]);
const AMPL = orientar([NV(0, 60.4), NV(71.16, 60.4), NV(71.16, 141), NV(0, 141)]);
const PLAYON = orientar([NV(-12, -14.8), NV(20.15, -14.8), NV(20.15, -0.2), NV(72.9, -0.2), NV(72.9, -45.3), NV(-12, -45.3)]);
const VERDE = orientar([NV(-12, -14.6), NV(20.15, -14.6), NV(20.15, -0.4), NV(-12, -0.4)]);
// acceso: eje a 14,7 m de la esquina FL sobre el frente, perpendicular a la ruta
const AX = 14.7;
const RUTA_EJE = -40.05;     // eje de la RN 20 (b negativo: fuera del terreno)
const D_RUTA = unit([MP.rn20[1][0] - MP.rn20[0][0], MP.rn20[1][1] - MP.rn20[0][1]]);

export function build({ width = 1600, height = 720, azimuth = 78, elevation = 48, pad = 12 } = {}) {
  const LOT = { x: -10, y: -10, w: 1700, d: 840, r: 8 };
  const P = k.fitProjection([...k.boxCorners(LOT, -10, 0), [800, 300, 30]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, hcyl, plano, grupo } = T;
  const V = G.viewOf(P);
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, vereda: -6.5e6, bed2: -6e6, pad: -5.5e6, lotl: -5e6, net: -4e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const NB = 16, bw = L / NB, franjas = (pol) => Array.from({ length: NB }, (_, i) => franjasX(pol, i * bw - 0.05, (i + 1) * bw + 0.05).map((p) => ({ i, x: (i + 0.5) * bw, p }))).flat().filter((f) => f.p.length >= 3);   // franjasX separa los lóbulos de un lote cóncavo
  const vid = { tone: "lo", className: "glass", crease: "none" };
  const xd = (q) => 1650 - q[0];   // el barrido avanza desde la nave ancla (sur, a la derecha) hacia el norte

  // ---- base: placa, regla, ruta y pedestal del corte ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -13, 6, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 18).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 10, -13, 3, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -10, 10, P, 8, 1.2), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 9), 0, P, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 14, t = k.topTicks(0, 1640, 20, 5, yr, 0, [3, 7], P);
    base.push(Sd(k.slabOf({ x: -14, y: yr - 2, w: 1668, d: 10, r: 1 }, 0, 0.3, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 6).map(([x, y]) => at([x, y, 0])), { size: 0.9 })); }
  // RN 20: banda paralela al frente, recortada a la placa
  const placa = [[LOT.x + 10, LOT.y + 10], [LOT.x + LOT.w - 10, LOT.y + 10], [LOT.x + LOT.w - 10, LOT.y + LOT.d - 30], [LOT.x + 10, LOT.y + LOT.d - 30]];
  const banda = (b0, b1) => { const p0 = [FL[0] + NN[0] * b0, FL[1] + NN[1] * b0], p1 = [FL[0] + NN[0] * b1, FL[1] + NN[1] * b1];
    return orientar(rect([[p0[0] - D_RUTA[0] * 2000, p0[1] - D_RUTA[1] * 2000], [p0[0] + D_RUTA[0] * 2000, p0[1] + D_RUTA[1] * 2000], [p1[0] + D_RUTA[0] * 2000, p1[1] + D_RUTA[1] * 2000], [p1[0] - D_RUTA[0] * 2000, p1[1] - D_RUTA[1] * 2000]], placa[0][0], placa[0][1], placa[2][0], placa[2][1])); };
  const linea = (b) => { const p = [FL[0] + NN[0] * b, FL[1] + NN[1] * b], a = [p[0] - D_RUTA[0] * 2000, p[1] - D_RUTA[1] * 2000], d = [D_RUTA[0] * 4000, D_RUTA[1] * 4000];
    let t0 = 0, t1 = 1; for (const [pp, qq] of [[-d[0], a[0] - placa[0][0]], [d[0], placa[2][0] - a[0]], [-d[1], a[1] - placa[0][1]], [d[1], placa[2][1] - a[1]]]) { if (pp === 0) { if (qq < 0) return null; continue; } const r = qq / pp; if (pp < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); }
    return t0 < t1 ? [[a[0] + d[0] * t0, a[1] + d[1] * t0], [a[0] + d[0] * t1, a[1] + d[1] * t1]] : null; };
  base.push(plano(banda(RUTA_EJE - 12.4, RUTA_EJE + 12.4), 0.03, { tono: 2 }));
  base.push(plano(banda(RUTA_EJE - 3.65, RUTA_EJE + 3.65), 0.05, { clase: "g3" }));
  for (const b of [RUTA_EJE - 3.65, RUTA_EJE + 3.65]) { const s = linea(b); if (s) base.push(poli(s, 0.07, { tone: "faint" })); }
  { const s = linea(RUTA_EJE); if (s) base.push(poli(s, 0.08, { tone: "faint", dashed: true })); }
  base.push(plano(OUT, 0.02, { tono: 2, borde: "mid" }));
  // canal de riego (servidumbre de 3 m) a lo largo de todo el frente sobre la ruta
  base.push(plano(orientar([LT(-495.9, 0.6), LT(97.5, 0.6), LT(97.5, 2.4), LT(-495.9, 2.4)]), 0.06, { clase: "g3" }) + poli([LT(-495.9, 1.5), LT(97.5, 1.5)], 0.07, { tone: "faint" }));
  // pedestales: acceso en corte y nave ancla ampliada
  const PED = { x: 30, y: 380, w: 350, d: 420 }, ZP = 1.0, PEDN = { x: 400, y: 460, w: 290, d: 345 }, ZPN = 1.0;
  base.push(box(PED.x, PED.y, PED.w, PED.d, 0, ZP, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PED.x + 6, PED.y + PED.d - 14], ZP + 0.02, P, "x"), "ACCESO DESDE LA RN 20 EN CORTE", { size: 9, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PED.x + 6, PED.y + PED.d - 4], ZP + 0.02, P, "x"), "AMPLIADO 20 VECES", { size: 7.5, tone: "lo" }));
  base.push(box(PEDN.x, PEDN.y, PEDN.w, PEDN.d, 0, ZPN, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PEDN.x + 6, PEDN.y + PEDN.d - 14], ZPN + 0.02, P, "x"), "NAVE ANCLA MERCADO LIBRE", { size: 9, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PEDN.x + 6, PEDN.y + PEDN.d - 4], ZPN + 0.02, P, "x"), "AMPLIADA 2,6 VECES", { size: 7.5, tone: "lo" }));

  // ---- 0 Predio: estacas en los vértices del borde ----
  { const s = S["Predio sobre la RN 20"], fuera = START[S["Etapa 1 · replanteo"]];
    OUT.forEach(([x, y]) => put("mid", s, box(x - 1.4, y - 1.4, 2.8, 2.8, 0, 7, { tone: "hi" }), { x: xd([x]), key: kd(x, y, 2), t1: fuera }));
    for (const [t, j] of [[T2, 0], [T3, 1], [T4, 2]]) put("lotl", s, poli(t, 0.5, { tone: "lo", dashed: true }, true), { x: 0, key: j, t1: fuera, frac: 0.1 }); }
  // ---- 1 Terreno 1 ----
  { const s = S["Terreno de la nave ancla"];
    put("lotl", s, poli(T1, 0.5, { tone: "mid", dashed: true }, true), { x: 0, key: 5, t1: START[S["Cerco, portón y garita"]] });
    T1.forEach(([x, y]) => put("mid", s, grupo("acc", box(x - 1.2, y - 1.2, 2.4, 2.4, 0, 6, { tone: "mid" })), { x: 0, key: kd(x, y, 2), t1: START[S["Cerco, portón y garita"]] })); }
  // ---- 2 Limpieza: monte bajo y parral desde el inicio, se retira en franjas ----
  { const s = S["Limpieza y nivelación"], s2 = S["Etapa 1 · caja de calles"], s4 = S["Etapa 2 · calles"];
    const zona = (pol, st, clave) => { for (const f of franjas(pol)) { const m = [];
        for (let a = 0; a < 46; a++) { const px = f.i * bw + 2 + ((a * 37.3 + clave * 11) % (bw - 4)), py = 4 + ((a * 61.7 + f.i * 13 + clave * 7) % 650);
          if (dentro(pol, [px, py]) && dentro(pol, [px + 2.5, py + 1])) m.push([[px, py, 0.3], [px + 1.8, py + 0.7, 2.4]], [[px + 2, py, 0.3], [px + 1, py + 0.5, 2.8]]); }
        put("ground", st, plano(f.p, 0.12, { tono: 3 }) + lines(m, { tone: "lo" }), { key: clave * 100 + f.i, t0: 0, t1: tAt(st, xd([f.x])) }); } };
    zona(T1, s, 1); zona(T3, s, 2); zona(T2, s4, 3); zona(T4, s4, 4);
    for (const [pol, st, c] of [[T1, s, 1], [T3, s, 2]]) for (const f of franjas(pol)) put("earth", st, plano(f.p, 0.1, { tono: 1 }), { x: xd([f.x]), key: c * 100 + f.i });
    for (const pol of [T2, T4]) for (const f of franjas(pol)) put("earth", s4, plano(f.p, 0.1, { tono: 1 }), { x: xd([f.x]), key: 500 + f.i }); }

  // ---- 3 Terraplén de la nave: 5.067 m², 1,1 m en total ----
  const ZN = 1.0;    // piso de la nave sobre el terreno
  { const s = S["Terraplén de la nave"], ter = orientar([NV(-4, -4), NV(75.2, -4), NV(75.2, 64), NV(-4, 64)]);
    put("mid", s, prisma(ter, 0, 0.35, { tone: "mid", className: "g3", crease: "lo" }), { x: 50, key: kd(...centro(ter), 0) - 400 });
    put("mid", s, prisma(ter, 0.35, ZN - 0.35, { tone: "mid", className: "g2", crease: "lo" })
      + lines([0.2, 0.4, 0.6].map((dz) => [[...NV(-4, -4), 0.35 + dz], [...NV(75.2, -4), 0.35 + dz]]), { tone: "faint" }), { x: 50, key: kd(...centro(ter), 0) - 390, t0: tAt(s) + 0.9 }); }

  // ---- 4–5 Nave ancla: cubierta a dos aguas, cumbrera al medio de los 71,16 m ----
  const HA = 7.79, HC = 11.51;
  { const s = S["Nave ancla"], s5 = S["Oficinas y docks"];
    const o = [...NV(0, 0), ZN];
    const perfil = [[0, 0], [71.16, 0], [71.16, HA], [35.58, HC], [0, HA]];
    const cuerpo = Sd(G.prismOf(G.frameOf(o, [fW[0], fW[1], 0], [eW[0], eW[1], 0], [0, 0, 1]), perfil, 0, 60, P), { tone: "hi", crease: "lo", className: "acc" });
    // chapas: líneas de pendiente cada 3 m sobre los dos faldones, cumbrera y paneles verticales en las caras a la vista
    const ch = [];
    for (let f = 3; f < 60; f += 3) { const A = [...NV(0, f), ZN + HA + 0.02], C = [...NV(35.58, f), ZN + HC + 0.02], B = [...NV(71.16, f), ZN + HA + 0.02]; ch.push([A, C], [C, B]); }
    const pan = [];
    const caraVista = (n) => n[0] * V[0] + n[1] * V[1] > 0.02;
    if (caraVista([-fW[0], -fW[1]])) for (let e = 6; e < 71; e += 6) { const z = ZN + (e <= 35.58 ? HA + (HC - HA) * (e / 35.58) : HA + (HC - HA) * ((71.16 - e) / 35.58)); pan.push([[...NV(e, -0.06), ZN + 0.1], [...NV(e, -0.06), z]]); }
    for (const [ee, n] of [[0, [-eW[0], -eW[1]]], [71.16, eW]]) if (caraVista(n)) for (let f = 6; f < 60; f += 6) pan.push([[...NV(ee + Math.sign(n[0] * eW[0] + n[1] * eW[1]) * 0.06, f), ZN + 0.1], [...NV(ee + Math.sign(n[0] * eW[0] + n[1] * eW[1]) * 0.06, f), ZN + HA]]);
    const c = centro(NAVE);
    put("mid", s, cuerpo + lines(ch, { tone: "faint" }) + lines([[[...NV(35.58, 0), ZN + HC + 0.03], [...NV(35.58, 60), ZN + HC + 0.03]]], { tone: "lo" }) + lines(pan, { tone: "lo" }), { x: 60, key: kd(c[0], c[1], 6) });
    // oficinas: vidriado en el frente (esquina izquierda) y docks con puertas; alero de 36 m a +5,25
    const fr = (e, dz, h, w, st) => cajaGirada(NV(e, -0.12), eW, w, 0.12, ZN + dz, h, st);
    put("mid", s5, fr(12.3, 0.4, 2.4, 24.6, vid) + lines([4, 8, 12, 16, 20].map((e) => [[...NV(e, -0.2), ZN + 0.4], [...NV(e, -0.2), ZN + 2.8]]), { tone: "mid" }), { x: 60, key: kd(c[0], c[1], 6) + 2 });
    const docks = [62.1, 56.2], fut = [50.5, 44.6, 38.7];
    put("mid", s5, docks.map((e) => fr(e, -0.2, 3.0, 2.5, { tone: "lo", className: "dk", crease: "none" })).join("")
      + fut.map((e) => fr(e, 0.3, 2.5, 2.5, { tone: "hi", crease: "lo" })).join(""), { x: 60, key: kd(c[0], c[1], 6) + 3 });
    const al = orientar([NV(29.4, -4), NV(65.5, -4), NV(65.5, 0), NV(29.4, 0)]);
    put("mid", s5, prisma(al, ZN + 5.25, 0.25, { tone: "mid", crease: "lo" }) + lines([33, 37, 41, 45, 49, 53, 57, 61].map((e) => [[...NV(e, -4), ZN + 5.51], [...NV(e, 0), ZN + 5.51]]), { tone: "faint" })
      + lines([32, 47, 62].map((e) => [[...NV(e, -0.1), ZN + 7.4], [...NV(e, -3.9), ZN + 5.5]]), { tone: "lo" }), { x: 60, key: kd(...NV(47, -2), 5) + 1e3 }); }
  // ---- 6 Playa de maniobras ----
  { const s = S["Playa de maniobras"];
    const jt = []; for (let e = 6; e <= 72; e += 6) jt.push([[...NV(e, -45.3), 0.42], [...NV(e, e > 20.15 ? -4 : -14.8), 0.42]]);
    for (const f of [-21, -27.5, -34, -40.5]) jt.push([[...NV(-12, f), 0.42], [...NV(72.9, f), 0.42]]);
    put("pad", s, plano(PLAYON, 0.4, { clase: "g1", borde: "lo" }) + lines(jt, { tone: "faint" }), { x: 60, key: 10 }); }
  // ---- 7 Incendio: platea de tanques, sala de bombas y tableros sobre el lateral derecho ----
  { const s = S["Incendio"], pl = orientar([NV(73.5, -42), NV(80.5, -42), NV(80.5, -22), NV(73.5, -22)]);
    put("mid", s, prisma(pl, 0, 0.3, { tone: "mid", crease: "lo" }), { x: 60, key: kd(...centro(pl), 0) });
    for (const f of [-37.5, -31]) { const q = NV(77, f); put("mid", s, grupo("acc", cyl(q[0], q[1], 2.6, 0.3, 5.2, { tone: "mid" }, 22)) + lines([[[q[0], q[1], 5.5], [q[0], q[1], 5.6]]], { tone: "lo" }), { x: 60, key: kd(q[0], q[1], 3) }); }
    const sb = NV(77, -25.5); put("mid", s, cajaGirada(sb, eW, 4, 4, 0.3, 3, { tone: "hi", crease: "lo" }), { x: 60, key: kd(sb[0], sb[1], 2) });
    const tb = NV(77, -18); put("mid", s, cajaGirada(tb, eW, 2, 3, 0, 2.2, { tone: "mid", crease: "lo" }), { x: 60, key: kd(tb[0], tb[1], 1) }); }

  // ---- 8–10 Acceso, puente, cerco y garita (terreno 1) ----
  const ACC = (a, b) => LT(AX + a, b);
  { const s = S["Acceso desde la RN 20"], c = ACC(0, -14);
    const calz = orientar([ACC(-4.5, -27.64), ACC(4.5, -27.64), ACC(4.5, 0), ACC(-4.5, 0)]);
    const ab = (sg) => { const pts = [ACC(sg * 4.5, -12.64)]; for (let i = 0; i <= 8; i++) { const t = (Math.PI / 2) * (i / 8); pts.push(ACC(sg * (4.5 + 15 - 15 * Math.cos(t)), -12.64 - 15 * Math.sin(t))); } pts.push(ACC(sg * 4.5, -27.64)); return orientar(pts); };
    const banq = (sg) => orientar([ACC(sg * 4.5, -12.64), ACC(sg * 7.5, -12.64), ACC(sg * 7.5, 0), ACC(sg * 4.5, 0)]);
    put("pad", s, plano(banq(1), 0.3, { tono: 3, borde: "lo" }) + plano(banq(-1), 0.3, { tono: 3, borde: "lo" }), { x: 0, key: 20 });
    put("pad", s, plano(ab(1), 0.34, { clase: "g1", borde: "lo" }) + plano(ab(-1), 0.34, { clase: "g1", borde: "lo" }) + plano(calz, 0.36, { clase: "g1", borde: "mid" })
      + lines([-5, -10, -15, -20, -25].map((b) => [[...ACC(-4.5, b), 0.38], [...ACC(4.5, b), 0.38]]).concat([[[...ACC(0, -27.6), 0.38], [...ACC(0, 0), 0.38]]]), { tone: "faint" }), { x: 0, key: 21 });
    // acceso interno hasta el playón
    const fin = NV(-3, -45.3), bFin = (fin[0] - FL[0]) * NN[0] + (fin[1] - FL[1]) * NN[1] + 6;
    put("pad", s, plano(orientar([ACC(-4.5, 3.2), ACC(4.5, 3.2), ACC(4.5, bFin), ACC(-4.5, bFin)]), 0.4, { clase: "g1", borde: "lo" }), { x: 0, key: 9 }); }
  // canal de riego a lo largo del frente y puente
  { const s = S["Puente sobre el canal de riego"];
    const pu = orientar([ACC(-5.5, -0.4), ACC(5.5, -0.4), ACC(5.5, 3.4), ACC(-5.5, 3.4)]);
    put("mid", s, prisma(pu, 0.15, 0.3, { tone: "hi", crease: "lo" }) + cajaGirada(ACC(-5.3, 1.5), [NN[0], NN[1]], 3.8, 0.25, 0.45, 0.9, { tone: "mid", crease: "lo" }) + cajaGirada(ACC(5.3, 1.5), [NN[0], NN[1]], 3.8, 0.25, 0.45, 0.9, { tone: "mid", crease: "lo" }), { x: 0, key: kd(...ACC(0, 1.5), 0.5) }); }
  // cerco olímpico de 2,40 m (postes cada 3 m), portón corredizo de 9 m y garita
  { const s = S["Cerco, portón y garita"], linea = desplazar(T1, -3.2);
    const hueco = (p) => { const r = [p[0] - ACC(0, 3.2)[0], p[1] - ACC(0, 3.2)[1]]; return Math.abs(r[0] * UU[0] + r[1] * UU[1]) < 5 && Math.abs(r[0] * NN[0] + r[1] * NN[1]) < 3; };
    const postes = alLargo(linea, 3, { cerrada: true }).filter((q) => !hueco(q.p) && !linea.some((v) => Math.hypot(q.p[0] - v[0], q.p[1] - v[1]) < 1.2));
    const NB2 = 8; for (let i = 0; i < NB2; i++) { const mios = postes.filter((q) => Math.floor((q.s / 640) * NB2) === i); if (!mios.length) continue;
      const al = []; for (let j = 0; j < mios.length - 1; j++) if (Math.abs(mios[j + 1].s - mios[j].s) < 3.5) al.push([[...mios[j].p, 2.4], [...mios[j + 1].p, 2.4]], [[...mios[j].p, 1.2], [...mios[j + 1].p, 1.2]]);
      const c = mios[Math.floor(mios.length / 2)].p;
      put("mid", s, lines(mios.map((q) => [[...q.p, 0.05], [...q.p, 2.4]]), { tone: "mid" }) + lines(al, { tone: "lo" }), { x: 0, key: kd(c[0], c[1], 1) - 50 }); }
    // portón corredizo, abierto: hoja de 9 m corrida sobre el cerco
    put("mid", s, cajaGirada(ACC(10, 3.4), UU, 9, 0.15, 0.1, 2.3, { tone: "mid", className: "g3", crease: "lo" }) + lines([7, 9, 11, 13].map((a) => [[...ACC(a, 3.3), 0.15], [...ACC(a, 3.3), 2.35]]), { tone: "faint" }), { x: 0, key: kd(...ACC(10, 3.4), 1) });
    const g = ACC(-8.5, 7.5); put("mid", s, cajaGirada(g, UU, 2.4, 3.3, 0.1, 2.6, { tone: "hi", crease: "lo" }) + cajaGirada(g, UU, 2.9, 3.8, 2.7, 0.15, { tone: "mid", crease: "none" }), { x: 0, key: kd(g[0], g[1], 1.5) }); }
  // ---- 11 Espacio verde ----
  const arbol = (x, y, r = 2.2) => lines([[[x, y, 0.3], [x, y, 2.6]]], { tone: "lo" }) + Sd(G.sphereOf([x, y, 4], r, P), { tone: "mid" });
  { const s = S["Espacio verde"];
    put("vereda", s, plano(VERDE, 0.42, { clase: "g1", borde: "lo" }), { x: 60, key: 5 });
    const pts = []; for (let e = -8; e < 18; e += 8) for (const f of [-11, -4]) pts.push(NV(e, f));
    pts.sort((a, b) => kd(...a) - kd(...b)).forEach((p) => put("mid", s, arbol(p[0], p[1]), { x: 60, key: kd(p[0], p[1], 3) })); }
  // ---- 12 Expansión Mercado Libre (masterplan) ----
  { const s = S["Expansión Mercado Libre"];
    put("lotl", s, grupo("prox", plano(AMPL, 0.5, { tono: "top", borde: "mid", costura: false })), { x: 60, key: 70 }); }

  // ---- 13–17 Calles: Etapa 1 en hormigón; Etapa 2 la misma traza como masterplan ----
  const VER = 3.8, CORD = 3.0;
  { const s0 = S["Etapa 1 · replanteo"], sc = S["Etapa 1 · caja de calles"], sh = S["Etapa 1 · calzadas de hormigón"], sv = S["Etapa 1 · cordón cuneta y veredas"], se2 = S["Etapa 2 · calles"];
    put("lotl", s0, poli(T3, 0.6, { tone: "mid", dashed: true }, true), { x: 0, key: 30, t1: START[sh] });
    for (const m of MANZ.filter((q) => q.et === 1)) put("lotl", s0, poli(m.p, 0.6, { tone: "faint", dashed: true }, true), { x: xd(centro(m.p)), key: 31, t1: START[S["Etapa 1 · lotes"]] });
    // caja y calzada (terreno 3) en franjas
    for (const f of franjas(T3)) { put("bed", sc, plano(f.p, 0.14, { clase: "g2" }), { x: xd([f.x]), key: f.i }); put("bed2", sh, plano(f.p, 0.2, { clase: "g1" }), { x: xd([f.x]), key: f.i }); }
    for (const pol of [T2, T4]) for (const f of franjas(pol)) 
    // veredas y cordón cuneta alrededor de cada manzana
    for (const m of MANZ) { const st = m.et === 1 ? sv : se2, ve = desplazar(m.p, VER), co = desplazar(m.p, CORD);
      if (m.et === 1) put("pad", st, plano(ve, 0.26, { tono: 3 }) + plano(m.p, 0.28, { tono: 1 }), { x: xd(centro(m.p)), key: -100 });
      put("lotl", st, m.et === 1 ? poli(ve, 0.3, { tone: "mid" }, true) + poli(co, 0.3, { tone: "faint" }, true) : poli(ve, 0.3, { tone: "faint" }, true), { x: xd(centro(m.p)), key: 40 }); }
    // juntas de la calzada: líneas paralelas al cordón, a mitad de calle (Etapa 1)
    for (const m of MANZ.filter((q) => q.et === 1)) put("lotl", sh, poli(desplazar(m.p, 7.6), 0.24, { tone: "faint", dashed: true }, true), { x: xd(centro(m.p)), key: 45 });
    // drenes con su camino de servicio
    const sd = S["Drenes y caminos de servicio"];
    for (const [nom, e] of Object.entries(MP.drenes)) {
      const cam = []; for (let i = 0; i < e.length - 1; i++) { const a = e[i], b = e[i + 1], u = unit([b[0] - a[0], b[1] - a[1]]), n = [-u[1], u[0]];
        cam.push(orientar([[a[0] + n[0] * 1.2, a[1] + n[1] * 1.2], [b[0] + n[0] * 1.2, b[1] + n[1] * 1.2], [b[0] - n[0] * 1.2, b[1] - n[1] * 1.2], [a[0] - n[0] * 1.2, a[1] - n[1] * 1.2]])); }
      put("pad", sd, cam.map((c) => plano(c, 0.28, { clase: "g3", borde: "lo" })).join("") + poli(e, 0.3, { tone: "lo", dashed: true }), { x: xd(e[0]), key: nom === "santori" ? 30 : 31 }); } }

  // ---- 18–21 Redes, a distancia fija de las líneas municipales (trazas esquemáticas) ----
  { const m1 = MANZ.filter((q) => q.et === 1);
    const s1 = S["Red de agua"], s2 = S["Red eléctrica y alumbrado"], s3 = S["Cloacas"], s4 = S["Fibra óptica"];
    m1.forEach((m, i) => { const c = centro(m.p);
      put("net", s1, grupo("lacc", poli(desplazar(m.p, 1.6), 0.46, { tone: "hi", dashed: true }, true)), { x: xd(c), key: 100 + i });
      put("net", s2, poli(desplazar(m.p, 0.8), 0.48, { tone: "mid", dashed: true }, true), { x: xd(c), key: 200 + i });
      put("net", s3, poli(desplazar(m.p, 9.5), 0.44, { tone: "mid", dotted: true }, true), { x: xd(c), key: 300 + i });
      put("net", s4, poli(desplazar(m.p, 2.3), 0.5, { tone: "lo", dotted: true }, true), { x: xd(c), key: 400 + i });
      // bocas de registro de cloaca y columnas de alumbrado
      const anillo = desplazar(m.p, 9.5), bocas = alLargo(anillo, 80, { cerrada: true, desde: 20 });
      put("net", s3, D_(bocas.map((q) => at([...q.p, 0.46])), { size: 0.75, tone: "lo" }), { x: xd(c), key: 310 + i });
      const col = alLargo(desplazar(m.p, 2.9), 40, { cerrada: true, desde: 10 });
      put("mid", s2, col.map((q) => lines([[[...q.p, 0.3], [...q.p, 9]]], { tone: "mid" }) + D_([at([...q.p, 9.1])], { size: 0.6, tone: "hi" })).join(""), { x: xd(c), key: kd(c[0], c[1], 4) - 30 }); }); }

  // ---- 22–26 Lotes: Etapa 1 sólida, Etapa 2 y terreno 2 como masterplan ----
  const HL = 1.2;     // resalto de la plataforma del lote (0,20 m reales, exagerado 6 veces para que se lea a esta escala)
  { const s1 = S["Etapa 1 · lotes"], s2 = S["Etapa 2 · lotes"], st2 = S["Terreno 2"];
    for (const m of MANZ) for (const l of m.lotes) { const c = centro(l.p), num = l.n.length > 2 ? "" : l.n;
      const txt = num ? k.faceTextSvg(k.topMatrix([c[0] - 4.5, c[1] + 4], 0.62, P, "x"), num, { size: 11, tone: "lo" }) : "";
      if (l.et === 1) { const zt = 0.3 + HL, tx = num ? k.faceTextSvg(k.topMatrix([c[0] - 4.5, c[1] + 4], zt + 0.02, P, "x"), num, { size: 11, tone: "lo" }) : "";
        put("mid", s1, prisma(l.p, 0.3, HL, { tone: "hi", crease: "lo" }) + (l.r ? poli(l.r, zt + 0.02, { tone: "faint", dashed: true }, true) : "") + tx, { x: xd(c), key: kd(c[0], c[1], 0.5) - 2e3 }); }
      else put("lotl", l.et === "t2" ? st2 : s2, plano(l.p, 0.55, { tono: "top" }) + grupo("prox", poli(l.p, 0.57, { tone: "mid" }, true)) + (l.r ? poli(l.r, 0.58, { tone: "faint", dashed: true }, true) : "") + txt, { x: xd(c), key: 61 }); } }
  // masterplan completo: contorno del predio resaltado
  { const s = S["Servicios previstos"]; put("lotl", s, grupo("lacc", poli(OUT, 0.7, { tone: "mid" }, true)), { x: 0, key: 90, frac: 0.2 }); }

  // ---- caras planas, rayado y prismas de perfil (para los dos modelos ampliados) ----
  const caraP = (pts, clase, borde = "lo", tono = "top") => { const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}" data-seamless=""><path class="iso-fill" d="${d}"/>${tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`; };
  // rayado a 45° dentro de un polígono convexo de 2 coordenadas (a, b), llevado a 3D con map(a, b)
  function rayar(pol, map, paso) { const out = []; const sums = pol.map(([a, b]) => a - b), lo = Math.min(...sums), hi = Math.max(...sums);
    for (let c = lo + paso / 2; c < hi; c += paso) { const pts = [];
      for (let i = 0; i < pol.length; i++) { const p = pol[i], q = pol[(i + 1) % pol.length], fp = p[0] - p[1] - c, fq = q[0] - q[1] - c; if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); pts.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
      if (pts.length >= 2) out.push([map(...pts[0]), map(...pts[1])]); }
    return out; }

  // ---- acceso desde la RN 20 en corte, ampliado 20 veces: corte transversal al frente y longitudinal a la derecha ----
  // coordenadas propias: v a lo ancho del acceso (X), s a lo largo (0 = línea de edificación; negativo hacia la ruta, que queda adelante), z arriba
  { const SC = 20, S0 = -6, S1 = 12, V0 = -7.5, V1 = 7.5, OC = [PED.x + 20 - V0 * SC, PED.y + PED.d - 34 + S0 * SC], ZB = ZP + 1.3 * SC;
    const W_ = (v, s, z = 0) => [OC[0] + v * SC, OC[1] - s * SC, ZB + z * SC];
    const Bc = (v0, v1, s0, s1, z0, z1, st) => box(OC[0] + v0 * SC, OC[1] - s1 * SC, (v1 - v0) * SC, (s1 - s0) * SC, ZB + z0 * SC, (z1 - z0) * SC, st);
    const ML = (pairs, st) => lines(pairs.map(([a, b]) => [W_(...a), W_(...b)]), st);
    const pon = (paso, svg, [v, s, z], dt = 0, extra = 0) => put("top", S[paso], svg, { key: 2e5 + depth(W_(v, s, z)) + extra, t0: tAt(S[paso]) + dt, g: "detalles" });
    const zT = (s) => (s < 0 ? 1.31 * (-s / 27.64) : 0);      // rasante del acceso: +618,88 en la ruta, +617,57 en la línea de edificación
    // prisma de perfil (s, z) extruido a lo ancho, de v0 a v1
    const secc = (perfil, v0, v1, st) => { let pts = perfil.map(([s, z]) => [s * SC, -z * SC]); if (areaPoli(pts) < 0) pts = pts.reverse();
      return Sd(G.prismOf(G.frameOf([OC[0] + v0 * SC, OC[1], ZB], [1, 0, 0], [0, -1, 0], [0, 0, -1]), pts, 0, (v1 - v0) * SC, P), st); };
    // caras de corte: frente (s = S0) en (v, z) y lateral derecho (v = V1) en (s, z)
    const frente = (pol, clase) => caraP(pol.map(([v, z]) => W_(v, S0 - 0.01, z)), clase);
    const lado = (pol, clase) => caraP(pol.map(([s, z]) => W_(V1 + 0.01, s, z)), clase);
    const rayF = (pol) => lines(rayar(pol, (v, z) => W_(v, S0 - 0.012, z), 0.32), { tone: "faint" });
    const rayL = (pol) => lines(rayar(pol, (s, z) => W_(V1 + 0.012, s, z), 0.32), { tone: "faint" });
    const tierra = { tone: "lo", className: "g3", crease: "lo" }, sc_ = { tone: "mid", className: "g2", crease: "lo" }, hor = { tone: "hi", className: "g1", crease: "lo" }, gran = { tone: "mid", className: "g4", crease: "lo" };
    const pa = "Acceso desde la RN 20", pp = "Puente sobre el canal de riego", pc = "Cerco, portón y garita", pl = "Playa de maniobras";
    const zA = zT(S0), ZF = -1.2;
    // rampa: terreno, suelo-cemento 15 cm y H-30 20 cm bajo la calzada de 9 m; estabilizado granular 15 cm en las banquinas de 3 m
    const ramp = (dz0, dz1) => [[S0, zA + dz0], [0, dz0], [0, dz1], [S0, zA + dz1]];
    pon(pa, secc([[S0, ZF], [0, ZF], [0, -0.35], [S0, zA - 0.35]], -4.5, 4.5, tierra) + frente([[-4.5, ZF], [4.5, ZF], [4.5, zA - 0.35], [-4.5, zA - 0.35]], "g3") + rayF([[-4.5, ZF], [4.5, ZF], [4.5, zA - 0.35], [-4.5, zA - 0.35]]), [0, -3, -0.6], 0, -300);
    for (const [v0, v1] of [[V0, -4.5], [4.5, V1]]) { const pf = [[v0, ZF], [v1, ZF], [v1, zA - 0.15], [v0, zA - 0.15]];
      pon(pa, secc([[S0, ZF], [0, ZF], [0, -0.15], [S0, zA - 0.15]], v0, v1, tierra) + frente(pf, "g3") + rayF(pf) + (v1 === V1 ? lado([[S0, ZF], [0, ZF], [0, -0.15], [S0, zA - 0.15]], "g3") + rayL([[S0, ZF], [0, ZF], [0, -0.15], [S0, zA - 0.15]]) : ""), [(v0 + v1) / 2, -3, -0.6], 0, -299); }
    pon(pa, secc(ramp(-0.35, -0.2), -4.5, 4.5, sc_) + frente([[-4.5, zA - 0.35], [4.5, zA - 0.35], [4.5, zA - 0.2], [-4.5, zA - 0.2]], "g2"), [0, -3, -0.2], 0.3, -200);
    pon(pa, secc(ramp(-0.2, 0), -4.5, 4.5, hor) + frente([[-4.5, zA - 0.2], [4.5, zA - 0.2], [4.5, zA], [-4.5, zA]], "g1")
      + ML([-4, -2].map((s) => [[-4.5, s, zT(s) + 0.002], [4.5, s, zT(s) + 0.002]]), { tone: "faint" }), [0, -3, 0], 0.6, -150);
    for (const [v0, v1] of [[V0, -4.5], [4.5, V1]]) pon(pa, secc(ramp(-0.15, 0), v0, v1, gran) + frente([[v0, zA - 0.15], [v1, zA - 0.15], [v1, zA], [v0, zA]], "g4") + (v1 === V1 ? lado(ramp(-0.15, 0), "g4") : ""), [(v0 + v1) / 2, -3, 0], 0.9, -140);
    // servidumbre de riego: bordes de tierra y canal de 2 m de ancho entre s = 0,5 y 2,5 (profundidad sin dato)
    const banco = (s0, s1, ztop, ex) => pon(pp, Bc(V0, V1, s0, s1, ZF, ztop, tierra) + lado([[s0, ZF], [s1, ZF], [s1, ztop], [s0, ztop]], "g3") + rayL([[s0, ZF], [s1, ZF], [s1, ztop], [s0, ztop]]), [0, (s0 + s1) / 2, -0.6], 0, ex);
    banco(0, 0.5, 0, -290); banco(0.5, 2.5, -0.9, -295); banco(2.5, 3.4, 0, -289);
    // puente: losa de 3 m sobre el canal, 11 m de ancho, con barandas
    pon(pp, Bc(-5.5, 5.5, 0, 3, -0.3, 0, hor) + ML([1, 2].map((s) => [[-5.5, s, 0.002], [5.5, s, 0.002]]), { tone: "faint" }), [0, 1.5, 0], 0.4, 20);
    for (const v of [-5.4, 5.25]) pon(pp, [0.1, 1.45, 2.8].map((s) => Bc(v, v + 0.15, s, s + 0.12, 0, 0.9, { tone: "mid", crease: "none" })).join("") + Bc(v - 0.02, v + 0.17, 0.05, 2.95, 0.9, 1.0, { tone: "lo", crease: "none" }), [v, 1.5, 0.5], 0.7, 30);
    // playón del predio: base granular 20 cm y H-30 20 cm, con juntas; terreno debajo
    { const pfL = [[3.4, ZF], [S1, ZF], [S1, -0.4], [3.4, -0.4]];
      pon(pl, Bc(V0, V1, 3.4, S1, ZF, -0.4, tierra) + lado(pfL, "g3") + rayL(pfL), [0, 8, -0.8], 0, -280);
      pon(pl, Bc(V0, V1, 3.4, S1, -0.4, -0.2, gran) + lado([[3.4, -0.4], [S1, -0.4], [S1, -0.2], [3.4, -0.2]], "g4"), [0, 8, -0.3], 0.3, -270);
      pon(pl, Bc(V0, V1, 3.4, S1, -0.2, 0, hor) + lado([[3.4, -0.2], [S1, -0.2], [S1, 0], [3.4, 0]], "g1") + ML([[[0, 3.4, 0.002], [0, S1, 0.002]], [[V0, 7.7, 0.002], [V1, 7.7, 0.002]]], { tone: "faint" }), [0, 8, 0], 0.6, -260); }
    // cerco olímpico de 2,40 m sobre s = 3,2: postes, dos caños y malla romboidal; hueco del portón de 9 m
    for (const [v0, v1] of [[V0 + 0.1, -4.6], [4.6, V1 - 0.1]]) { const vs = [v0, (v0 + v1) / 2, v1];
      const malla = []; for (let v = v0 + 0.3; v < v1 - 0.25; v += 0.45) malla.push([[v, 3.25, 0.15], [Math.min(v + 0.45, v1), 3.25, 2.3]], [[Math.min(v + 0.45, v1), 3.25, 0.15], [v, 3.25, 2.3]]);
      pon(pc, vs.map((v) => Bc(v - 0.05, v + 0.05, 3.15, 3.25, 0, 2.4, { tone: "mid", crease: "none" })).join("")
        + Bc(v0, v1, 3.17, 3.23, 2.28, 2.36, { tone: "lo", crease: "none" }) + Bc(v0, v1, 3.17, 3.23, 0.1, 0.17, { tone: "lo", crease: "none" }) + ML(malla, { tone: "faint" }), [(v0 + v1) / 2, 3.2, 1.2], 0, 0); }
    // portón corredizo de 9 m entreabierto: hoja con marco y barrotes sobre su riel, corrida hacia la izquierda
    { const a = V0, b = 0.5, s = 3.5, bar_ = [];
      for (let v = a + 1; v < b - 0.1; v += 1) bar_.push(Bc(v - 0.03, v + 0.03, s - 0.03, s + 0.03, 0.15, 2.15, { tone: "mid", crease: "none" }));
      pon(pc, Bc(a, b + 0.3, s - 0.05, s + 0.05, -0.02, 0.03, { tone: "lo", crease: "none" }) + Bc(a, b, s - 0.05, s + 0.05, 0.05, 0.15, { tone: "lo", className: "g4", crease: "none" }) + Bc(a, b, s - 0.05, s + 0.05, 2.15, 2.25, { tone: "lo", className: "g4", crease: "none" })
        + Bc(b - 0.1, b, s - 0.05, s + 0.05, 0.15, 2.15, { tone: "lo", className: "g4", crease: "none" }) + bar_.join(""), [(a + b) / 2, s, 1.1], 0.4, 6); }
    // garita de 2,4 × 3,3 m, dentro del cerco junto al acceso: puerta al frente y ventanas
    { const v0 = 5.0, v1 = 7.3, s0 = 4.5, s1 = 7.8;
      pon(pc, Bc(v0, v1, s0, s1, 0, 2.6, { tone: "hi", crease: "lo" }) + Bc(v0 - 0.15, v1 + 0.15, s0 - 0.25, s1 + 0.1, 2.6, 2.75, { tone: "mid", crease: "lo" })
        + Bc(v0 + 0.3, v0 + 1.2, s0 - 0.02, s0, 0, 2.05, { tone: "lo", className: "dk", crease: "none" }) + Bc(v0 + 1.45, v1 - 0.25, s0 - 0.02, s0, 1.0, 2.0, vid)
        + Bc(v1, v1 + 0.02, s0 + 0.5, s1 - 0.5, 1.0, 2.0, vid) + ML([[[v1 + 0.025, (s0 + s1) / 2, 1.0], [v1 + 0.025, (s0 + s1) / 2, 2.0]]], { tone: "mid" }), [6.1, 6.1, 1.3], 0.7, 10); }
    // línea al acceso real
    const real = ACC(0, -10), ped = [PED.x + PED.w, PED.y + 80];
    put("lotl", S[pa], grupo("lacc", lines([[[...real, 0.5], [...ped, ZP]]], { tone: "mid", dashed: true })) + D_([at([...real, 0.6]), at([...ped, ZP])], { size: 0.9, tone: "mid" }), { x: 0, key: 80, g: "acceso" }); }

  // ---- nave ancla ampliada 2,6 veces sobre su pedestal: x a lo largo del frente de docks, y desde el contrafrente (0) al playón ----
  { const SN = 2.6, NO = [PEDN.x + 14 + 14 * SN, PEDN.y + 8 + 6 * SN], ZB = ZPN + 0.7 * SN;
    const WN = (x, y, z = 0) => [NO[0] + x * SN, NO[1] + y * SN, ZB + z * SN];
    const BN = (x0, x1, y0, y1, z0, z1, st) => box(NO[0] + x0 * SN, NO[1] + y0 * SN, (x1 - x0) * SN, (y1 - y0) * SN, ZB + z0 * SN, (z1 - z0) * SN, st);
    const LN = (pairs, st) => lines(pairs.map(([a, b]) => [WN(...a), WN(...b)]), st);
    const PN = (pts, z, op) => plano(pts.map(([x, y]) => WN(x, y).slice(0, 2)), ZB + z * SN, op);
    const XM = 71.16, YM = 60, XG = 35.58, ZF = 1.0, ZE = 8.79, ZC = 12.51;       // piso +618,20, alero +625,99, cumbrera +629,71 sobre terreno +617,20
    const zr = (x) => (x <= XG ? ZE + ((ZC - ZE) * x) / XG : ZE + ((ZC - ZE) * (XM - x)) / XG);
    let orden = 0; const pon = (paso, svg, dt = 0) => put("top", S[paso], svg, { key: 3e5 + orden++, t0: tAt(S[paso]) + dt, g: "detalles" });
    const osc = { tone: "lo", className: "dk", crease: "none" };
    // terreno del modelo y playón (−0,60 respecto del piso), playa de docks a −1,20, espacio verde
    pon("Terreno de la nave ancla", BN(-14, 84, -6, 108, -0.7, -0.3, { tone: "mid", className: "g1", crease: "lo" }));
    const zP = 0.4, zD = -0.2;
    { const jt = []; for (let x = -6; x < 72.9; x += 6) jt.push([[x, 76, zP + 0.01], [x, 105.3, zP + 0.01]]); for (let y = 82; y < 105; y += 6) jt.push([[-12, y, zP + 0.01], [72.9, y, zP + 0.01]]);
      pon("Playa de maniobras", BN(-12, 72.9, 76, 105.3, -0.3, zP, { tone: "hi", className: "g1", crease: "lo" }) + BN(20.15, 34, YM + 0.3, 76, -0.3, zP, { tone: "hi", className: "g1", crease: "lo" }) + LN(jt, { tone: "faint" }));
      pon("Playa de maniobras", PN([[34, YM + 0.3], [72.3, YM + 0.3], [72.3, 70.8], [34, 70.8]], zD, { clase: "g2", borde: "lo" })
        + caraP([WN(34, 70.8, zD), WN(72.3, 70.8, zD), WN(72.3, 76, zP), WN(34, 76, zP)], "g2") + LN([40, 46, 52, 58, 64, 70].map((x) => [[x, YM + 0.35, zD + 0.01], [x, 70.75, zD + 0.01]]), { tone: "faint" })); }
    pon("Espacio verde", BN(-12, 20.15, YM + 0.4, 74.6, -0.3, zP + 0.05, { tone: "mid", className: "g2", crease: "lo" }));
    // plataforma: terraplén de 1,00 m (pedraplén 0,30 y 4 capas de 0,20) con la cara de docks al ras del frente
    pon("Terraplén de la nave", BN(-4, 75.2, -4, YM + 0.3, -0.3, ZF, { tone: "mid", className: "g2", crease: "lo" })
      + LN([0.3, 0.5, 0.7].map((z) => [[75.21, -4, z], [75.21, YM + 0.3, z]]).concat([0.3, 0.5, 0.7].map((z) => [[-4, YM + 0.31, z], [20.15, YM + 0.31, z]])), { tone: "faint" }));
    // cuerpo de la nave: muros de panel y cubierta a dos aguas (cumbrera al medio de los 71,16 m)
    { const o = WN(0, 0, ZF), cuerpo = Sd(G.prismOf(G.frameOf(o, [0, 1, 0], [1, 0, 0], [0, 0, 1]), [[0, 0], [XM * SN, 0], [XM * SN, (ZE - ZF) * SN], [XG * SN, (ZC - ZF) * SN], [0, (ZE - ZF) * SN]], 0, YM * SN, P), { tone: "hi", crease: "lo", className: "acc" });
      const rib = []; for (let x = 1.5; x < XM - 0.5; x += 1.5) rib.push([[x, YM + 0.01, ZF + 0.05], [x, YM + 0.01, zr(x) - 0.03]]);
      for (let y = 1.5; y < YM - 0.5; y += 1.5) rib.push([[XM + 0.01, y, ZF + 0.05], [XM + 0.01, y, ZE - 0.03]]);
      const chapa = []; for (let y = 0.75; y < YM; y += 0.75) chapa.push([[0, y, ZE + 0.02], [XG, y, ZC + 0.02]], [[XG, y, ZC + 0.02], [XM, y, ZE + 0.02]]);
      pon("Nave ancla", cuerpo + LN(rib, { tone: "faint" }) + LN(chapa, { tone: "faint" }) + bar(WN(XG, -0.3, ZC + 0.08), WN(XG, YM + 0.3, ZC + 0.08), 0.9 * SN, 0.12 * SN, [1, 0, 0], { tone: "mid" })); }
    // frente: oficinas vidriadas en la esquina izquierda, portón corredizo de 5,00 × 4,50, docks 1 y 2 con puerta seccional, futuros 3 a 5 y salidas de emergencia
    { const y = YM + 0.02, f = [];
      f.push(BN(1.5, 23.5, y, y + 0.08, ZF + 0.9, ZF + 2.4, { tone: "lo", className: "glass", crease: "none" }));
      f.push(LN([3.0, 4.5, 6, 7.5, 9, 10.5, 13.5, 15, 16.5, 18, 19.5, 21, 22.5].map((x) => [[x, y + 0.09, ZF + 0.9], [x, y + 0.09, ZF + 2.4]]), { tone: "mid" }));
      f.push(BN(11.2, 12.8, y, y + 0.1, ZF, ZF + 2.4, osc));
      f.push(BN(29.1, 34.1, y, y + 0.1, ZF, ZF + 4.5, { tone: "mid", crease: "lo" }) + LN([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((z) => [[29.1, y + 0.11, ZF + z], [34.1, y + 0.11, ZF + z]]), { tone: "lo" }));
      for (const x of [62.1, 56.2]) { const sl = []; for (let z = 0.5; z < 3; z += 0.5) sl.push([[x - 1.25, y + 0.11, ZF + z], [x + 1.25, y + 0.11, ZF + z]]);
        f.push(BN(x - 1.55, x + 1.55, y, y + 0.3, ZF, ZF + 3.4, osc) + BN(x - 1.25, x + 1.25, y + 0.02, y + 0.1, ZF, ZF + 3.0, { tone: "hi", crease: "lo" }) + LN(sl, { tone: "lo" })
          + BN(x - 1.6, x - 1.35, y + 0.02, y + 0.3, zD, ZF - 0.05, osc) + BN(x + 1.35, x + 1.6, y + 0.02, y + 0.3, zD, ZF - 0.05, osc)); }
      f.push(grupo("prox", [50.5, 44.6, 38.7].map((x) => caraP([WN(x - 1.25, y + 0.03, ZF), WN(x + 1.25, y + 0.03, ZF), WN(x + 1.25, y + 0.03, ZF + 3), WN(x - 1.25, y + 0.03, ZF + 3)], "", "mid")).join("")));
      f.push(BN(69.6, 70.6, y, y + 0.08, ZF, ZF + 2.1, osc) + BN(XM, XM + 0.08, 1.4, 2.4, ZF, ZF + 2.1, osc));
      pon("Oficinas y docks", f.join("")); }
    // alero de 36 m por 4 m a +5,25 del piso, sobre los docks, con tensores al muro
    { const xa = 29.4, xb = 65.5, za = ZF + 5.25, rib = []; for (let x = xa + 1; x < xb - 0.2; x += 1) rib.push([[x, YM + 0.1, za + 0.11], [x, YM + 4, za + 0.11]]);
      const ten = []; for (let x = xa + 2.4; x < xb; x += 6) ten.push(bar(WN(x, YM + 0.15, za + 1.6), WN(x, YM + 3.9, za + 0.12), 0.08 * SN, 0.08 * SN, [1, 0, 0], { tone: "mid" }));
      pon("Oficinas y docks", BN(xa, xb, YM + 0.05, YM + 4.05, za, za + 0.1, { tone: "mid", crease: "lo" }) + LN(rib, { tone: "faint" }) + BN(xa - 0.05, xb + 0.05, YM + 4.05, YM + 4.2, za - 0.3, za + 0.12, osc) + ten.join(""), 0.6); }
    // incendio: platea, 2 tanques, sala de bombas y tableros sobre el lateral derecho
    pon("Incendio", BN(73.5, 80.5, 82, 102, zP, zP + 0.3, { tone: "mid", crease: "lo" }) + BN(75, 79, 76.5, 80.5, zP, zP + 3, { tone: "hi", crease: "lo" }) + BN(79, 79.06, 77.5, 78.6, zP, zP + 2.05, osc) + BN(75.6, 78.4, 72.5, 75, zP, zP + 2.2, { tone: "mid", crease: "lo" }));
    [[77, 87.5], [77, 96]].forEach(([x, y], i) => { const c = WN(x, y, zP + 0.3); pon("Incendio", cyl(c[0], c[1], 1.8 * SN, c[2], 5 * SN, { tone: "mid", className: "acc" }, 28) + cyl(c[0], c[1], 1.85 * SN, c[2] + 5 * SN, 0.12 * SN, { tone: "mid" }, 28), 0.3 + i * 0.3); });
    // árboles del espacio verde
    [[-8, 63.5], [0, 63.5], [8, 63.5], [16, 63.5], [-8, 71], [0, 71], [8, 71], [16, 71]].forEach(([x, y], i) => { const b = WN(x, y, zP + 0.05);
      pon("Espacio verde", lines([[b, [b[0], b[1], b[2] + 2.6 * SN]]], { tone: "lo" }) + Sd(G.sphereOf([b[0], b[1], b[2] + 4.2 * SN], 2.0 * SN, P), { tone: "mid" }), 0.1 * i); });
    // línea a la nave real
    const real = centro(NAVE), ped = [PEDN.x + PEDN.w * 0.6, PEDN.y];
    put("lotl", S["Nave ancla"], grupo("lacc", lines([[[...real, 1], [...ped, ZPN]]], { tone: "mid", dashed: true })) + D_([at([...real, 1.1]), at([...ped, ZPN])], { size: 0.9, tone: "mid" }), { x: 60, key: 81, g: "nave" }); }

  // ---- máquinas y camiones sobre la RN 20 ----
  const veh = {};
  const rueda = (x, y, r = 0.9) => Sd(G.disc(0, 0.5, r, G.frameAlong([x, y, r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = box(-3, -1.8, 6, 3.6, 0.9, 1.6, { tone: "mid" }) + box(-1.6, -1.4, 2.6, 2.8, 2.5, 2.0, { tone: "hi", crease: "lo" }) + box(3.2, -2.4, 0.5, 4.8, 0.4, 1.9, { tone: "lo" }) + box(-3.2, -2.2, 6.4, 0.7, 0.3, 1.0, { tone: "lo" }) + box(-3.2, 1.5, 6.4, 0.7, 0.3, 1.0, { tone: "lo" });
  veh.moto = box(-5, -1.2, 10, 2.4, 1.5, 1.0, { tone: "mid" }) + box(-4.2, -1.3, 2.6, 2.6, 2.5, 2.2, { tone: "hi", crease: "lo" }) + bar([-0.5, -2.6, 0.9], [1.6, 2.6, 0.9], 0.4, 1.0, [0, 0, 1], { tone: "lo" }) + rueda(-4, -1.5) + rueda(-2.2, -1.5) + rueda(4.4, -1.5);
  veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.9, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.6], [0.7, 1.35], [3.6, 1.35], [5.4, 0.7], [5.5, 0.01]], G.frameAlong([-1.9, 0, 2.6], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-4.6, -1.2, 2.2, 2.4, 1.5, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6, -1.4) + rueda(2.2, -1.4) + rueda(3.4, -1.4);
  veh.camion = box(-6.8, -1.3, 13.5, 2.6, 1.3, 3.0, { tone: "hi", crease: "lo" }) + box(7.0, -1.25, 2.6, 2.5, 0.9, 2.8, { tone: "mid", crease: "lo" }) + rueda(-5, -1.4) + rueda(-3.6, -1.4) + rueda(7.6, -1.4);
  veh.grua = box(-4, -1.3, 8, 2.6, 0.9, 1.2, { tone: "mid" }) + box(-3.6, -1.1, 2, 2.2, 2.1, 1.8, { tone: "hi", crease: "lo" }) + bar([0, 0, 2.1], [10, 0, 22], 0.5, 0.5, [0, 1, 0], { tone: "mid" }) + lines([[[10, 0, 22], [10, 0, 12]]], { tone: "lo" }) + box(9.4, -0.6, 1.2, 1.2, 11, 1, { tone: "hi", lit: true }) + rueda(-2.6, -1.4) + rueda(2.6, -1.4);
  // recorrido: carril de la ruta del lado del parque, recortado a la placa
  const carril = linea(RUTA_EJE + 1.8);
  const [ta, tb] = carril[0][0] < carril[1][0] ? carril : [carril[1], carril[0]];
  const mR = (tb[1] - ta[1]) / (tb[0] - ta[0]), yR = ta[1] - mR * ta[0];
  const xa = Math.max(ta[0] + 15, 1000), xb = tb[0] - 15;
  const TR = [["topadora", "Limpieza y nivelación"], ["moto", "Terraplén de la nave"], ["grua", "Nave ancla"], ["mixer", "Playa de maniobras"], ["mixer", "Acceso desde la RN 20"], ["moto", "Etapa 1 · caja de calles"], ["mixer", "Etapa 1 · calzadas de hormigón"], ["camion", "Servicios previstos"], ["camion", "Servicios previstos"]];
  const tracks = TR.map(([v, st], i) => { const s = S[st], ida = i % 2 === 0; return { v, y: yR, m: mR, x0: ida ? xa : xb, x1: ida ? xb : xa, t0: START[s], t1: START[s] + STEPS[s][2], a: START[s] + 0.12 + (i % 3) * 0.1, b: START[s] + STEPS[s][2] * 0.85 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
