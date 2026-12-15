// Fuente: planilla “PROGRAMA SBG ARTES EN NUMEROS” (Bandadas, diciembre 2026).
// Se muestran las etapas, la inversión, los premios, el jurado y los objetivos tal como figuran allí.
// El detalle de cada etapa sale del desglose de tareas de Bandadas (programa Las Naves, pp. 52 a 64; documento “Alcance de los servicios”),
// adaptado a SBG, y de los comentarios que el equipo dejó en cada ítem de la planilla.
// No se publica el total de inversión, el total en premios, el valor de las menciones ni la fila “No incluye” (queda para el contrato).
// Los datos de GES salen del reporte interno de Bandadas (corte 20/10/2026); ver docs/ges-results.md.

export interface ProgramTask { label: string; start: number; span: number; color: string; detail?: ProgramTaskDetail[] }
export interface ProgramTaskDetail { title?: string; intro?: string; items: string[]; note?: string }
export interface ProgramPayment { label?: string; amount: string }

export const programMonths = ['Mes 0', 'Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5'];

export const sbgPrograma = {
  hero: {
    badge: 'Programa · Propuesta',
    title: ['Programa SBG', 'a las Artes'],
    statement: 'Tres escenarios. Un mismo programa.',
    description: 'El programa empieza en el showroom de Guatemala con la primera exhibición, sigue en Nordelta y se proyecta al mundo. Acá están sus etapas, su inversión y sus objetivos.',
    stages: [
      { year: '2027', name: 'Guatemala', detail: 'La primera exhibición · Mes 0 a Mes 5' },
      { year: '2027', name: 'Nordelta', detail: 'Colección y landmark' },
      { year: '2028', name: 'El mundo', detail: 'Proyección internacional' },
    ],
  },
  gantt: {
    label: 'Cronograma',
    stage: 'Etapa Guatemala',
    heading: 'Seis meses, etapa por etapa.',
    intro: 'Del kick off a la exhibición. Cada barra marca los meses en los que se trabaja esa etapa. Tocá una etapa para ver su alcance completo, punto por punto.',
    tasks: [
      {"label": "Kick off", "start": 0, "span": 1, "color": "#f26827"},
      {"label": "Diseño estratégico de la convocatoria", "start": 1, "span": 1, "color": "#3fc8cf", "detail": [{"intro": "Se desarrolla la arquitectura general del premio y se define junto a SBG el encuadre conceptual, operativo e institucional de la iniciativa.", "items": ["Diseño final del programa y estructura de la convocatoria.", "Elaboración integral de bases y condiciones, coordinando la redacción con el equipo legal para asegurar el marco normativo y la validación técnica de los criterios con el jurado.", "Definición de requisitos, criterios de elegibilidad y criterios de evaluación.", "Estructuración de etapas, plazos, roles y responsabilidades.", "Desarrollo de documentos operativos para postulantes, jurado y equipo interno.", "Elaboración de preguntas frecuentes y materiales de orientación para facilitar la postulación."]}]},
      {"label": "Estrategia de comunicación", "start": 1, "span": 2, "color": "#d5a6bd", "detail": [{"intro": "Se acompaña el diseño y la ejecución de una estrategia de comunicación orientada a posicionar el premio de SBG como una iniciativa cultural relevante.", "items": ["Desarrollo de la narrativa institucional del premio.", "Armado de la presencia web o landing de la convocatoria.", "Calendario editorial de comunicación.", "Kit de comunicación para aliados institucionales.", "Piezas y lineamientos para difusión en canales digitales.", "Gacetilla de prensa y materiales de comunicación pública.", "Mailing institucional.", "Comunicación dirigida a universidades, facultades, galerías, estudios, colectivos, fundaciones, instituciones culturales y espacios afines.", "Mapeo de medios, aliados y actores estratégicos.", "Seguimiento de publicaciones y acciones de difusión.", "Materiales de comunicación para lanzamiento, finalistas, ganador y cierre del programa."], "note": "La gestión de comunicación está incluida dentro del alcance estratégico y operativo. La inversión en pauta publicitaria, prensa especializada externa o producción audiovisual avanzada podrá presupuestarse por separado si se requiere."}]},
      {"label": "Implementación operativa y plataforma", "start": 2, "span": 1, "color": "#6fd66b", "detail": [{"intro": "Bandadas implementa el sistema de gestión de la convocatoria con su software, para asegurar una experiencia ordenada, trazable y profesional para SBG, los postulantes y el jurado.", "items": ["Onboarding al proyecto con Bandadas.", "Configuración de la convocatoria en la plataforma.", "Desarrollo del formulario de postulación.", "Configuración de etapas, permisos, flujos de revisión y comunicaciones automáticas.", "Recepción, registro y organización de postulaciones.", "Validación administrativa y seguimiento de la documentación.", "Acompañamiento técnico a postulantes para la carga de proyectos.", "Mesa de ayuda y soporte durante el período de convocatoria.", "Supervisión general del proceso operativo.", "Registro de incidencias, consultas frecuentes y oportunidades de mejora."]}]},
      {"label": "Jurado (armado)", "start": 1, "span": 2, "color": "#a2c4c9", "detail": [{"intro": "Se acompaña la conformación y coordinación del jurado, facilitando las condiciones necesarias para un proceso de evaluación claro, ordenado y profesional.", "items": ["Propuesta y articulación con especialistas.", "Coordinación de disponibilidad y participación del jurado.", "Preparación de información, criterios y materiales de evaluación.", "Onboarding del jurado a la plataforma y al proceso.", "Coordinación de instancias de revisión, deliberación y selección.", "Seguimiento del proceso de evaluación.", "Sistematización de resultados."]}]},
      {"label": "Campaña de posicionamiento", "start": 2, "span": 4, "color": "#e6b8af"},
      {"label": "Ejecución y seguimiento", "start": 2, "span": 1, "color": "#fff2cc", "detail": [{"title": "Acompañamiento a postulantes", "intro": "Para mejorar la calidad de las presentaciones y facilitar la participación, se desarrollan instancias de acompañamiento durante el período de convocatoria.", "items": ["Encuentro grupal de orientación para postulantes.", "Hasta dos sesiones de preguntas y respuestas durante la convocatoria.", "Guía de postulación y recomendaciones para la presentación de proyectos.", "Materiales explicativos sobre carga de documentación, imágenes y antecedentes.", "Acompañamiento técnico para el uso de la plataforma.", "Mesa de ayuda extendida durante el período de recepción.", "Sistematización de preguntas frecuentes y consultas recurrentes."], "note": "No se trata solo de abrir una convocatoria: se cuida la experiencia de participación y se eleva la calidad de las propuestas recibidas."}, {"title": "Gestión de postulaciones", "intro": "Se gestiona la recepción, el seguimiento y la validación de postulaciones, asegurando trazabilidad, orden documental y disponibilidad de información para las etapas siguientes.", "items": ["Recepción de postulaciones en la plataforma.", "Registro y clasificación de presentaciones.", "Validación de elegibilidad.", "Revisión administrativa de la documentación.", "Seguimiento de postulaciones incompletas o con observaciones.", "Consolidación de información para la evaluación.", "Reportes internos de avance durante el período de convocatoria.", "Archivo digital de postulaciones recibidas."]}]},
      {"label": "Proceso de evaluación y selección", "start": 3, "span": 1, "color": "#ef4b43", "detail": [{"intro": "Se coordina el proceso de evaluación y selección, incluida la definición de finalistas y la preparación de una instancia de visibilidad pública para los proyectos seleccionados.", "items": ["Organización de instancias de análisis y deliberación.", "Consolidación de evaluaciones y resultados.", "Selección de finalistas.", "Coordinación de ampliación de propuestas, en caso de corresponder.", "Preparación de contenidos para difusión de finalistas.", "Programa de visibilidad para finalistas y ganador.", "Organización de información para exhibición o presentación pública.", "Publicación de resultados parciales o finales, según la estrategia acordada."]}]},
      {"label": "Exhibición, premiación y cierre", "start": 4, "span": 2, "color": "#cc4125", "detail": [{"intro": "Se coordina junto a SBG la instancia pública de cierre del programa, orientada a visibilizar los proyectos finalistas, comunicar el proyecto ganador y fortalecer el posicionamiento institucional del premio, con el showroom como plataforma de visibilidad.", "items": ["Coordinación general de la instancia de exhibición de proyectos finalistas.", "Organización de contenidos para la presentación pública.", "Coordinación del anuncio del ganador.", "Acompañamiento en la instancia de premiación.", "Conversatorio con jurado, finalistas o representantes institucionales.", "Material de prensa posterior.", "Publicación de resultados.", "Registro y sistematización de la instancia de cierre."]}]},
      {"label": "Cierre de la convocatoria", "start": 4, "span": 1, "color": "#5b8def", "detail": [{"title": "Informe final", "intro": "Como cierre del proceso se entrega una documentación integral que permite medir resultados, capitalizar aprendizajes y dejar instalado un activo cultural y operativo para futuras ediciones.", "items": ["Informe de impacto cultural y operativo del programa.", "Métricas de participación y desempeño.", "Cantidad de postulaciones.", "Perfil de postulantes.", "Procedencia geográfica.", "Categorías o líneas más activas.", "Canales de conversión y difusión.", "Preguntas frecuentes recibidas, problemas detectados e incidencias.", "Tiempos por etapa.", "Síntesis del proceso de evaluación.", "Aprendizajes y recomendaciones para próximas ediciones.", "Impacto comunicacional."]}, {"title": "Archivo digital", "items": ["Archivo de finalistas y ganador.", "Material público de impacto.", "Caso de estudio final del premio."], "note": "Adicionalmente podrá desarrollarse un archivo digital o micrositio de resultados, orientado a dejar una memoria pública del premio: página del ganador, finalistas destacados, texto institucional, galería de proyectos, métricas públicas, registro de la edición y materiales descargables."}]},
      {"label": "Programa de visibilidad para finalistas y ganador", "start": 5, "span": 1, "color": "#45b36b", "detail": [{"items": ["Desarrollo de materiales públicos de comunicación.", "Difusión de los proyectos seleccionados.", "Presentación de finalistas y publicación de resultados.", "Fortalecimiento del posicionamiento institucional del premio."]}]},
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
      { index: '01', year: '2027', name: 'Guatemala', scope: 'La primera exhibición', items: ['Posicionamiento en un nuevo segmento: arte, con diseño y arquitectura.', 'Propuesta disruptiva.', 'Cross selling con público ABC cultural.', 'Foco en la materialidad como concepto y continuidad de exhibiciones futuras: una por exhibición.', 'La convocatoria como alcance de la estrategia de comunicación y posicionamiento.', 'Refuerzo del vínculo con Italia.'] },
      { index: '02', year: '2027', name: 'Nordelta', scope: 'El nuevo showroom', items: ['Creación de la colección.', 'Landmark en Nordelta.', 'Posible convocatoria de sitio específico: una propuesta que intervenga el espacio público y oficie de faro y señalamiento. Es la llegada a Nordelta a través de SBG, con SBG como nuevo referente.'] },
      { index: '03', year: '2028', name: 'El mundo', scope: 'Proyección', items: ['Posicionamiento como referente cultural internacional.'] },
    ],
  },
  communication: {
    label: 'La comunicación',
    heading: 'Cinco meses de comunicación.',
    intro: 'La comunicación funciona como posicionamiento diferencial de marca. La desarrollaremos en conjunto con SBG.',
    milestonesLabel: 'Hitos comunicacionales, posibles eventos y encuentros',
    milestones: [
      { name: 'Lanzamiento de la convocatoria' },
      { name: 'Anuncio de jurado', note: 'Con una entrevista a cada integrante.' },
      { name: 'Anuncio de seleccionados' },
      { name: 'Opening' },
      { name: 'Anuncio de premios' },
      { name: 'Cierre de muestra' },
    ] as { name: string; note?: string }[],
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
      { name: 'Primer premio adquisición', amount: 'USD 8K' },
      { name: 'Segundo premio adquisición', amount: 'USD 7K' },
      { name: 'Dos menciones, no adquisición' },
    ] as { name: string; amount?: string }[],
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
  finalists: {
    label: 'Finalistas GES 2026',
    heading: 'Las cuatro obras finalistas.',
    intro: 'De más de cien postulaciones, el jurado eligió cuatro propuestas de sitio específico para el hall central del Palacio Molina.',
    tag: 'Finalista Premio GES a las Artes 2026',
    items: [
      { slug: 'woodgate', work: 'Las Pampas, ARC', artist: 'Agustina Woodgate', handle: '@lawoodgate',
        concept: 'Las Pampas es un paisaje textil e infraestructura móvil de 25 × 3 metros concebida especialmente para el hall central del Palacio Molina. Suspendida bajo el lucernario y entre las columnas sin tocar el suelo ni los muros históricos, la pieza está realizada con pieles de peluches descartados y reorganizados colectivamente. La obra reflexiona sobre los sistemas de producción, el descarte y la memoria urbana, transformando restos industriales en un horizonte que organiza la circulación y dialoga con la escala del edificio.',
        alts: ['Render de Las Pampas, ARC: una franja textil de colores suspendida entre las columnas del hall', 'Render de Las Pampas, ARC vista en perspectiva bajo el lucernario'] },
      { slug: 'pomar', work: 'Fachada horizontal', artist: 'Jorge Pomar', handle: '@jorge.pomar',
        concept: 'Fachada horizontal es una intervención de sitio específico que traslada al interior del Palacio Molina los elementos característicos de su fachada histórica: sus puertas, ventanas y la leyenda Sociedad Anónima Fábrica de Alpargatas. Reproducidas en acero inoxidable pulido a escala 1:1, estas superficies reflectantes funcionan como portales que activan poéticamente la memoria industrial del edificio, multiplicando la luz y ampliando el espacio. Al reflejar la arquitectura y a quienes hoy la habitan, la obra enlaza pasado y presente, convirtiendo el reflejo en una forma de hacer visible la continuidad entre la memoria, la identidad del barrio y sus usos actuales.',
        alts: ['Render de Fachada horizontal: la fachada histórica reproducida en el cielorraso del hall, vista desde abajo', 'Render de Fachada horizontal desde el hall, con una persona a escala'] },
      { slug: 'canvas', work: 'Losa radiante', artist: 'Nacha Canvas', handle: '@nachacanvas',
        concept: 'Losa radiante es una intervención permanente en el hall del Palacio Molina realizada mediante la técnica de terrazo granítico hecho in situ con áridos de mármol nacional. El diseño traslada a escala arquitectónica la lógica del dibujo mediante flejes metálicos que delimitan áreas de color y dibujan curvas que se expanden. En diálogo con la identidad industrial de la ex fábrica Alpargatas y la estética de las antiguas galerías comerciales porteñas, la obra convierte el espacio de tránsito en un portal temporal que recupera el brillo, el color y la confianza en la materia como gestos que transforman la experiencia cotidiana.',
        alts: ['Diseño de Losa radiante: formas blancas, grises y bordó sobre un piso de terrazo granítico', 'Planta del hall con la ubicación de Losa radiante en el piso'] },
      { slug: 'minkiewicz', work: 'Edén', artist: 'Alexis Minkiewicz', handle: '@alexisminkiewicz',
        concept: 'Edén integra aspectos centrales del Palacio Molina y de Barracas —la arquitectura, la naturaleza y el trabajo— a través de alegorías que juegan entre lo fantástico, lo histórico y el universo queer. Tomando como soporte una de las columnas del hall de entrada, la obra entrelaza la estructura de un árbol gomero con engranajes industriales, la cuenca del Riachuelo y figuras que rinden homenaje a la memoria obrera del barrio. Al retomar el estilo de los grandes realizadores locales de principios del siglo XX, la propuesta propone una relectura contemporánea e inclusiva que rinde tributo al pasado mientras amplía el tejido social del presente.',
        alts: ['Detalle de la maqueta de Edén, modelada en arcilla gris, con figuras en relieve', 'Tres vistas de la maqueta de Edén: una columna con forma de árbol gomero'] },
    ],
    juryLabel: 'Jurado seleccionador',
    jury: ['Guad Creche', 'Carlos Herrera', 'Florencia Malbrán', 'Federico Curutchet', 'Guido Barenboim'],
    source: 'Textos e imágenes: presentación de finalistas del Premio GES a las Artes 2026. Renders, diseños y maquetas de cada artista.',
  },
  closing: {
    territory: 'SBG + ARTE', answer: 'Un programa para empezar en Guatemala y llegar al mundo.',
    prize: 'Programa SBG a las Artes', descriptor: 'Propuesta de Bandadas',
    signature: 'SBG × BANDADAS', invitation: 'Definámoslo juntos.',
  },
};
