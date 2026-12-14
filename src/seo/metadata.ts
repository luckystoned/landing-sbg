export interface PageMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: "website" | "article";
  twitterCard: "summary" | "summary_large_image";
}

export const homeMetadata: PageMetadata = {
  title: "Premio SBG a las Artes · Primera edición | Propuesta de Bandadas",
  description: "Propuesta privada de Bandadas para SBG: un premio de arte propio, cuatro alternativas de formato y una primera edición que inicia la Colección de Arte SBG.",
  canonicalPath: "/",
  ogType: "website",
  twitterCard: "summary",
};

// Versión 1 de la propuesta, archivada en /v1/.
export const v1Metadata: PageMetadata = {
  title: "Premio SBG a las Artes 2027 | Propuesta de Bandadas · Versión 1",
  description: "Propuesta privada para vincular SBG con arte, arquitectura y diseño: aproximadamente seis meses de comunicación y una obra para su showroom.",
  canonicalPath: "/v1/",
  ogType: "website",
  twitterCard: "summary",
};

export const programMetadata: PageMetadata = {
  title: "Programa SBG a las Artes | Cronograma, inversión y objetivos",
  description: "Propuesta privada de Bandadas para SBG: cronograma de seis meses, inversión, premios, jurado y objetivos del programa en Guatemala, Nordelta y el mundo.",
  canonicalPath: "/programa/",
  ogType: "website",
  twitterCard: "summary",
};
