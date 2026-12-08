# Auditoría semana 1 — /cancer-prostata (8 dic 2026)

## Técnica (todo el sitio)
- **npm audit:** 3 vulnerabilidades nuevas desde el 17 nov: `cross-spawn` (crítica), `tar` (alta) y
  `minimatch` (baja). Todas de herramientas de compilación, no del código que corre en el sitio.
  `npm audit fix` corrigió dos; `tar` venía de Tailwind 4.1.12 y se quitó al actualizar Tailwind a
  4.3.5 (dentro del rango `^4`). Resultado: **0 vulnerabilidades**.
- Build correcto, FAQs sincronizadas, axe y desbordamiento sin hallazgos en las 37 rutas (escritorio
  y móvil) después de la actualización.

## Página: hallazgos

### A. Corregir (errores o incoherencias). Propuesta lista para aplicar
1. **"Ver perfil completo" lleva al inicio (`/`)**, no a `/sobre-mi`.
2. **Formación en robótica atribuida al INCan** (hero y tarjeta de prostatectomía): dice "cirujano
   robótico formado en el INCan y Hospital Albert Einstein". Lo exacto: oncología en el INCan y
   cirugía robótica en el Einstein.
3. **Biopsia "con anestesia local o sedación"** (FAQ) contradice /biopsia-de-prostata y el costo
   publicado, que incluyen anestesiología: se hace con sedación.
4. **"Solicite su antígeno anual a partir de los 50"** contradice lo publicado en el chequeo
   urológico (cada 1 a 2 años; más espaciado si el valor es muy bajo) y las guías actuales.
5. **"El PSA cae a cero días después de la cirugía"**: se vuelve indetectable en las semanas
   siguientes (se mide a las 6 semanas aprox.).
6. **"…confirmar que el tratamiento propuesto es el mejor para tu caso"** (bloque de segunda
   opinión): la regla editorial prohíbe "el mejor" → "el adecuado para tu caso".
7. **"¿Puedo curarme…? Sí."**: respuesta absoluta y pone la vigilancia activa como vía de curación.
   Propuesta: "En la mayoría de los casos detectados en etapa localizada, sí: el tratamiento tiene
   intención curativa…".
8. **Estadificación TNM "con RM pélvica y gammagrafía ósea"**: omite tomografía y PET-PSMA, que la
   misma página recomienda más abajo.
9. **"Ascendencia afroamericana"** → "ascendencia africana" (término de las guías; en México
   "afroamericana" confunde).
10. **Tono mezclado:** "solicite", "consulte", "no espere", "agende" (usted) en una página escrita
    de tú.
11. **Seguros (FAQ):** no menciona la política nueva; enlazar a /#aseguradoras con las modalidades.

### B. Datos a verificar por el Dr. (no los cambio sin confirmación)
1. **"Segunda causa de muerte por cáncer en varones"**: en México, según GLOBOCAN 2022 e INEGI, el
   cáncer de próstata es la **primera** causa de muerte por cáncer en hombres. "Segunda" es el dato
   de EE. UU.
2. **"1 de cada 8 hombres"**: es la cifra de EE. UU. (American Cancer Society). Propuesta: citarla
   como tal o usar el dato de México.
3. **"~95% de los casos en etapa inicial no presentan síntomas"**: cifra sin fuente; propuesta "la
   gran mayoría".
4. **"Prostatectomía robótica (Da Vinci)"** y "Da Vinci" en metadata: ¿en qué hospital de León
   operas con robot? Si no siempre es robótica, decir "robótica o laparoscópica según el caso".
5. **Dieta y obesidad como factor de riesgo**: la evidencia de dieta es débil; la obesidad se asocia
   más a formas agresivas. Propuesta de redacción más prudente.

### C. Mejoras (opcionales)
1. **FAQ nueva "¿Qué significa el Gleason / ISUP de mi biopsia?"**: búsqueda frecuente que la
   página menciona pero no explica.
2. **Costo de la prostatectomía:** la FAQ no da cifra. ¿Quieres publicar un "desde", como en HoLEP y
   biopsia?
3. **Title:** "Cáncer de Próstata en León | Cirugía Robótica — Dr. Quiroz" → "Cáncer de Próstata en
   León | Urólogo Oncólogo — Dr. Quiroz" (cirugía robótica es keyword de bajo volumen, regla 8 de
   CLAUDE.md). La OG menciona solo Hospital Ángeles: agregar Muguerza.
4. **Hormonoterapia:** "LHRH" → "análogos o antagonistas de LHRH"; "tratamiento con PSMA" → "terapia
   con radioligandos dirigidos a PSMA (lutecio-177)".
5. Emojis de la sección de cirugía robótica: marcarlos como decorativos para lectores de pantalla.

## Decisiones del Dr. (8 dic 2026)
- Sección A (11 errores): aplicada.
- B1: "primera causa de muerte por cáncer en hombres en México", citando GLOBOCAN 2022 e INEGI.
- B2: se deja "1 de cada 8 hombres".
- B3: "~95%" sin fuente → "la gran mayoría".
- B4: prostatectomía robótica con Da Vinci en Hospital Ángeles León.
- B5: factor de riesgo reescrito como "obesidad y estilo de vida".
- C1: FAQ del Gleason/ISUP (19 FAQs).
- C2: costo de la prostatectomía desde $300,000 MXN.
- C3: title pendiente (se le explicó al Dr.). La OG ya menciona Muguerza.
- C4 y C5: aplicados.
- Fecha de revisión en revision.ts: 2026-12-08.
