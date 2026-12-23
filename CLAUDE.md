# Urología Robótica León — Contexto del proyecto

## El médico
**Dr. Alejandro Quiroz Compeán** — Urólogo oncólogo en León, Guanajuato.
- Alta especialidad en Urología Oncológica: Instituto Nacional de Cancerología (INCan)
- Posgrado en Cirugía Robótica: Hospital Israelita Albert Einstein, São Paulo, Brasil
- Certificado por CONAMEU
- Cédula Profesional: 8860892 | Cédula Especialidad: 12465195
- Aviso de Publicidad COFEPRIS: **2611072002A00152** (ya actualizado en todas las páginas)

## Consultorios
| Hospital | Consultorio | Días | Dirección (tal cual en Google Business) |
|---|---|---|---|
| Hospital Ángeles León | 615, Torre II | Lun / Mar / Jue | Av. Cerro Gordo 311, Consultorio 615, Torre II, Predio Cerro Gordo, 37150 León de los Aldama, Gto. |
| Hospital Christus Muguerza Altagracia | 724 | Mié / Vie | Blvd. Jorge Vértiz Campero 761, Consultorio 724, 37238 León de los Aldama, Gto. |

Ambos perfiles de Google Business usan el teléfono 477 633 0492. El schema
`MedicalClinic` de `layout.tsx` tiene un bloque por perfil y debe coincidir **exactamente**
con ellos (nombre, dirección, teléfono): la consistencia NAP pesa para aparecer en el
mapa de "urólogo León". Al cambiar algo en un perfil de Business, actualizar aquí y en
`layout.tsx`. El JSON-LD es un solo `@graph` (dic 2026): `#dr-quiroz` (`["Physician","Person"]`,
cédulas, certificación CONAMEU, `alumniOf`, `workLocation`) y `#clinica-angeles` / `#clinica-muguerza`
(`MedicalClinic`, `employee` → `#dr-quiroz`). `medicalSpecialty` solo con valores válidos de schema.org
(`https://schema.org/Urologic`, `https://schema.org/Oncologic`); "Robotic Surgery" no existe.
`geo` de cada sede = pin de su perfil de Business (Muguerza 21.1346192, -101.6233592). **Decisión del Dr. (Oct–Nov 2026): no publicar horas de atención** en el schema
(`openingHours`) ni en el sitio; solo los días de consulta de cada sede, para que el paciente agende. (Jul–Oct 2026 el schema tenía solo Ángeles, con CP 37160 erróneo y con los
días de Muguerza asignados a Ángeles — corregido Oct 2026.)

## Contacto y links clave
- **WhatsApp:** `5214776330492` → `https://wa.me/5214776330492`
- **Doctoralia:** `https://www.doctoralia.com.mx/z/oFar6h`
- **Instagram:** `https://www.instagram.com/urologo.alejandroquiroz/`
- **Facebook:** `https://www.facebook.com/DrQuirozUrologoLeon`
- **Dominio:** `https://urologiaroboticaleon.com`

## Stack técnico
- **Framework:** Next.js 16 (App Router) + Vercel
- **Estilos:** Tailwind CSS v4 con tokens custom definidos en `globals.css`
- **Fuentes:** Plus Jakarta Sans (`font-sans`) + Lora (`font-serif`)
- **Iconos:** lucide-react
- **Animaciones:** framer-motion (solo en páginas interiores)
- **Analytics:** Google Analytics G-FFEFH848TS, cargado con gtag.js en `layout.tsx` (sin GTM)
- **Google Ads:** etiqueta base AW-18356232377 (dic 2026), una línea `gtag('config', …)` junto a la de GA4;
  **no agregar otro cargador gtag.js**. Las conversiones de Ads se importan desde GA4 (`click_whatsapp`,
  `conversion_contact`): no crear un evento de Ads paralelo para el clic de WhatsApp sin revisar antes
  la acción de conversión existente, o se cuenta doble.

## Tokens de diseño (globals.css)
```
--color-petroleo:    #0F2D3A  ← fondo principal / navbar / footer
--color-acero:       #1F5C73  ← azul secundario / bordes activos
--color-editorial:   #F5F7F9  ← texto sobre fondo oscuro / fondo claro
--color-gris-premium:#7B8790  ← textos secundarios (solo sobre fondos OSCUROS)
--color-gris-profundo:#37474F ← textos cuerpo (usar sobre fondos claros — 7.7:1 sobre editorial)
--color-quirurgico:  #4A90A4  ← acento teal / iconos (solo decorativo, NO para texto sobre fondos claros)
--color-dorado:      #B8A36A  ← detalles premium / divisores
--color-quirurgico-claro: #77ACBB ← texto teal sobre fondos OSCUROS (5.77:1 sobre petroleo)
--color-dorado-oscuro:    #786A45 ← texto dorado sobre fondos CLAROS (4.96:1 sobre editorial)

-- UTILIDAD (no es parte de la paleta de marca médica) --
--color-whatsapp:    #15803d  ← exclusivo para botones WA (5.01:1 con texto blanco, WCAG AA)
                               No usar en contenido editorial ni UI general
```
Clases: `bg-petroleo`, `text-editorial`, `bg-acero`, `text-quirurgico`, `text-dorado`, `bg-whatsapp`, etc.

### Reglas de contraste WCAG AA (aprendidas en auditoría)
- `text-gris-premium` sobre fondos CLAROS (`bg-white`, `bg-editorial`): FALLA (3.42:1). Usar `text-gris-profundo`.
- `text-gris-premium` sobre `bg-petroleo`: borderline (3.91:1). Usar `text-editorial/65` o superior.
- `text-quirurgico` sobre fondos claros: FALLA (3.61:1). Usar `text-acero` para links/texto.
- `text-quirurgico` es correcto como color de icono (no-texto) o bullet decorativo.
- Botones WA: usar `bg-whatsapp` (nunca `bg-[#25D366]` que da 1.98:1 con texto blanco).
- `text-quirurgico` sobre `bg-petroleo` también FALLA (3.99:1): las etiquetas y citas de los
  encabezados oscuros usan `text-quirurgico-claro`.
- `text-dorado` sobre fondos claros FALLA (2.3:1): usar `text-dorado-oscuro`. Sobre petroleo sí pasa.
- Colores de Tailwind con texto blanco (`teal`, `green`, `emerald`, `amber`, `yellow`): usar el tono
  **700 o más oscuro**; el 500 y el 600 no llegan a 4.5:1. Texto claro encima: tono 50 o `white`.
- No usar `opacity-*` para aclarar texto; usar un color que cumpla.
- Cada página debe tener un `<main>`.
- Verificación (nov 2026, de 127 casos a 0): axe-core con scroll completo de todas las rutas del
  sitemap, en escritorio y móvil. Lighthouse solo no basta: no evalúa el contenido que todavía
  está oculto por animaciones.

## Arquitectura de componentes
```
src/
├── components/
│   ├── Navbar.tsx          ← navbar global fija (bg-petroleo), client component. Desktop:
│   │                          mega-menú "Especialidades" (dropdown con las 4 categorías del
│   │                          home) + Hospitales + Sobre el Dr. + Segunda Opinión (dorado) +
│   │                          Agendar en línea + botón WA. Móvil: botón WA + hamburguesa que
│   │                          abre panel con las 4 categorías. El dropdown lista SOLO las
│   │                          páginas con card (satélites se acceden desde su hub).
│   ├── Footer.tsx          ← footer global (bg-petroleo, 5 cols + COFEPRIS)
│   │                          Col. "Especialidades": links sitewide a las páginas
│   │                          prioritarias (próstata, HoLEP, renal, ¿qué hace un urólogo?,
│   │                          segunda opinión)
│   ├── RevisionMedica.tsx  ← bloque E-E-A-T "Revisado médicamente por…" debajo del hero de las
│   │                          31 páginas clínicas; fecha desde src/lib/revision.ts
│   ├── ServiceCard.tsx     ← tarjeta de especialidad con link
│   ├── WAButton.tsx        ← botón WA directo con tracking GA4 (prop telefono obligatoria de facto)
│   ├── WAButtonConSelector.tsx ← botón idéntico a WAButton pero abre SedeSelector (CTAs genéricos)
│   ├── WASelectorLink.tsx  ← reemplazo drop-in de anchors inline: conserva children, abre SedeSelector
│   ├── SedeSelector.tsx    ← modal de elección de sede (portal, Escape/overlay/X, focus trap)
│   ├── CallButton.tsx      ← botón tel: con tracking GA4 (sede)
│   └── FloatingWhatsApp.tsx ← botón WA flotante global → abre SedeSelector
├── app/
│   ├── layout.tsx          ← inyecta Navbar + Footer + pt-16 spacer
│   ├── page.tsx            ← home (Server Component, metadata propia)
│   ├── cancer-prostata/
│   │   ├── page.tsx        ← Server Component: metadata + JSON-LD
│   │   └── CancerProstataContent.tsx  ← Client Component ('use client')
│   └── [otras rutas con el mismo patrón page.tsx + Content.tsx]
```

## Patrón para páginas nuevas
Cada ruta interior sigue este patrón de dos archivos:
1. `page.tsx` — Server Component: exporta `metadata` (title, description, keywords, OG, canonical) + JSON-LD schemas
2. `*Content.tsx` — Client Component (`'use client'`): toda la UI con framer-motion

**El layout ya provee navbar y footer — NO crearlos dentro del Content.**
**El layout ya agrega `pt-16` — NO añadir `pt-20` al `<main>`.**

## Reglas de accesibilidad — headings (WCAG 2.4.6)
La jerarquía de headings no puede saltar niveles (h1→h3 sin h2, o h3→h5, etc.).
Orden correcto en cada página:
- `h1` — título principal de la página (uno solo)
- `h2` — secciones principales de la página (pueden ser varios)
- `h3` — sub-secciones dentro de un h2
- Footer usa `h3` para sus columnas (nunca h4 — saltaría nivel)

**El tamaño visual y el nivel semántico son independientes.** Un h2 puede llevar
`text-[15px]` si semánticamente es una sección de primer nivel. Usar Tailwind para
el estilo, HTML semántico para la jerarquía.

Ejemplo corregido en HomeContent.tsx: las tarjetas de "Consultas frecuentes" aparecen
antes del primer h2 de sección, por lo que deben ser h2 aunque sean visualmente pequeñas.

## Reglas de performance (aprendidas en auditoría Lighthouse)

### JSON-LD schemas
- ✅ Usar `<script type="application/ld+json" dangerouslySetInnerHTML={...} />` nativo de React
- ❌ NUNCA usar `<Script>` de next/script para JSON-LD, con NINGUNA strategy:
  - `beforeInteractive` bloquea render 2,470 ms
  - `afterInteractive` (default) inyecta post-hidratación → crawlers sin JS no ven el schema
    (bug encontrado y corregido en /segunda-opinion-oncologica, Jul 2026)
- El componente `<Script>` (next/script) solo es válido para JS externo con lifecycle (GA, chat widgets, etc.)
- **FAQ schema SIEMPRE sincronizado con las FAQs visibles del Content**: mismas preguntas,
  mismos textos (requisito de Google para rich results). Al agregar/editar una FAQ en el
  Content, actualizar el faqSchema del page.tsx en la misma tarea. (En /holep el schema
  exponía 5 de 17 FAQs ya escritas — corregido Jul 2026; en nov 2026 otras 24 páginas seguían
  distintas — corregidas.) **Verificar con `node scripts/check-faq-sync.mjs`** (preguntas y
  respuestas; `--fix` reescribe el schema desde el texto visible). Correrlo antes de cada commit
  que toque FAQs y en la auditoría semanal.
- **Las respuestas de FAQ deben estar en el HTML:** usar `<div hidden={!open}>`, nunca
  `{open && ...}`, que deja la respuesta fuera del HTML hasta el clic y Google no la lee.
  Aplica también a otros acordeones con contenido clínico.

- **Revisión médica (dic 2026):** `src/lib/revision.ts` es la fuente única de la fecha de cada página
  clínica: alimenta `<RevisionMedica />` (visible) y `...revisionSchema("/ruta")` dentro del
  `MedicalWebPage` (`reviewedBy` → `#dr-quiroz`, `lastReviewed`). **Al cambiar el contenido clínico de
  una página, actualizar su fecha ahí.** Página clínica nueva: agregarla al mapa (si falta, el build
  falla a propósito), insertar `<RevisionMedica />` tras el hero y el spread en su `MedicalWebPage`.
- **Valores válidos de schema.org (auditoría dic 2026, 37 rutas):** `medicalSpecialty` solo
  `https://schema.org/Urologic` / `Oncologic`; no existen `procedureType` libres, `indication` en
  procedimientos, `prevention` (usar `primaryPrevention`), `possibleCause` en condiciones (usar `cause`)
  ni `performer`. Para `alumniOf`/`worksFor` el Physician debe ser `["Physician", "Person"]`.
  Validar con validator.schema.org al tocar schemas.

### Imágenes
- ✅ Siempre usar `<Image>` de `next/image` (genera WebP/AVIF, srcset, lazy automático)
- ✅ El LCP element de cada página DEBE tener `priority` (Navbar + hero son siempre LCP)
- ✅ Incluir `sizes` para imágenes responsive: `sizes="(max-width: 1024px) 90vw, 45vw"`
- ❌ NUNCA usar `<img>` nativo para imágenes de contenido (solo SVGs inline justifican `<img>`)
- Imágenes >500 KB deben re-exportarse en WebP antes de subir a `/public`

### Lighthouse — cómo correr sin falsos positivos
Kaspersky inyecta JS/CSS **a nivel de red**, así que deshabilitar extensiones no basta: hay que
bloquear su dominio. Sin eso, Lighthouse reporta 251 KB de CSS "sin usar", 2.4 s de render-blocking
y Best Practices 81 que no son del sitio (Nov 2026: home 76 contaminado → 96 limpio).
Comando correcto:
```
npx lighthouse https://urologiaroboticaleon.com/ --output=json \
  --output-path="C:\Users\aqc_a\lh-report.json" \
  --chrome-flags="--headless --no-sandbox --disable-extensions --disable-gpu" \
  --only-categories=performance,accessibility,best-practices,seo   --blocked-url-patterns="*kaspersky-labs.com*"
```
Línea base de producción, móvil y sin Kaspersky (5 nov 2026, antes de corregir el H1): home 96 ·
/valores-antigeno 97 · /holep 89 · /cancer-prostata 73 (LCP 8 s). Accesibilidad 96-97, Best Practices
100, SEO 100.
Auditoría 17 nov 2026 (producción): home 93 · /cancer-prostata 96 (LCP 2.2 s) · /holep 97 ·
/que-hace-un-urologo 98 · /cancer-prostata-avanzado 98. Accesibilidad, Best Practices y SEO en 100.

### LCP — el H1 no puede depender de una animación
En las páginas interiores el LCP es el H1. Si está dentro de un `motion.*` con `initial` en opacidad
0, no aparece hasta que carga el JS (caso: LCP de 8 s en /cancer-prostata, 14 páginas afectadas,
corregido Nov 2026). El contenedor del hero usa `initial={false}`.

## Páginas existentes
| Ruta | Archivo |
|---|---|
| `/` | `app/page.tsx` |
| `/cancer-prostata` | `app/cancer-prostata/` |
| `/cancer-renal` | `app/cancer-renal/` |
| `/cancer-vejiga` | `app/cancer-vejiga/` |
| `/hiperplasia-prostatica-benigna` | `app/hiperplasia-prostatica-benigna/` |
| `/holep-cirugia-laser` | `app/holep-cirugia-laser/` |
| `/calculos-renales` | `app/calculos-renales/` |
| `/disfuncion-erectil` | `app/disfuncion-erectil/` |
| `/infeccion-urinaria` | `app/infeccion-urinaria/` |
| `/medicamentos-prostata` | `app/medicamentos-prostata/` |
| `/vph-en-hombres` | `app/vph-en-hombres/` |
| `/verrugas-genitales` | `app/verrugas-genitales/` |
| `/sobre-mi` | `app/sobre-mi/` |
| `/segunda-opinion-oncologica` | `app/segunda-opinion-oncologica/` |
| `/cancer-testicular` | `app/cancer-testicular/` |
| `/pet-psma-leon` | `app/pet-psma-leon/` |
| `/resonancia-magnetica-prostata` | `app/resonancia-magnetica-prostata/` |
| `/hematuria` | `app/hematuria/` |
| `/uroflujometria-leon` | `app/uroflujometria-leon/` (estudio — sub-página, sin card en home) |
| `/que-es-la-prostata` | `app/que-es-la-prostata/` (pilar informativo — card en home Cat. 2) |
| `/rezum-prostata` | `app/rezum-prostata/` (tratamiento HPB — card en home Cat. 2; Rezum para próstatas chicas-medianas, HoLEP para grandes) |
| `/prevencion-cancer-prostata` | `app/prevencion-cancer-prostata/` (sub-página de /cancer-prostata — sin card, marco de detección/evidencia) |
| `/valores-antigeno-prostatico-edad` | `app/valores-antigeno-prostatico-edad/` (sub-página de /cancer-prostata — sin card; tabla por edad, total/libre, densidad; enlazada desde el bloque "antes de la biopsia" de /cancer-prostata y desde /prevencion-cancer-prostata) |
| `/cuestionario-ipss-prostata` | `app/cuestionario-ipss-prostata/` (herramienta — sub-página del hub HPB, sin card; enlazada desde HPB, medicamentos, Rezum y uroflujometría) |
| `/que-hace-un-urologo` | `app/que-hace-un-urologo/` (pilar general — sin card; prioridad SEO del Dr.; link en footer, home, /agendar y /que-es-el-rinon; menciona consulta desde $1,000 MXN; cubre también "qué es un urólogo y en qué se especializa", cómo se forma y el chequeo urológico (#chequeo-urologico, dic 2026) — no crear otra página para esa intención, se canibalizarían) |
| `/resena` | `app/resena/` (noindex, NO va en sitemap — destino de los QR para pedir reseñas en Google) |
| `/biopsia-de-prostata` | `app/biopsia-de-prostata/` (sub-página de /cancer-prostata — sin card; enlazada desde Diagnóstico y la FAQ de costo de /cancer-prostata, /resonancia-magnetica-prostata y /valores-antigeno-prostatico-edad) |
| `/cancer-prostata-avanzado` | `app/cancer-prostata-avanzado/` (sub-página de /cancer-prostata — sin card; enlazada desde la FAQ de supervivencia de /cancer-prostata y desde el resultado de /pet-psma-leon; cross-link a segunda opinión) |
| `/prostatitis` | `app/prostatitis/` |
| `/que-es-el-rinon` | `app/que-es-el-rinon/` (pilar informativo renal — card en home Cat. 4) |
| `/dolor-de-rinon` | `app/dolor-de-rinon/` (síntoma — card en home Cat. 4) |
| `/vasectomia` | `app/vasectomia/` (procedimiento — card en home Cat. 3) |
| `/balanitis` | `app/balanitis/` (pilar salud del pene — card en home Cat. 3) |
| `/granitos-en-el-pene` | `app/granitos-en-el-pene/` (satélite de /balanitis — sin card, enlaza a VPH/verrugas) |
| `/agendar` | `app/agendar/` |
| `/citas` | `app/citas/` (noindex, NO va en sitemap — destino del QR de las tarjetas de presentación: `urologiaroboticaleon.com/citas?utm_source=tarjeta`; botón "Guardar contacto" → `/dr-alejandro-quiroz.vcf`, generado desde contactos.ts) |
| `/gracias` | `app/gracias/` (noindex — post-conversión, NO va en sitemap) |
| `/aviso-de-privacidad` | `app/aviso-de-privacidad/` |
| `/en/international-patients` | `app/en/international-patients/` (única página en inglés) |

## Arquitectura de Información — Categorías de Especialidades (Junio 2026)

### Decisión
El sitio creció de 12 a 14+ páginas sin una arquitectura de categorías, lo que
generó páginas huérfanas sin acceso desde el home (caso: /cancer-vejiga y
/cancer-testicular no tenían ningún link desde la página principal).

A partir de esta fecha, TODA página nueva de condición/especialidad debe
clasificarse en una de las siguientes categorías y añadirse a su bloque
correspondiente en la sección "Especialidades" del home (`src/app/HomeContent.tsx`):

**Categoría 1 — Oncología Urológica** ← acento dorado
Cáncer de próstata, renal, vejiga, testicular, y cualquier futura página
oncológica (ej. biopsia de fusión). La página /segunda-opinion-oncologica
recibe tratamiento especial como banda destacada dentro de esta categoría, no
como card individual más.

**Excepción documentada (Jul 2026):** las páginas de **estudios/técnicas** son
sub-páginas de su hub, NO condiciones: no llevan card en el home, se acceden desde
links dentro de las páginas clínicas relacionadas.
- /pet-psma-leon y /resonancia-magnetica-prostata → hub /cancer-prostata (PET-PSMA
  desde su sección y FAQ; la RM desde la sección de diagnóstico).
- /valores-antigeno-prostatico-edad → hub /cancer-prostata (paso 1 del bloque
  "¿Te salió el antígeno prostático (PSA) elevado?" en Diagnóstico) y
  /prevencion-cancer-prostata. Por su intención de búsqueda también lleva un link de
  texto permanente en el home, debajo de "Consultas frecuentes" (sigue sin card).
- /biopsia-de-prostata → hub /cancer-prostata (recorrido: antígeno → valores → resonancia → biopsia).
- /cancer-prostata-avanzado → hub /cancer-prostata (enfermedad avanzada/metastásica).
- /cuestionario-ipss-prostata → hub de próstata benigna (herramienta interactiva, misma regla).
- /uroflujometria-leon → hub de próstata benigna: enlazada desde
  /hiperplasia-prostatica-benigna (sección de diagnóstico) y /medicamentos-prostata
  (sección de uroflujometría). Enlaza a HPB, HoLEP, cáncer de próstata y cálculos.

Este es el patrón para futuras páginas de estudios/técnicas que pertenecen a un hub
(ver checklist).

**Categoría 2 — Próstata (no oncológica)** ← acento quirurgico
¿Qué es la próstata? (pilar), HPB, prostatitis, HoLEP, Rezum, medicamentos para
próstata, y futuras páginas de próstata benigna. Escalera de tratamiento del
crecimiento: medicamentos → Rezum (chicas-medianas, preserva eyaculación) → HoLEP
(grandes, definitivo). Cat. 2 en 6 cards (Oct 2026).

**Categoría 3 — Salud Sexual y Urológica General** ← acento quirurgico
Disfunción eréctil, VPH, verrugas genitales, infección urinaria, vasectomía,
balanitis, y futuras condiciones de salud sexual o urológica general. Mini-clúster
de "salud del pene": balanitis (pilar, con card) + granitos-en-el-pene (satélite,
sin card) enlazan entre sí y con VPH/verrugas.

**Categoría 4 — Riñón y Vías Urinarias** ← acento quirurgico (implementada Jul 2026)
Pilar /que-es-el-rinon, dolor de riñón, cálculos renales, hematuria, y futuras
páginas renales/de vías urinarias NO oncológicas. El cáncer renal permanece en
Categoría 1 (Oncología). Se creó al separar el clúster renal de la Cat. 3, que
había llegado a 8 cards.

**Categoría 5 — Recursos y Educación (futura, aún sin implementar)**
Reservada para cuando se active el blog (Fase 3 del roadmap). No crear esta
sección en el home todavía.

### Checklist obligatorio para páginas nuevas
Este es el checklist ÚNICO y completo. Una página nueva no está terminada hasta
cumplir los 8 puntos (los huecos de este checklist causaron todas las páginas
huérfanas y schemas rotos corregidos en Jun-Jul 2026):

1. **Clasificar:** ¿es condición/especialidad (→ card en el home, en su categoría)
   o sub-página de un hub (estudios/técnicas, ej. /pet-psma-leon → sin card, pero
   con link visible desde su hub)?
2. **Links entrantes:** además del home o hub, linkearla desde al menos UNA página
   clínicamente relacionada. Ninguna página puede quedar accesible solo desde el
   sitemap. Validar coherencia médica de cada cross-link (ej. NO renal→PET-PSMA).
3. **Cross-link a /segunda-opinion-oncologica** SI es condición oncológica.
4. **sitemap.ts** actualizado.
5. **JSON-LD:** `<script>` nativo (nunca next/script) y **FAQ schema idéntico a
   las FAQs visibles del Content** — misma lista, mismos textos. Si es clínica: fecha en
   `src/lib/revision.ts`, `<RevisionMedica />` y `...revisionSchema()` en su `MedicalWebPage`.
6. **Reglas editoriales aplican también a metadata:** title, description, keywords,
   OG y schemas siguen las mismas prohibiciones que el contenido visible.
7. **Actualizar la tabla "Páginas existentes"** de este archivo en la misma tarea.
8. **Evaluar dropdown del navbar** si una categoría supera 5-6 páginas.

### Interlinking estratégico (Julio 2026)
Fortalecimiento de las 4 páginas prioritarias (HoLEP, cáncer de próstata,
cáncer renal, segunda opinión) en 3 fases:
- **Fase 1 — links internos:** columna "Especialidades" en el Footer con las 4
  páginas prioritarias (links sitewide); HBP → HoLEP dentro de la tarjeta del
  tratamiento; medicamentos-prostata → HoLEP como CTA primario en Alternativas;
  cancer-vejiga ↔ cancer-renal recíproco.
- **Fase 2 — SEO técnico:** FAQ schema de HoLEP sincronizado 5→17; schemas
  MedicalCondition/MedicalWebPage enriquecidos en próstata; fix de `<Script>`
  → `<script>` nativo en segunda opinión.
- **Fase 3 — contenido:** próstata 7→11 FAQs; segunda opinión 8→10 FAQs.

Regla derivada: al crear cross-links entre páginas clínicas, validar coherencia
médica (ej. NO linkear cáncer renal → PET-PSMA: el PSMA es específico de próstata).

### Pendiente de evaluar
- **Reorganización Cat. 3 → resuelta (Jul 2026):** se creó la Categoría 4 "Riñón y
  Vías Urinarias" moviendo cálculos, hematuria, ¿qué es el riñón? y dolor de riñón;
  Cat. 3 quedó con disfunción, VPH, verrugas e infección (4 cards). El home ahora
  tiene 4 categorías clínicas de ~4 cards cada una.
- **Dropdown del navbar → implementado (Oct 2026):** al llegar Cat. 2 y Cat. 3 a 6
  cards cada una, "Especialidades" pasó de anchor simple a mega-menú (dropdown desktop
  con las 4 categorías + menú hamburguesa en móvil). Al agregar/quitar una página CON
  card, actualizar también el arreglo `ESPECIALIDADES` en `Navbar.tsx` (es la misma
  lista que los cards del home — mantener en sincronía).

## Reglas editoriales / médico-legales
- ❌ NO usar: "el mejor", "garantizado", "100% seguro", "cura definitiva"
- ❌ NO prometer resultados clínicos individuales
- ✅ SÍ usar: "basado en evidencia científica", "en la mayoría de los pacientes", "con intención curativa"
- ✅ El CTA primario siempre debe ir a **WhatsApp**, no a Doctoralia
- ✅ Doctoralia va como CTA secundario o en el footer
- **Alcance:** estas reglas aplican a TODO el output indexable, no solo al contenido
  visible: metadata (title, description, keywords), OG/Twitter cards y schemas
  JSON-LD. (Caso corregido Jul 2026: keyword "mejor cirugia prostata grande" en
  metadata de /holep.)
- **Búsquedas de "remedios naturales / suplementos / ajo para X":** son de alto
  volumen pero NO se atienden promoviendo remedios sin evidencia (choca con COFEPRIS
  y con la credibilidad del médico). Se capturan con **marco de evidencia**: una
  sección tipo "mitos vs. evidencia" que responde con honestidad (qué no funciona y
  qué sí) y redirige a evaluación real. (Aplicado Jul 2026 en /que-es-la-prostata,
  sección "¿Qué es bueno para la próstata? Evidencia y mitos".)

- **PET-PSMA (Nov 2026):** el Dr. **no realiza** el estudio. Toda mención debe dejar claro que se
  hace en unidades de medicina nuclear externas y que nosotros "lo solicitamos cuando está indicado,
  interpretamos los resultados y normamos el manejo". No usar "disponible en León", "contamos con" ni
  "coordina". Tampoco "el estudio más preciso": usar "uno de los más precisos" o citar datos
  (proPSMA, Lancet 2020: exactitud 92% vs 65%).

## Experiencia publicada: serie ThuFLEP (Nov 2026)
Trabajo de la residencia del Hospital General de León (Varela Barraza O, Sánchez Vázquez LG,
Quiroz Compeán A), presentado en el congreso de la SMU 2026; el resumen **no se publica**.
177 operados 2023–2026, 143 analizados, IPSS 17.09→3.99, antígeno 5.47→0.80, estancia 1.03 d.
Se muestra en /holep-cirugia-laser#experiencia y en /sobre-mi (Actividad Académica), con enlace a
la publicación de Instagram. Reglas: citar las cifras tal cual del póster, aclarar que son
resultados de grupo, y no afirmar que HoLEP es "el único" láser para próstatas grandes (el Dr.
opera solo con fibra de tulio en el Hospital General).

## Jerarquía de especialidades para SEO
1. Cáncer de próstata (hub principal)
2. HoLEP / crecimiento prostático (+750% búsquedas — máxima prioridad de crecimiento)
3. Disfunción eréctil + tadalafil (+950% en tadalafil, alto volumen)
4. Infección urinaria (+110%, volumen alto)
5. Cáncer renal / Cáncer de vejiga
6. VPH en hombres / Verrugas genitales
7. Cálculos renales
8. Cirugía robótica — NO usar como keyword principal (volumen bajo, -10% decreciente). Mencionar únicamente dentro de las páginas anteriores como técnica, nunca como página o keyword objetivo propia.

### Terminología: antígeno prostático vs PSA vs APE (Oct 2026)
Google Trends México (12 meses, con contexto médico): "antígeno prostático" 77 ·
"antígeno prostático específico" 15 · "psa próstata" ~0 · "ape próstata" ~0. ("PSA"
solo se infla por calificación de cartas Pokémon; "APE" por búsquedas en inglés.)
- **Término principal:** "antígeno prostático" en encabezados, preguntas de FAQ,
  keywords y ficha de Google Business.
- **Secundario:** "(PSA)" entre paréntesis en la primera mención/encabezado, porque
  es lo que viene impreso en el resultado de laboratorio. En el cuerpo del texto,
  después de esa primera mención, se puede seguir usando "PSA".
- **APE:** jerga de laboratorio, no posicionar.
- Oportunidades de contenido en ascenso: "valores de antígeno prostático según
  edad" (+130%), "antígeno prostático específico total y libre" y "qué es el
  antígeno prostático específico" → cubiertas en /valores-antigeno-prostatico-edad
  (Oct 2026), con una sección y una FAQ para cada una.

## Imágenes disponibles en /public/images/
- `foto-para-web.png` — foto principal del Dr. (hero home)
- `dr-quiroz-profesional.jpg` — foto profesional alternativa
- `foto con davinci.jpg` — con consola robótica Da Vinci
- `Foto atras davinci.jpg` — atrás del sistema Da Vinci
- `rezum-mecanismo-3-pasos.webp` — ilustración original (no es asset de Boston
  Scientific) del mecanismo del Rezum en 3 pasos; usada en /rezum-prostata,
  sección "¿Cómo funciona?"

## Estado de seguridad (npm audit)

Última revisión: **17 diciembre 2026**.

| Fecha | Antes | Después | Acción |
|---|---|---|---|
| Jul 2026 | 6 (5 high, 1 critical) | 17 high, **0 critical** | `npm audit fix` (no-breaking, solo `package-lock.json`) |
| 4 nov 2026 | 23 (1 critical, 6 high, 16 moderate) | 14 moderate, **0 high, 0 critical** | `npm audit fix` + piso de `next` a `^16.4.5` en package.json |
| 5 nov 2026 | 14 moderate | 8 moderate | `eslint-config-next` 15.5.2 → 16.4.5 + `eslint.config.mjs` a formato flat nativo |
| 17 nov 2026 | 7 moderate | **0** | `npm audit fix` (solo `package-lock.json`: la cadena de @typescript-eslint publicó su corrección) |
| 8 dic 2026 | 3 (1 critical `cross-spawn`, 1 high `tar`, 1 low `minimatch`) | **0** | `npm audit fix` + Tailwind 4.1.12 → 4.3.5 dentro de `^4` (la 4.3 ya no depende de `tar`). Solo `package-lock.json`; axe sin hallazgos en 37 rutas |
| 17 dic 2026 | 1 moderate (`semver` en plugins de ESLint) | **0** | `npm audit fix` (solo `package-lock.json`) |

**Resuelto en nov 2026:** `next` 16.2.12 → **16.4.5**. La versión anterior tenía
avisos críticos de ejecución remota de código, entre ellos en el optimizador de
imágenes (SVG/AVIF), que corrigen 16.3.x y 16.4.1+. Con esto salieron también los
`postcss` y `sharp` embebidos. Se subió el piso del rango en package.json para que
un lockfile regenerado no pueda volver a una versión vulnerable.

**Sin vulnerabilidades pendientes** (17 dic 2026). `npm run lint` reporta 82 errores de `react/no-unescaped-entities` (comillas en texto): solo estilo,
no afectan el build.

Regla: todo cambio publicado que pueda mover Search Console (title, H1/H2, textos de la home, páginas
nuevas) se anota con fecha y hora en vivo en `docs/cambios-seo.md`.

Regla: la auditoría semanal sigue `docs/auditoria-semanal.md` (revisión técnica + una página clínica
por semana en rotación; reportes en `docs/auditorias/`). Correr `npm audit fix` (sin `--force`), probar con
build + recorrido de las rutas del sitemap, y actualizar esta tabla. `--force` está
prohibido salvo decisión explícita — degradaría Next.js. No dejar pasar meses: entre
julio y noviembre 2026 el aviso de Next pasó de high a critical sin que se revisara.

## Enrutamiento de WhatsApp y Sistema de Agendamiento (Julio 2026)

### Decisión operativa
Los CTAs de WhatsApp del sitio se enrutan según destino:
- CTAs de sede específica → WhatsApp de la asistente de cada sede
  (Ángeles: 52 479 103 7564 · Muguerza: 52 477 235 1442)
- CTAs de segunda opinión oncológica → WhatsApp personal del Dr. Quiroz
  (52 477 633 0492) — paciente de mayor valor, respuesta personal del Dr.
- CTA del resultado de /cuestionario-ipss-prostata → WhatsApp del Dr. Quiroz (52 477 633 0492,
  decisión del Dr.), con mensaje precargado que incluye puntaje y calidad de vida. El evento GA4 usa
  `motivo="ipss-resultado"` sin puntaje: no se envían datos de salud a Analytics, y las respuestas no
  se guardan
- CTAs genéricos → modal SedeSelector → asistente de la sede elegida

Los números viven en `src/lib/contactos.ts`. NUNCA hardcodear números en
componentes o páginas.

**Tracking:** el parámetro `sede` del evento GA4 refleja la sede real elegida
("angeles" / "muguerza") o "dr-directo" en los CTAs de segunda opinión.

### Formulario /agendar
- Envía email vía Resend (API key en env `RESEND_API_KEY`)
- **Destinatario TEMPORAL: aqc.alejandr@gmail.com** — Resend gratuito sin dominio
  verificado solo permite enviar al correo de la cuenta. Revertir a
  urologoquiroz@gmail.com (EMAIL_CONTACTO) cuando el dominio esté verificado
  (bloqueado por limitación de Wix DNS)
- Anti-spam: campo honeypot `website` (si viene lleno → 200 sin enviar)
- Redirige a /gracias, que dispara el evento GA4 `conversion_contact` una sola vez y **solo si la visita
  viene de un envío real** (marca `CONVERSION_PENDIENTE` en sessionStorage que pone /agendar; dic 2026).
  Abrir /gracias desde el historial, con "atrás" o recargando no cuenta. Sin sessionStorage se cuenta igual.
- `conversion_contact` es la conversión principal para Google Ads (Smart Bidding)
- /gracias tiene `robots: noindex` y NO va en el sitemap
- Remitente actual: onboarding@resend.dev (default de Resend) — migrar a dominio
  propio verificado cuando se configure

### Reseñas de Google (Nov 2026)
Los QR impresos en consultorio apuntan a `/resena/angeles` y `/resena/muguerza`: redirecciones
en `next.config.ts` hacia los enlaces "Pedir reseñas" de cada perfil de Google Business, que viven
en `src/lib/contactos.ts` (`RESENA_ANGELES`, `RESENA_MUGUERZA`). Si Google cambia un enlace, se
actualiza ahí y los QR impresos siguen funcionando. `/resena` es la página para elegir sede.

### QR de tarjetas de presentación (Nov 2026)
El QR impreso apunta a `https://urologiaroboticaleon.com/citas?utm_source=tarjeta` (en GA4, fuente
"tarjeta"; eventos `click_whatsapp` con motivo `citas-tarjeta`). **No cambiar ni borrar la ruta `/citas`:**
hay tarjetas impresas. Se usa el dominio propio (no un sitio de terceros) para poder cambiar el destino
sin reimprimir. La página usa `<a href>` normales que funcionan sin JavaScript, y Vercel conserva el
último despliegue bueno si un build falla. El riesgo real es el dominio: mantener la renovación
automática activa. Las tarjetas deben llevar también un teléfono impreso como respaldo.

### Costos publicados (decisión del Dr., nov 2026)
- Consulta desde **$1,000 MXN** → /que-hace-un-urologo (texto visible y FAQ).
- Biopsia de próstata desde **$18,000 MXN**, incluye sala, anestesiología, equipo rentado y
  patología → /biopsia-de-prostata y FAQ de costo de /cancer-prostata.
- Prostatectomía radical desde **$300,000 MXN** → FAQ de costo de /cancer-prostata. La robótica se hace
  con el sistema Da Vinci en **Hospital Ángeles León** (dato del Dr., dic 2026).
- HoLEP desde **$90,000 MXN** → sección #costo y FAQ de costo de /holep-cirugia-laser (el monto final
  depende del tamaño de la próstata, días de estancia y hospital; cotización en consulta).
- Cálculos renales: **sin costo publicado** (decisión del Dr.). Se explica que la variedad de
  procedimientos y modificaciones cambia el costo y que se cotiza en consulta.
Si un costo cambia, actualizar todas esas ubicaciones y correr `scripts/check-faq-sync.mjs --fix`.

### Aseguradoras (decisión del Dr., dic 2026)
Lista en `ASEGURADORAS` (`src/lib/contactos.ts`): GNP Seguros, AXA Seguros, MetLife México, Seguros
Monterrey New York Life, Bupa, Allianz, Mapfre, Seguros Atlas, Seguros Inbursa, BBVA Seguros, Sofía Seguros (dic 2026) y Red Médica de la
Universidad de Guanajuato. **El Dr. atiende a pacientes de cualquier aseguradora**: llena el informe y
negocia con ella. Convenio formal de pago directo solo con Sofía Seguros y Red Médica UG, pero **por
decisión del Dr. (dic 2026) no se separan en el sitio** (separarlas haría dudar a pacientes que igual
atiende). Política en ambas sedes: **consulta** con pago en consultorio, factura (CFDI) e informe médico
para reembolso; **cirugías y procedimientos**: "llenamos el informe y hacemos el trámite con tu
aseguradora; según tu póliza, pago directo (carta pase) o reembolso". No prometer pago directo a todas. Siempre con la nota "Sujeto a autorización y a las condiciones de cada
póliza". Se muestra en el home (#aseguradoras, sección Ubicaciones) y alimenta `paymentAccepted` del
schema (`PAGO_ASEGURADORAS`). No prometer pago directo en consulta.

### Biopsia de próstata: cómo se presenta
El Dr. hace la biopsia **transrectal** con **fusión cognitiva** (estudia la resonancia y dirige
muestras con el ultrasonido). La vía transperineal la refiere a otro sitio: en el sitio se presenta
solo como "biopsia de próstata", sin mencionar la vía. No describirla como fusión por software.

### Regla para futuras páginas
Todo CTA nuevo de WhatsApp debe clasificarse: ¿sede específica, segunda opinión,
o genérico? y usar el número/selector correspondiente (`WAButton telefono={...}`,
`WAButtonConSelector` o `WASelectorLink`). Todo formulario nuevo debe redirigir
a /gracias para aprovechar el evento de conversión.

## Página en inglés — international patients (Julio 2026)

### Decisión (basada en datos, no traducir el sitio completo)
GA4 (3–30 jul 2026) mostró **24 de 25 conversiones (96%) desde México**; EE. UU.
aportó 10 usuarios y 1 conversión, con la mitad de interacción, y "país ≠ idioma"
(probable diáspora hispanohablante). Traducir las ~20 páginas + hreflang +
mantenimiento duplicado NO tiene ROI para ese volumen.

**Respuesta proporcional:** UNA sola página en inglés, `/en/international-patients`,
como puente para expats/pacientes internacionales. NO es i18n del sitio.

### Reglas de esta página
- Es autocontenida: **no enlaza a las páginas en español** (no volcar lectores en
  inglés a contenido en español). Su conversión es WhatsApp.
- **Enrutamiento de CTAs → WhatsApp directo del Dr.** (`telefono={WA_DR}`,
  `sede="dr-directo"`), NO el SedeSelector: las asistentes son hispanohablantes y el
  Dr. atiende en inglés. Misma lógica que segunda opinión.
- `<main lang="en">` marca la región en inglés (el `<html lang="es">` global no cambia).
- Descubrible vía link discreto "English" en el Footer (sitewide). Si algún día los
  datos muestran demanda real en inglés, evaluar un toggle "EN" en el navbar.
- Si se agregan más páginas en inglés, anidarlas bajo `/en/` y recién entonces
  considerar hreflang formal.

## Git
- Repo: `https://github.com/fquirozcompean-lab/urologia-robotica-leon`
- Branch principal: `main`
- Deploy automático en Vercel al hacer push a main

## Regla de eliminación de features
Al eliminar un componente o feature, eliminar en la MISMA tarea todo su árbol de
dependencias: endpoints API que solo él consumía, libs/helpers exclusivos, assets
en /public que solo él usaba, y dependencias de package.json que quedan sin uso.
Verificar con grep antes de dar por terminado: el nombre del feature no debe
aparecer en ningún archivo de src/.
(Caso: MedicalAIAgent se eliminó pero /api/medical-chat, medicalKnowledgeBase.ts
y @anthropic-ai/sdk quedaron huérfanos ~7 meses hasta la auditoría de Jul 2026.)

## Mantenimiento de este archivo
Este archivo es la fuente de verdad del proyecto. Cada vez que completes una tarea que:
- agregue o elimine una página
- agregue, elimine o renombre un componente
- cambie una regla editorial o médico-legal
- cambie la estrategia de keywords/SEO
- cambie cualquier dato de contacto, hospital o credencial
- actualice una versión del stack (framework, librerías principales)

...debes actualizar la sección correspondiente de CLAUDE.md como parte de la misma tarea, antes de dar la tarea por terminada. Si no estás seguro de si un cambio amerita actualizar este archivo, pregunta antes de continuar.
