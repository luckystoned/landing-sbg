import { contentStatuses, type StatusedContent, type OpportunityContent, type PrizeConcept, type SiteSpecificContent, type JourneyPhase, type HiddenSystemContent, type BandadasValueContent, type ClosingContent, type GesCaseContent } from '@/schemas/proposal';

export interface EditorialContent {
  label: string;
  heading: string;
  intro: string;
  items: Array<{ title: string; description: string }>;
  closing: string;
}

// Source: supplied SBG research draft. All program scope remains a proposal.
export const sbgProposal = {
  hero: {
    status: contentStatuses.proposed,
    data: {
      signature: 'SBG × BANDADAS',
      meta: 'Presentación privada · Propuesta 2027',
      title: ['Premio SBG', 'a las Artes', '2027'],
      statement: 'Una nueva forma de vincular SBG con el arte.',
      description: 'Proponemos un premio que conecte arte, arquitectura y diseño. Aproximadamente seis meses de comunicación y una obra concebida para el showroom de SBG.',
      cta: 'Conocer la propuesta',
      visualLabel: 'Espacio · Material · Objeto',
      visualCaption: 'Estudio espacial conceptual · no representa el showroom ni una obra seleccionada.',
      outcomes: ['Una iniciativa cultural', 'Nuevas conversaciones', 'Una obra para el showroom'],
    },
  },
  territory: {
    status: contentStatuses.confirmed,
    data: {
      label: 'El punto de partida',
      heading: 'SBG ya trabaja con espacios, materiales y diseño.',
      intro: 'Pisos, revestimientos, sanitarios y griferías forman parte del universo de SBG. Su showroom acerca productos y experiencias a quienes imaginan espacios para habitar.',
      items: [
        { title: 'Arquitectura', description: 'Superficies y productos que forman parte de un proyecto.' },
        { title: 'Material', description: 'Piedras, maderas, mármoles, cementos y texturas.' },
        { title: 'Diseño', description: 'Un espacio para descubrir, comparar e imaginar.' },
      ],
      closing: 'El arte podría abrir una nueva dimensión en ese vínculo.',
      sourceLabel: 'El universo de SBG', sourceUrl: 'https://sbg.com.ar/',
    },
  },
  opportunity: {
    status: contentStatuses.proposed,
    data: {
      statement: 'Cuatro oportunidades. Una misma iniciativa.',
      description: 'Un premio puede ampliar la conversación de SBG desde un territorio cercano a la marca: creatividad, diseño, cultura, calidad y espacio.',
      shifts: [
        { from: 'Posicionamiento', to: 'Una perspectiva cultural' },
        { from: 'Comunicación', to: 'Una narrativa de seis meses' },
        { from: 'Audiencias', to: 'Nuevos vínculos creativos' },
        { from: 'Showroom', to: 'Una experiencia con arte' },
      ],
      value: 'Cada etapa podría generar contenidos, encuentros y motivos para acercarse a SBG. El valor está en construir una historia que acompañe todo el proceso.',
      closing: 'SBG + arte + arquitectura + diseño.',
    } satisfies OpportunityContent,
  },
  campaign: {
    status: contentStatuses.proposed,
    data: {
      label: 'La campaña de comunicación', heading: 'Cada etapa, una nueva historia.',
      intro: 'Durante aproximadamente seis meses, el premio podría sostener una narrativa con comienzo, desarrollo y cierre. La comunicación se construye durante todo el proceso.',
      items: [
        { title: 'Lanzamiento', description: 'Presentar el premio, su concepto y el espacio que lo inspira.' },
        { title: 'Convocatoria', description: 'Acercar la iniciativa a artistas y comunidades creativas.' },
        { title: 'Jurado', description: 'Presentar las miradas de referentes del arte, la arquitectura y el diseño.' },
        { title: 'Finalistas', description: 'Compartir proyectos, artistas y distintas interpretaciones del espacio.' },
        { title: 'Producción', description: 'Documentar cómo una propuesta se convierte en una obra.' },
        { title: 'Premiación', description: 'Reunir a la comunidad e inaugurar la obra en el showroom.' },
      ],
      closing: 'Redes sociales · prensa · newsletter · sitio web · eventos · relaciones públicas. Canales y entregables a definir con SBG.',
    } satisfies EditorialContent,
  },
  audiences: {
    status: contentStatuses.proposed,
    data: {
      label: 'Nuevas audiencias', heading: 'Una convocatoria también es una puerta de entrada.',
      intro: 'La comunidad de Bandadas podría acercar a SBG a nuevos artistas e interlocutores, ampliando su conversación dentro del arte, el diseño y la arquitectura.',
      items: [
        { title: 'Artistas', description: 'Una comunidad creativa que podría conocer y participar de la iniciativa.' },
        { title: 'Arquitectos y diseñadores', description: 'Nuevos motivos para visitar el showroom y encontrarse con otras miradas.' },
        { title: 'Comunidades creativas', description: 'Vínculos alrededor del arte, el diseño, los materiales y el habitar.' },
        { title: 'Prensa y referentes', description: 'Una historia cultural para compartir y abrir conversaciones.' },
        { title: 'Clientes de SBG', description: 'Una nueva experiencia en un espacio que ya forma parte de la marca.' },
      ],
      closing: 'Ampliar la conversación de SBG desde el universo en el que la marca ya se mueve.',
    } satisfies EditorialContent,
  },
  prize: {
    status: contentStatuses.proposed,
    data: {
      name: 'Premio SBG a las Artes 2027', displayLines: ['Premio SBG', 'a las Artes', '2027'],
      summary: 'Proponemos una primera edición enfocada en escultura y/o objeto, concebida para el patio u otros espacios del showroom de SBG.',
      definition: 'Una obra de sitio específico nace del lugar: su arquitectura, materiales, luz, circulación e identidad. El espacio elegido sería el punto de partida para los artistas.',
      principles: ['Arte', 'Arquitectura', 'Espacio', 'Material', 'Objeto', 'Habitar'],
      formula: ['SBG', 'ARTISTA', 'ESPACIO'],
      processSummary: 'La temática, disciplina, bases y criterios se definirían junto a SBG. Un jurado evaluaría las propuestas y la obra seleccionada se produciría e instalaría en el espacio acordado.',
    } satisfies PrizeConcept,
  },
  siteSpecific: {
    status: contentStatuses.proposed,
    data: {
      reasons: [
        { label: 'Diálogo con el lugar', description: 'Una escultura, objeto o instalación que interprete su arquitectura, materiales y entorno.' },
        { label: 'Otra forma de recorrer', description: 'Una visita que también permita descubrir una obra, un artista y una propuesta cultural.' },
        { label: 'Un relato propio', description: 'Un nuevo motivo para contar qué sucede en el showroom y acercar nuevas miradas.' },
      ],
      positioning: 'El showroom podría convertirse en un lugar donde convivan productos, arquitectura, diseño y arte.',
      closing: 'Una obra concebida para el espacio. Una nueva capa de valor para la experiencia.',
    } satisfies SiteSpecificContent,
  },
  journey: {
    status: contentStatuses.proposed,
    data: [
      { phase: 1, label: 'Conceptualización', description: 'Definir concepto, disciplina, temática, bases, presupuesto y estrategia general.' },
      { phase: 2, label: 'Lanzamiento', description: 'Presentar el premio una vez aprobado su alcance y calendario.' },
      { phase: 3, label: 'Convocatoria', description: 'Difundir la iniciativa y gestionar las propuestas de artistas mediante la plataforma.' },
      { phase: 4, label: 'Selección', description: 'Evaluar las propuestas con un jurado conformado para el premio.' },
      { phase: 5, label: 'Producción', description: 'Acompañar el desarrollo técnico y la producción de la propuesta seleccionada.' },
      { phase: 6, label: 'Premiación', description: 'Realizar el encuentro de cierre e inaugurar la obra en el showroom.' },
    ] satisfies JourneyPhase[],
  },
  events: {
    status: contentStatuses.proposed,
    data: {
      label: 'Los encuentros', heading: 'Dos momentos para convocar.',
      intro: 'El cierre podría ser el gran encuentro de la campaña. Un pre-lanzamiento permitiría abrir la conversación antes de la convocatoria.',
      items: [
        { title: 'Pre-lanzamiento', description: 'Presentar el concepto, el jurado y la propuesta a arquitectos, diseñadores, artistas, clientes, prensa y referentes.' },
        { title: 'Premiación e inauguración', description: 'Reunirse en el showroom para presentar al artista, compartir el proceso e inaugurar la obra seleccionada.' },
      ],
      closing: 'Dos oportunidades para encontrarse. Una misma narrativa. Formatos, invitados y fechas sujetos al alcance acordado.',
    } satisfies EditorialContent,
  },
  hiddenSystem: {
    status: contentStatuses.proposed,
    data: {
      surface: 'Un premio',
      layers: [
        { index: '01', label: 'Estrategia', action: 'Define el concepto' },
        { index: '02', label: 'Curaduría', action: 'Construye los criterios' },
        { index: '03', label: 'Bases', action: 'Ordena las condiciones' },
        { index: '04', label: 'Convocatoria', action: 'Acerca a los artistas' },
        { index: '05', label: 'Plataforma', action: 'Gestiona las propuestas' },
        { index: '06', label: 'Soporte', action: 'Acompaña a los participantes' },
        { index: '07', label: 'Jurado', action: 'Coordina la evaluación' },
        { index: '08', label: 'Comunicación', action: 'Cuenta cada etapa' },
        { index: '09', label: 'Producción', action: 'Acompaña la realización' },
        { index: '10', label: 'Eventos', action: 'Articula los encuentros' },
      ],
      statement: 'Detrás del premio, un sistema completo.', closing: 'Bandadas propone articular cada capa.',
    } satisfies HiddenSystemContent,
  },
  bandadasValue: {
    status: contentStatuses.proposed,
    data: {
      headline: 'Un equipo. Todo el proceso.',
      statement: 'SBG aporta el espacio y la identidad. Bandadas propone aportar la comunidad de artistas y la gestión integral, en diálogo con los equipos de la marca.',
      capabilities: ['Estrategia y curaduría', 'Comunidad y plataforma', 'Comunicación', 'Producción y eventos'],
      process: ['Concepto', 'Convocatoria', 'Jurado', 'Selección', 'Producción', 'Encuentros'],
      closing: 'Una estructura para acompañar el proyecto de principio a fin.',
    } satisfies BandadasValueContent,
  },
  future: {
    status: contentStatuses.proposed,
    data: {
      label: 'La posibilidad de continuidad', heading: '¿Y si se convierte en una tradición?',
      intro: 'El objetivo inicial es desarrollar una primera edición. Sostener la iniciativa podría abrir nuevas relaciones con artistas y proyectos culturales.',
      items: [
        { title: 'Nuevas ediciones', description: 'Otros artistas, disciplinas e intervenciones para explorar el universo de SBG.' },
        { title: 'Una posible colección', description: 'Con el tiempo, las obras de sucesivas ediciones podrían dar origen a una colección de arte SBG.' },
      ],
      closing: 'Una posibilidad que podría crecer al sostener el proyecto en el tiempo.',
    } satisfies EditorialContent,
  },
  closing: {
    status: contentStatuses.proposed,
    data: {
      territory: 'SBG + ARTE', answer: 'El showroom puede ser el lugar donde todo comienza.',
      prize: 'Premio SBG a las Artes 2027', descriptor: 'Propuesta de Bandadas · Primera edición',
      signature: 'SBG × BANDADAS', invitation: 'Hablemos del proyecto.',
    } satisfies ClosingContent,
  },
} satisfies Record<string, StatusedContent<unknown>>;

// Fuente: reporte interno GES, corte 20/10/2026. Trazabilidad en docs/ges-results.md.
export const sbgGesCase = {
  status: contentStatuses.confirmed,
  data: {
    name: 'Premio GES a las Artes 2026', headline: 'Una convocatoria. Resultados concretos.',
    summary: 'Premio GES a las Artes 2026: una edición cerrada que reunió propuestas artísticas, documentación y evaluación en la plataforma de Bandadas.',
    capabilities: ['Convocatoria', 'Plataforma', 'Artistas y soporte', 'Jurado', 'Comunicación', 'Operación'],
    verifiedFacts: [
      { value: '106', label: 'Postulaciones recibidas', detail: 'Expedientes enviados, incluidas 4 descalificaciones.' },
      { value: '4', label: 'Finalistas', detail: 'Selección final confirmada por la organización.' },
      { value: '5', label: 'Jurados', detail: 'Tres criterios de evaluación por expediente.' },
      { value: '100%', label: 'Cobertura de puntuación', detail: '1.590 puntuaciones registradas sobre 1.590 esperadas.' },
    ],
    resultNote: 'La convocatoria y la selección están cerradas. El desarrollo de la obra tiene horizonte 2027; el presupuesto y el calendario definitivo corresponden a una etapa posterior.',
    insights: [
      { title: '82,1% con cuentas nuevas', description: '87 de las 106 postulaciones provinieron de cuentas creadas desde la apertura. Describe la incorporación a Bandadas.' },
      { title: 'Al menos 1.778 recursos', description: 'Imágenes, presupuestos, cronogramas, planos e instructivos registrados en los tipos relevados: una referencia concreta de la escala documental gestionada.' },
      { title: '45,3% en las últimas 72 horas', description: '48 de los 106 envíos se concentraron al cierre. Un aprendizaje para dimensionar soporte y monitoreo en el tramo de mayor demanda.' },
    ],
    sourceNote: 'Fuente: reporte interno Bandadas / GES, corte al 20 de octubre de 2026. Universo: 106 expedientes. La cobertura de puntuación corresponde a la matriz registrada al corte.',
    application: {
      status: contentStatuses.proposed,
      data: { title: 'Qué podríamos aplicar en SBG', description: 'Preparar la documentación desde el inicio, prever soporte reforzado al cierre y acordar criterios con el jurado antes de evaluar. Proponemos definir desde el lanzamiento cómo medir alcance, visitas al showroom y asociación de marca.' },
    },
    evidence: [
      { index: '01', title: 'Landing de GES', ratio: '2:1', caption: 'Landing publicada de la convocatoria.', href: 'https://premio-ges.bandadas.com' },
      { index: '02', title: 'Flujo de postulación', ratio: '1:1', caption: 'Registro documental del formulario de la convocatoria.' },
      { index: '03', title: 'Comunicación', ratio: '4:5', caption: 'Pieza documental de difusión del premio.' },
    ],
    progressNote: 'Los resultados corresponden a GES y no proyectan participación ni resultados para SBG.',
    closing: 'Experiencia para el próximo premio.',
  } satisfies GesCaseContent,
};
