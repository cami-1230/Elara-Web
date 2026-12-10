import { Eye, Hand, UserCheck } from "lucide-react";

// All of the platform's content lives here so the presentation can change without touching it.


export type Risk = "Alto" | "Medio" | "Bajo";

export const HAZARDS: { id: number; name: string; area: string; risk: Risk; control: string }[] = [
  { id: 1, name: "Postura prolongada frente al computador", area: "Desarrollo Web", risk: "Alto", control: "Ajustar la altura de la silla y el monitor al nivel de los ojos, apoyar antebrazos y realizar pausas activas cada hora." },
  { id: 2, name: "Cables sueltos en zonas de paso", area: "Soporte Técnico", risk: "Alto", control: "Canalizar cables con sujetadores o canaletas bajo el escritorio y mantener los pasillos libres de obstáculos." },
  { id: 3, name: "Fatiga visual por exposición continua a pantallas", area: "Desarrollo Web", risk: "Medio", control: "Aplicar la regla 20-20-20, regular el brillo según la luz del ambiente y evitar reflejos directos sobre el monitor." },
  { id: 4, name: "Estrés laboral por entregas y tickets urgentes", area: "Soporte Técnico", risk: "Alto", control: "Planificar cargas realistas por sprint, rotar turnos de soporte prioritario y respetar los tiempos de descanso." },
  { id: 5, name: "Multitomas y regletas sobrecargadas", area: "Oficina y Equipos", risk: "Alto", control: "Usar regletas certificadas con supresor de picos, prohibir conexiones en cascada y distribuir equipos en tomas independientes." },
  { id: 6, name: "Sillas ergonómicas en mal estado", area: "Oficina y Equipos", risk: "Medio", control: "Reportar daños al encargado de SST, retirar sillas con pistón o ruedas defectuosas y ejecutar inspección trimestral." },
  { id: 7, name: "Iluminación desigual o reflejos en el escritorio", area: "Desarrollo Web", risk: "Bajo", control: "Ubicar los escritorios de forma perpendicular a las ventanas, regular persianas y mantener luminarias LED en buen estado." },
];

export const RISK_FILTERS = ["Todos", "Alto", "Medio", "Bajo"] as const;

export const AREA_FILTERS = ["Todas", "Desarrollo Web", "Soporte Técnico", "Oficina y Equipos"] as const;

export const ROUTINES = [
  {
    id: "manos",
    title: "Manos y muñecas",
    subtitle: "Alivia la tensión por teclado y ratón",
    Icon: Hand,
    steps: [
      { instruction: "Abre y cierra los dedos con fuerza suave, extendiendo por completo la palma.", seconds: 15 },
      { instruction: "Extiende el brazo derecho y lleva los dedos hacia atrás con la otra mano.", seconds: 15 },
      { instruction: "Repite el estiramiento con la mano izquierda y gira suavemente ambas muñecas.", seconds: 15 },
    ],
  },
  {
    id: "cuello",
    title: "Cuello y tronco",
    subtitle: "Libera carga cervical y espalda alta",
    Icon: UserCheck,
    steps: [
      { instruction: "Inclina la cabeza suavemente hacia el hombro derecho manteniendo los hombros bajos.", seconds: 15 },
      { instruction: "Inclina la cabeza hacia el hombro izquierdo respirando lento y profundo.", seconds: 15 },
      { instruction: "Entrelaza las manos, estira los brazos hacia arriba y alarga la columna vertebral.", seconds: 20 },
    ],
  },
  {
    id: "vista",
    title: "Vista",
    subtitle: "Reduce sequedad ocular y cansancio visual",
    Icon: Eye,
    steps: [
      { instruction: "Parpadea de forma rápida y suave para lubricar de nuevo la superficie ocular.", seconds: 10 },
      { instruction: "Mira un punto lejano (mínimo a 6 metros) sin forzar el enfoque.", seconds: 20 },
      { instruction: "Cierra los ojos y cúbrelos suavemente con las palmas sin presionar los párpados.", seconds: 15 },
    ],
  },
];

export const GLOSSARY = [
  { number: "01", term: "Condición insegura", definition: "Situación del lugar de trabajo o de un equipo que puede provocar un accidente.", example: "En ELARA hay una multitoma sobrecargada y con cables deteriorados debajo de un escritorio.", image: "/site-assets/d74148f6e5955ecf.png" },
  { number: "02", term: "Peligro", definition: "Fuente, situación o condición que puede causar daño o afectar la salud de una persona.", example: "En ELARA hay cables de red atravesados por el área de desarrollo que pueden provocar tropiezos.", image: "/site-assets/2a78bc65c827d0c7.png" },
  { number: "03", term: "Acto subestándar", definition: "Acción realizada por una persona que se aparta de los procedimientos seguros y puede provocar un accidente.", example: "Un técnico se sube a una silla con ruedas para alcanzar un equipo ubicado en la parte alta de un rack.", image: "/site-assets/24722a4cb1aad1d5.png" },
  { number: "04", term: "Riesgo", definition: "Combinación de la probabilidad de que ocurra un evento peligroso y la gravedad del daño que puede causar.", example: "Un trabajador puede tropezar con los cables sueltos y sufrir una caída.", image: "/site-assets/6cf2a94edbd881fe.png" },
  { number: "05", term: "Incidente de trabajo", definition: "Suceso relacionado con el trabajo que pudo causar un accidente, pero que no produjo lesiones ni daños materiales o pérdidas en los procesos.", example: "Un monitor está a punto de caer de una repisa, pero un trabajador alcanza a sostenerlo antes de que ocurra algún daño.", image: "/site-assets/337d54f9a387ed40.png" },
  { number: "06", term: "Accidente de trabajo", definition: "Suceso repentino que ocurre por causa o con ocasión del trabajo y que produce una lesión, invalidez o muerte.", example: "Un desarrollador de ELARA tropieza con un cable mientras realiza sus labores y se fractura la muñeca.", image: "/site-assets/ec6a6b610b866a31.png" },
  { number: "07", term: "Enfermedad laboral", definition: "Enfermedad que se produce por la exposición a factores de riesgo relacionados con el trabajo.", example: "Un programador presenta molestias en las muñecas después de realizar movimientos repetitivos durante su jornada laboral.", image: "/site-assets/07513c7f0a97208b.png" },
  { number: "08", term: "ATEL", definition: "Sigla utilizada para referirse a los accidentes de trabajo y las enfermedades laborales.", example: "ELARA lleva un registro mensual de los accidentes y enfermedades laborales que se presentan en la empresa.", image: "/site-assets/71d4348545c9263d.png" },
  { number: "09", term: "Causa raíz", definition: "Motivo principal que origina un accidente o incidente y que debe identificarse para evitar que vuelva a ocurrir.", example: "Después de una caída, ELARA identifica que la causa fue la falta de una escalera adecuada para realizar trabajos en altura.", image: "/site-assets/bfb619687c9b11fb.png" },
  { number: "10", term: "Ergonomía", definition: "Adaptación del puesto de trabajo a las características y necesidades de la persona.", example: "ELARA utiliza sillas ajustables y monitores ubicados a una altura adecuada para los desarrolladores.", image: "/site-assets/5eae176757e3cfb6.png" },
  { number: "11", term: "Ergonomía cognitiva", definition: "Parte de la ergonomía que estudia procesos mentales como la atención, la memoria y la carga de trabajo.", example: "Un programador recibe demasiadas tareas y notificaciones al mismo tiempo, por lo que la empresa organiza horarios para trabajar sin interrupciones.", image: "/site-assets/b85a12d1607dae23.png" },
  { number: "12", term: "Síndrome visual informático", definition: "Conjunto de molestias en los ojos y la visión relacionadas con el uso prolongado de pantallas.", example: "Un desarrollador presenta visión borrosa y resequedad en los ojos después de pasar varias horas frente al computador.", image: "/site-assets/347aa21fe5884470.png" },
  { number: "13", term: "Síndrome del túnel carpiano", definition: "Afección causada por la compresión del nervio mediano a la altura de la muñeca.", example: "Un trabajador que realiza movimientos repetitivos con el teclado y el mouse presenta hormigueo y dolor en la mano.", image: "/site-assets/de71cdafdac50836.png" },
  { number: "14", term: "Pausa activa", definition: "Descanso breve durante la jornada laboral en el que se realizan movimientos y ejercicios para disminuir la tensión muscular.", example: "Los desarrolladores de ELARA realizan estiramientos de manos, cuello y espalda durante sus pausas de trabajo.", image: "/site-assets/ec3b1d341aeb0106.png" },
  { number: "15", term: "Riesgo psicosocial", definition: "Condiciones del trabajo que pueden afectar el bienestar físico, mental y social de los trabajadores.", example: "En ELARA los desarrolladores reciben fechas de entrega muy cortas y tienen una carga excesiva de trabajo.", image: "/site-assets/bad761d8339261da.png" },
  { number: "16", term: "Estrés laboral", definition: "Respuesta física y mental que puede aparecer cuando las exigencias del trabajo superan los recursos de la persona para afrontarlas.", example: "Un programador presenta estrés por tener que entregar varios proyectos al mismo tiempo. La empresa organiza mejor las tareas y los tiempos de entrega.", image: "/site-assets/6b56340199d789bc.png" },
  { number: "17", term: "Acoso laboral", definition: "Conducta persistente y demostrable ejercida sobre un trabajador que puede causarle miedo, angustia, perjuicio laboral o llevarlo a renunciar.", example: "Un líder humilla constantemente a un programador durante las reuniones y lo trata de manera ofensiva frente a sus compañeros.", image: "/site-assets/ddf514314a4d06e9.png" },
  { number: "18", term: "SG-SST", definition: "Sistema que permite identificar, evaluar y controlar los riesgos laborales mediante acciones de prevención y mejora continua.", example: "ELARA implementa capacitaciones, inspecciones y medidas de prevención para proteger la salud de sus trabajadores.", image: "/site-assets/7593af6da5f68636.png" },
  { number: "19", term: "Matriz de peligros (IPER)", definition: "Herramienta que permite identificar los peligros, valorar los riesgos y establecer medidas de control.", example: "ELARA registra en su matriz los cables sueltos, las sillas en mal estado y las condiciones de temperatura de la sala de servidores.", image: "/site-assets/e957196a41f85b5c.png" },
  { number: "20", term: "Jerarquía de controles", definition: "Orden de prioridad para aplicar medidas de prevención y control de los riesgos laborales.", example: "En lugar de limitarse a dar una capacitación sobre los cables sueltos, ELARA instala canaletas para evitar que estén atravesados por el piso.", image: "/site-assets/6329e56d96209c86.png" },
  { number: "21", term: "COPASST", definition: "Comité encargado de promover y vigilar el cumplimiento de las actividades de Seguridad y Salud en el Trabajo.", example: "El COPASST de ELARA realiza inspecciones en las áreas de trabajo y revisa los reportes de condiciones inseguras.", image: "/site-assets/3785471d101d7404.png" },
  { number: "22", term: "Comité de Convivencia Laboral", definition: "Grupo encargado de desarrollar acciones para prevenir el acoso laboral y promover una buena convivencia en la empresa.", example: "Un trabajador presenta una queja por malos tratos y el comité realiza las actividades correspondientes para buscar una solución.", image: "/site-assets/88d545328a446e79.png" },
  { number: "23", term: "ARL", definition: "Administradora de Riesgos Laborales encargada de apoyar la prevención y atender las contingencias derivadas de accidentes y enfermedades laborales.", example: "Si un trabajador sufre un accidente laboral reconocido como tal, la ARL participa en la atención de las prestaciones correspondientes.", image: "/site-assets/fa7628c1b6bb0812.png" },
  { number: "24", term: "EPP", definition: "Elementos de protección personal utilizados para reducir la exposición a determinados riesgos laborales.", example: "El técnico utiliza gafas de protección y guantes adecuados cuando realiza trabajos de corte o manipulación de materiales.", image: "/site-assets/348b0ee5ac99ea16.png" },
  { number: "25", term: "Plan de emergencias", definition: "Documento que establece las acciones y responsabilidades para responder ante una emergencia.", example: "Si ocurre un cortocircuito en la sala de servidores, ELARA cuenta con instrucciones para evacuar el área y avisar a los responsables de emergencia.", image: "/site-assets/e17c545aaf6ed158.png" },
  { number: "26", term: "Brigada de emergencias", definition: "Grupo de trabajadores capacitados para apoyar la atención de emergencias dentro de la empresa.", example: "Los integrantes de la brigada de ELARA reciben capacitación en primeros auxilios, evacuación y manejo de extintores.", image: "/site-assets/b814cd525fa2e035.png" },
  { number: "27", term: "Ruta de evacuación", definition: "Camino señalizado y libre de obstáculos que permite llegar a un lugar seguro durante una emergencia.", example: "ELARA mantiene despejado el pasillo que conecta el área de desarrollo con la salida de emergencia.", image: "/site-assets/841c276f86f6a03c.png" },
  { number: "28", term: "Señalización de seguridad", definition: "Uso de señales, colores y símbolos para advertir peligros e indicar medidas de seguridad.", example: "En la sala de servidores de ELARA hay señales que indican la ubicación del extintor y las zonas de riesgo eléctrico.", image: "/site-assets/2553483f84258731.png" },
  { number: "29", term: "Bloqueo y etiquetado (LOTO)", definition: "Procedimiento para aislar las fuentes de energía de un equipo y evitar que se active durante su mantenimiento.", example: "Antes de realizar mantenimiento a un servidor, el técnico desconecta la energía y coloca un bloqueo y una etiqueta de advertencia.", image: "/site-assets/8dd9c92101cb262f.png" },
  { number: "30", term: "Ciclo PHVA", definition: "Método de mejora continua que se divide en cuatro etapas: Planear, Hacer, Verificar y Actuar.", example: "ELARA planea revisar el cableado, realiza la inspección, verifica los resultados y corrige los problemas encontrados.", image: "/site-assets/674fc44add8a89aa.png" },
];

// Views 09 and 10 are the owner's uploads (CDN assets); 01–08 came with the import.

export const PLANO_VIEWS = [
  { number: "01", filename: "01_vista_general", title: "Vista general de las instalaciones", image: "/site-assets/ad64f9c88ccc0e9c.webp" },
  { number: "02", filename: "02_vista_isometrica", title: "Vista isométrica de la empresa", image: "/site-assets/65f0983b46c97c12.webp" },
  { number: "03", filename: "03_area_desarrollo", title: "Área de desarrollo", image: "/site-assets/39d3cc2718e05872.webp" },
  { number: "04", filename: "04_puesto_ergonomico", title: "Puesto de trabajo ergonómico", image: "/site-assets/b9179b9a7ff0e14d.webp" },
  { number: "05", filename: "05_area_soporte_tecnico", title: "Área de soporte técnico", image: "/site-assets/b3ade9216ed35334.webp" },
  { number: "06", filename: "06_sala_servidores", title: "Sala de servidores", image: "/site-assets/88cdb0862393e30d.webp" },
  { number: "07", filename: "07_pasillos_rutas_evacuacion", title: "Pasillos y rutas de evacuación", image: "/site-assets/3622cf3ca8b6a095.webp" },
  { number: "08", filename: "08_detalle_sst_extintor_botiquin", title: "Elementos de seguridad: extintor y botiquín", image: "/site-assets/0b7774f46cfe3f97.webp" },
  { number: "09", filename: "09_punto_ecologico_y_raee", title: "Punto ecológico y gestión de RAEE", image: "/images/09_punto_ecologico_y_raee.jpg" },
  { number: "10", filename: "10_exterior_salidas_punto_encuentro", title: "Exterior, salidas y punto de encuentro", image: "/images/10_exterior_salidas_punto_encuentro.jpg" },
];

export const QA_ITEMS = [
  { id: "qa-1", text: "La pantalla está a la altura de los ojos" },
  { id: "qa-2", text: "Hay una pausa activa cada hora" },
  { id: "qa-3", text: "El escritorio no tiene cables sueltos" },
  { id: "qa-4", text: "La silla tiene soporte lumbar firme y en buen estado" },
  { id: "qa-5", text: "Los pies apoyan completos en el piso o en un reposapiés" },
  { id: "qa-6", text: "La iluminación no produce reflejos directos en el monitor" },
  { id: "qa-7", text: "La multitoma no está sobrecargada ni conectada en cascada" },
  { id: "qa-8", text: "El teclado y el ratón permiten mantener las muñecas rectas" },
];

export const WORK_SECONDS = 1200;

export const BREAK_SECONDS = 20;

export function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Short chime used when a routine or a timer phase ends; silent where audio is unavailable.

export function playChime() {
  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const audio = new AudioCtor();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(587.33, audio.currentTime);
    gain.gain.setValueAtTime(0.08, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.6);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.6);
  } catch {
    // No sound is fine: the on-screen notice still appears.
  }
}

export const TALLER = [
  { number: 1, question: "Nombre y explique los componentes o subsistemas de los cuales se compone la Ley 100 de 1993.", answer: "La Ley 100 de 1993 creó el Sistema de Seguridad Social Integral en Colombia. Está compuesto por el Sistema General de Pensiones, el Sistema General de Seguridad Social en Salud, el Sistema General de Riesgos Laborales y los Servicios Sociales Complementarios. Ejemplo en ELARA: cuando la empresa contrata a un desarrollador de software, debe garantizar su afiliación a salud, pensión y riesgos laborales." },
  { number: 2, question: "¿Qué significan las siglas o acrónimos EPS, ARL, IPS, PBS, ADRES y AFP?", answer: "EPS: Entidad Promotora de Salud. ARL: Administradora de Riesgos Laborales. IPS: Institución Prestadora de Servicios de Salud. PBS: Plan de Beneficios en Salud. ADRES: Administradora de los Recursos del Sistema General de Seguridad Social en Salud. AFP: Administradora de Fondos de Pensiones. Ejemplo en ELARA: si un trabajador presenta una enfermedad común, puede recibir atención en una IPS por medio de su EPS. Si sufre un accidente relacionado con su trabajo, debe recibir atención a través de la ARL." },
  { number: 3, question: "La Ley 1438 de 2011 complementó el Sistema General de Seguridad Social en Salud y planteó la modificación de los dos regímenes existentes; nómbrelos y explíquelos.", answer: "Régimen Contributivo: está dirigido a las personas que tienen capacidad de pago, como trabajadores dependientes, independientes y pensionados. Régimen Subsidiado: está dirigido a las personas que no cuentan con recursos suficientes para pagar su afiliación y reciben apoyo del Estado. Ejemplo en ELARA S.A.S.: los trabajadores contratados deben estar afiliados al Régimen Contributivo." },
  { number: 4, question: "¿Qué reglamenta la Resolución 2013 de 1986?", answer: "Establece cómo se deben organizar y cómo deben funcionar los comités encargados de promover la seguridad y la salud de los trabajadores, actualmente conocidos como COPASST. También establece cómo se eligen sus integrantes, cada cuánto deben reunirse y cuáles son sus funciones. Ejemplo en ELARA: el COPASST puede revisar los puestos de trabajo, identificar cables sueltos y proponer soluciones." },
  { number: 5, question: "¿Qué es el Comité Paritario de Seguridad y Salud en el Trabajo (COPASST)?", answer: "Es un comité que ayuda a cuidar la seguridad y la salud de los trabajadores dentro de una empresa. Está conformado por representantes del empleador y de los trabajadores. Revisa las condiciones de trabajo, escucha recomendaciones y propone medidas para prevenir accidentes y enfermedades laborales." },
  { number: 6, question: "¿Cómo debe estar compuesto el Comité Paritario de Seguridad y Salud en el Trabajo en una empresa?", answer: "Debe tener la misma cantidad de representantes del empleador y de los trabajadores, cada uno con un suplente. De 10 a 49 trabajadores: un representante por cada parte; de 50 a 499: dos; de 500 a 999: tres; y de 1.000 en adelante: cuatro. Los integrantes son elegidos o designados por un periodo de un año y pueden ser reelegidos. Con 25 trabajadores, ELARA debe contar con un representante del empleador y uno de los trabajadores, cada uno con su suplente." },
  { number: 7, question: "¿Cada cuánto se debe reunir el Comité Paritario de Seguridad y Salud en el Trabajo y en qué lugar?", answer: "Debe reunirse por lo menos una vez al mes, dentro del horario laboral y en las instalaciones de la empresa. En cada reunión se debe dejar un acta con los temas tratados." },
  { number: 8, question: "En el COPASST, ¿quién nombra los representantes del empleador y quién nombra los representantes de los trabajadores?", answer: "Los representantes del empleador son elegidos directamente por la empresa o su dirección. Los representantes de los trabajadores son elegidos por los mismos empleados mediante una votación libre." },
  { number: 9, question: "¿Cuál es el objeto del Decreto 1477 de 2014?", answer: "Establece la Tabla de Enfermedades Laborales en Colombia. Permite identificar las enfermedades que pueden estar relacionadas con el trabajo y los riesgos que pueden causarlas. También ayuda a determinar si una enfermedad que no aparece en la tabla puede ser reconocida como laboral cuando se demuestra su relación con el trabajo." },
  { number: 10, question: "¿Qué reglamenta la Resolución 3461 de 2025?", answer: "Establece cómo se debe conformar y funcionar el Comité de Convivencia Laboral en las empresas. También define sus funciones y la forma en que debe atender situaciones relacionadas con posibles casos de acoso laboral." },
  { number: 11, question: "Nombre y explique las modalidades de acoso laboral que se expresan en la Ley 1010 de 2006.", answer: "La Ley 1010 de 2006 establece seis modalidades: maltrato laboral, persecución laboral, discriminación laboral, entorpecimiento laboral, inequidad laboral y desprotección laboral." },
  { number: 12, question: "De acuerdo con la Resolución 1401 de 2007 y la Ley 1562 de 2012, defina incidente, accidente de trabajo y enfermedad laboral.", answer: "Incidente de trabajo: situación que pudo causar un accidente, pero no dejó personas lesionadas ni daños. Accidente de trabajo: suceso repentino por causa o durante el trabajo que puede causar lesiones, problemas de salud, invalidez o muerte. Enfermedad laboral: enfermedad que aparece como resultado de los riesgos o condiciones a los que está expuesto un trabajador." },
  { number: 13, question: "¿Quiénes deben estar afiliados al Sistema General de Riesgos Laborales?", answer: "Los trabajadores con contrato laboral, los servidores públicos y otros grupos establecidos por la ley. También los trabajadores independientes y contratistas en los casos que indica la normatividad, y los estudiantes que realizan prácticas cuando se cumplen las condiciones establecidas." },
  { number: 14, question: "Según la normatividad, ¿cuándo se considera accidente de trabajo? Incluya su aplicación en trabajo en casa o teletrabajo.", answer: "Se considera accidente de trabajo cuando una persona sufre una lesión o daño a su salud por causa o durante sus actividades laborales. Incluye accidentes al cumplir órdenes del empleador, incluso fuera de la empresa, o en actividades organizadas por esta. En trabajo en casa y teletrabajo puede presentarse cuando tenga relación con las actividades de trabajo y se cumplan las condiciones correspondientes." },
  { number: 15, question: "Nombre las prestaciones asistenciales a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.", answer: "Atención médica y quirúrgica, hospitalización, atención odontológica, medicamentos, exámenes, prótesis y órtesis cuando sean necesarias, rehabilitación física y profesional, y gastos de traslado necesarios para recibir atención médica." },
  { number: 16, question: "Nombre y explique las prestaciones económicas a las que tiene derecho un trabajador que sufre un accidente de trabajo o una enfermedad laboral.", answer: "Incapacidad temporal, indemnización por incapacidad permanente parcial, pensión de invalidez, pensión de sobrevivientes y auxilio funerario. La incapacidad temporal corresponde al 100 % del salario base de cotización según las condiciones de la ley; la indemnización aplica cuando la pérdida de capacidad no llega al 50 %, y la pensión de invalidez cuando la pérdida es del 50 % o más." },
  { number: 17, question: "¿Cuál es el objeto de la Resolución 1401 de 2007?", answer: "Establece cómo se deben investigar los incidentes y accidentes de trabajo. Su objetivo es conocer las causas por las que ocurren y tomar medidas para evitar que vuelvan a suceder." },
  { number: 18, question: "Realice un resumen del artículo 6 al artículo 10 de la Resolución 1401 de 2007.", answer: "Artículo 6: la empresa debe investigar y conformar un equipo. Artículo 7: participan el jefe del área, un representante del COPASST y la persona encargada de SST. Artículo 8: también se investigan casos de trabajadores sin contrato laboral directo. Artículo 9: define la información del informe. Artículo 10: permite usar fotografías, entrevistas, videos y revisión del lugar." },
  { number: 19, question: "¿Cuál es el objeto de la Resolución 0312 de 2019?", answer: "Establece los estándares mínimos que deben cumplir las empresas en su Sistema de Gestión de Seguridad y Salud en el Trabajo. Los requisitos cambian según la cantidad de trabajadores y el nivel de riesgo de las actividades." },
  { number: 20, question: "¿Cuáles son los estándares mínimos que debe cumplir una empresa de acuerdo con los artículos 3, 4, 9, 10, 16 y 17 de la Resolución 0312 de 2019?", answer: "El artículo 3 aplica a empresas de 10 o menos trabajadores en riesgos I, II y III; el 4 indica el acompañamiento de las ARL; el 9 aplica a empresas de 11 a 50 trabajadores en riesgos I, II y III; el 10 establece quién puede diseñar e implementar el SG-SST en ese grupo; el 16 aplica a empresas de más de 50 trabajadores y a las de 10 o menos en riesgos IV y V; y el 17 explica quién puede diseñar e implementar el SG-SST en empresas de más de 50 trabajadores. Si ELARA tiene 25 trabajadores y está clasificada en riesgos I, II o III, le corresponden los artículos 9 y 10. La clase de riesgo de ELARA: Pendiente." },
];
