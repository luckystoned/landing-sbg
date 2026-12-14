// Fuente: planilla “PROGRAMA SBG ARTES EN NUMEROS” (Bandadas, diciembre 2026).
// Se muestran las etapas, la inversión, los premios, el jurado y los objetivos tal como figuran allí.
// El detalle de cada etapa sale del documento “Alcance de los servicios” de Bandadas (desglose de tareas),
// adaptado a SBG, y de los comentarios que el equipo dejó en cada ítem de la planilla.
// No se publica el total de inversión ni la fila “No incluye” (queda para el contrato).
// Los datos de GES salen del reporte interno de Bandadas (corte 20/10/2026); ver docs/ges-results.md.

export interface ProgramTask { label: string; start: number; span: number; color: string; detail?: ProgramTaskDetail[] }
export interface ProgramTaskDetail { title?: string; items: string[] }
export interface ProgramPayment { label?: string; amount: string }

export const programMonths = ['Mes 0', 'Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5'];

export const sbgPrograma = {
  hero: {
    badge: 'Programa · Propuesta',
    title: ['Programa SBG', 'a las Artes'],
    statement: 'Tres escenarios. Un mismo programa.',
    description: 'El programa empieza en el showroom de Guatemala con el primer premio, sigue en Nordelta y se proyecta al mundo. Acá están sus etapas, su inversión y sus objetivos.',
    stages: [
      { year: '2027', name: 'Guatemala', detail: 'El primer premio · Mes 0 a Mes 5' },
      { year: '2027', name: 'Nordelta', detail: 'Colección y landmark' },
      { year: '2028', name: 'El mundo', detail: 'Proyección internacional' },
    ],
    stats: [
      { value: '6', label: 'Meses de trabajo' },
      { value: 'USD 11K', label: 'En premios' },
      { value: '5', label: 'Jurados' },
    ],
  },
  gantt: {
    label: 'Cronograma',
    stage: 'Etapa Guatemala',
    heading: 'Seis meses, etapa por etapa.',
    intro: 'Del kick off a la exhibición. Cada barra marca los meses en los que se trabaja esa etapa. Tocá una etapa para ver qué incluye.',
    tasks: [
      { label: 'Kick off', start: 0, span: 1, color: '#f26827' },
      { label: 'Diseño estratégico de la convocatoria', start: 1, span: 1, color: '#3fc8cf', detail: [{"items": ["Diseño final del programa y estructura de la convocatoria.", "Elaboración integral de bases y condiciones, coordinada con el equipo legal y con validación técnica de los criterios por parte del jurado.", "Definición de requisitos, criterios de elegibilidad y criterios de evaluación.", "Estructuración de etapas, plazos, roles y responsabilidades.", "Documentos operativos para postulantes, jurado y equipo interno.", "Preguntas frecuentes y materiales de orientación para facilitar la postulación."]}] },
      { label: 'Estrategia de comunicación', start: 1, span: 2, color: '#d5a6bd', detail: [{"items": ["Desarrollo de la narrativa institucional del premio.", "Presencia web o landing de la convocatoria.", "Calendario editorial de comunicación.", "Kit de comunicación para aliados institucionales.", "Piezas y lineamientos para difusión en canales digitales.", "Gacetilla de prensa y materiales de comunicación pública.", "Mailing institucional.", "Comunicación dirigida a universidades, facultades, galerías, estudios, colectivos, fundaciones, instituciones culturales y espacios afines.", "Mapeo de medios, aliados y actores estratégicos.", "Seguimiento de publicaciones y acciones de difusión.", "Materiales de comunicación para lanzamiento, finalistas, ganador y cierre del programa."]}] },
      { label: 'Implementación operativa y plataforma', start: 2, span: 1, color: '#6fd66b', detail: [{"items": ["Onboarding al proyecto con Bandadas.", "Configuración de la convocatoria en la plataforma.", "Desarrollo del formulario de postulación.", "Configuración de etapas, permisos, flujos de revisión y comunicaciones automáticas.", "Recepción, registro y organización de postulaciones.", "Validación administrativa y seguimiento de la documentación.", "Acompañamiento técnico a postulantes para la carga de proyectos.", "Mesa de ayuda y soporte durante la convocatoria.", "Supervisión general del proceso operativo.", "Registro de incidencias, consultas frecuentes y oportunidades de mejora."]}] },
      { label: 'Jurado (armado)', start: 1, span: 2, color: '#a2c4c9', detail: [{"items": ["Propuesta y articulación con especialistas.", "Coordinación de disponibilidad y participación del jurado.", "Preparación de información, criterios y materiales de evaluación.", "Onboarding del jurado a la plataforma y al proceso.", "Coordinación de instancias de revisión, deliberación y selección.", "Seguimiento del proceso de evaluación.", "Sistematización de resultados."]}] },
      { label: 'Campaña de posicionamiento', start: 2, span: 4, color: '#e6b8af' },
      { label: 'Ejecución y seguimiento', start: 2, span: 1, color: '#fff2cc', detail: [{"title": "Acompañamiento a postulantes", "items": ["Encuentro grupal de orientación.", "Hasta dos sesiones de preguntas y respuestas durante la convocatoria.", "Guía de postulación y recomendaciones para presentar proyectos.", "Materiales explicativos sobre carga de documentación, imágenes y antecedentes.", "Acompañamiento técnico para el uso de la plataforma.", "Mesa de ayuda extendida durante la recepción.", "Sistematización de preguntas frecuentes y consultas recurrentes."]}, {"title": "Gestión de postulaciones", "items": ["Recepción de postulaciones en la plataforma.", "Registro y clasificación de presentaciones.", "Validación de elegibilidad.", "Revisión administrativa de la documentación.", "Seguimiento de postulaciones incompletas o con observaciones.", "Consolidación de la información para la evaluación.", "Reportes internos de avance durante la convocatoria.", "Archivo digital de las postulaciones recibidas."]}] },
      { label: 'Proceso de evaluación y selección', start: 3, span: 1, color: '#ef4b43', detail: [{"items": ["Organización de instancias de análisis y deliberación.", "Consolidación de evaluaciones y resultados.", "Selección de finalistas.", "Coordinación de la ampliación de propuestas, si corresponde.", "Preparación de contenidos para difundir a los finalistas.", "Organización de la información para la exhibición o presentación pública.", "Publicación de resultados parciales o finales, según la estrategia acordada."]}] },
      { label: 'Exhibición, premiación y cierre', start: 4, span: 2, color: '#cc4125', detail: [{"items": ["Coordinación general de la exhibición de los proyectos finalistas.", "Organización de contenidos para la presentación pública.", "Coordinación del anuncio del ganador.", "Acompañamiento en la instancia de premiación.", "Posible conversatorio con jurado, finalistas o representantes institucionales.", "Material de prensa posterior.", "Publicación de resultados.", "Registro y sistematización de la instancia de cierre."]}] },
      { label: 'Cierre de la convocatoria', start: 4, span: 1, color: '#5b8def', detail: [{"title": "Informe de impacto cultural y operativo", "items": ["Métricas de participación y desempeño.", "Cantidad de postulaciones y perfil de postulantes.", "Procedencia geográfica.", "Categorías o líneas más activas.", "Canales de conversión y difusión.", "Preguntas frecuentes, problemas detectados e incidencias.", "Tiempos por etapa.", "Síntesis del proceso de evaluación.", "Aprendizajes y recomendaciones para próximas ediciones.", "Impacto comunicacional."]}, {"title": "Archivo digital", "items": ["Archivo de finalistas y ganador.", "Material público de impacto y caso de estudio de la edición.", "Posible micrositio de resultados: ganador, finalistas destacados, galería de proyectos y registro de la edición."]}] },
      { label: 'Programa de visibilidad para finalistas y ganador', start: 5, span: 1, color: '#45b36b', detail: [{"items": ["Desarrollo de materiales públicos de comunicación.", "Difusión de los proyectos seleccionados.", "Presentación de finalistas y publicación de resultados.", "Fortalecimiento del posicionamiento institucional del premio."]}] },
    ] satisfies ProgramTask[],
    milestone: { label: 'Exhibición', month: 5 },
    investmentLabel: 'Inversión',
    payments: [
      { label: 'Adelanto', amount: '12K' },
      { amount: '8K' }, { amount: '8K' }, { amount: '8K' }, { amount: '8K' }, { amount: '5K' },
    ] satisfies ProgramPayment[],
  },
  objectives: {
    label: 'Objetivos',
    heading: 'Un objetivo por escenario.',
    intro: 'Cada etapa del programa tiene su propia meta. Juntas llevan a SBG del showroom al mapa cultural internacional.',
    groups: [
      { index: '01', year: '2027', name: 'Guatemala', scope: 'Este premio', items: ['Posicionamiento en un nuevo segmento: arte, con diseño y arquitectura.', 'Propuesta disruptiva.', 'Cross selling con público ABC cultural.'] },
      { index: '02', year: '2027', name: 'Nordelta', scope: 'El nuevo showroom', items: ['Creación de la colección.', 'Landmark en Nordelta.'] },
      { index: '03', year: '2028', name: 'El mundo', scope: 'Proyección', items: ['Posicionamiento como referente cultural internacional.'] },
    ],
  },
  references: {
    label: 'Premios de referencia',
    heading: 'Lo que ya se hace, acá y afuera.',
    intro: 'Premios y obras que muestran hacia dónde va el programa: de un espacio propio a una pieza que identifica a un lugar.',
    localLabel: 'Buenos Aires',
    abroadLabel: 'El mundo',
  },
  awards: {
    label: 'El premio',
    heading: 'Premios y jurado.',
    intro: 'La primera edición reparte dos premios adquisición y dos menciones. Un jurado de cinco miembros selecciona las obras.',
    prizesLabel: 'Premios',
    prizes: [
      { name: 'Primer premio adquisición', amount: 'USD 5K' },
      { name: 'Segundo premio adquisición', amount: 'USD 4K' },
      { name: 'Dos menciones, no adquisición', amount: 'USD 1K', note: 'cada una' },
    ],
    prizesTotal: { label: 'Total en premios', amount: 'USD 11K' },
    juryLabel: 'Jurado',
    jury: [
      'Chiara y Luna, en representación de SBG',
      'Curador institucional',
      'Artista reconocido',
      'Diseñador o arquitecto reconocido',
      'Representante de Italia',
    ],
    juryFee: { label: 'Honorarios', amount: 'USD 2K', note: 'mínimo por jurado' },
  },
  platform: {
    label: 'La plataforma',
    heading: 'Un sistema que deja datos.',
    intro: 'Toda la convocatoria corre sobre la plataforma de Bandadas. Ordena el proceso y registra cada paso, así que al cierre queda información para decidir la edición siguiente.',
    doesLabel: 'Qué resuelve',
    does: [
      'Configuración de la convocatoria, sus etapas y permisos.',
      'Formulario de postulación a medida.',
      'Comunicaciones automáticas a postulantes.',
      'Recepción y seguimiento de cada postulación.',
      'Evaluación del jurado dentro de la plataforma.',
      'Soporte técnico durante todo el proceso.',
    ],
    dataLabel: 'Qué datos se obtienen',
    data: [
      'Métricas de participación.',
      'Perfil de los postulantes.',
      'Procedencia geográfica.',
      'Canales de conversión.',
      'Consultas frecuentes e incidencias.',
      'Tiempos por etapa.',
      'Impacto comunicacional.',
    ],
    viewsLabel: 'Así se ve',
    teamLabel: 'Equipo de trabajo',
    teamIntro: 'Un equipo interdisciplinario ejecuta el premio de punta a punta.',
    team: ['Dirección de proyecto', 'Gestión y coordinación operativa', 'Soporte técnico y plataforma', 'Diseño gráfico', 'Comunicación y difusión', 'Análisis de datos', 'Coordinación de jurados y evaluación', 'Asesoramiento legal', 'Administración'],
    exampleLabel: 'Ejemplo real · Premio GES 2026',
    example: [
      { value: '106', label: 'Postulaciones', detail: 'Cada una registrada como expediente.' },
      { value: '82,1%', label: 'Cuentas nuevas', detail: '87 de 106 postulaciones llegaron desde cuentas creadas tras la apertura.' },
      { value: '13', label: 'Jurisdicciones', detail: 'Provincias argentinas desde las que se postuló.' },
      { value: '45,3%', label: 'En las últimas 72 horas', detail: '48 de 106 envíos se concentraron al cierre.' },
    ],
    potential: 'Con esos datos, cada edición se planifica sobre la anterior: dónde reforzar la difusión, cuándo sumar soporte y qué pedir en la postulación.',
    source: 'Datos de GES: reporte interno de Bandadas, corte al 20 de octubre de 2026. No proyectan resultados para SBG.',
  },
  ges: {
    label: 'Premio GES 2026',
    heading: 'Propuestas a la altura de un jurado.',
    intro: 'En el Premio GES a las Artes 2026 cada postulación llegó como un expediente completo. Esa exigencia es la que proponemos para SBG.',
    filesLabel: 'Qué presentó cada propuesta',
    files: [
      { value: '106 de 106', text: 'Tres imágenes principales, memoria, presupuesto y cronograma.' },
      { value: '81 de 106', text: 'Sumaron planos.' },
      { value: '57 de 106', text: 'Sumaron instructivos e imágenes adicionales.' },
      { value: '1.778', text: 'Recursos documentales registrados, como mínimo.' },
    ],
    selectionLabel: 'De 106 propuestas a 4 finalistas',
    selection: [
      'Cinco jurados evaluaron cada expediente con tres criterios.',
      'Se registraron 1.590 puntuaciones: el 100% de las esperadas.',
      'Los cuatro finalistas ampliaron su propuesta antes de la decisión final.',
    ],
    captions: ['Formulario de postulación de GES: obra principal y antecedentes.', 'Landing publicada de la convocatoria.'],
  },
  closing: {
    territory: 'SBG + ARTE', answer: 'Un programa para empezar en Guatemala y llegar al mundo.',
    prize: 'Programa SBG a las Artes', descriptor: 'Propuesta de Bandadas',
    signature: 'SBG × BANDADAS', invitation: 'Definámoslo juntos.',
  },
};
