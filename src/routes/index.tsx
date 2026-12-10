import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Award,
  BellRing,
  BookOpen,
  Box,
  Building2,
  Cable,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  Clock,
  Cpu,
  Eye,
  Film,
  Hand,
  Headphones,
  Home,
  Laptop,
  LayoutGrid,
  Maximize2,
  Menu,
  Monitor,
  MonitorCheck,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  Sparkles,
  SquareCheckBig,
  Sun,
  Table2,
  TriangleAlert,
  UserCheck,
  Users,
  X,
  Armchair,
  type LucideIcon,
} from "lucide-react";
import { TALLER } from "../lib/sst-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELARA SST — Plataforma de Seguridad y Salud en el Trabajo" },
      {
        name: "description",
        content:
          "Portal SST de ELARA S.A.S.: perfil de la empresa, matriz de peligros, pausas activas, regla 20-20-20, glosario ilustrado, video, plano 3D y taller de legislación.",
      },
      {
        property: "og:title",
        content: "ELARA SST — Plataforma de Seguridad y Salud en el Trabajo",
      },
      {
        property: "og:description",
        content:
          "Matriz de peligros, pausas activas, regla 20-20-20, glosario ilustrado, plano 3D y taller de legislación SST para equipos de software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "es" }, body: {} } },
  component: Index,
});

interface NavItem {
  id: string;
  href: string;
  number: string;
  label: string;
  shortLabel: string;
  Icon: LucideIcon;
}

const NAV_LINKS: NavItem[] = [
  {
    id: "perfil",
    href: "#perfil",
    number: "01",
    label: "Perfil",
    shortLabel: "Perfil",
    Icon: Building2,
  },
  {
    id: "matriz",
    href: "#matriz",
    number: "02",
    label: "Matriz de peligros",
    shortLabel: "Matriz",
    Icon: ShieldAlert,
  },
  {
    id: "pausas",
    href: "#pausas",
    number: "03",
    label: "Pausas activas",
    shortLabel: "Pausas",
    Icon: Activity,
  },
  {
    id: "temporizador",
    href: "#temporizador",
    number: "04",
    label: "Regla 20-20-20",
    shortLabel: "20-20-20",
    Icon: Eye,
  },
  {
    id: "glosario",
    href: "#glosario",
    number: "05",
    label: "Glosario",
    shortLabel: "Glosario",
    Icon: BookOpen,
  },
  { id: "video", href: "#video", number: "06", label: "Video", shortLabel: "Video", Icon: Film },
  {
    id: "plano-3d",
    href: "#plano-3d",
    number: "07",
    label: "Plano 3D",
    shortLabel: "Plano 3D",
    Icon: Box,
  },
  {
    id: "taller",
    href: "#taller",
    number: "08",
    label: "Taller",
    shortLabel: "Taller",
    Icon: Scale,
  },
  {
    id: "puesto",
    href: "#puesto",
    number: "09",
    label: "Puesto ideal",
    shortLabel: "Puesto",
    Icon: MonitorCheck,
  },
  {
    id: "checklist",
    href: "#checklist",
    number: "10",
    label: "Chequeo QA",
    shortLabel: "Chequeo QA",
    Icon: ClipboardCheck,
  },
];

type Risk = "Alto" | "Medio" | "Bajo";

const PROFILE_AREAS = [
  {
    count: 12,
    title: "Estaciones de desarrollo",
    description: "Programan y prueban las páginas de los clientes.",
    share: "48 % del equipo",
    Icon: Laptop,
  },
  {
    count: 5,
    title: "Soporte técnico",
    description: "Atienden a los clientes y arreglan las fallas de sus equipos.",
    share: "20 % del equipo",
    Icon: Headphones,
  },
  {
    count: 2,
    title: "Sala de servidores",
    description: "Cuidan los servidores donde están guardadas las páginas.",
    share: "8 % del equipo",
    Icon: Server,
  },
  {
    count: 4,
    title: "Teletrabajo",
    description: "Desarrolladores que trabajan desde su casa algunos días de la semana.",
    share: "16 % del equipo",
    Icon: Home,
  },
  {
    count: 2,
    title: "Administración y gerencia",
    description: "Dirigen la empresa y llevan las cuentas.",
    share: "8 % del equipo",
    Icon: Users,
  },
];

const HAZARDS: { id: number; name: string; area: string; risk: Risk; control: string }[] = [
  {
    id: 1,
    name: "Postura prolongada frente al computador",
    area: "Desarrollo Web",
    risk: "Alto",
    control:
      "Ajustar la altura de la silla y el monitor al nivel de los ojos, apoyar antebrazos y realizar pausas activas cada hora.",
  },
  {
    id: 2,
    name: "Cables sueltos en zonas de paso",
    area: "Soporte Técnico",
    risk: "Alto",
    control:
      "Canalizar cables con sujetadores o canaletas bajo el escritorio y mantener los pasillos libres de obstáculos.",
  },
  {
    id: 3,
    name: "Fatiga visual por exposición continua a pantallas",
    area: "Desarrollo Web",
    risk: "Medio",
    control:
      "Aplicar la regla 20-20-20, regular el brillo según la luz del ambiente y evitar reflejos directos sobre el monitor.",
  },
  {
    id: 4,
    name: "Estrés laboral por entregas y tickets urgentes",
    area: "Soporte Técnico",
    risk: "Alto",
    control:
      "Planificar cargas realistas por sprint, rotar turnos de soporte prioritario y respetar los tiempos de descanso.",
  },
  {
    id: 5,
    name: "Multitomas y regletas sobrecargadas",
    area: "Oficina y Equipos",
    risk: "Alto",
    control:
      "Usar regletas certificadas con supresor de picos, prohibir conexiones en cascada y distribuir equipos en tomas independientes.",
  },
  {
    id: 6,
    name: "Sillas ergonómicas en mal estado",
    area: "Oficina y Equipos",
    risk: "Medio",
    control:
      "Reportar daños al encargado de SST, retirar sillas con pistón o ruedas defectuosas y ejecutar inspección trimestral.",
  },
  {
    id: 7,
    name: "Iluminación desigual o reflejos en el escritorio",
    area: "Desarrollo Web",
    risk: "Bajo",
    control:
      "Ubicar los escritorios de forma perpendicular a las ventanas, regular persianas y mantener luminarias LED en buen estado.",
  },
];

const RISK_FILTERS = ["Todos", "Alto", "Medio", "Bajo"] as const;
const AREA_FILTERS = ["Todas", "Desarrollo Web", "Soporte Técnico", "Oficina y Equipos"] as const;

const RISK_BADGE: Record<Risk, string> = {
  Alto: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
  Medio: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
  Bajo: "bg-[#ECFDF3] text-[#15803D] border-[#BBF7D0]",
};

const RISK_DOT: Record<Risk, string> = {
  Alto: "bg-[#DC2626]",
  Medio: "bg-[#D97706]",
  Bajo: "bg-[#16A34A]",
};

const ROUTINES = [
  {
    id: "manos",
    title: "Manos y muñecas",
    subtitle: "Alivia la tensión por teclado y ratón",
    Icon: Hand,
    steps: [
      {
        instruction: "Abre y cierra los dedos con fuerza suave, extendiendo por completo la palma.",
        seconds: 15,
      },
      {
        instruction: "Extiende el brazo derecho y lleva los dedos hacia atrás con la otra mano.",
        seconds: 15,
      },
      {
        instruction:
          "Repite el estiramiento con la mano izquierda y gira suavemente ambas muñecas.",
        seconds: 15,
      },
    ],
  },
  {
    id: "cuello",
    title: "Cuello y tronco",
    subtitle: "Libera carga cervical y espalda alta",
    Icon: UserCheck,
    steps: [
      {
        instruction:
          "Inclina la cabeza suavemente hacia el hombro derecho manteniendo los hombros bajos.",
        seconds: 15,
      },
      {
        instruction: "Inclina la cabeza hacia el hombro izquierdo respirando lento y profundo.",
        seconds: 15,
      },
      {
        instruction:
          "Entrelaza las manos, estira los brazos hacia arriba y alarga la columna vertebral.",
        seconds: 20,
      },
    ],
  },
  {
    id: "vista",
    title: "Vista",
    subtitle: "Reduce sequedad ocular y cansancio visual",
    Icon: Eye,
    steps: [
      {
        instruction:
          "Parpadea de forma rápida y suave para lubricar de nuevo la superficie ocular.",
        seconds: 10,
      },
      {
        instruction: "Mira un punto lejano (mínimo a 6 metros) sin forzar el enfoque.",
        seconds: 20,
      },
      {
        instruction:
          "Cierra los ojos y cúbrelos suavemente con las palmas sin presionar los párpados.",
        seconds: 15,
      },
    ],
  },
];

const GLOSSARY = [
  {
    number: "01",
    term: "Condición insegura",
    definition: "Situación del lugar de trabajo o de un equipo que puede provocar un accidente.",
    example:
      "En ELARA hay una multitoma sobrecargada y con cables deteriorados debajo de un escritorio.",
    image: "/site-assets/d74148f6e5955ecf.png",
  },
  {
    number: "02",
    term: "Peligro",
    definition:
      "Fuente, situación o condición que puede causar daño o afectar la salud de una persona.",
    example:
      "En ELARA hay cables de red atravesados por el área de desarrollo que pueden provocar tropiezos.",
    image: "/site-assets/2a78bc65c827d0c7.png",
  },
  {
    number: "03",
    term: "Acto subestándar",
    definition:
      "Acción realizada por una persona que se aparta de los procedimientos seguros y puede provocar un accidente.",
    example:
      "Un técnico se sube a una silla con ruedas para alcanzar un equipo ubicado en la parte alta de un rack.",
    image: "/site-assets/24722a4cb1aad1d5.png",
  },
  {
    number: "04",
    term: "Riesgo",
    definition:
      "Combinación de la probabilidad de que ocurra un evento peligroso y la gravedad del daño que puede causar.",
    example: "Un trabajador puede tropezar con los cables sueltos y sufrir una caída.",
    image: "/site-assets/6cf2a94edbd881fe.png",
  },
  {
    number: "05",
    term: "Incidente de trabajo",
    definition:
      "Suceso relacionado con el trabajo que pudo causar un accidente, pero que no produjo lesiones ni daños materiales o pérdidas en los procesos.",
    example:
      "Un monitor está a punto de caer de una repisa, pero un trabajador alcanza a sostenerlo antes de que ocurra algún daño.",
    image: "/site-assets/337d54f9a387ed40.png",
  },
  {
    number: "06",
    term: "Accidente de trabajo",
    definition:
      "Suceso repentino que ocurre por causa o con ocasión del trabajo y que produce una lesión, invalidez o muerte.",
    example:
      "Un desarrollador de ELARA tropieza con un cable mientras realiza sus labores y se fractura la muñeca.",
    image: "/site-assets/ec6a6b610b866a31.png",
  },
  {
    number: "07",
    term: "Enfermedad laboral",
    definition:
      "Enfermedad que se produce por la exposición a factores de riesgo relacionados con el trabajo.",
    example:
      "Un programador presenta molestias en las muñecas después de realizar movimientos repetitivos durante su jornada laboral.",
    image: "/site-assets/07513c7f0a97208b.png",
  },
  {
    number: "08",
    term: "ATEL",
    definition:
      "Sigla utilizada para referirse a los accidentes de trabajo y las enfermedades laborales.",
    example:
      "ELARA lleva un registro mensual de los accidentes y enfermedades laborales que se presentan en la empresa.",
    image: "/site-assets/71d4348545c9263d.png",
  },
  {
    number: "09",
    term: "Causa raíz",
    definition:
      "Motivo principal que origina un accidente o incidente y que debe identificarse para evitar que vuelva a ocurrir.",
    example:
      "Después de una caída, ELARA identifica que la causa fue la falta de una escalera adecuada para realizar trabajos en altura.",
    image: "/site-assets/bfb619687c9b11fb.png",
  },
  {
    number: "10",
    term: "Ergonomía",
    definition:
      "Adaptación del puesto de trabajo a las características y necesidades de la persona.",
    example:
      "ELARA utiliza sillas ajustables y monitores ubicados a una altura adecuada para los desarrolladores.",
    image: "/site-assets/5eae176757e3cfb6.png",
  },
  {
    number: "11",
    term: "Ergonomía cognitiva",
    definition:
      "Parte de la ergonomía que estudia procesos mentales como la atención, la memoria y la carga de trabajo.",
    example:
      "Un programador recibe demasiadas tareas y notificaciones al mismo tiempo, por lo que la empresa organiza horarios para trabajar sin interrupciones.",
    image: "/site-assets/b85a12d1607dae23.png",
  },
  {
    number: "12",
    term: "Síndrome visual informático",
    definition:
      "Conjunto de molestias en los ojos y la visión relacionadas con el uso prolongado de pantallas.",
    example:
      "Un desarrollador presenta visión borrosa y resequedad en los ojos después de pasar varias horas frente al computador.",
    image: "/site-assets/347aa21fe5884470.png",
  },
  {
    number: "13",
    term: "Síndrome del túnel carpiano",
    definition: "Afección causada por la compresión del nervio mediano a la altura de la muñeca.",
    example:
      "Un trabajador que realiza movimientos repetitivos con el teclado y el mouse presenta hormigueo y dolor en la mano.",
    image: "/site-assets/de71cdafdac50836.png",
  },
  {
    number: "14",
    term: "Pausa activa",
    definition:
      "Descanso breve durante la jornada laboral en el que se realizan movimientos y ejercicios para disminuir la tensión muscular.",
    example:
      "Los desarrolladores de ELARA realizan estiramientos de manos, cuello y espalda durante sus pausas de trabajo.",
    image: "/site-assets/ec3b1d341aeb0106.png",
  },
  {
    number: "15",
    term: "Riesgo psicosocial",
    definition:
      "Condiciones del trabajo que pueden afectar el bienestar físico, mental y social de los trabajadores.",
    example:
      "En ELARA los desarrolladores reciben fechas de entrega muy cortas y tienen una carga excesiva de trabajo.",
    image: "/site-assets/bad761d8339261da.png",
  },
  {
    number: "16",
    term: "Estrés laboral",
    definition:
      "Respuesta física y mental que puede aparecer cuando las exigencias del trabajo superan los recursos de la persona para afrontarlas.",
    example:
      "Un programador presenta estrés por tener que entregar varios proyectos al mismo tiempo. La empresa organiza mejor las tareas y los tiempos de entrega.",
    image: "/site-assets/6b56340199d789bc.png",
  },
  {
    number: "17",
    term: "Acoso laboral",
    definition:
      "Conducta persistente y demostrable ejercida sobre un trabajador que puede causarle miedo, angustia, perjuicio laboral o llevarlo a renunciar.",
    example:
      "Un líder humilla constantemente a un programador durante las reuniones y lo trata de manera ofensiva frente a sus compañeros.",
    image: "/site-assets/ddf514314a4d06e9.png",
  },
  {
    number: "18",
    term: "SG-SST",
    definition:
      "Sistema que permite identificar, evaluar y controlar los riesgos laborales mediante acciones de prevención y mejora continua.",
    example:
      "ELARA implementa capacitaciones, inspecciones y medidas de prevención para proteger la salud de sus trabajadores.",
    image: "/site-assets/7593af6da5f68636.png",
  },
  {
    number: "19",
    term: "Matriz de peligros (IPER)",
    definition:
      "Herramienta que permite identificar los peligros, valorar los riesgos y establecer medidas de control.",
    example:
      "ELARA registra en su matriz los cables sueltos, las sillas en mal estado y las condiciones de temperatura de la sala de servidores.",
    image: "/site-assets/e957196a41f85b5c.png",
  },
  {
    number: "20",
    term: "Jerarquía de controles",
    definition:
      "Orden de prioridad para aplicar medidas de prevención y control de los riesgos laborales.",
    example:
      "En lugar de limitarse a dar una capacitación sobre los cables sueltos, ELARA instala canaletas para evitar que estén atravesados por el piso.",
    image: "/site-assets/6329e56d96209c86.png",
  },
  {
    number: "21",
    term: "COPASST",
    definition:
      "Comité encargado de promover y vigilar el cumplimiento de las actividades de Seguridad y Salud en el Trabajo.",
    example:
      "El COPASST de ELARA realiza inspecciones en las áreas de trabajo y revisa los reportes de condiciones inseguras.",
    image: "/site-assets/3785471d101d7404.png",
  },
  {
    number: "22",
    term: "Comité de Convivencia Laboral",
    definition:
      "Grupo encargado de desarrollar acciones para prevenir el acoso laboral y promover una buena convivencia en la empresa.",
    example:
      "Un trabajador presenta una queja por malos tratos y el comité realiza las actividades correspondientes para buscar una solución.",
    image: "/site-assets/88d545328a446e79.png",
  },
  {
    number: "23",
    term: "ARL",
    definition:
      "Administradora de Riesgos Laborales encargada de apoyar la prevención y atender las contingencias derivadas de accidentes y enfermedades laborales.",
    example:
      "Si un trabajador sufre un accidente laboral reconocido como tal, la ARL participa en la atención de las prestaciones correspondientes.",
    image: "/site-assets/fa7628c1b6bb0812.png",
  },
  {
    number: "24",
    term: "EPP",
    definition:
      "Elementos de protección personal utilizados para reducir la exposición a determinados riesgos laborales.",
    example:
      "El técnico utiliza gafas de protección y guantes adecuados cuando realiza trabajos de corte o manipulación de materiales.",
    image: "/site-assets/348b0ee5ac99ea16.png",
  },
  {
    number: "25",
    term: "Plan de emergencias",
    definition:
      "Documento que establece las acciones y responsabilidades para responder ante una emergencia.",
    example:
      "Si ocurre un cortocircuito en la sala de servidores, ELARA cuenta con instrucciones para evacuar el área y avisar a los responsables de emergencia.",
    image: "/site-assets/e17c545aaf6ed158.png",
  },
  {
    number: "26",
    term: "Brigada de emergencias",
    definition:
      "Grupo de trabajadores capacitados para apoyar la atención de emergencias dentro de la empresa.",
    example:
      "Los integrantes de la brigada de ELARA reciben capacitación en primeros auxilios, evacuación y manejo de extintores.",
    image: "/site-assets/b814cd525fa2e035.png",
  },
  {
    number: "27",
    term: "Ruta de evacuación",
    definition:
      "Camino señalizado y libre de obstáculos que permite llegar a un lugar seguro durante una emergencia.",
    example:
      "ELARA mantiene despejado el pasillo que conecta el área de desarrollo con la salida de emergencia.",
    image: "/site-assets/841c276f86f6a03c.png",
  },
  {
    number: "28",
    term: "Señalización de seguridad",
    definition:
      "Uso de señales, colores y símbolos para advertir peligros e indicar medidas de seguridad.",
    example:
      "En la sala de servidores de ELARA hay señales que indican la ubicación del extintor y las zonas de riesgo eléctrico.",
    image: "/site-assets/2553483f84258731.png",
  },
  {
    number: "29",
    term: "Bloqueo y etiquetado (LOTO)",
    definition:
      "Procedimiento para aislar las fuentes de energía de un equipo y evitar que se active durante su mantenimiento.",
    example:
      "Antes de realizar mantenimiento a un servidor, el técnico desconecta la energía y coloca un bloqueo y una etiqueta de advertencia.",
    image: "/site-assets/8dd9c92101cb262f.png",
  },
  {
    number: "30",
    term: "Ciclo PHVA",
    definition:
      "Método de mejora continua que se divide en cuatro etapas: Planear, Hacer, Verificar y Actuar.",
    example:
      "ELARA planea revisar el cableado, realiza la inspección, verifica los resultados y corrige los problemas encontrados.",
    image: "/site-assets/674fc44add8a89aa.png",
  },
];

const PLANO_VIEWS = [
  {
    number: "01",
    filename: "01_vista_general",
    title: "Vista general de las instalaciones",
    image: "/site-assets/ad64f9c88ccc0e9c.webp",
  },
  {
    number: "02",
    filename: "02_vista_isometrica",
    title: "Vista isométrica de la empresa",
    image: "/site-assets/65f0983b46c97c12.webp",
  },
  {
    number: "03",
    filename: "03_area_desarrollo",
    title: "Área de desarrollo",
    image: "/site-assets/39d3cc2718e05872.webp",
  },
  {
    number: "04",
    filename: "04_puesto_ergonomico",
    title: "Puesto de trabajo ergonómico",
    image: "/site-assets/b9179b9a7ff0e14d.webp",
  },
  {
    number: "05",
    filename: "05_area_soporte_tecnico",
    title: "Área de soporte técnico",
    image: "/site-assets/b3ade9216ed35334.webp",
  },
  {
    number: "06",
    filename: "06_sala_servidores",
    title: "Sala de servidores",
    image: "/site-assets/88cdb0862393e30d.webp",
  },
  {
    number: "07",
    filename: "07_pasillos_rutas_evacuacion",
    title: "Pasillos y rutas de evacuación",
    image: "/site-assets/3622cf3ca8b6a095.webp",
  },
  {
    number: "08",
    filename: "08_detalle_sst_extintor_botiquin",
    title: "Elementos de seguridad: extintor y botiquín",
    image: "/site-assets/0b7774f46cfe3f97.webp",
  },
  {
    number: "09",
    filename: "09_punto_ecologico_y_raee",
    title: "Punto ecológico y gestión de RAEE",
    image: "/images/09_punto_ecologico_y_raee.jpg",
  },
  {
    number: "10",
    filename: "10_exterior_salidas_punto_encuentro",
    title: "Exterior, salidas y punto de encuentro",
    image: "/images/10_exterior_salidas_punto_encuentro.jpg",
  },
];

const IDEAL_WORKSTATION = [
  {
    number: "01",
    tag: "Sin reflejos",
    title: "Iluminación",
    description:
      "Combina luz natural lateral con lámparas que no generen reflejos sobre la pantalla.",
    Icon: Sun,
  },
  {
    number: "02",
    tag: "Nivel visual",
    title: "Altura de la pantalla",
    description:
      "Ubica el borde superior del monitor al nivel de tus ojos y a un brazo de distancia.",
    Icon: Monitor,
  },
  {
    number: "03",
    tag: "Soporte lumbar",
    title: "Silla y postura",
    description:
      "Apoya la espalda en el espaldar, mantén los hombros relajados y los pies firmes en el piso.",
    Icon: Armchair,
  },
  {
    number: "04",
    tag: "Canalizado",
    title: "Orden de cables",
    description:
      "Sujeta y canaliza todos los cables debajo del escritorio para evitar tropiezos y sobrecargas.",
    Icon: Cable,
  },
];

const QA_ITEMS = [
  { id: "qa-1", text: "La pantalla está a la altura de los ojos" },
  { id: "qa-2", text: "Hay una pausa activa cada hora" },
  { id: "qa-3", text: "El escritorio no tiene cables sueltos" },
  { id: "qa-4", text: "La silla tiene soporte lumbar firme y en buen estado" },
  { id: "qa-5", text: "Los pies apoyan completos en el piso o en un reposapiés" },
  { id: "qa-6", text: "La iluminación no produce reflejos directos en el monitor" },
  { id: "qa-7", text: "La multitoma no está sobrecargada ni conectada en cascada" },
  { id: "qa-8", text: "El teclado y el ratón permiten mantener las muñecas rectas" },
];

const WORK_SECONDS = 1200;
const BREAK_SECONDS = 20;

function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function playChime() {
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
    // Silent fallback when Web Audio API is unavailable
  }
}

function SectionHeader({
  number,
  icon: Icon,
  title,
  description,
  aside,
}: {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEE9FF] text-[#603BE8] ring-1 ring-[#603BE8]/15">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="eyebrow text-[#603BE8]">Actividad {number}</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#29283B] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#77718B] sm:text-base">
            {description}
          </p>
        </div>
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}

function RingGauge({
  value,
  sizeClass = "size-44",
  stroke = 7,
  trackColor = "#EEE9FF",
  barColor = "#603BE8",
  children,
}: {
  value: number;
  sizeClass?: string;
  stroke?: number;
  trackColor?: string;
  barColor?: string;
  children?: React.ReactNode;
}) {
  const radius = 50 - stroke / 2 - 1;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, value));
  return (
    <div className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass}`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" strokeWidth={stroke} stroke={trackColor} />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          stroke={barColor}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

function Index() {
  const [activeSection, setActiveSection] = useState<string>("perfil");
  const [breaksDone, setBreaksDone] = useState(0);
  const [qaChecked, setQaChecked] = useState<string[]>(["qa-1", "qa-3"]);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const qaPercent = Math.round((qaChecked.length / QA_ITEMS.length) * 100);

  return (
    <div id="root" className="min-h-screen bg-[#F7F6FC] text-[#29283B]">
      <PlatformHeader
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        qaCount={qaChecked.length}
        qaTotal={QA_ITEMS.length}
      />

      <div className="mx-auto flex w-full max-w-[1440px]">
        <DesktopSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          qaCount={qaChecked.length}
          qaTotal={QA_ITEMS.length}
          qaPercent={qaPercent}
          breaksDone={breaksDone}
        />

        <div className="min-w-0 flex-1">
          <main id="inicio">
            <HeroSection />
            <SectionPerfil />
            <SectionMatrizDePeligros />
            <SectionPausasActivas />
            <SectionTemporizador
              breaksDone={breaksDone}
              onCompleteBreak={() => setBreaksDone((c) => c + 1)}
            />
            <SectionGlosario />
            <SectionVideo />
            <SectionPlano3D />
            <SectionTaller />
            <SectionPuestoIdeal />
            <SectionChequeoQA checked={qaChecked} setChecked={setQaChecked} />
          </main>

          <footer className="border-t border-[#E6E0F8] bg-white py-10">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
              <div className="flex flex-col gap-2">
                <img
                  src="/images/logo-elara-sst.png"
                  alt="ELARA SST"
                  className="h-11 w-auto self-start object-contain"
                />
                <p className="text-xs font-medium text-[#77718B]">
                  Plataforma corporativa de Seguridad y Salud en el Trabajo · ELARA S.A.S.
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <p className="max-w-md text-sm leading-relaxed text-[#77718B] sm:text-right">
                  Empresa de software que hace páginas web y sistemas para negocios pequeños y
                  medianos. También les da soporte técnico y mantenimiento.
                </p>
                <a
                  href="#inicio"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#603BE8] hover:text-[#4E2BD4]"
                >
                  Volver arriba
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

function PlatformHeader({
  activeSection,
  onSelectSection,
  qaCount,
  qaTotal,
}: {
  activeSection: string;
  onSelectSection: (id: string) => void;
  qaCount: number;
  qaTotal: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0F8] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 focus-visible:rounded-lg"
          aria-label="Inicio ELARA SST"
        >
          <img
            src="/images/logo-elara-sst.png"
            alt="Logotipo ELARA SST"
            className="h-10 w-auto shrink-0 object-contain sm:h-11"
          />
          <span className="hidden h-7 w-px bg-[#E6E0F8] sm:block" aria-hidden="true" />
          <div className="hidden leading-tight sm:block">
            <span className="block text-xs font-semibold tracking-wide text-[#29283B]">
              Portal SG-SST
            </span>
            <span className="block text-[11px] font-medium text-[#77718B]">
              Equipo de Software · 25 colaboradores
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-[#E6E0F8] bg-[#F7F6FC] px-3.5 py-1.5 text-xs font-medium text-[#29283B] md:inline-flex">
            <span className="size-2 rounded-full bg-[#603BE8]" aria-hidden="true" />
            <span>
              Chequeo QA: {qaCount}/{qaTotal}
            </span>
          </div>
          <a
            href="#temporizador"
            onClick={() => onSelectSection("temporizador")}
            className="hidden min-h-10 items-center gap-1.5 rounded-xl border border-[#DDD5F5] bg-white px-3.5 text-xs font-semibold text-[#29283B] transition-colors hover:border-[#603BE8]/40 hover:bg-[#EEE9FF] sm:inline-flex"
          >
            <Eye className="size-4 text-[#603BE8]" aria-hidden="true" />
            Regla 20-20-20
          </a>
          <a
            href="#checklist"
            onClick={() => onSelectSection("checklist")}
            className="hidden min-h-10 items-center gap-1.5 rounded-xl bg-[#603BE8] px-4 text-xs font-semibold text-white shadow-card transition-all hover:bg-[#4E2BD4] sm:inline-flex"
          >
            <ClipboardCheck className="size-4" aria-hidden="true" />
            Chequeo QA
          </a>
          <button
            ref={menuButtonRef}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white text-[#29283B] transition-colors hover:bg-[#EEE9FF] lg:hidden"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú de actividades"}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Quick horizontal pill bar for mobile & tablet */}
      <nav
        aria-label="Acceso rápido a las 10 actividades"
        className="flex gap-1.5 overflow-x-auto border-t border-[#E6E0F8]/70 bg-[#F7F6FC]/90 px-4 py-2 lg:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              onClick={() => onSelectSection(link.id)}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-[#603BE8] text-white shadow-card"
                  : "border border-[#E6E0F8] bg-white text-[#29283B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
              }`}
            >
              <span
                className={`font-mono text-[10px] ${isActive ? "text-white/80" : "text-[#77718B]"}`}
              >
                {link.number}
              </span>
              {link.shortLabel}
            </a>
          );
        })}
      </nav>

      {/* Expandable mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil completa"
          className="border-t border-[#E6E0F8] bg-white px-4 py-4 shadow-lift lg:hidden"
        >
          <p className="eyebrow mb-3 text-[#77718B]">Diez actividades SST</p>
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => {
                      onSelectSection(link.id);
                      setMenuOpen(false);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#EEE9FF] font-semibold text-[#603BE8] ring-1 ring-[#603BE8]/25"
                        : "text-[#29283B] hover:bg-[#F7F6FC]"
                    }`}
                  >
                    <link.Icon
                      className={`size-4 shrink-0 ${isActive ? "text-[#603BE8]" : "text-[#77718B]"}`}
                      aria-hidden="true"
                    />
                    <span className="flex-1">{link.label}</span>
                    <span className="font-mono text-[11px] text-[#77718B]">{link.number}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

function DesktopSidebar({
  activeSection,
  onSelectSection,
  qaCount,
  qaTotal,
  qaPercent,
  breaksDone,
}: {
  activeSection: string;
  onSelectSection: (id: string) => void;
  qaCount: number;
  qaTotal: number;
  qaPercent: number;
  breaksDone: number;
}) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-[#E6E0F8] bg-white lg:block">
      <div className="sticky top-[73px] flex h-[calc(100vh-73px)] flex-col justify-between overflow-y-auto px-4 py-6">
        <div>
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="eyebrow text-[#77718B]">Actividades SST</span>
            <span className="rounded-full bg-[#EEE9FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#603BE8]">
              10 módulos
            </span>
          </div>
          <nav aria-label="Navegación principal">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => onSelectSection(link.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                        isActive
                          ? "bg-[#EEE9FF] font-semibold text-[#603BE8]"
                          : "font-medium text-[#29283B] hover:bg-[#F7F6FC] hover:text-[#603BE8]"
                      }`}
                    >
                      {isActive && (
                        <span
                          className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-[#603BE8]"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? "bg-white text-[#603BE8] shadow-card"
                            : "bg-[#F7F6FC] text-[#77718B] group-hover:bg-[#EEE9FF] group-hover:text-[#603BE8]"
                        }`}
                      >
                        <link.Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">{link.label}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive ? "font-semibold text-[#603BE8]" : "text-[#77718B]"
                        }`}
                      >
                        {link.number}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#29283B]">Bienestar en jornada</span>
            <span className="rounded-full bg-[#EEE9FF] px-2 py-0.5 text-[11px] font-semibold text-[#603BE8]">
              {qaPercent}% QA
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EEE9FF]">
            <div
              className="h-full rounded-full bg-[#603BE8] transition-all duration-300"
              style={{ width: `${qaPercent}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#77718B]">
            <span>
              Puesto: {qaCount}/{qaTotal}
            </span>
            <span>Descansos: {breaksDone}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div
        className="bg-grid-lavender pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F5] bg-[#EEE9FF] px-3.5 py-1.5 text-xs font-semibold text-[#603BE8] sm:text-sm">
              <ShieldCheck className="size-4" aria-hidden="true" />
              <span>ELARA S.A.S.</span>
              <span aria-hidden="true">·</span>
              <span>25 trabajadores</span>
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-balance text-[#29283B] sm:text-4xl lg:text-5xl">
              Seguridad y Salud en el Trabajo para Desarrolladores
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#77718B] sm:text-lg">
              Empresa de software que hace páginas web y sistemas para negocios pequeños y medianos.
              También les da soporte técnico y mantenimiento.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#603BE8] px-6 py-3 text-sm font-semibold text-white shadow-card transition-all hover:bg-[#4E2BD4] hover:shadow-glow sm:text-base"
                href="#perfil"
              >
                Ver perfil de la empresa
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-6 py-3 text-sm font-semibold text-[#29283B] transition-colors hover:border-[#603BE8]/40 hover:bg-[#EEE9FF] sm:text-base"
                href="#temporizador"
              >
                <Eye className="size-4 text-[#603BE8]" aria-hidden="true" />
                Iniciar regla 20-20-20
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E6E0F8] bg-[#F7F6FC] p-6 shadow-card">
              <div className="flex items-center justify-between gap-4 border-b border-[#E6E0F8] pb-5">
                <img
                  src="/images/logo-elara-sst.png"
                  alt="ELARA SST"
                  className="h-12 w-auto object-contain"
                />
                <span className="rounded-full bg-[#EEE9FF] px-3 py-1 text-xs font-semibold text-[#603BE8]">
                  SG-SST Activo
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href="#matriz"
                  className="card-hover rounded-2xl border border-[#E6E0F8] bg-white p-4"
                >
                  <p className="font-mono text-xs text-[#77718B]">IPER</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                    7
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#29283B]">Peligros evaluados</p>
                </a>
                <a
                  href="#glosario"
                  className="card-hover rounded-2xl border border-[#E6E0F8] bg-white p-4"
                >
                  <p className="font-mono text-xs text-[#77718B]">Conceptos</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                    30
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#29283B]">Términos ilustrados</p>
                </a>
                <a
                  href="#plano-3d"
                  className="card-hover rounded-2xl border border-[#E6E0F8] bg-white p-4"
                >
                  <p className="font-mono text-xs text-[#77718B]">Recorrido</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                    10
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#29283B]">Vistas Plano 3D</p>
                </a>
                <a
                  href="#taller"
                  className="card-hover rounded-2xl border border-[#E6E0F8] bg-white p-4"
                >
                  <p className="font-mono text-xs text-[#77718B]">Legislación</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                    20
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#29283B]">Preguntas del taller</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionPerfil() {
  return (
    <section className="border-t border-[#E6E0F8] bg-[#F7F6FC] py-14 sm:py-16" id="perfil">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="01"
          icon={Building2}
          title="Perfil de ELARA S.A.S."
          description="Empresa de software que hace páginas web y sistemas para negocios pequeños y medianos. También les da soporte técnico y mantenimiento."
          aside={
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#E6E0F8] bg-white px-4 py-2.5 shadow-card">
              <Users className="size-4 text-[#603BE8]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#29283B]">
                25 colaboradores en 5 áreas
              </span>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE_AREAS.map((area) => {
            const pct = Math.round((area.count / 25) * 100);
            return (
              <article
                key={area.title}
                className="card-hover flex flex-col justify-between rounded-2xl border border-[#E6E0F8] bg-white p-5 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#EEE9FF] text-[#603BE8]">
                      <area.Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F7F6FC] px-2.5 py-1 text-[11px] font-medium text-[#77718B]">
                      {area.share}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-3xl font-bold tabular-nums text-[#603BE8]">
                    {area.count}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#29283B]">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77718B]">{area.description}</p>
                </div>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EEE9FF]">
                  <div className="h-full rounded-full bg-[#7959ED]" style={{ width: `${pct}%` }} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#E6E0F8] bg-white shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
            <div className="flex flex-col justify-center gap-2 border-b border-[#E6E0F8] bg-[#EEE9FF]/60 p-5 md:border-r md:border-b-0 md:p-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white text-[#603BE8] shadow-card">
                <Cpu className="size-5" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-1 text-[#603BE8]">Rol del área de TI</p>
              <p className="text-sm font-semibold text-[#29283B]">
                Núcleo operativo de ELARA S.A.S.
              </p>
            </div>
            <div className="flex items-center p-5 sm:p-6">
              <p className="text-base leading-relaxed text-[#29283B]">
                El área de TI es lo más importante en ELARA porque la empresa vive de vender
                software y soporte. Además, ese equipo se encarga de que los servidores y la red
                funcionen bien para todos los trabajadores y los clientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionMatrizDePeligros() {
  const [risk, setRisk] = useState<(typeof RISK_FILTERS)[number]>("Todos");
  const [area, setArea] = useState<(typeof AREA_FILTERS)[number]>("Todas");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const visible = HAZARDS.filter(
    (hazard) =>
      (risk === "Todos" || hazard.risk === risk) && (area === "Todas" || hazard.area === area),
  );

  const countByRisk = {
    Alto: HAZARDS.filter((h) => h.risk === "Alto").length,
    Medio: HAZARDS.filter((h) => h.risk === "Medio").length,
    Bajo: HAZARDS.filter((h) => h.risk === "Bajo").length,
  };

  const clearFilters = () => {
    setRisk("Todos");
    setArea("Todas");
  };

  return (
    <section className="border-t border-[#E6E0F8] bg-white py-14 sm:py-16" id="matriz">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="02"
          icon={ShieldAlert}
          title="Matriz de peligros"
          description="Filtra los peligros identificados en el equipo por nivel de riesgo o por área para consultar su medida de control."
          aside={
            <div className="inline-flex rounded-xl border border-[#E6E0F8] bg-[#F7F6FC] p-1">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-pressed={viewMode === "cards"}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                  viewMode === "cards"
                    ? "bg-white text-[#603BE8] shadow-card"
                    : "text-[#77718B] hover:text-[#29283B]"
                }`}
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-pressed={viewMode === "table"}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                  viewMode === "table"
                    ? "bg-white text-[#603BE8] shadow-card"
                    : "text-[#77718B] hover:text-[#29283B]"
                }`}
              >
                <Table2 className="size-3.5" aria-hidden="true" />
                Tabla IPER
              </button>
            </div>
          }
        />

        {/* Risk level summary KPIs */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl border border-[#FECACA] bg-[#FEF2F2]/60 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#29283B]">Riesgo Alto</span>
            </div>
            <span className="font-display text-xl font-bold tabular-nums text-[#B91C1C]">
              {countByRisk.Alto}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#29283B]">Riesgo Medio</span>
            </div>
            <span className="font-display text-xl font-bold tabular-nums text-[#B45309]">
              {countByRisk.Medio}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3]/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#29283B]">Riesgo Bajo</span>
            </div>
            <span className="font-display text-xl font-bold tabular-nums text-[#15803D]">
              {countByRisk.Bajo}
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#77718B]">
                Nivel de riesgo
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filtrar por nivel de riesgo"
              >
                {RISK_FILTERS.map((option) => {
                  const active = risk === option;
                  return (
                    <button
                      key={option}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                        active
                          ? "border-[#29283B] bg-[#29283B] text-white shadow-card"
                          : "border-[#E6E0F8] bg-white text-[#29283B] hover:border-[#603BE8]/40 hover:bg-[#EEE9FF]"
                      }`}
                      type="button"
                      onClick={() => setRisk(option)}
                      aria-pressed={active}
                    >
                      {option !== "Todos" && (
                        <span
                          className={`size-2.5 rounded-full ${RISK_DOT[option]}`}
                          aria-hidden="true"
                        />
                      )}
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#77718B]">
                Área de trabajo
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
                {AREA_FILTERS.map((option) => {
                  const active = area === option;
                  return (
                    <button
                      key={option}
                      className={`inline-flex min-h-11 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                        active
                          ? "border-[#603BE8] bg-[#603BE8] text-white shadow-card"
                          : "border-[#E6E0F8] bg-white text-[#29283B] hover:border-[#603BE8]/40 hover:bg-[#EEE9FF]"
                      }`}
                      type="button"
                      onClick={() => setArea(option)}
                      aria-pressed={active}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E0F8] pt-3 text-sm text-[#77718B]">
            <span>
              Mostrando <strong className="font-semibold text-[#29283B]">{visible.length}</strong>{" "}
              de {HAZARDS.length} peligros registrados
            </span>
            {(risk !== "Todos" || area !== "Todas") && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-[#603BE8] hover:text-[#4E2BD4] hover:underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DDD5F5] bg-[#F7F6FC] p-8 text-center">
            <TriangleAlert className="mx-auto size-8 text-[#7959ED]" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-[#29283B]">
              No hay peligros que coincidan con los filtros seleccionados.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#603BE8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4E2BD4]"
            >
              Mostrar todos los peligros
            </button>
          </div>
        ) : viewMode === "table" ? (
          <div className="overflow-hidden rounded-2xl border border-[#E6E0F8] bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E6E0F8] bg-[#F7F6FC]">
                    <th className="eyebrow px-5 py-3.5 text-[#77718B]">#</th>
                    <th className="eyebrow px-5 py-3.5 text-[#77718B]">Peligro identificado</th>
                    <th className="eyebrow px-5 py-3.5 text-[#77718B]">Área</th>
                    <th className="eyebrow px-5 py-3.5 text-[#77718B]">Valoración</th>
                    <th className="eyebrow px-5 py-3.5 text-[#77718B]">Medida de control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E0F8]">
                  {visible.map((hazard) => (
                    <tr key={hazard.id} className="transition-colors hover:bg-[#F7F6FC]/70">
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-[#603BE8]">
                        {String(hazard.id).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-4 text-sm font-bold text-[#29283B]">{hazard.name}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-lg bg-[#EEE9FF] px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-[#603BE8]">
                          {hazard.area}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold whitespace-nowrap ${RISK_BADGE[hazard.risk]}`}
                        >
                          <span
                            className={`size-2 rounded-full ${RISK_DOT[hazard.risk]}`}
                            aria-hidden="true"
                          />
                          Riesgo {hazard.risk}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm leading-relaxed text-[#77718B]">
                        {hazard.control}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((hazard) => (
              <article
                key={hazard.id}
                className="card-hover flex flex-col justify-between rounded-2xl border border-[#E6E0F8] bg-white p-5 shadow-card"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#EEE9FF] px-2.5 py-1 text-xs font-semibold text-[#603BE8]">
                      {hazard.area}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${RISK_BADGE[hazard.risk]}`}
                    >
                      <span
                        className={`size-2 rounded-full ${RISK_DOT[hazard.risk]}`}
                        aria-hidden="true"
                      />
                      Riesgo {hazard.risk}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-[#29283B]">
                    {hazard.name}
                  </h3>
                </div>
                <div className="mt-4 rounded-xl border border-[#E6E0F8] bg-[#F7F6FC] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#603BE8]">
                    Medida de control
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#29283B]/85">
                    {hazard.control}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SectionPausasActivas() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const routine = ROUTINES.find((item) => item.id === activeId) ?? null;
  const currentStep = routine?.steps[stepIndex];

  useEffect(() => {
    if (!running || !routine || done) return;
    const id = window.setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft(secondsLeft - 1);
        return;
      }
      const next = routine.steps[stepIndex + 1];
      if (next) {
        setStepIndex(stepIndex + 1);
        setSecondsLeft(next.seconds);
      } else {
        setRunning(false);
        setDone(true);
        setSecondsLeft(0);
        playChime();
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, routine, done, stepIndex, secondsLeft]);

  function start(target: (typeof ROUTINES)[number]) {
    setActiveId(target.id);
    setStepIndex(0);
    setSecondsLeft(target.steps[0]?.seconds ?? 0);
    setDone(false);
    setRunning(true);
  }

  function nextStep() {
    if (!routine) return;
    const next = routine.steps[stepIndex + 1];
    if (next) {
      setStepIndex(stepIndex + 1);
      setSecondsLeft(next.seconds);
      setDone(false);
    } else {
      setRunning(false);
      setDone(true);
      setSecondsLeft(0);
    }
  }

  function restart() {
    if (!routine) return;
    setStepIndex(0);
    setSecondsLeft(routine.steps[0]?.seconds ?? 0);
    setDone(false);
    setRunning(false);
  }

  const stepDuration = currentStep?.seconds ?? 1;
  const stepRatio = routine ? (done ? 1 : (stepDuration - secondsLeft) / stepDuration) : 0;

  return (
    <section className="border-t border-[#E6E0F8] bg-[#F7F6FC] py-14 sm:py-16" id="pausas">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="03"
          icon={Activity}
          title="Pausas activas"
          description="Elige una rutina corta durante tu jornada. Cada bloque guía el paso a paso con un contador de segundos."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ROUTINES.map((item) => {
            const selected = activeId === item.id;
            const total = item.steps.reduce((sum, step) => sum + step.seconds, 0);
            return (
              <div
                key={item.id}
                className={`card-hover flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-card transition-all ${
                  selected ? "border-[#603BE8] ring-2 ring-[#603BE8]/20" : "border-[#E6E0F8]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEE9FF] text-[#603BE8]">
                      <item.Icon className="size-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-[#EEE9FF] px-3 py-1 text-xs font-semibold text-[#603BE8]">
                      {item.steps.length} pasos · {total} s
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#29283B]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#77718B]">{item.subtitle}</p>
                </div>
                <button
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#603BE8] px-4 py-3 text-sm font-semibold text-white shadow-card transition-all hover:bg-[#4E2BD4] active:scale-[0.99]"
                  type="button"
                  onClick={() => start(item)}
                >
                  <Play className="size-4 fill-current" aria-hidden="true" />
                  {selected && running ? "Reiniciar" : "Iniciar"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#E6E0F8] bg-white p-5 shadow-card sm:p-7">
          {routine ? (
            <div>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="eyebrow text-[#603BE8]">Rutina en curso: {routine.title}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#29283B] sm:text-2xl">
                    {done
                      ? "Rutina completada"
                      : `Paso ${stepIndex + 1} de ${routine.steps.length}`}
                  </h3>
                </div>
                <div className="flex items-center gap-4 self-start rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC] px-4 py-3 sm:self-auto">
                  <RingGauge value={stepRatio} sizeClass="size-16" stroke={6}>
                    <span className="font-display text-base font-bold tabular-nums text-[#29283B]">
                      {secondsLeft}s
                    </span>
                  </RingGauge>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-[#77718B]">Tiempo restante</p>
                    <p className="font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                      {secondsLeft}s
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
                  done
                    ? "border-[#BBF7D0] bg-[#ECFDF3] text-[#15803D]"
                    : "border-[#E6E0F8] bg-[#EEE9FF]/50 text-[#29283B]"
                }`}
              >
                {done ? (
                  <div className="flex items-center gap-3">
                    <CircleCheck className="size-6 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <p className="text-base font-medium">
                      Excelente trabajo. Puedes volver a tu actividad o elegir otra pausa activa.
                    </p>
                  </div>
                ) : (
                  <p className="text-base font-medium leading-relaxed sm:text-lg">
                    {currentStep?.instruction}
                  </p>
                )}
              </div>

              <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {routine.steps.map((step, index) => {
                  const isCurrent = !done && index === stepIndex;
                  const isFinished = done || index < stepIndex;
                  return (
                    <li
                      key={index}
                      className={`rounded-xl border px-4 py-3 text-sm transition-colors ${
                        isCurrent
                          ? "border-[#603BE8] bg-[#EEE9FF]/60 font-semibold text-[#29283B]"
                          : isFinished
                            ? "border-[#E6E0F8] bg-[#F7F6FC] text-[#77718B]"
                            : "border-[#E6E0F8] bg-white text-[#77718B]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={isCurrent ? "text-[#603BE8]" : ""}>Paso {index + 1}</span>
                        <span className="font-mono text-xs tabular-nums">{step.seconds}s</span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs font-normal leading-snug">
                        {step.instruction}
                      </p>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-wrap gap-3">
                {!done && (
                  <button
                    type="button"
                    onClick={() => setRunning((value) => !value)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#29283B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B3954] sm:flex-none"
                  >
                    {running ? (
                      <>
                        <Pause className="size-4" aria-hidden="true" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="size-4" aria-hidden="true" />
                        Continuar
                      </>
                    )}
                  </button>
                )}
                {!done && (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-4 py-2.5 text-sm font-semibold text-[#29283B] transition-colors hover:bg-[#EEE9FF] sm:flex-none"
                  >
                    <SkipForward className="size-4 text-[#603BE8]" aria-hidden="true" />
                    Siguiente paso
                  </button>
                )}
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-4 py-2.5 text-sm font-semibold text-[#77718B] transition-colors hover:bg-[#F7F6FC] hover:text-[#29283B]"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Reiniciar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-base font-bold text-[#29283B]">
                  Selecciona una rutina y pulsa “Iniciar”
                </p>
                <p className="mt-1 text-sm text-[#77718B]">
                  Aquí verás las instrucciones paso a paso junto al contador de segundos.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-3.5 py-1.5 text-xs font-semibold text-[#603BE8]">
                <Clock className="size-4" aria-hidden="true" />
                Menos de 1 minuto por rutina
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SectionTemporizador({
  breaksDone,
  onCompleteBreak,
}: {
  breaksDone: number;
  onCompleteBreak: () => void;
}) {
  const [mode, setMode] = useState<"work" | "break">("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft(secondsLeft - 1);
        return;
      }
      playChime();
      if (mode === "work") {
        setMode("break");
        setSecondsLeft(BREAK_SECONDS);
      } else {
        onCompleteBreak();
        setMode("work");
        setRunning(false);
        setSecondsLeft(WORK_SECONDS);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, secondsLeft, mode, onCompleteBreak]);

  function reset() {
    setRunning(false);
    setMode("work");
    setSecondsLeft(WORK_SECONDS);
  }

  function testBreak() {
    setMode("break");
    setSecondsLeft(BREAK_SECONDS);
    setRunning(true);
    playChime();
  }

  const phaseTotal = mode === "work" ? WORK_SECONDS : BREAK_SECONDS;
  const ratio = (phaseTotal - secondsLeft) / phaseTotal;
  const progress = Math.round(ratio * 100);

  return (
    <section className="border-t border-[#E6E0F8] bg-white py-14 sm:py-16" id="temporizador">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="04"
          icon={Eye}
          title="Temporizador de fatiga visual (Regla 20-20-20)"
          description="Cada 20 minutos frente a la pantalla, aparta la vista y enfoca un objeto a 20 pies (unos 6 metros) durante 20 segundos."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E6E0F8] bg-[#F7F6FC] p-6 text-center shadow-card sm:p-8 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F5] bg-white px-4 py-1.5 text-sm font-semibold text-[#29283B] shadow-card">
              {mode === "break" ? (
                <>
                  <BellRing className="size-4 text-[#603BE8]" aria-hidden="true" />
                  Descanso visual activo · Mira a 6 metros
                </>
              ) : (
                <>
                  <Eye className="size-4 text-[#603BE8]" aria-hidden="true" />
                  Ciclo de trabajo frente a pantalla
                </>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              <RingGauge
                value={ratio}
                sizeClass="size-52 sm:size-60"
                stroke={7}
                barColor={mode === "break" ? "#7959ED" : "#603BE8"}
              >
                <span
                  className={`font-display text-5xl font-bold tracking-tight tabular-nums sm:text-6xl ${
                    mode === "break" ? "text-[#603BE8]" : "text-[#29283B]"
                  }`}
                  aria-live="polite"
                >
                  {formatClock(secondsLeft)}
                </span>
                <span className="mt-1 text-xs font-medium text-[#77718B]">
                  {mode === "break" ? "Descanso 20 s" : "Enfoque 20 min"}
                </span>
              </RingGauge>
            </div>

            {mode === "break" ? (
              <div className="mt-5 rounded-xl border border-[#7959ED]/35 bg-[#EEE9FF] px-4 py-3 text-sm font-medium text-[#29283B] sm:text-base">
                ¡Es momento de descansar tu vista! Mira un punto lejano (6 metros) durante 20
                segundos.
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#77718B] sm:text-base">
                Al llegar a 00:00 se activará automáticamente el aviso de 20 segundos.
              </p>
            )}

            <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-[#EEE9FF]">
              <div
                className="h-full rounded-full bg-[#603BE8] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#603BE8] px-8 py-3 text-base font-semibold text-white shadow-card transition-all hover:bg-[#4E2BD4] hover:shadow-glow active:scale-[0.99]"
                type="button"
                onClick={() => setRunning((value) => !value)}
              >
                {running ? (
                  <>
                    <Pause className="size-5" aria-hidden="true" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="size-5 fill-current" aria-hidden="true" />
                    {secondsLeft === WORK_SECONDS && mode === "work" ? "Empezar" : "Reanudar"}
                  </>
                )}
              </button>
              <button
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-5 py-3 text-base font-semibold text-[#29283B] transition-colors hover:bg-[#EEE9FF]"
                type="button"
                onClick={reset}
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Reiniciar
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E6E0F8] bg-white p-6 shadow-card lg:col-span-4">
            <div>
              <p className="eyebrow text-[#603BE8]">Guía rápida</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#29283B]">
                Cómo funciona el ciclo
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3 rounded-xl bg-[#F7F6FC] p-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EEE9FF] font-mono text-xs font-bold text-[#603BE8]">
                    20m
                  </span>
                  <p className="text-xs leading-relaxed text-[#77718B]">
                    <strong className="block text-sm font-semibold text-[#29283B]">
                      Trabajo en pantalla
                    </strong>
                    Mantén ritmo estable con buena postura e iluminación lateral.
                  </p>
                </li>
                <li className="flex items-start gap-3 rounded-xl bg-[#F7F6FC] p-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EEE9FF] font-mono text-xs font-bold text-[#603BE8]">
                    6m
                  </span>
                  <p className="text-xs leading-relaxed text-[#77718B]">
                    <strong className="block text-sm font-semibold text-[#29283B]">
                      Enfoque lejano (20 pies)
                    </strong>
                    Dirige la mirada hacia una ventana o punto distante para relajar el cristalino.
                  </p>
                </li>
                <li className="flex items-start gap-3 rounded-xl bg-[#F7F6FC] p-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EEE9FF] font-mono text-xs font-bold text-[#603BE8]">
                    20s
                  </span>
                  <p className="text-xs leading-relaxed text-[#77718B]">
                    <strong className="block text-sm font-semibold text-[#29283B]">
                      Parpadeo consciente
                    </strong>
                    Lubrica la superficie ocular antes de retomar el código.
                  </p>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#77718B]">
                  Descansos completados hoy
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-[#603BE8]">
                  {breaksDone}
                </span>
              </div>
              <button
                className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-3.5 text-xs font-semibold text-[#603BE8] transition-colors hover:bg-[#EEE9FF]"
                type="button"
                onClick={testBreak}
              >
                <BellRing className="size-3.5" aria-hidden="true" />
                Probar aviso de 20 segundos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionGlosario() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? GLOSSARY.filter(
        (entry) =>
          entry.term.toLowerCase().includes(needle) ||
          entry.definition.toLowerCase().includes(needle) ||
          entry.example.toLowerCase().includes(needle),
      )
    : GLOSSARY;

  return (
    <section className="border-t border-[#E6E0F8] bg-[#F7F6FC] py-14 sm:py-16" id="glosario">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="05"
          icon={BookOpen}
          title="Buscador del glosario SST"
          description="Glosario de 30 términos de SST orientados al desarrollo de software con ejemplos reales."
          aside={
            <span className="inline-flex items-center rounded-full border border-[#E6E0F8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#603BE8] shadow-card">
              {matches.length} de {GLOSSARY.length} términos visibles
            </span>
          }
        />

        <div className="rounded-2xl border border-[#E6E0F8] bg-white p-4 shadow-card sm:p-5">
          <label className="sr-only" htmlFor="glossary-search">
            Buscar término en el glosario SST
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#77718B]"
              aria-hidden="true"
            />
            <input
              className="min-h-12 w-full rounded-xl border border-[#DDD5F5] bg-[#F7F6FC] py-3 pr-11 pl-12 text-sm text-[#29283B] placeholder:text-[#77718B] focus:border-[#603BE8] focus:bg-white sm:text-base"
              id="glossary-search"
              placeholder="Buscar término (ej. peligro, ergonomía, pausa activa)..."
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-3 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#77718B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {matches.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#DDD5F5] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#77718B]">
              No se encontraron términos para “{query}”.
            </p>
          </div>
        ) : (
          <dl className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
            {matches.map((entry) => (
              <div
                key={entry.term}
                className="card-hover grid overflow-hidden rounded-2xl border border-[#E6E0F8] bg-white shadow-card sm:grid-cols-[200px_1fr]"
              >
                <div className="flex items-center justify-center border-b border-[#E6E0F8] bg-[#EEE9FF]/45 p-3 sm:border-r sm:border-b-0">
                  <img
                    src={entry.image}
                    alt={`Ilustración ${entry.number}: ${entry.term}`}
                    className="h-36 w-full object-contain sm:h-44"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-between p-4 sm:p-5">
                  <div>
                    <dt className="flex items-center gap-2 text-base font-bold text-[#29283B]">
                      <span className="rounded-md bg-[#EEE9FF] px-2 py-0.5 font-mono text-xs font-semibold text-[#603BE8]">
                        {entry.number}
                      </span>
                      <span>{entry.term}</span>
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#77718B]">
                      {entry.definition}
                    </dd>
                  </div>
                  <dd className="mt-3 rounded-xl border border-[#E6E0F8] bg-[#F7F6FC] px-3.5 py-2.5 text-xs leading-relaxed text-[#29283B] sm:text-sm">
                    <span className="font-semibold text-[#603BE8]">Ejemplo: </span>
                    {entry.example}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

function SectionVideo() {
  return (
    <section className="border-t border-[#E6E0F8] bg-white py-14 sm:py-16" id="video">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="06"
          icon={Film}
          title="Prevención y seguridad en el entorno laboral"
          description="Video de ELARA sobre buenas prácticas para reconocer riesgos y fortalecer una cultura de prevención en el trabajo."
        />

        <div className="overflow-hidden rounded-3xl border border-[#E6E0F8] bg-white shadow-card">
          <div className="flex items-center justify-between gap-3 border-b border-[#E6E0F8] bg-[#F7F6FC] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-[#EEE9FF] text-[#603BE8]">
                <Film className="size-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#29283B] sm:text-sm">
                Caso práctico SST · ELARA S.A.S.
              </span>
            </div>
            <span className="rounded-full bg-[#EEE9FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#603BE8]">
              Reproductor HTML5
            </span>
          </div>
          <div className="bg-[#F7F6FC]">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/site-assets/3d545e17452d440c.png"
              className="aspect-video w-full"
              aria-label="Video de prevención y seguridad de ELARA"
            >
              <source src="/videos/elara-caso-sst.mp4" type="video/mp4" />
              Tu navegador no admite la reproducción de video HTML5.
            </video>
          </div>
          <div className="flex items-center gap-3 border-t border-[#E6E0F8] bg-white px-4 py-4 sm:px-6">
            <Sparkles className="size-5 shrink-0 text-[#603BE8]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#77718B]">
              Caso SST de ELARA · Reproduce el contenido directamente desde esta página.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionPlano3D() {
  const [openNumber, setOpenNumber] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openIndex = PLANO_VIEWS.findIndex((view) => view.number === openNumber);
  const openView = openIndex >= 0 ? PLANO_VIEWS[openIndex] : null;

  useEffect(() => {
    if (!openNumber) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenNumber(null);
      if (event.key === "ArrowRight") {
        setOpenNumber((prev) => {
          const idx = PLANO_VIEWS.findIndex((v) => v.number === prev);
          return PLANO_VIEWS[(idx + 1) % PLANO_VIEWS.length]?.number ?? prev;
        });
      }
      if (event.key === "ArrowLeft") {
        setOpenNumber((prev) => {
          const idx = PLANO_VIEWS.findIndex((v) => v.number === prev);
          return PLANO_VIEWS[(idx - 1 + PLANO_VIEWS.length) % PLANO_VIEWS.length]?.number ?? prev;
        });
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [openNumber]);

  return (
    <section className="border-t border-[#E6E0F8] bg-[#F7F6FC] py-14 sm:py-16" id="plano-3d">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="07"
          icon={Box}
          title="Plano 3D y rutas de evacuación de ELARA"
          description="Recorrido visual por las instalaciones, los puestos de trabajo y los elementos de respuesta ante emergencias."
          aside={
            <span className="inline-flex items-center rounded-full border border-[#E6E0F8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#603BE8] shadow-card">
              10 vistas arquitectónicas
            </span>
          }
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PLANO_VIEWS.map((view) => (
            <article
              key={view.number}
              className="card-hover overflow-hidden rounded-2xl border border-[#E6E0F8] bg-white shadow-card"
            >
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpenNumber(view.number);
                }}
                className="group relative block w-full overflow-hidden bg-[#EEE9FF]/50"
                aria-label={`Ampliar imagen ${view.number}: ${view.title}`}
              >
                <img
                  src={view.image}
                  alt={view.title}
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl border border-[#E6E0F8] bg-white/95 px-3 py-2 text-xs font-bold text-[#29283B] shadow-card transition-colors group-hover:border-[#603BE8]/40 group-hover:text-[#603BE8]">
                  <Maximize2 className="size-3.5 text-[#603BE8]" aria-hidden="true" />
                  Ampliar
                </span>
              </button>
              <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#603BE8]">
                    N.º {view.number}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#29283B] sm:text-lg">
                    {view.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#77718B]">{view.filename}.png</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {openView && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29283B]/45 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada: ${openView.title}`}
          onClick={() => setOpenNumber(null)}
        >
          <figure
            className="relative max-h-full w-full max-w-5xl overflow-hidden rounded-3xl border border-[#E6E0F8] bg-white shadow-lift"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#E6E0F8] bg-[#F7F6FC] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#EEE9FF] px-2.5 py-1 font-mono text-xs font-bold text-[#603BE8]">
                  {openView.number} / {String(PLANO_VIEWS.length).padStart(2, "0")}
                </span>
                <figcaption className="text-sm font-bold text-[#29283B] sm:text-base">
                  {openView.title}
                </figcaption>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const prevView =
                      PLANO_VIEWS[(openIndex - 1 + PLANO_VIEWS.length) % PLANO_VIEWS.length];
                    if (prevView) setOpenNumber(prevView.number);
                  }}
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white text-[#29283B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
                  aria-label="Vista anterior"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextView = PLANO_VIEWS[(openIndex + 1) % PLANO_VIEWS.length];
                    if (nextView) setOpenNumber(nextView.number);
                  }}
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white text-[#29283B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
                  aria-label="Siguiente vista"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpenNumber(null)}
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white text-[#29283B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
                  aria-label="Cerrar imagen ampliada"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="bg-[#F7F6FC] p-2 sm:p-4">
              <img
                src={openView.image}
                alt={openView.title}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
            </div>
          </figure>
        </div>
      )}
    </section>
  );
}

function SectionTaller() {
  const [filterText, setFilterText] = useState("");
  const needle = filterText.trim().toLowerCase();
  const visibleQuestions = needle
    ? TALLER.filter(
        (q) =>
          q.question.toLowerCase().includes(needle) ||
          q.answer.toLowerCase().includes(needle) ||
          String(q.number).includes(needle),
      )
    : TALLER;

  return (
    <section className="border-t border-[#E6E0F8] bg-white py-14 sm:py-16" id="taller">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="08"
          icon={Scale}
          title="Taller sobre Legislación Básica de SST"
          description="Actividad 3 — Taller sobre Legislación Básica de Seguridad y Salud en el Trabajo."
          aside={
            <span className="inline-flex items-center rounded-full border border-[#E6E0F8] bg-[#F7F6FC] px-3.5 py-1.5 text-xs font-semibold text-[#603BE8]">
              {visibleQuestions.length} de {TALLER.length} preguntas
            </span>
          }
        />

        <div className="mb-5 rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC] p-3.5 sm:p-4">
          <label className="sr-only" htmlFor="taller-search">
            Filtrar preguntas del taller de legislación
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#77718B]"
              aria-hidden="true"
            />
            <input
              id="taller-search"
              type="search"
              value={filterText}
              onChange={(event) => setFilterText(event.target.value)}
              placeholder="Filtrar por norma o palabra clave (ej. COPASST, Ley 100, Resolución 0312)..."
              className="min-h-11 w-full rounded-xl border border-[#DDD5F5] bg-white py-2.5 pr-10 pl-11 text-sm text-[#29283B] placeholder:text-[#77718B] focus:border-[#603BE8]"
            />
            {filterText && (
              <button
                type="button"
                onClick={() => setFilterText("")}
                aria-label="Limpiar filtro del taller"
                className="absolute top-1/2 right-2.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#77718B] hover:bg-[#EEE9FF] hover:text-[#603BE8]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {visibleQuestions.map((item) => (
            <details
              key={item.number}
              className="group overflow-hidden rounded-2xl border border-[#E6E0F8] bg-[#F7F6FC]/70 transition-colors open:border-[#603BE8]/35 open:bg-white open:shadow-card"
            >
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 font-semibold text-[#29283B] sm:px-5">
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#EEE9FF] font-mono text-xs font-bold text-[#603BE8]">
                    {String(item.number).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug sm:text-base">
                    {item.number}. {item.question}
                  </span>
                </span>
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E6E0F8] bg-white text-lg font-semibold text-[#603BE8] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#EEE9FF]"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-[#E6E0F8] bg-white px-4 py-4 sm:px-6 sm:py-5">
                <p className="text-sm leading-relaxed text-[#29283B]/85 sm:text-base">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
          {visibleQuestions.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#DDD5F5] bg-[#F7F6FC] p-8 text-center">
              <p className="text-sm font-medium text-[#77718B]">
                No se encontraron preguntas para “{filterText}”.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SectionPuestoIdeal() {
  return (
    <section className="border-t border-[#E6E0F8] bg-[#F7F6FC] py-14 sm:py-16" id="puesto">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="09"
          icon={MonitorCheck}
          title="Puesto de trabajo ideal"
          description="Cuatro recomendaciones básicas para mantener un escritorio cómodo, seguro y libre de fatiga."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {IDEAL_WORKSTATION.map((card) => (
            <article
              key={card.title}
              className="card-hover flex flex-col justify-between rounded-2xl border border-[#E6E0F8] bg-white p-5 shadow-card sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#EEE9FF] text-[#603BE8]">
                    <card.Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#F7F6FC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#77718B]">
                    {card.number}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#29283B]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77718B]">{card.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6E0F8]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#603BE8]">
                  <span className="size-1.5 rounded-full bg-[#603BE8]" aria-hidden="true" />
                  {card.tag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionChequeoQA({
  checked,
  setChecked,
}: {
  checked: string[];
  setChecked: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const total = QA_ITEMS.length;
  const ratio = checked.length / total;
  const percent = Math.round(ratio * 100);

  function toggle(id: string) {
    setChecked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section className="border-t border-[#E6E0F8] bg-white py-14 sm:py-16" id="checklist">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          number="10"
          icon={ClipboardCheck}
          title="Lista de chequeo QA del puesto"
          description="Marca cada punto verificado en tu estación de trabajo para llevar control de tu cumplimiento diario."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E6E0F8] bg-white p-5 shadow-card sm:p-7 lg:col-span-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEE9FF] text-[#603BE8]">
                  <SquareCheckBig className="size-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-bold tabular-nums text-[#29283B]">
                    {checked.length} de {total} casillas marcadas
                  </p>
                  <p className="text-sm text-[#77718B]">
                    {checked.length === total
                      ? "¡Puesto de trabajo verificado al 100%!"
                      : `Avance actual: ${percent}%`}
                  </p>
                </div>
              </div>
              {checked.length > 0 && (
                <button
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-xl border border-[#DDD5F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#77718B] transition-colors hover:bg-[#F7F6FC] hover:text-[#29283B] sm:self-auto"
                  type="button"
                  onClick={() => setChecked([])}
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Limpiar lista
                </button>
              )}
            </div>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#EEE9FF]">
              <div
                className="h-full rounded-full bg-[#603BE8] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>

            <ul className="mt-5 divide-y divide-[#E6E0F8]">
              {QA_ITEMS.map((item) => {
                const isChecked = checked.includes(item.id);
                return (
                  <li key={item.id}>
                    <label
                      className="flex min-h-[54px] cursor-pointer items-center gap-3.5 rounded-xl px-2 py-3 transition-colors select-none hover:bg-[#F7F6FC]"
                      htmlFor={item.id}
                    >
                      <span className="relative flex size-6 shrink-0 items-center justify-center">
                        <input
                          className="peer sr-only"
                          id={item.id}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggle(item.id)}
                        />
                        <span
                          className={`flex size-6 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#603BE8] ${
                            isChecked
                              ? "border-[#603BE8] bg-[#603BE8] text-white"
                              : "border-[#DDD5F5] bg-white text-transparent"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="size-4 stroke-[3]" />
                        </span>
                      </span>
                      <span
                        className={`text-sm leading-snug sm:text-base ${
                          isChecked ? "text-[#77718B] line-through" : "font-medium text-[#29283B]"
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E0F8] bg-[#F7F6FC] p-6 text-center shadow-card lg:col-span-4">
            <div>
              <p className="eyebrow text-[#603BE8]">Resumen QA</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#29283B]">
                Estado del puesto
              </h3>

              <div className="mt-6 flex justify-center">
                <RingGauge
                  value={ratio}
                  sizeClass="size-40"
                  stroke={8}
                  barColor={checked.length === total ? "#16A34A" : "#603BE8"}
                >
                  <span className="font-display text-3xl font-bold tabular-nums text-[#29283B]">
                    {percent}%
                  </span>
                  <span className="text-xs font-medium text-[#77718B]">Cumplimiento</span>
                </RingGauge>
              </div>

              <div className="mt-5">
                {checked.length === total ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-3.5 py-1.5 text-xs font-semibold text-[#15803D]">
                    <Award className="size-4" aria-hidden="true" />
                    Verificado al 100 %
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD5F5] bg-[#EEE9FF] px-3.5 py-1.5 text-xs font-semibold text-[#603BE8]">
                    {total - checked.length} puntos pendientes
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setChecked(QA_ITEMS.map((item) => item.id))}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#603BE8] px-4 text-sm font-semibold text-white shadow-card transition-colors hover:bg-[#4E2BD4]"
              >
                <Check className="size-4" aria-hidden="true" />
                Marcar todo
              </button>
              <button
                type="button"
                onClick={() => setChecked([])}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#DDD5F5] bg-white px-4 text-sm font-semibold text-[#29283B] transition-colors hover:bg-[#EEE9FF]"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Reiniciar chequeo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
