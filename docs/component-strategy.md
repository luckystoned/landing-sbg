# Componentes

SbgPresentation compone la narrativa y es compartido por las dos rutas. BaseLayout centraliza el documento y metadata. Hero es específico para la propuesta. EditorialSection reutiliza estructura para territorio, campaña, audiencias, eventos y continuidad.

Opportunity, PremioConcept, WhySiteSpecific, Journey, BandadasValue, HiddenSystem, GesCaseStudy y FinalCta mantienen responsabilidades narrativas independientes. UI reutilizable: EditorialHeading, SectionLabel, StatusBadge, Figure y EvidenceItem.

Contenido en src/data/sbg; contratos en src/schemas/proposal.ts. No hydration ni dependencias adicionales.
