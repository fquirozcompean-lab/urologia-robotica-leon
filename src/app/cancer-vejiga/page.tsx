import type { Metadata } from "next";
import { revisionSchema } from "@/lib/revision";
import CancerVejigaContent from "./CancerVejigaContent";

export const metadata: Metadata = {
  title: "Cáncer de Vejiga en León, Gto | Dr. Quiroz Compeán — Cistoscopia y Cistectomía Robótica",
  description:
    "Sangre en la orina en León, Guanajuato: diagnóstico y tratamiento especializado del cáncer de vejiga. Dr. Alejandro Quiroz Compeán, urólogo oncólogo certificado. Cistoscopia, resección transuretral, BCG y cistectomía robótica.",
  keywords: [
    "cáncer de vejiga León",
    "sangre en la orina León",
    "hematuria León Guanajuato",
    "cistoscopia León",
    "urólogo sangre en orina León",
    "tumor vejiga León",
    "tratamiento cáncer de vejiga León",
    "cistectomía robótica León",
    "resección transuretral vejiga León",
    "BCG intravesical León",
    "neovejiga León",
    "urólogo oncólogo vejiga León",
    "hematuria causas León",
    "diagnóstico cáncer vejiga Guanajuato",
    "sangre orina urólogo León",
    "factores riesgo cáncer vejiga",
    "tabaquismo cáncer vejiga",
    "exposición químicos cáncer vejiga",
    "cistectomía laparoscópica León",
    "oncología urológica León",
  ],
  openGraph: {
    title: "Cáncer de Vejiga en León | Sangre en Orina — Dr. Quiroz Compeán",
    description:
      "Sangre en la orina puede ser señal de cáncer de vejiga. Diagnóstico con cistoscopia y tratamiento completo en León, Gto: RTU-V, BCG, cistectomía robótica. Dr. Quiroz Compeán, urólogo oncólogo.",
    url: "https://urologiaroboticaleon.com/cancer-vejiga",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Alejandro Quiroz Compeán — Cáncer de Vejiga León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cáncer de Vejiga en León | Dr. Quiroz Compeán",
    description:
      "Sangre en la orina: diagnóstico y tratamiento del cáncer de vejiga en León, Guanajuato. Cistoscopia, BCG y cistectomía robótica.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://urologiaroboticaleon.com/cancer-vejiga",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Toda sangre en la orina es cáncer de vejiga?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. La hematuria tiene muchas causas: infecciones urinarias, cálculos renales, hiperplasia prostática, entre otras. Sin embargo, nunca debe ignorarse. El cáncer de vejiga se presenta con hematuria en el 80–90% de los casos, y solo una evaluación urológica completa — con cistoscopia — puede descartar o confirmar el diagnóstico. No asumas que es \"solo una infección\" sin una evaluación adecuada.",
      },
    },
    {
      "@type": "Question",
      name: "¿El cáncer de vejiga se puede curar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, especialmente cuando se detecta en etapas tempranas. El cáncer no músculo invasivo (el 70–80% de los casos al diagnóstico) tiene una tasa de supervivencia a 5 años mayor al 90% con tratamiento adecuado. El cáncer músculo invasivo localizado tiene tasas de curación del 50–70%. El pronóstico depende directamente de la etapa al momento del diagnóstico — por eso la detección temprana es fundamental.",
      },
    },
    {
      "@type": "Question",
      name: "¿Con qué frecuencia debo hacerme cistoscopias de seguimiento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El protocolo de seguimiento depende del riesgo del tumor. Para tumores de bajo riesgo: cistoscopia a los 3 meses y luego cada año. Para tumores de alto riesgo: cistoscopia cada 3 meses el primer año, cada 6 meses el segundo, y anualmente después. El carcinoma in situ (Tis) requiere seguimiento muy frecuente. El seguimiento de por vida es esencial — el cáncer de vejiga no músculo invasivo recurrirá hasta en el 70% de los casos sin vigilancia.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo vivir sin vejiga después de una cistectomía?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, con muy buena calidad de vida. Existen varias opciones de derivación urinaria. La más avanzada es la neovejiga ortotópica: se construye una nueva vejiga con intestino y el paciente orina de forma natural a través de la uretra. Otra opción es el conducto ileal: la orina drena hacia una bolsa externa. Muchos pacientes con urostomía llevan una vida completamente normal, incluyendo trabajo, deporte y vida social activa.",
      },
    },
    {
      "@type": "Question",
      name: "¿La cistectomía afecta la función sexual?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Puede afectarla, dependiendo del caso. En hombres, la cistectomía radical convencional puede causar disfunción eréctil y eyaculación ausente. Existen técnicas de preservación nerviosa en casos seleccionados que buscan minimizar este impacto. En mujeres puede afectar la sensibilidad vaginal y la lubricación. El Dr. Quiroz analiza las opciones de preservación funcional caso por caso y las discute abiertamente antes de la cirugía.",
      },
    },
    {
      "@type": "Question",
      name: "¿Fumar poco también aumenta el riesgo de cáncer de vejiga?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. No hay un umbral \"seguro\" de tabaquismo para el cáncer de vejiga. Incluso los fumadores \"ligeros\" tienen riesgo elevado. El riesgo es proporcional a la cantidad de cigarrillos y los años de tabaquismo (paquetes-año). Los fumadores de cigarrillos tienen mayor riesgo que los de pipa o puro, pero todos tienen riesgo aumentado. Si fumas y has tenido hematuria, la evaluación es urgente.",
      },
    },
    {
      "@type": "Question",
      name: "¿El cáncer de vejiga es hereditario?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En la mayoría de los casos no es hereditario — es multifactorial. Sin embargo, tener un familiar de primer grado (padre, madre, hermano) con cáncer de vejiga aumenta el riesgo moderadamente. Existen síndromes genéticos raros (como el síndrome de Lynch) que aumentan el riesgo de cáncer urotelial. Si tienes antecedentes familiares, menciónalo en la consulta para una evaluación apropiada.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo dura la recuperación después de una cistectomía?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende del abordaje. La cistectomía robótica o laparoscópica: hospitalización de 3–5 días, retorno a actividades normales en 4–6 semanas. La cistectomía abierta: hospitalización de 5–7 días, recuperación de 6–8 semanas. La elección entre robótica y abierta se basa en las características del paciente y la complejidad del caso, no solo en la preferencia — el objetivo oncológico es siempre prioritario.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué es el BCG y cómo funciona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El BCG (bacilo de Calmette-Guérin) es una bacteria atenuada — la misma usada en la vacuna de la tuberculosis — que, instilada directamente dentro de la vejiga, activa el sistema inmune local para destruir células cancerosas residuales. Es la inmunoterapia intravesical más efectiva para el cáncer de vejiga de alto riesgo no músculo invasivo. Se administra semanalmente durante 6 semanas (inducción) y luego en ciclos de mantenimiento hasta 3 años.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo tener vida normal con una urostomía?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. La mayoría de los pacientes con urostomía (conducto ileal) retoman su vida normal — trabajo, ejercicio, vida social, viajes y relaciones. Las bolsas modernas son discretas, seguras y cómodas. El equipo de enfermería especializado en ostomías ayuda durante el período de adaptación. Muchos pacientes reportan que, una vez adaptados, la urostomía tiene poco impacto en su calidad de vida cotidiana.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué síntomas da el cáncer de vejiga en las mujeres?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Los síntomas son los mismos en mujeres y en hombres: el más frecuente es sangre en la orina (hematuria), muchas veces sin dolor. También puede haber necesidad urgente y frecuente de orinar, ardor al orinar y molestia en la parte baja del abdomen. En las mujeres, estos síntomas suelen atribuirse a una infección urinaria o a causas ginecológicas, lo que puede retrasar el diagnóstico; por eso, una hematuria que no se explica claramente o que reaparece debe estudiarse con cistoscopia, aunque los cultivos de orina salgan negativos. Si notas sangre en la orina, no la atribuyas de entrada a una infección: una valoración urológica lo aclara. Conoce más sobre la sangre en la orina.",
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
      name: "Cáncer de Vejiga",
      item: "https://urologiaroboticaleon.com/cancer-vejiga",
    },
  ],
};

const medicalConditionSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalCondition",
  name: "Cáncer de Vejiga",
  alternateName: [
    "Tumor de vejiga",
    "Carcinoma urotelial",
    "Neoplasia vesical",
    "Carcinoma de células transicionales",
  ],
  description:
    "Tumor maligno que surge en el revestimiento interno de la vejiga urinaria. Es el cuarto cáncer más común en hombres. La hematuria (sangre en la orina) es el síntoma más frecuente. El diagnóstico temprano ofrece tasas de curación superiores al 90%.",
  code: {
    "@type": "MedicalCode",
    code: "C67",
    codingSystem: "ICD-10",
  },
  riskFactor: [
    { "@type": "MedicalRiskFactor", name: "Tabaquismo" },
    { "@type": "MedicalRiskFactor", name: "Exposición ocupacional a aminas aromáticas" },
    { "@type": "MedicalRiskFactor", name: "Edad mayor de 55 años" },
    { "@type": "MedicalRiskFactor", name: "Radioterapia pélvica previa" },
    { "@type": "MedicalRiskFactor", name: "Quimioterapia con ciclofosfamida" },
  ],
  possibleTreatment: [
    { "@type": "MedicalTherapy", name: "Resección transuretral de vejiga (RTU-V)" },
    { "@type": "MedicalTherapy", name: "Inmunoterapia intravesical con BCG" },
    { "@type": "MedicalTherapy", name: "Quimioterapia intravesical (Mitomicina / Gemcitabina)" },
    { "@type": "MedicalTherapy", name: "Cistectomía radical robótica" },
    { "@type": "MedicalTherapy", name: "Cistectomía radical laparoscópica" },
    { "@type": "MedicalTherapy", name: "Quimioterapia neoadyuvante con cisplatino" },
    { "@type": "MedicalTherapy", name: "Trimodalidad — preservación de vejiga" },
    { "@type": "MedicalTherapy", name: "Quimioterapia sistémica e inmunoterapia" },
  ],
  recognizingAuthority: {
    "@type": "MedicalOrganization",
    name: "Consejo Nacional Mexicano de Urología (CONAMEU)",
  },
};

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  ...revisionSchema("/cancer-vejiga"),
  name: "Cáncer de Vejiga en León, Guanajuato — Diagnóstico y Tratamiento",
  description:
    "Información completa sobre diagnóstico, estadificación y tratamiento del cáncer de vejiga en León, Guanajuato. Dr. Alejandro Quiroz Compeán, urólogo oncólogo certificado.",
  url: "https://urologiaroboticaleon.com/cancer-vejiga",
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

export default function CancerVejigaPage() {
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
      <CancerVejigaContent />
    </>
  );
}
