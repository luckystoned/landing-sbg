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
