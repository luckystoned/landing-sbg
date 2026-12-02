# Landing SBG

Presentación comercial privada de Bandadas para el **Premio SBG a las Artes 2027**.

La propuesta conecta arte, arquitectura, diseño y showroom: posicionamiento, aproximadamente seis meses de comunicación, nuevas audiencias y una obra concebida para el espacio. Todo el programa está rotulado como propuesta.

## Desarrollo

Node.js 22 y pnpm 9.15.0. Ejecutar `pnpm install`, `pnpm dev`, `pnpm check` y `pnpm build`.

`/` muestra la versión vigente (primera edición, diciembre 2026) mediante `SbgPremioPresentation.astro`; su contenido vive en `src/data/sbg/premio.ts`.

`/v1/` conserva la versión 1 de la propuesta (octubre 2026) mediante `SbgPresentation.astro` y `src/data/sbg/proposal.ts`, como registro. Ambas versiones comparten el sistema detrás del premio y el caso GES, que siguen definidos en `proposal.ts`.

Los contratos están en `src/schemas/proposal.ts` y los colores en `src/styles/global.css`.

## Privacidad

`PUBLIC_SITE_URL` configura canonical y sitemap cuando exista un dominio confirmado. El fallback `https://example.com` es técnico y debe reemplazarse antes de publicar.

`PUBLIC_ALLOW_INDEXING` debe permanecer en `false`: metadata `noindex, nofollow` y `robots.txt` bloqueado. Antes de habilitar indexación, actualizar ambos controles explícitamente.

`pnpm build` genera `dist/` para AWS S3 + CloudFront. Este checkpoint no incluye deploy.

Leer [AGENTS.md](./AGENTS.md) y el [brief vigente](./docs/sbg-brief.md).
