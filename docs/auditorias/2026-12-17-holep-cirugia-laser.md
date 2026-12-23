# Auditoría semana 2 — /holep-cirugia-laser (17 dic 2026)

## Técnica (todo el sitio)
- **npm audit:** 1 vulnerabilidad moderada nueva (`semver` dentro de plugins de ESLint, solo
  herramientas de desarrollo). `npm audit fix` → **0 vulnerabilidades**. Solo `package-lock.json`.
- Build correcto, FAQs sincronizadas, axe y desbordamiento sin hallazgos en las 37 rutas.

## Página: hallazgos

### A. Corregir (propuesta lista para aplicar)
1. **"Es la técnica láser más avanzada"** (¿Qué es HoLEP?): superlativo absoluto, choca con la regla
   editorial y con lo que ya corregimos ("no es la única"). → "una técnica de referencia para…".
2. **"Tasa de reoperación <2% a 10 años — la más baja de todas las técnicas"** (3 lugares): absoluto.
   → "de las más bajas entre las técnicas para crecimiento prostático".
3. **Recuperación contradictoria:** el paso 5 dice "actividades completas en 2 semanas", pero la
   misma página pide no cargar peso, no hacer ejercicio ni tener relaciones durante 4 semanas.
   → "actividades ligeras en 1 semana; esfuerzo, ejercicio y actividad sexual desde las 4 semanas".
4. **Días de sonda y alta contradictorios:** en un lugar "sonda 1-2 días, alta 24-48 h"; en la línea de
   tiempo "Día 2-3: retiro de sonda, alta"; en una FAQ "mejoría al retirar la sonda (día 2-3)". La serie
   ThuFLEP da 1 día de estancia promedio. → unificar en "sonda 1-2 días, alta 24-48 h".
5. **"Consejo Mexicano de Urología"** (FAQ "¿Por qué elegir al Dr. Quiroz?") → "Consejo Nacional
   Mexicano de Urología". Esa FAQ tampoco menciona la serie de 177 casos: agregarla.
6. **"Alta especialidad en Urología Oncológica y Cirugía Robótica"** (bloque del Dr.) → "alta
   especialidad en Urología Oncológica y formación en Cirugía Robótica" (igual que en cáncer de próstata).
7. **Video: "excelentes resultados funcionales"** → frase sin promesa de resultado.
8. **Seguros (recuadro de costo y FAQ):** alinear con la política nueva: "llenamos el informe médico y
   hacemos el trámite con tu aseguradora; según tu póliza, pago directo o reembolso".
9. **Enlaces que faltan:** la página no enlaza a Rezum (próstatas chicas-medianas), al cuestionario
   IPSS, a uroflujometría ni a medicamentos, aunque todas esas enlazan a HoLEP.

### B. Cifras a confirmar por el Dr.
1. **Cáncer incidental "10-15%"** (4 lugares): la literatura reporta rangos amplios (≈5-15%), en su
   mayoría de bajo riesgo. Propuesta: "en una parte de los casos (alrededor de 5 a 15%), casi siempre
   de bajo riesgo".
2. **Eyaculación retrógrada ">90%"**: las series suelen reportar alrededor de 3 de cada 4 pacientes.
3. **Incontinencia "permanente <1%"**: no menciona la incontinencia de esfuerzo transitoria de las
   primeras semanas, que es frecuente tras la enucleación. Propuesta de redacción más completa.
4. **"La cirugía se realiza en Hospital Ángeles León"**: ¿también en Christus Muguerza?
5. **"Consulta inicial por videollamada"** para foráneos: ¿la ofreces?
6. **El video:** ¿eres tú con láser de holmio? (el pie lo afirma).

### C. Mejoras opcionales
1. **FAQ nueva "¿HoLEP o Rezum: cuál me conviene?"** según el tamaño de la próstata y si se quiere
   preservar la eyaculación (escalera de tratamiento del sitio).
2. **Imagen "HoLEP vs TURP" de 3.9 MB** (PNG): reexportar a WebP (regla de CLAUDE.md: > 500 KB).
   El video pesa 9.6 MB pero carga solo al darle play.
3. **Title de 75 caracteres** (Google corta ~60). Sin cambiar mientras el Dr. no lo decida.

## Decisiones del Dr. (17 dic 2026)
- **A (1-9):** aplicar todas.
- **B1:** bajar a "≈5-15%, casi siempre de bajo riesgo" (4 lugares + schema).
- **B2:** dejar ">90%" de eyaculación retrógrada.
- **B3:** agregar la incontinencia de esfuerzo temporal (FAQ y "Qué esperar").
- **B4:** HoLEP en **ambas sedes** (Ángeles y Christus Muguerza).
- **B5:** sí ofrece consulta inicial por videollamada a foráneos.
- **B6:** el video es del Dr. con láser de holmio.
- **C1:** FAQ "¿HoLEP o Rezum: cuál me conviene?" agregada (18 FAQs).
- **C2:** imagen a WebP 1800 px: 3.85 MB → 152 KB; PNG retirado.
- **C3:** title sin cambios.

Aplicado el 17 dic 2026: fecha de revisión 2026-12-17, FAQs sincronizadas, build y axe sin hallazgos.
Bloque nuevo "Antes de decidir la cirugía" con enlaces a IPSS, uroflujometría, medicamentos y Rezum.

### Ajustes finales (23 dic 2026) y publicación
- Cáncer incidental: "muchos de estos tumores son de bajo riesgo, aunque cada hallazgo requiere una
  valoración individualizada".
- Eyaculación retrógrada: "aproximadamente 9 de cada 10 pacientes tras HoLEP convencional", con enlace
  al folleto de pacientes de BAUS (https://www.baus.org.uk/_userfiles/pages/files/Patients/Leaflets/HoLEP.pdf).
- Serie ThuFLEP: 177 pacientes operados (143 analizados), autores Varela Barraza O, Sánchez Vázquez LG,
  Quiroz Compeán A; Congreso SMU 2026. El resumen no está publicado: la referencia verificable es la
  ficha del trabajo en #experiencia y la publicación de Instagram.
- Tiempos de recuperación marcados como orientativos. Fecha de revisión 2026-12-23.
- En vivo el 23 dic 2026 a las 10:37:31. Producción: 18 FAQs = schema, 14 enlaces internos con 200,
  ancla #experiencia correcta, axe escritorio y móvil sin hallazgos.
