# Checkpoint · Adaptación integral a SBG

Fecha: 13 de octubre de 2026. Estado: implementado para revisión; sin deploy.

## Alcance y archivos

- Contenido: `src/data/sbg/proposal.ts`, `assets.ts`, contrato `src/schemas/proposal.ts`.
- Presentación: `SbgPresentation.astro`, nuevo `EditorialSection.astro`, hero SBG y secciones reutilizadas de oportunidad, premio, showroom, proceso, gestión, sistema, GES y cierre.
- Rutas: `/` y `/nueva/` comparten la propuesta; canonical raíz.
- Identidad: `global.css`, favicon, metadata y nombre del paquete.
- Documentación: AGENTS, README, brief y guías de narrativa, diseño, componentes, assets e interacción alineados con SBG.
- Limpieza: datos, secciones, estilos y visuales públicos de la presentación anterior que dejaron de usarse. Los masters y screenshots históricos fuera de public no se distribuyen.

## Decisiones

La campaña de aproximadamente seis meses, el premio de escultura/objeto, los encuentros, el alcance de gestión y una eventual colección son PROPOSED. Categorías de producto y showroom se basan en el sitio oficial. GES permanece CASE_IN_PROGRESS, sin métricas de participación heredadas. Las cifras de comunidad del borrador no se publican sin actualización.

Naranja #F26827 comprobado en la web de SBG; variante #A94013 para texto/foco. Hero espacial CSS rotulado como conceptual, sin fotografías externas ni representación de una obra seleccionada. Sin nuevas dependencias, hydration ni JS cliente de ejecución.

## Verificación

- `pnpm check` y `pnpm build` con pnpm 9.15.0: 0 errores, 0 warnings, 0 hints; dos rutas estáticas.
- Se usó pnpm 9.15.0 temporalmente desde /tmp porque el ejecutable del host es pnpm 11 y su cambio automático de versión quedó esperando la red. No se modificó el lockfile ni se reinstalaron dependencias.
- Browser QA: 320, 375, 768, 1440 y 1920 px; sin desborde horizontal. Inspección de hero, oportunidad, campaña, premio, sistema, GES y cierre.
- CTA navega a #opportunity. Ruta /nueva/ muestra SBG. Skip link activable por teclado y foco visible de 3px.
- Diez capas del sistema verificadas en escena inicial y desplegada; estilos reduced motion y fallback estático conservados.
- HTML generado: un h1 por ruta; no referencias a la marca anterior; solo script JSON-LD; imágenes con alt, dimensiones y lazy loading; anclas internas válidas.
- Privacidad: noindex, nofollow en ambas rutas, robots con Disallow: /.
- `git diff --check`: limpio. Cambios limitados al checkpoint, sin secretos.

## Pendientes

No se ejecutó Lighthouse ni una auditoría WCAG completa; no se atribuyen puntajes. Dominio final, brand kit/fotografías autorizadas, cifras actuales de comunidad y alcance comercial por validar antes de presentación externa/publicación. PUBLIC_SITE_URL mantiene el fallback técnico example.com.

El siguiente checkpoint requiere aprobación según AGENTS.md.
