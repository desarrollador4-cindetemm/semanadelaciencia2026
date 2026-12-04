import { asset } from "../utils/asset";

export const navLinks = [
  { href: "#que-es", label: "¿Qué es?" },
  { href: "#agenda", label: "Cronograma" },
  { href: "#posters", label: "Agenda" },
  { href: "#aliados", label: "Aliados" },
];

// Cronograma general. `start`/`end` (YYYY-MM-DD) permiten marcar la etapa en curso.
export const scheduleStages = [
  {
    date: "28 – 30 sep",
    start: "2026-09-28",
    end: "2026-09-30",
    title: "Lanzamiento oficial",
    description: "Apertura de la landing page y de los formularios de inscripción.",
  },
  {
    date: "1 – 22 oct",
    start: "2026-10-01",
    end: "2026-10-22",
    title: "Convocatoria pública",
    description:
      "Convocatoria pública de proyectos y convocatoria para formación y competencia de robótica.",
  },
  {
    date: "16 – 23 oct",
    start: "2026-10-16",
    end: "2026-10-23",
    title: "Evaluación y selección",
    description:
      "Verificación de habilitantes, evaluación, preselección de hasta 25 proyectos y selección de 15 beneficiarios. Selección de ocho instituciones educativas y 32 estudiantes.",
  },
  {
    date: "26 oct – 6 nov",
    start: "2026-10-26",
    end: "2026-11-06",
    title: "Asistencia técnica de proyectos",
    description: "Asistencia técnica a los 15 proyectos seleccionados por el jurado.",
  },
  {
    date: "9 – 12 nov",
    start: "2026-11-09",
    end: "2026-11-12",
    title: "Asistencia técnica en robótica",
    description: "Proceso de formación en robótica con los 32 estudiantes.",
  },
  {
    date: "9 – 13 nov",
    start: "2026-11-09",
    end: "2026-11-13",
    title: "Semana CTI",
    description: "Desarrollo de la Semana de la Ciencia, Tecnología e Innovación 2026.",
  },
];

// Actividades destacadas dentro de la Semana CTI (9 al 13 de noviembre).
// `day` (YYYY-MM-DD) activa el indicador "En curso"; `hours` es opcional.
export const eventDays = [
  {
    date: "Lun 9 nov",
    day: "2026-11-09",
    title: "Pitch de proyectos Cindetemm",
    description: "Pitch de los 15 proyectos y definición de ganadores.",
  },
  {
    date: "Mar 10 nov",
    day: "2026-11-10",
    title: "Ruta tecnológica",
    description: "Visita a los centros de interés de la ciudad de Dosquebradas.",
    hours: "8:00 a. m. – 12:00 p. m.",
  },
  {
    date: "Mié 11 nov",
    day: "2026-11-11",
    title: "Feria de innovación, tecnología y emprendimientos",
    description: "Feria de los estudiantes de grado 11 del ITD en el auditorio Comfamiliar.",
    hours: "8:00 a. m. – 4:00 p. m.",
  },
  {
    date: "Jue 12 nov",
    day: "2026-11-12",
    title: "Panel de experiencias",
    description:
      "Panel de experiencias empresariales de ciencia aplicada e innovación: Dosquebradas Distrito Industrial.",
    hours: "8:00 a. m. – 12:00 p. m.",
  },
  {
    date: "Vie 13 nov",
    day: "2026-11-13",
    title: "Evento central",
    description: "25 muestras CTI, competencia de robótica y premiaciones.",
  },
];

// Pósters oficiales. `criteria` (requisitos habilitantes) y `matriz` (criterios de evaluación
// con su puntaje) son opcionales: si existen, se muestran como listas desplegables bajo el póster.
export const posterPieces = [
  {
    title: "Convocatoria para inscripción de proyectos (categoría jóvenes/estudiantes)",
    image: asset("/poster/convocatoria_jovenes.png"),
    width: 890,
    height: 788,
    link: "https://forms.gle/99cXxj1LzSWV14K9A",
    criteria: [
      "Tener entre 14 y 18 años cumplidos al momento de la inscripción (documento de identificación).",
      "Presentar certificado del colegio o entidad (certificado de estudio).",
      "Postular individual o en equipo, designando un representante principal.",
      "Autorización del acudiente o representante legal (formato).",
      "Iniciativa en una de las 4 líneas de la categoría.",
      "Relación con al menos uno de los 4 sectores estratégicos priorizados.",
      "Identificar el problema, necesidad, oportunidad o reto que aborda.",
      "Declarar originalidad o contar con autorización de uso de terceros (formato).",
      "Aceptar tratamiento de datos, uso de imagen y publicación de resultados (formato de tratamiento de datos).",
      "Comprometerse a participar en evaluación, asistencia técnica, pitch y evento.",
    ],
    matriz: [
      { criterion: "Coherencia", description: "Relación lógica entre problema identificado y solución planteada.", points: 15 },
      { criterion: "Innovación aplicada", description: "Novedad, diferenciación, creatividad o apropiación de ciencia, tecnología, diseño o conocimiento.", points: 20 },
      { criterion: "Fortalecimiento", description: "Margen claro de mejora mediante acompañamiento técnico.", points: 15 },
      { criterion: "Pertinencia sectorial", description: "Aporte a metalmecánica, sistema moda, agroindustria o turismo desde enfoque técnico, social, digital o productivo.", points: 15 },
      { criterion: "Factibilidad", description: "Puede avanzar en diseño, prototipo, validación, análisis, modelo o presentación.", points: 10 },
      { criterion: "Sostenibilidad", description: "Beneficios ambientales, sociales, comunitarios, inclusivos o de sostenibilidad territorial.", points: 15 },
      { criterion: "Calidad argumentativa", description: "Propuesta estructurada, comprensible y evaluable en su alcance.", points: 10 },
    ],
  },
  {
    title: "Convocatoria para inscripción de proyectos (empresarial)",
    image: asset("/poster/convocatoria_empresarial.png"),
    width: 890,
    height: 788,
    link: "https://forms.gle/99cXxj1LzSWV14K9A",
    criteria: [
      "Ser emprendedor, unidad productiva, microempresa o pequeña empresa.",
      "Acreditar domicilio, operación o vínculo empresarial con Dosquebradas.",
      "Iniciativa en una de las 2 líneas de la categoría.",
      "Relación con al menos uno de los 4 sectores estratégicos priorizados.",
      "Propuesta orientada al mejoramiento productivo, comercial o tecnológico.",
      "Designar una persona responsable para todas las etapas del proceso.",
      "Declarar originalidad o contar con autorización de uso de terceros.",
      "Aceptar tratamiento de datos, uso de imagen y publicación de resultados.",
      "No estar incurso en conflicto de interés no declarado, siendo empleado o contratista de la Alcaldía o de la Cámara de Comercio, o en la ejecución del proyecto.",
      "Comprometerse a suministrar información veraz, completa y verificable.",
    ],
    matriz: [
      { criterion: "Coherencia", description: "Respuesta directa a una necesidad del negocio, mercado, proceso o sector.", points: 15 },
      { criterion: "Innovación aplicada", description: "Mejora productos, servicios, procesos, canales, tecnologías, modelo de negocio o experiencia de cliente.", points: 20 },
      { criterion: "Fortalecimiento", description: "Potencial para estructurar, validar, mejorar o proyectar la iniciativa.", points: 15 },
      { criterion: "Pertinencia sectorial", description: "Aplicación clara en metalmecánica, sistema moda, agroindustria o turismo.", points: 15 },
      { criterion: "Factibilidad", description: "Condiciones razonables para implementarse, validarse o avanzar hacia puesta en marcha.", points: 10 },
      { criterion: "Sostenibilidad", description: "Criterios ambientales, responsabilidad social, inclusión, economía circular o turismo responsable.", points: 15 },
      { criterion: "Calidad argumentativa", description: "Postulación clara, consistente, verificable y técnicamente comprensible.", points: 10 },
    ],
  },
  {
    title: "Concurso de robótica",
    image: asset("/poster/concurso_robotica.png"),
    width: 890,
    height: 788,
    link: "https://forms.gle/vP5yFiJhZxV4KxvJ8",
  },
  {
    title: "Inscripción a la visita guiada de la ruta de innovación",
    image: asset("/poster/ruta_innovacion.png"),
    width: 890,
    height: 788,
    link: "https://docs.google.com/forms/d/e/1FAIpQLSe2iSAzeEZ0SkrEx0W0aiQkgjxcA72qW4KPbs9xv9O2EJF_xQ/viewform?usp=dialog",
  },
  {
    title: "Inscripción panel de expertos",
    image: asset("/poster/panel_expertos.jpeg"),
    width: 890,
    height: 788,
    link: "https://docs.google.com/forms/d/e/1FAIpQLSceX67C7-c52q4huT9SgTQ9CbJdbIzMfJVHaSoskyo-czMrtw/viewform?usp=publish-editor",
  },
];

export const organizers = [
  { name: "Alcaldía de Dosquebradas", logo: asset("/partners/municipio-dosquebradas.png"), style: { padding: "25px" } },
  { name: "Cámara de Comercio de Dosquebradas", logo: asset("/partners/camara-comercio-dosq.png") },
  { name: "CINDETEMM", logo: asset("/partners/cindetemm.png"), style: { width: "250px" } },
];

export const allies = [
  { name: "SENA", logo: asset("/partners/sena.webp"), style: { padding: "20px" } },
  { name: "UNAD", logo: asset("/partners/unad.png") },
  { name: "Tecnoacademia", logo: asset("/partners/tecnoacademia.png"), style: { width: "230px" } },
  { name: "ITD", logo: asset("/partners/itd.png"), style: { width: "150px" } },
  { name: "FUndación Frisby", logo: asset("/partners/fundacion_frisby.png"), style: { width: "150px" } },
];
