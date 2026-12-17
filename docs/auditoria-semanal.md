# Auditoría semanal

Cada semana: revisión técnica de todo el sitio + lectura completa de **una** página clínica.
El Dr. aprueba los cambios; al aplicarlos se actualiza la fecha de esa página en
`src/lib/revision.ts`, así el bloque "Revisado médicamente" refleja una revisión real.

Para empezar una sesión: "auditoría semanal". Claude lee este archivo, toma la siguiente página
pendiente de la rotación y deja el reporte en `docs/auditorias/AAAA-MM-DD-<ruta>.md`.

## 1. Revisión técnica (todo el sitio)
- [ ] `npm audit` → si hay avisos, `npm audit fix` (**nunca** `--force`) y actualizar la tabla de
      seguridad de CLAUDE.md.
- [ ] `npm run build` sin errores.
- [ ] `node scripts/check-faq-sync.mjs` → "Todo sincronizado".
- [ ] axe (contraste y estructura) + desbordamiento en móvil en todas las rutas del sitemap.
- [ ] validator.schema.org de la página de la semana (sin errores). Pocas consultas: el
      validador bloquea si se le pregunta muchas veces seguidas.

## 2. Lectura completa de la página de la semana
- [ ] **Precisión clínica** frente a guías vigentes (EAU, AUA, NCCN) y datos citados con fuente.
- [ ] **Reglas editoriales y COFEPRIS** (CLAUDE.md): sin "el mejor", "garantizado", promesas de
      resultado; aplica también a metadata y schema.
- [ ] **Coherencia** con el resto del sitio: costos, políticas (aseguradoras, PET-PSMA, biopsia),
      formación del Dr. y otras páginas que tocan el mismo tema.
- [ ] **Tono**: tuteo en todo el sitio.
- [ ] **Enlaces** internos correctos y cross-links útiles.
- [ ] **Búsquedas sin responder**: consultas de Search Console de esa página (las manda el Dr.).
- [ ] Metadata (title ≤ 60, description ≤ 155) y schema.

## 3. Cierre
Reporte con hallazgos y propuestas → el Dr. decide → se aplican → fecha en `revision.ts` →
commit y push con su autorización → fila en la bitácora.

## Rotación (31 páginas, ~7 meses por vuelta, por prioridad SEO)

| # | Página | Estado |
|---|---|---|
| 1 | /cancer-prostata | Revisada 8 dic 2026 (cambios aplicados) |
| 2 | /holep-cirugia-laser | Reporte 17 dic 2026, esperando decisiones del Dr. |
| 3 | /hiperplasia-prostatica-benigna | |
| 4 | /disfuncion-erectil | |
| 5 | /infeccion-urinaria | |
| 6 | /cancer-renal | |
| 7 | /cancer-vejiga | |
| 8 | /valores-antigeno-prostatico-edad | |
| 9 | /biopsia-de-prostata | |
| 10 | /que-hace-un-urologo | |
| 11 | /segunda-opinion-oncologica | |
| 12 | /calculos-renales | |
| 13 | /vph-en-hombres | |
| 14 | /verrugas-genitales | |
| 15 | /resonancia-magnetica-prostata | |
| 16 | /pet-psma-leon | |
| 17 | /medicamentos-prostata | |
| 18 | /rezum-prostata | |
| 19 | /prostatitis | |
| 20 | /que-es-la-prostata | |
| 21 | /cancer-prostata-avanzado | |
| 22 | /cancer-testicular | |
| 23 | /hematuria | |
| 24 | /dolor-de-rinon | |
| 25 | /que-es-el-rinon | |
| 26 | /vasectomia | |
| 27 | /balanitis | |
| 28 | /granitos-en-el-pene | |
| 29 | /prevencion-cancer-prostata | |
| 30 | /uroflujometria-leon | |
| 31 | /cuestionario-ipss-prostata | |

## Bitácora

| Fecha | Técnica | Página | Resultado |
|---|---|---|---|
| 17 dic 2026 | 1 vulnerabilidad moderada (`semver`) → 0; axe 37 rutas sin hallazgos; FAQs sincronizadas | /holep-cirugia-laser | [Reporte](auditorias/2026-12-17-holep-cirugia-laser.md) |
| 8 dic 2026 | 3 vulnerabilidades (1 crítica) → 0; axe 37 rutas sin hallazgos; FAQs sincronizadas | /cancer-prostata | [Reporte](auditorias/2026-12-08-cancer-prostata.md) |
