import type { Metadata } from "next";
import { revisionSchema } from "@/lib/revision";
import CancerProstataContent from "./CancerProstataContent";

export const metadata: Metadata = {
  title: "Cáncer de Próstata en León | Cirugía Robótica — Dr. Quiroz",
  description:
    "Urólogo oncólogo en León, Gto. Diagnóstico, estadificación y prostatectomía robótica Da Vinci en Hospital Ángeles León. Agenda tu valoración con el Dr. Quiroz.",
  keywords: [
    "cáncer de próstata León",
    "cáncer de próstata Guanajuato",
    "prostatectomía robótica León",
    "tratamiento cáncer próstata León",
    "antígeno prostático elevado León",
    "antígeno prostático específico",
    "PSA elevado León",
    "biopsia de próstata León",
    "urólogo oncólogo próstata León",
    "cirugía robótica próstata León",
    "prostatectomía laparoscópica León",
    "vigilancia activa cáncer próstata",
    "Dr. Quiroz cáncer de próstata",
    "urólogo cáncer próstata Guanajuato",
    "diagnóstico precoz cáncer próstata",
    "RM multiparamétrica próstata León",
    "PET PSMA León",
    "PET PSMA Guanajuato",
    "estadificación cáncer próstata PSMA",
    "gleason próstata León",
    "tratamiento cáncer próstata sin cirugía León",
    "oncología urológica León",
    "costo prostatectomía León",
    "qué significa gleason próstata",
  ],
  openGraph: {
    title: "Cáncer de Próstata en León | Dr. Quiroz Compeán",
    description:
      "Especialista en cáncer de próstata en León, Gto. Prostatectomía robótica de mínima invasión. Consulta en Hospital Ángeles León y Christus Muguerza Altagracia.",
    url: "https://urologiaroboticaleon.com/cancer-prostata",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Alejandro Quiroz Compeán — Cáncer de Próstata León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cáncer de Próstata en León | Dr. Quiroz Compeán",
    description:
      "Diagnóstico y tratamiento del cáncer de próstata en León, Gto. Prostatectomía robótica Da Vinci.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://urologiaroboticaleon.com/cancer-prostata",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿A qué edad debo empezar a hacerme la prueba de antígeno prostático (PSA)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Se recomienda iniciar la detección con PSA a partir de los 50 años en hombres de riesgo promedio. Si tienes antecedentes familiares de primer grado o eres de ascendencia africana, se recomienda desde los 40-45 años. Consulta con el Dr. Quiroz para una evaluación personalizada.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué significa tener el antígeno prostático (PSA) elevado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un antígeno prostático elevado no siempre indica cáncer; puede deberse a hiperplasia prostática benigna (HBP), prostatitis o infección. Por eso el primer paso es repetir el análisis para confirmar la elevación. Si persiste elevado, se complementa con tacto rectal y resonancia magnética multiparamétrica, que ayudan a decidir si es necesaria una biopsia de próstata.",
      },
    },
    {
      "@type": "Question",
      name: "¿El cáncer de próstata siempre requiere operación inmediata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Los cánceres de bajo riesgo pueden manejarse con vigilancia activa (seguimiento cercano sin tratamiento inmediato). Los de riesgo intermedio o alto se benefician de prostatectomía robótica o radioterapia. El tratamiento se individualiza según Gleason, PSA, estadio y estado de salud del paciente.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo dura la recuperación tras una prostatectomía robótica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La hospitalización es de 1-2 días. El catéter urinario se retira entre 7-14 días. La mayoría retoma actividades ligeras en 2-3 semanas y actividades completas en 4-6 semanas. La cirugía robótica implica menos dolor y menor pérdida de sangre que la cirugía abierta.",
      },
    },
    {
      "@type": "Question",
      name: "¿La prostatectomía robótica afecta la continencia y la función sexual?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La cirugía robótica, con visión 3D de alta definición, permite mayor precisión en la preservación de los nervios responsables de la erección y del esfínter urinario. La mayoría de los pacientes recupera la continencia en semanas a meses. La recuperación de la función eréctil depende de la preservación nerviosa, la edad y la salud preoperatoria.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué es el PET-PSMA y quién lo realiza?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es uno de los estudios de imagen más precisos para conocer la extensión del cáncer de próstata: detecta metástasis que la tomografía y el gammagrama óseo pueden pasar por alto. Las guías NCCN y EAU lo recomiendan en riesgo alto y en recurrencia bioquímica. Se realiza en unidades de medicina nuclear: nosotros no lo realizamos, lo solicitamos cuando está indicado, interpretamos los resultados y normamos el manejo. Más sobre el PET-PSMA →",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo curarme del cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En la mayoría de los casos detectados en etapa localizada, sí: la cirugía robótica o la radioterapia tienen intención curativa, y la supervivencia a 5 años supera el 98%. En los cánceres de bajo riesgo, la vigilancia activa evita tratamientos innecesarios y permite tratar a tiempo si la enfermedad avanza. La clave es la detección temprana mediante PSA y una evaluación urológica oportuna.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué síntomas da el cáncer de próstata en etapa 1 (inicial)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En etapa inicial (localizada), el cáncer de próstata habitualmente no produce síntomas. Precisamente por eso la detección con PSA es tan importante: permite encontrarlo cuando aún no da molestias, que es cuando las probabilidades de curación son más altas (supervivencia a 5 años superior al 98% en enfermedad localizada). Cuando hay síntomas urinarios en esta etapa, suelen deberse al crecimiento benigno de la próstata, no al cáncer.",
      },
    },
    {
      "@type": "Question",
      name: "¿El cáncer de próstata es hereditario?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La mayoría de los casos son esporádicos, pero un 5-10% tiene componente hereditario. Tener padre o hermano con cáncer de próstata duplica el riesgo, y las mutaciones en BRCA1/BRCA2 o el síndrome de Lynch se asocian con formas más agresivas. Si tienes antecedentes familiares, la detección con PSA debe iniciar desde los 40-45 años.",
      },
    },
    {
      "@type": "Question",
      name: "¿La biopsia de próstata es dolorosa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Se realiza con sedación a cargo de un anestesiólogo, así que durante el procedimiento estás cómodo. Dura 15-20 minutos y se guía por ultrasonido y, cuando hay resonancia, con fusión cognitiva. Puede haber molestias leves posteriores —pequeñas cantidades de sangre en orina o semen— que se resuelven en días.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué pasa si mi biopsia salió negativa pero el antígeno prostático (PSA) sigue elevado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Una biopsia negativa no descarta el cáncer al 100%. En ese escenario se evalúa con resonancia magnética multiparamétrica (si no se hizo antes de la biopsia), biopsia de fusión dirigida a zonas sospechosas y seguimiento estrecho del PSA. Lo importante es no abandonar el seguimiento mientras el PSA permanezca elevado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué significa el Gleason (grupo ISUP) de mi biopsia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es la calificación que da el patólogo según qué tan distintas se ven las células del cáncer comparadas con las normales. El Gleason suma los dos patrones más frecuentes (por ejemplo, 3+4=7) y hoy se acompaña del grupo ISUP, del 1 al 5: el grupo 1 (Gleason 6) es de bajo grado y crecimiento lento, y a menudo candidato a vigilancia activa; los grupos 2 y 3 (Gleason 3+4 y 4+3) son intermedios; los grupos 4 y 5 (Gleason 8 a 10) son de alto grado. Se interpreta junto con el antígeno prostático, la etapa y cuántas muestras salieron positivas para definir el riesgo y el tratamiento.",
      },
    },
    {
      "@type": "Question",
      name: "¿El cáncer de próstata es mortal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El cáncer de próstata no es una sentencia de muerte. En etapa localizada la supervivencia a 5 años supera el 98% y la mayoría de los hombres vive una vida plena. Puede ser mortal cuando se detecta tarde, ya avanzado o con metástasis — por eso la detección temprana con PSA es tan importante: encontrarlo a tiempo cambia por completo el pronóstico.",
      },
    },
    {
      "@type": "Question",
      name: "¿La masturbación causa cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. No hay evidencia científica de que la masturbación cause cáncer de próstata; es un mito. De hecho, algunos estudios sugieren que la eyaculación frecuente no aumenta el riesgo. Los factores que sí importan son la edad, los antecedentes familiares y la genética.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta una biopsia de próstata y en qué consiste?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La biopsia obtiene pequeñas muestras de tejido prostático para confirmar o descartar el cáncer. Se guía por ultrasonido y, cuando hay resonancia, se dirigen muestras a las zonas sospechosas (fusión cognitiva). Tiene un costo desde $18,000 MXN, que incluye sala, servicio de anestesiología, equipo rentado y patología. Todo sobre la biopsia de próstata →",
      },
    },
    {
      "@type": "Question",
      name: "¿Los seguros médicos cubren el tratamiento del cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Muchos seguros de gastos médicos mayores cubren el diagnóstico y el tratamiento, incluida la cirugía robótica según la póliza. Atendemos a pacientes de cualquier aseguradora, como GNP, AXA, MetLife, Monterrey New York Life y Bupa. La consulta se paga en consultorio con factura e informe médico para reembolso; en la cirugía llenamos el informe médico y hacemos el trámite con tu aseguradora: según tu póliza, puede ser por pago directo (carta pase) o por reembolso, sujeto a autorización y a las condiciones de cada póliza. Se te entrega una carta médica detallando la indicación para el trámite. Ver todas las aseguradoras →",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo comienza el cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Comienza cuando algunas células de la glándula prostática empiezan a crecer de forma desordenada, casi siempre en la parte externa de la próstata. En la mayoría de los casos crece lentamente y durante años no produce ninguna molestia, porque no presiona la uretra. Por eso suele descubrirse por un antígeno prostático elevado o un tacto rectal anormal, y no por síntomas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuántos años vive un hombre con cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende sobre todo de la etapa en que se detecta. Cuando el cáncer está localizado en la próstata, la supervivencia a 5 años supera el 98% y la mayoría de los hombres vive muchos años; muchos cánceres de bajo riesgo nunca llegan a poner en peligro la vida. Cuando ya hay metástasis, la supervivencia a 5 años ronda un tercio de los pacientes, aunque los tratamientos actuales han prolongado de forma importante la vida de muchos de ellos. Cada caso tiene un pronóstico distinto que el urólogo oncólogo define con el grado, la etapa y el estado de salud del paciente. Conoce el cáncer de próstata avanzado y su tratamiento →",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta operarse de cáncer de próstata en León?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La prostatectomía radical tiene un costo desde $300,000 MXN. El monto final depende de la técnica (robótica con el sistema Da Vinci en Hospital Ángeles León o laparoscópica), de los días de estancia y de los estudios necesarios antes de la cirugía, como la resonancia magnética o el PET-PSMA. En la consulta se revisa tu caso y se entrega un presupuesto detallado. Si tienes seguro de gastos médicos mayores, muchas pólizas cubren la cirugía y se te entrega la carta médica para el trámite.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: "https://urologiaroboticaleon.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Cáncer de Próstata",
      item: "https://urologiaroboticaleon.com/cancer-prostata",
    },
  ],
};

const medicalConditionSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalCondition",
  name: "Cáncer de Próstata",
  alternateName: [
    "Cáncer prostático",
    "Tumor de próstata",
    "Adenocarcinoma de próstata",
    "Carcinoma prostático",
  ],
  description:
    "Tumor maligno originado en la glándula prostática. Es el cáncer más frecuente en hombres mexicanos y la primera causa de muerte por cáncer en hombres en México (GLOBOCAN 2022; INEGI). Cuando se detecta en etapa localizada, la tasa de supervivencia supera el 98%.",
  code: {
    "@type": "MedicalCode",
    code: "C61",
    codingSystem: "ICD-10",
  },
  riskFactor: [
    { "@type": "MedicalRiskFactor", name: "Edad mayor de 50 años" },
    { "@type": "MedicalRiskFactor", name: "Antecedentes familiares de cáncer de próstata" },
    { "@type": "MedicalRiskFactor", name: "Mutaciones BRCA1/BRCA2" },
    { "@type": "MedicalRiskFactor", name: "Obesidad" },
  ],
  possibleTreatment: [
    { "@type": "MedicalTherapy", name: "Prostatectomía robótica" },
    { "@type": "MedicalTherapy", name: "Radioterapia externa" },
    { "@type": "MedicalTherapy", name: "Braquiterapia" },
    { "@type": "MedicalTherapy", name: "Vigilancia activa" },
    { "@type": "MedicalTherapy", name: "Hormonoterapia" },
  ],
  recognizingAuthority: {
    "@type": "MedicalOrganization",
    name: "Instituto Nacional de Cancerología (INCan)",
  },
};

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  ...revisionSchema("/cancer-prostata"),
  name: "Cáncer de Próstata en León, Guanajuato — Diagnóstico y Tratamiento Especializado",
  description:
    "Información completa sobre detección con antígeno prostático (PSA), diagnóstico, estadificación con PET-PSMA y tratamiento del cáncer de próstata en León, Guanajuato. Dr. Alejandro Quiroz Compeán, urólogo oncólogo certificado.",
  url: "https://urologiaroboticaleon.com/cancer-prostata",
  author: {
    "@type": "Physician",
    name: "Dr. Alejandro Quiroz Compeán",
    url: "https://urologiaroboticaleon.com",
  },
  medicalAudience: {
    "@type": "MedicalAudience",
    audienceType: "Patient",
  },
};

export default function CancerProstataPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalConditionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalWebPageSchema) }}
      />
      <CancerProstataContent />
    </>
  );
}
