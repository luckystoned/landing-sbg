import type { ResponsiveImage } from "@/schemas/proposal";

export const gesImages = {
  landing: {
    src: "/images/ges-landing-real-1600.jpg",
    srcset: [480, 960, 1600].map((width) => `/images/ges-landing-real-${width}.jpg ${width}w`).join(", "),
    sizes: "(max-width: 767px) calc(100vw - 2rem), (max-width: 1440px) 30vw, 432px",
    alt: "Portada publicada de la landing del Premio GES a las Artes 2026",
    width: 1600,
    height: 778,
    objectPosition: "50% 50%",
    statusLabel: "Archivo GES 2026 · landing publicada",
  },
  flow: {
    src: "/images/ges-application-flow-real-1600.jpg",
    srcset: [480, 960, 1600].map((width) => `/images/ges-application-flow-real-${width}.jpg ${width}w`).join(", "),
    sizes: "(max-width: 767px) calc(100vw - 2rem), (max-width: 1440px) 30vw, 432px",
    alt: "Formulario publicado para cargar la obra principal y antecedentes del Premio GES",
    width: 1600,
    height: 1553,
    objectPosition: "50% 0%",
    objectPositionDesktop: "50% 0%",
    statusLabel: "Archivo GES 2026 · flujo de postulación real",
  },
  communication: {
    src: "/images/ges-communication-real-1400.jpg",
    srcset: [480, 960, 1400].map((width) => `/images/ges-communication-real-${width}.jpg ${width}w`).join(", "),
    sizes: "(max-width: 767px) calc(100vw - 2rem), (max-width: 1440px) 30vw, 432px",
    alt: "Pieza publicada de comunicación de la convocatoria Premio GES a las Artes 2026",
    width: 1118,
    height: 1400,
    objectPosition: "50% 48%",
    objectPositionDesktop: "50% 45%",
    statusLabel: "Archivo GES 2026 · comunicación publicada",
  },
} satisfies Record<string, ResponsiveImage>;

// Fotos del showroom de Guatemala publicadas por SBG en https://sbg.com.ar/showroom-fotos/ (diciembre 2026).
// Uso acordado para esta presentación privada dirigida a SBG.
const sbgPhoto = (name: string, alt: string, statusLabel: string, width: number, height: number, sizes: string): ResponsiveImage => ({
  src: `/images/${name}-1600.jpg`,
  srcset: [480, 960, 1600].map((w) => `/images/${name}-${w}.jpg ${w}w`).join(", "),
  sizes, alt, width, height, statusLabel,
});

export const sbgSpaceImages: ResponsiveImage[] = [
  sbgPhoto("sbg-showroom-guatemala", "Planta baja del showroom de SBG en Guatemala, con exhibidores de producto y la grilla de iluminación en el techo", "Showroom Guatemala · Palermo Hollywood", 1600, 1000, "(max-width: 1440px) calc(100vw - 2rem), 1344px"),
  sbgPhoto("sbg-showroom-galeria", "Circulación central del showroom de SBG, con líneas de luz que recorren el techo y ambientaciones a ambos lados", "La grilla de iluminación", 1600, 1000, "(max-width: 767px) calc(100vw - 2rem), 50vw"),
  sbgPhoto("sbg-terraza", "Terraza del showroom de SBG con deck, mesa, sillones y vegetación", "Terraza · Showroom Guatemala", 1600, 899, "(max-width: 767px) calc(100vw - 2rem), 50vw"),
];

// Obras de premios de referencia de la escena local, tomadas del relevamiento de Bandadas
// (programa de arte Las Naves, julio 2026). Uso interno para esta presentación privada.
const refPhoto = (name: string, widths: number[], alt: string, statusLabel: string, width: number, height: number, wide = false): ResponsiveImage => ({
  src: `/images/${name}-${widths[widths.length - 1]}.jpg`,
  srcset: widths.map((w) => `/images/${name}-${w}.jpg ${w}w`).join(", "),
  sizes: wide ? "(max-width: 767px) calc(100vw - 2rem), 50vw" : "(max-width: 767px) calc(100vw - 2rem), 33vw",
  alt, width, height, statusLabel,
});

export const referenceImages: ResponsiveImage[] = [
  refPhoto("ref-chomer-bairon", [480, 960, 1600], "Escultura blanca en forma de nudo frente a un edificio, con la artista Elba Bairon de pie junto a la obra", "Premio Chomer · Elba Bairon", 1600, 1066, true),
  refPhoto("ref-azcuy-bianchi", [480, 960, 1600], "Escultura de tubos metálicos curvos en la terraza jardín de un edificio", "Premio Azcuy · Diego Bianchi", 1600, 1067, true),
  refPhoto("ref-azcuy-bustos", [480, 960, 1600], "Hall de un edificio con el cielorraso intervenido con dibujos y un círculo azul", "Premio Azcuy · Adriana Bustos", 1600, 1067),
  refPhoto("ref-santander-conte-mac-donell", [480, 880], "Instalación de estructuras de hilo suspendidas sobre montículos de tierra en un hall vidriado", "Premio Fundación Santander · Valeria Conte Mac Donell", 880, 586),
  refPhoto("ref-oceana-bairon-battistelli", [480, 880], "Escultura dorada de formas orgánicas frente a la fachada vidriada de un edificio", "Oceana Puerto Madero · Elba Bairon y Leo Battistelli", 880, 586),
];

// Obras de referencia en el exterior, del mismo relevamiento de Bandadas (Las Naves, julio 2026).
const abroadPhoto = (name: string, alt: string, statusLabel: string): ResponsiveImage => ({
  src: `/images/${name}-1000.jpg`,
  srcset: `/images/${name}-520.jpg 520w, /images/${name}-1000.jpg 1000w`,
  sizes: "(max-width: 767px) calc(100vw - 2rem), 33vw",
  alt, width: 1000, height: 492, statusLabel,
});

export const abroadImages: ResponsiveImage[] = [
  abroadPhoto("ext-kapoor-chicago", "Escultura espejada de gran escala en una plaza rodeada de rascacielos, con gente caminando a su alrededor", "Anish Kapoor · Chicago"),
  abroadPhoto("ext-bourgeois-ottawa", "Escultura monumental de una araña frente a un museo vidriado", "Louise Bourgeois · Ottawa"),
  abroadPhoto("ext-rondinone-miami", "Torre de rocas apiladas pintadas de colores en un parque con palmeras", "Ugo Rondinone · Miami"),
  abroadPhoto("ext-hein-nueva-york", "Instalación de columnas espejadas en un parque, con la ciudad de fondo", "Jeppe Hein · Nueva York"),
  abroadPhoto("ext-grosse-nueva-york", "Instalación de volúmenes pintados de colores intensos entre los árboles de un parque", "Katharina Grosse · Nueva York"),
  abroadPhoto("ext-west-viena", "Escultura violeta de formas onduladas sobre una plataforma en el agua", "Franz West · Viena"),
];

// Vistas de la plataforma Bandadas, tomadas de la presentación de Bandadas (programa de arte Las Naves, julio 2026, p. 55).
// El tablero muestra datos ilustrativos, no resultados de una convocatoria.
export const platformImages: ResponsiveImage[] = [
  { src: "/images/plat-formulario-1600.jpg", srcset: [480, 960, 1600].map((w) => `/images/plat-formulario-${w}.jpg ${w}w`).join(", "), sizes: "(max-width: 767px) calc(100vw - 2rem), 60vw", alt: "Configuración del formulario de postulación en Bandadas: campos obligatorios y opcionales sobre el postulante y sobre la obra", width: 1600, height: 1047, statusLabel: "Configuración del formulario de postulación: qué se le pide a cada artista y a cada obra." },
  { src: "/images/plat-metricas-936.jpg", srcset: [480, 936].map((w) => `/images/plat-metricas-${w}.jpg ${w}w`).join(", "), sizes: "(max-width: 767px) calc(100vw - 2rem), 40vw", alt: "Tablero de métricas de Bandadas con gráficos de visitas por día y origen de los postulantes", width: 936, height: 588, statusLabel: "Tablero de métricas: visitas por día y origen de los postulantes. Datos ilustrativos." },
];
