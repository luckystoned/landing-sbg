// Fuente: planilla “PROGRAMA SBG ARTES EN NUMEROS” (Bandadas, diciembre 2026).
// Se muestran las etapas, la inversión, los premios, el jurado y los objetivos tal como figuran allí.
// No se incluyen las notas internas de la planilla. Los totales se calculan a partir de sus valores.

export interface ProgramTask { label: string; start: number; span: number; color: string }
export interface ProgramPayment { label?: string; amount: string }

export const programMonths = ['Mes 0', 'Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5'];

export const sbgPrograma = {
  hero: {
    badge: 'Programa · Propuesta',
    title: ['Programa SBG', 'a las Artes'],
    statement: 'Tres escenarios. Un mismo programa.',
    description: 'El programa empieza en el showroom de Guatemala con el primer premio, sigue en Nordelta y se proyecta al mundo. Acá están sus etapas, su inversión y sus objetivos.',
    stages: [
      { name: 'Guatemala', detail: 'El primer premio · Mes 0 a Mes 5' },
      { name: 'Nordelta', detail: 'Colección y landmark' },
      { name: 'El mundo', detail: 'Proyección internacional' },
    ],
    stats: [
      { value: '6', label: 'Meses de trabajo' },
      { value: 'USD 49K', label: 'Inversión total' },
      { value: 'USD 11K', label: 'En premios' },
      { value: '5', label: 'Jurados' },
    ],
  },
  gantt: {
    label: 'Cronograma',
    stage: 'Etapa Guatemala',
    heading: 'Seis meses, etapa por etapa.',
    intro: 'Del kick off a la exhibición. Cada barra marca los meses en los que se trabaja esa etapa.',
    tasks: [
      { label: 'Kick off', start: 0, span: 1, color: '#f26827' },
      { label: 'Diseño estratégico de la convocatoria', start: 1, span: 1, color: '#3fc8cf' },
      { label: 'Estrategia de comunicación', start: 1, span: 2, color: '#d5a6bd' },
      { label: 'Implementación operativa y plataforma', start: 2, span: 1, color: '#6fd66b' },
      { label: 'Jurado (armado)', start: 1, span: 2, color: '#a2c4c9' },
      { label: 'Campaña de posicionamiento', start: 2, span: 4, color: '#e6b8af' },
      { label: 'Ejecución y seguimiento', start: 2, span: 1, color: '#fff2cc' },
      { label: 'Proceso de evaluación y selección', start: 3, span: 1, color: '#ef4b43' },
      { label: 'Exhibición, premiación y cierre', start: 4, span: 2, color: '#cc4125' },
      { label: 'Cierre de la convocatoria', start: 4, span: 1, color: '#5b8def' },
      { label: 'Programa de visibilidad para finalistas y ganador', start: 5, span: 1, color: '#45b36b' },
    ] satisfies ProgramTask[],
    milestone: { label: 'Exhibición', month: 5 },
    investmentLabel: 'Inversión',
    payments: [
      { label: 'Adelanto', amount: '12K' },
      { amount: '8K' }, { amount: '8K' }, { amount: '8K' }, { amount: '8K' }, { amount: '5K' },
    ] satisfies ProgramPayment[],
    total: { label: 'Inversión total · seis meses', amount: 'USD 49K' },
  },
  objectives: {
    label: 'Objetivos',
    heading: 'Un objetivo por escenario.',
    intro: 'Cada etapa del programa tiene su propia meta. Juntas llevan a SBG del showroom al mapa cultural internacional.',
    groups: [
      { index: '01', name: 'Guatemala', scope: 'Este premio', items: ['Posicionamiento en un nuevo segmento: arte, con diseño y arquitectura.', 'Propuesta disruptiva.', 'Cross selling con público ABC cultural.'] },
      { index: '02', name: 'Nordelta', scope: 'El nuevo showroom', items: ['Creación de la colección.', 'Landmark en Nordelta.'] },
      { index: '03', name: 'El mundo', scope: 'Proyección', items: ['Posicionamiento como referente cultural internacional.'] },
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
  closing: {
    territory: 'SBG + ARTE', answer: 'Un programa para empezar en Guatemala y llegar al mundo.',
    prize: 'Programa SBG a las Artes', descriptor: 'Propuesta de Bandadas',
    signature: 'SBG × BANDADAS', invitation: 'Definámoslo juntos.',
  },
};
