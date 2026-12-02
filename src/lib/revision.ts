// Revisión médica (E-E-A-T) de las páginas clínicas: fuente única para el bloque visible
// <RevisionMedica /> y para `reviewedBy` / `lastReviewed` del schema MedicalWebPage.
//
// REGLA: al cambiar el contenido clínico de una página, actualizar aquí su fecha (AAAA-MM-DD)
// en la misma tarea. La fecha es la del último cambio de contenido aprobado por el Dr.

export const DR_ID = "https://urologiaroboticaleon.com/#dr-quiroz";

export const REVISIONES: Record<string, string> = {
  "/balanitis": "2026-11-07",
  "/biopsia-de-prostata": "2026-11-17",
  "/calculos-renales": "2026-11-20",
  "/cancer-prostata": "2026-11-17",
  "/cancer-prostata-avanzado": "2026-11-17",
  "/cancer-renal": "2026-11-17",
  "/cancer-testicular": "2026-11-07",
  "/cancer-vejiga": "2026-11-07",
  "/cuestionario-ipss-prostata": "2026-11-07",
  "/disfuncion-erectil": "2026-11-07",
  "/dolor-de-rinon": "2026-11-07",
  "/granitos-en-el-pene": "2026-11-07",
  "/hematuria": "2026-11-07",
  "/hiperplasia-prostatica-benigna": "2026-11-17",
  "/holep-cirugia-laser": "2026-11-20",
  "/infeccion-urinaria": "2026-11-20",
  "/medicamentos-prostata": "2026-11-07",
  "/pet-psma-leon": "2026-11-17",
  "/prevencion-cancer-prostata": "2026-11-07",
  "/prostatitis": "2026-11-07",
  "/que-es-el-rinon": "2026-11-07",
  "/que-es-la-prostata": "2026-11-07",
  "/que-hace-un-urologo": "2026-11-20",
  "/resonancia-magnetica-prostata": "2026-11-17",
  "/rezum-prostata": "2026-11-07",
  "/segunda-opinion-oncologica": "2026-11-07",
  "/uroflujometria-leon": "2026-11-07",
  "/valores-antigeno-prostatico-edad": "2026-11-17",
  "/vasectomia": "2026-11-07",
  "/verrugas-genitales": "2026-11-07",
  "/vph-en-hombres": "2026-11-07",
};

/** Campos `reviewedBy` y `lastReviewed` para el MedicalWebPage de una ruta. */
export function revisionSchema(ruta: string) {
  const fecha = REVISIONES[ruta];
  if (!fecha) throw new Error(`Falta la fecha de revisión de ${ruta} en src/lib/revision.ts`);
  return {
    reviewedBy: {
      "@type": ["Physician", "Person"],
      "@id": DR_ID,
      name: "Dr. Alejandro Quiroz Compeán",
    },
    lastReviewed: fecha,
  };
}

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/** "2026-11-17" → "noviembre de 2026" (sin depender del idioma del navegador). */
export function mesAnio(fecha: string): string {
  const [a, m] = fecha.split("-");
  return `${MESES[Number(m) - 1]} de ${a}`;
}
