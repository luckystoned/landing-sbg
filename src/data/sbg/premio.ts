import { contentStatuses, type StatusedContent, type PrizeConcept, type ClosingContent } from '@/schemas/proposal';
import type { EditorialContent } from '@/data/sbg/proposal';

export interface PrizeOption {
  letter: string;
  title: string;
  format: string;
  venue: string;
  outcome: string;
}

export interface PrizeOptionsContent {
  label: string;
  heading: string;
  intro: string;
  options: PrizeOption[];
  closing: string;
}

export interface ReferencePrize { name: string; organizer: string; goal: string; work: string; result: string }

export interface ReferencesContent {
  label: string;
  badge: string;
  heading: string;
  intro: string;
  prizes: ReferencePrize[];
  closing: string;
  abroadLabel: string;
  abroadIntro: string;
}

// Fuente: documento “PREMIO SBG A LAS ARTES · Propuesta de desarrollo” (Bandadas, diciembre 2026)
// y documento de identidad enviado por SBG. Todo el alcance del premio sigue siendo una propuesta.
export const sbgPremio = {
  hero: {
    status: contentStatuses.proposed,
    data: {
      signature: 'SBG × BANDADAS',
      meta: 'Propuesta de desarrollo · Primera edición',
      title: ['Premio SBG', 'a las Artes'],
      statement: 'El arte, una nueva dimensión de SBG.',
      description: 'Un premio de arte propio que conecta la identidad de SBG con la producción artística contemporánea. Se lanza con la apertura del showroom de Nordelta e inicia la Colección de Arte SBG.',
      cta: 'Ver las alternativas',
      visualLabel: 'Espacio · Material · Objeto',
      visualCaption: 'Estudio espacial conceptual · no representa el showroom ni una obra seleccionada.',
      outcomes: ['Un premio propio', 'Una muestra en el showroom', 'El inicio de una colección'],
    },
  },
  why: {
    status: contentStatuses.proposed,
    data: {
      label: 'Por qué un premio',
      heading: 'Una nueva dimensión para SBG.',
      intro: 'SBG tiene una identidad consolidada en calidad, diseño y arquitectura. Un premio de arte propio amplía ese universo y crea un punto de encuentro entre artistas, arquitectos, diseñadores, clientes y referentes culturales.',
      items: [
        { title: 'Posicionamiento', description: 'SBG se consolida como referente cultural en Nordelta y construye un capital simbólico asociado al arte.' },
        { title: 'Una nueva etapa', description: 'La apertura del showroom de Nordelta presenta otra dimensión de la marca. El premio le da contenido, identidad y proyección.' },
        { title: 'El showroom como espacio de arte', description: 'Un lugar que aloja obras, instalaciones y encuentros culturales, además de exhibir producto.' },
        { title: 'Una colección propia', description: 'Cada edición incorpora obras y forma, de manera gradual, un patrimonio artístico de SBG.' },
      ],
      closing: 'SBG, un actor activo de la cultura local.',
    } satisfies EditorialContent,
  },
  // Fuente: relevamiento de Bandadas sobre premios de la escena local (programa de arte Las Naves, julio 2026).
  // Son referentes independientes: Bandadas no los organizó.
  references: {
    status: contentStatuses.confirmed,
    data: {
      label: 'Referentes',
      badge: 'Escena local',
      heading: 'Una tradición que ya existe.',
      intro: 'En Buenos Aires, desarrolladoras, estudios y bancos ya usan el premio de arte para construir marca. Estas obras nacieron de esas iniciativas y hoy identifican a quienes las impulsaron.',
      prizes: [
        { name: 'Premio Chomer', organizer: 'Desarrolladora inmobiliaria', goal: 'Vincular el arte con sus desarrollos y dar visibilidad a artistas.', work: 'Esculturas y obras para espacios abiertos.', result: 'Obras emplazadas en sus proyectos, branding cultural y prestigio.' },
        { name: 'Premio Azcuy', organizer: 'Azcuy, Buenos Aires', goal: 'Poner en diálogo arte y arquitectura con obras de sitio específico.', work: 'Instalaciones e intervenciones espaciales.', result: 'Obras efímeras y permanentes, y legitimación cultural de la firma.' },
        { name: 'Premio Santander', organizer: 'Banco Santander Argentina', goal: 'Apoyar la producción artística contemporánea.', work: 'Artes visuales contemporáneas.', result: 'Prestigio institucional y posicionamiento cultural para el banco.' },
        { name: 'Premio Fundación Klemm', organizer: 'Fundación Klemm', goal: 'Consolidar la escena contemporánea y apoyar a artistas con trayectoria.', work: 'Pintura, escultura e instalaciones.', result: 'Uno de los premios más tradicionales: visibilidad y legitimidad.' },
      ],
      closing: 'El Premio SBG se suma a esa conversación.',
      abroadLabel: 'Obras en el exterior',
      abroadIntro: 'La misma lógica, a otra escala: obras que se volvieron parte de la identidad de los lugares que las alojan.',
    } satisfies ReferencesContent,
  },
  spaces: {
    status: contentStatuses.proposed,
    data: {
      label: 'Dónde sucede',
      heading: 'El showroom es el escenario.',
      intro: 'Proponemos Nordelta como sede de la primera edición. Los espacios que SBG ya imagina para el arte forman parte del mismo mapa.',
      items: [
        { title: 'Showroom Nordelta', description: 'El nuevo showroom, con sus espacios interiores y su patio exterior. Arte, arquitectura y paisaje en diálogo desde la apertura.' },
        { title: 'Terraza de Guatemala', description: 'Un espacio para aprovechar más: obra al aire libre en el showroom de Palermo Hollywood.' },
        { title: 'Bosque Vertical', description: 'Doble altura en el centro del showroom de Guatemala. Un lugar para una obra pensada a esa escala.' },
      ],
      closing: 'La sede se define en conjunto.',
    } satisfies EditorialContent,
  },
  prize: {
    status: contentStatuses.proposed,
    data: {
      name: 'Los Premios SBG', displayLines: ['Los Premios', 'SBG'],
      summary: 'Convocatorias para artistas argentinos o residentes en el país, que reconocen, exhiben y promueven la producción artística contemporánea.',
      definition: 'Un mismo nombre para distintos formatos. Cada premio parte de una premisa propia y suma obras a la Colección de Arte SBG.',
      principles: ['Arte', 'Arquitectura', 'Diseño', 'Materia', 'Espacio', 'Colección'],
      formula: ['SBG', 'ARTISTA', 'ESPACIO'],
      processSummary: 'Un jurado de referentes del arte, la cultura, el diseño y la arquitectura selecciona las obras. La primera edición sienta las bases de una iniciativa que continúa y crece.',
    } satisfies PrizeConcept,
  },
  axes: {
    status: contentStatuses.proposed,
    data: {
      label: 'Dos ejes',
      heading: 'Italia y la materia.',
      intro: 'Dos rasgos definen a SBG y le dan carácter propio a sus premios. Los tenemos en cuenta en cada decisión: formato, jurado, convocatoria y proyección.',
      items: [
        { title: 'Italia', description: 'Es parte de la historia de SBG y de su trabajo de todos los días: las firmas que representa, las ferias, los viajes. Los premios la incorporan como un vínculo cultural real: en el jurado, en una muestra o en una edición entre ambos países.' },
        { title: 'Materialidad', description: 'SBG trabaja con la materia. Los premios la toman como punto de partida sin citar el producto de manera literal: cada edición puede nacer de una materialidad distinta.' },
      ],
      closing: 'Premios que solo SBG puede hacer.',
    } satisfies EditorialContent,
  },
  options: {
    status: contentStatuses.proposed,
    data: {
      label: 'Alternativas de premio',
      heading: 'Seis formas de premiar.',
      intro: 'Seis modalidades posibles. Pueden ser la primera edición o líneas de desarrollo para las siguientes.',
      options: [
        { letter: 'A', title: 'Obra inédita', format: 'Premio adquisición', venue: 'Showroom Nordelta o Guatemala', outcome: 'Las obras premiadas pasan a integrar la colección de SBG.' },
        { letter: 'B', title: 'Proyecto site-specific', format: 'Obra para el showroom', venue: 'Showroom Nordelta o Guatemala', outcome: 'Una obra pensada para el lugar, que se incorpora a su identidad y permanece en él.' },
        { letter: 'C', title: 'Escultura y obra tridimensional', format: 'Obra para el patio', venue: 'Patio exterior del showroom', outcome: 'Obras de escala y materialidad diversas, que se vuelven puntos de referencia del showroom.' },
        { letter: 'D', title: 'Intervención artística', format: 'Obra en un espacio semipúblico', venue: 'Nordelta', outcome: 'Un hito para la comunidad, que proyecta a SBG más allá del showroom.' },
        { letter: 'E', title: 'Colección de materialidades', format: 'Una materialidad por edición', venue: 'Showrooms SBG', outcome: 'Cada edición toma una materialidad como premisa rectora. Juntas forman una colección que recorre el universo material de SBG.' },
        { letter: 'F', title: 'Muestra en Italia', format: 'Proyección internacional', venue: 'Italia', outcome: 'El premio llega a Italia con una muestra de las obras seleccionadas.' },
      ],
      closing: 'Las modalidades no se excluyen: pueden ser ediciones sucesivas del mismo premio.',
    } satisfies PrizeOptionsContent,
  },
  jury: {
    status: contentStatuses.proposed,
    data: {
      label: 'Curaduría y jurado',
      heading: 'Cinco miradas. Un jurado.',
      intro: 'El jurado da legitimidad, calidad y proyección al premio. Reúne trayectorias distintas y amplía el alcance de la convocatoria.',
      items: [
        { title: 'SBG', description: 'Un representante de la marca.' },
        { title: 'Italia', description: 'Un curador italiano o un referente de la escena artística italiana.' },
        { title: 'Curaduría', description: 'Un curador o referente institucional del campo artístico.' },
        { title: 'Arte', description: 'Un artista de reconocida trayectoria.' },
        { title: 'Diseño y arquitectura', description: 'Un referente del diseño o la arquitectura. Proponemos a Cristian Mohaded.' },
      ],
      closing: 'Figuras de referencia que acercan el premio a distintos sectores de la escena cultural.',
    } satisfies EditorialContent,
  },
  events: {
    status: contentStatuses.proposed,
    data: {
      label: 'Eventos y encuentros',
      heading: 'Cuatro momentos para convocar.',
      intro: 'El premio se estructura en encuentros que marcan su desarrollo. Cada uno activa el showroom, convoca nuevos públicos y renueva la agenda de SBG.',
      items: [
        { title: 'Lanzamiento del premio', description: 'Presentación pública de la iniciativa, sus objetivos, bases y convocatoria. Se vincula con la apertura del showroom de Nordelta.' },
        { title: 'Anuncio del jurado', description: 'Presentación de sus integrantes y de sus trayectorias.' },
        { title: 'Presentación de artistas finalistas', description: 'Exhibición de una selección de obras o proyectos finalistas en el showroom: un encuentro entre artistas, jurado, clientes y referentes culturales.' },
        { title: 'Premiación e inauguración de la muestra', description: 'Cierre de la primera edición, con el anuncio de las obras premiadas y la inauguración de la muestra de finalistas.' },
      ],
      closing: 'El premio está presente durante varios meses.',
    } satisfies EditorialContent,
  },
  projection: {
    status: contentStatuses.proposed,
    data: {
      label: 'Proyección',
      heading: 'Hacia nuevas ediciones.',
      intro: 'La primera edición es el comienzo. Cada nueva edición explora otra escala y suma obras a la colección.',
      items: [
        { title: 'Segunda edición', description: 'Una nueva escala de intervención: el patio exterior o una intervención semipública en Nordelta. Arte, arquitectura y espacio público.' },
        { title: 'Tercera edición', description: 'Premio SBG Argentina–Italia. Una edición internacional que pone en diálogo ambas escenas y abre la colaboración con instituciones culturales italianas.' },
        { title: 'Colección de Arte SBG', description: 'Obras, artistas y proyectos que forman un patrimonio cultural propio.' },
      ],
      closing: 'Un premio en sintonía con el vínculo de SBG con Italia.',
    } satisfies EditorialContent,
  },
  closing: {
    status: contentStatuses.proposed,
    data: {
      territory: 'SBG + ARTE', answer: 'El showroom es el lugar donde todo comienza.',
      prize: 'Premio SBG a las Artes', descriptor: 'Propuesta de Bandadas · Primera edición',
      signature: 'SBG × BANDADAS', invitation: 'Definámoslo juntos.',
    } satisfies ClosingContent,
  },
} satisfies Record<string, StatusedContent<unknown>>;
