export interface PageMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: "website" | "article";
  twitterCard: "summary" | "summary_large_image";
}

export const homeMetadata: PageMetadata = {
  title: "Premio SBG a las Artes 2027 | Propuesta de Bandadas",
  description: "Propuesta privada para vincular SBG con arte, arquitectura y diseño: aproximadamente seis meses de comunicación y una obra para su showroom.",
  canonicalPath: "/",
  ogType: "website",
  twitterCard: "summary",
};
