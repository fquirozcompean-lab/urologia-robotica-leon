import type { Metadata } from "next";
import { revisionSchema } from "@/lib/revision";
import DisfuncionErectilContent from "./DisfuncionErectilContent";

export const metadata: Metadata = {
  title: "Disfunción Eréctil en León, Guanajuato | Tratamiento Integral — Dr. Quiroz Compeán",
  description:
    "Disfunción eréctil en León, Gto: diagnóstico de causas vasculares, hormonales y psicológicas. Tratamiento con tadalafil, sildenafil y opciones avanzadas. Consulta confidencial. Dr. Alejandro Quiroz Compeán, urólogo certificado.",
  keywords: [
    "disfuncion erectil León",
    "disfunción eréctil León Guanajuato",
    "tratamiento disfunción eréctil León",
    "causas disfunción eréctil",
    "tadalafil León",
    "sildenafil León",
    "tadalafil para que sirve",
    "sildenafil para que sirve",
    "medicamento para la erección León",
    "impotencia sexual León",
    "problemas de erección León",
    "urólogo disfunción eréctil León",
    "andrología León",
    "testosterona baja León",
    "hipogonadismo León",
    "implante peneano León",
    "prótesis peneana León",
    "inyección intracavernosa León",
    "ondas de choque disfunción eréctil León",
    "consulta confidencial urólogo León",
  ],
  openGraph: {
    title: "Disfunción Eréctil en León | Tratamiento Confidencial — Dr. Quiroz Compeán",
    description:
      "Causas, diagnóstico y tratamiento de la disfunción eréctil en León, Guanajuato. Tadalafil, sildenafil, ondas de choque, prótesis. Consulta confidencial. Dr. Quiroz Compeán, urólogo certificado.",
    url: "https://urologiaroboticaleon.com/disfuncion-erectil",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Alejandro Quiroz Compeán — Disfunción Eréctil León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disfunción Eréctil en León | Dr. Quiroz Compeán",
    description:
      "Diagnóstico y tratamiento integral de disfunción eréctil en León, Guanajuato. Consulta confidencial. Dr. Quiroz Compeán, urólogo certificado.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://urologiaroboticaleon.com/disfuncion-erectil",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿La disfunción eréctil es normal con la edad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La frecuencia de disfunción eréctil aumenta con la edad, pero NO es una consecuencia inevitable ni normal del envejecimiento. Un hombre de 60 o 70 años puede y debe tener una vida sexual activa y satisfactoria. Lo que cambia con la edad es que puede necesitar más estimulación y el tiempo de recuperación entre erecciones aumenta — pero no perder la capacidad de erección.",
      },
    },
    {
      "@type": "Question",
      name: "¿Los medicamentos para la erección (tadalafil, sildenafil) son seguros?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, son medicamentos ampliamente estudiados y seguros cuando se usan bajo supervisión médica. El sildenafil lleva más de 25 años de uso clínico. La principal restricción de seguridad es no combinarlos con nitratos (medicamentos para angina o dolor de pecho). Por eso es fundamental la evaluación médica antes de usarlos — tu urólogo revisará tus medicamentos actuales y tu salud cardiovascular.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo tomar tadalafil todos los días?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Existe una presentación de tadalafil específicamente diseñada y aprobada para uso diario. Es diferente a la presentación de uso ocasional. Esta modalidad permite actividad sexual espontánea sin necesidad de planear. Tu urólogo determinará si esta opción es apropiada para ti según tu frecuencia de actividad sexual, salud general y otros medicamentos. No decidas esto por cuenta propia.",
      },
    },
    {
      "@type": "Question",
      name: "¿El sildenafil funciona en todos los hombres?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Los inhibidores de PDE5 (sildenafil, tadalafil) son efectivos en la mayoría de los pacientes — alrededor del 70–80% reportan mejoría. La respuesta es menor en disfunción eréctil severa por daño vascular avanzado, diabetes de larga evolución sin control, o daño neurológico severo por cirugía de próstata. En estos casos existen otras opciones efectivas como inyecciones intracavernosas o implante de prótesis.",
      },
    },
    {
      "@type": "Question",
      name: "¿La disfunción eréctil significa que soy infértil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No necesariamente. La erección y la fertilidad son funciones diferentes. Un hombre con disfunción eréctil puede tener una producción de espermatozoides completamente normal. Sin embargo, si la disfunción eréctil impide tener relaciones sexuales con penetración, sí afecta la posibilidad de concepción natural. Existen técnicas de reproducción asistida que pueden ayudar en esos casos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo tomar medicamentos para la erección si tengo presión alta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En la mayoría de los casos sí, pero requiere evaluación médica. Los inhibidores de PDE5 pueden bajar ligeramente la presión arterial. La principal preocupación es si tomas nitratos para el corazón — esa combinación está contraindicada. Si tomas medicamentos para la presión, tu urólogo evaluará qué medicamentos tomas, si son compatibles y si tu corazón está en condiciones para la actividad sexual.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué médico trata la disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El urólogo es el especialista indicado. La disfunción eréctil es una subespecialidad dentro de la urología llamada andrología o medicina sexual. El urólogo puede hacer la evaluación completa — física, hormonal y vascular — y ofrecer todos los tratamientos disponibles, desde medicamentos orales hasta implante de prótesis si fuera necesario.",
      },
    },
    {
      "@type": "Question",
      name: "¿La masturbación frecuente causa disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. La masturbación por sí sola no causa disfunción eréctil. Es un mito sin base científica. Lo que sí puede ocurrir es que una masturbación muy reciente reduce temporalmente la respuesta sexual — como pasa con cualquier actividad sexual. El problema real ocurre cuando se combina con uso excesivo de pornografía, lo que puede condicionar la respuesta sexual a estímulos muy intensos.",
      },
    },
    {
      "@type": "Question",
      name: "¿La pornografía causa disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El uso excesivo de pornografía puede contribuir a la disfunción eréctil, especialmente en hombres jóvenes, a través de un proceso de condicionamiento. El cerebro se acostumbra a niveles muy altos de estimulación visual, haciendo que la estimulación 'normal' con una pareja real parezca insuficiente. Esto se llama 'disfunción eréctil inducida por pornografía'. La solución principal es un periodo de abstinencia de pornografía, usualmente con apoyo psicológico.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo combinar tadalafil o sildenafil con alcohol?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El alcohol moderado (1–2 bebidas) generalmente no tiene interacción grave con estos medicamentos. Sin embargo, el alcohol por sí mismo inhibe la erección — muchos hombres lo experimentan. Además, ambas sustancias bajan la presión arterial, lo que en combinación puede causar mareo o desmayo. Tu urólogo te indicará las recomendaciones específicas según tu caso.",
      },
    },
    {
      "@type": "Question",
      name: "¿El ciclismo causa disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El ciclismo intenso y prolongado puede ejercer presión sobre el perineo (zona entre escroto y ano), comprimiendo nervios y vasos que irrigan el pene. Ciclistas que pedalean varias horas diarias durante años tienen mayor riesgo. El riesgo se reduce significativamente con asientos ergonómicos con canal central (nariz corta o ranura), ajuste correcto de la bicicleta y pausas frecuentes. El ciclismo recreativo moderado no supone riesgo relevante.",
      },
    },
    {
      "@type": "Question",
      name: "¿La vasectomía causa disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. La vasectomía no afecta la función eréctil. El procedimiento interrumpe los conductos deferentes (que transportan esperma) pero no afecta los vasos sanguíneos, nervios ni la producción de testosterona que son necesarios para la erección. El volumen de eyaculación puede disminuir mínimamente (el esperma representa solo el 2–5% del volumen total del semen), pero la función eréctil y el orgasmo son completamente normales.",
      },
    },
    {
      "@type": "Question",
      name: "¿El finasteride (para la próstata) causa disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Puede causarla en un pequeño porcentaje de pacientes (aproximadamente 5–8%). Si tomás finasteride y notás cambios en tu función eréctil o libido, coméntalo con tu urólogo — puede ajustar el tratamiento o explorar alternativas. En la mayoría de casos los efectos se revierten al suspender el medicamento, aunque existe un grupo pequeño de pacientes donde persisten.",
      },
    },
    {
      "@type": "Question",
      name: "¿La disfunción eréctil puede ser señal de problemas cardiacos?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, y es muy importante saberlo. Las arterias del pene son pequeñas — cuando hay aterosclerosis (obstrucción por colesterol), las arterias pequeñas se obstruyen primero, antes de que las arterias coronarias muestren síntomas. La disfunción eréctil de causa vascular en un hombre de 40–60 años puede preceder 3–5 años a un evento cardiovascular. Por eso la evaluación siempre incluye perfil cardiovascular. Es una oportunidad de prevención.",
      },
    },
    {
      "@type": "Question",
      name: "¿Los ejercicios de Kegel ayudan con la disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, tienen beneficio comprobado, especialmente para la disfunción eréctil por fuga venosa (cuando el pene no retiene sangre correctamente). Los ejercicios de Kegel fortalecen el músculo isquiocavernoso, que ayuda a comprimir las venas y mantener la erección. Estudios muestran mejoría en un porcentaje importante de pacientes con disfunción eréctil leve-moderada. Son parte del tratamiento integral, no un sustituto de la evaluación médica.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta el tratamiento para la disfunción eréctil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El costo varía ampliamente según el tratamiento. Los medicamentos orales genéricos (sildenafil genérico) son los más económicos. El tadalafil de uso diario tiene costo mayor. Las inyecciones intracavernosas son opciones de costo medio. El implante de prótesis peneana es la opción más costosa pero es definitiva. En la consulta, el Dr. Quiroz puede orientarte sobre opciones según tu situación específica y la más costo-efectiva para tu caso.",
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
      name: "Disfunción Eréctil",
      item: "https://urologiaroboticaleon.com/disfuncion-erectil",
    },
  ],
};

const medicalConditionSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalCondition",
  name: "Disfunción Eréctil",
  alternateName: [
    "Impotencia sexual",
    "Disfunción eréctil masculina",
    "DE",
  ],
  description:
    "Incapacidad persistente para lograr o mantener una erección suficiente para una actividad sexual satisfactoria. Afecta aproximadamente al 52% de los hombres entre 40 y 70 años. Puede ser el primer signo de enfermedad cardiovascular, diabetes u otras condiciones sistémicas.",
  code: {
    "@type": "MedicalCode",
    code: "N52",
    codingSystem: "ICD-10",
  },
  riskFactor: [
    { "@type": "MedicalRiskFactor", name: "Diabetes mellitus" },
    { "@type": "MedicalRiskFactor", name: "Hipertensión arterial" },
    { "@type": "MedicalRiskFactor", name: "Tabaquismo" },
    { "@type": "MedicalRiskFactor", name: "Obesidad" },
    { "@type": "MedicalRiskFactor", name: "Sedentarismo" },
    { "@type": "MedicalRiskFactor", name: "Hipogonadismo (testosterona baja)" },
    { "@type": "MedicalRiskFactor", name: "Enfermedad cardiovascular" },
    { "@type": "MedicalRiskFactor", name: "Cirugía pélvica o prostática" },
    { "@type": "MedicalRiskFactor", name: "Ansiedad y depresión" },
  ],
  possibleTreatment: [
    { "@type": "MedicalTherapy", name: "Inhibidores de PDE5 orales (sildenafil, tadalafil)" },
    { "@type": "MedicalTherapy", name: "Terapia de reemplazo de testosterona" },
    { "@type": "MedicalTherapy", name: "Inyecciones intracavernosas de alprostadil" },
    { "@type": "MedicalTherapy", name: "Terapia de ondas de choque de baja intensidad" },
    { "@type": "MedicalTherapy", name: "Dispositivo de vacío (bomba de erección)" },
    { "@type": "MedicalTherapy", name: "Implante de prótesis peneana" },
    { "@type": "MedicalTherapy", name: "Psicoterapia y terapia sexual" },
    { "@type": "MedicalTherapy", name: "Cambios en estilo de vida (ejercicio, dieta, tabaco)" },
  ],
  recognizingAuthority: {
    "@type": "MedicalOrganization",
    name: "Consejo Nacional Mexicano de Urología (CONAMEU)",
  },
  signOrSymptom: [
    { "@type": "MedicalSymptom", name: "Dificultad para lograr erección" },
    { "@type": "MedicalSymptom", name: "Dificultad para mantener erección" },
    { "@type": "MedicalSymptom", name: "Reducción del deseo sexual" },
    { "@type": "MedicalSymptom", name: "Erecciones matutinas ausentes o disminuidas" },
  ],
};

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  ...revisionSchema("/disfuncion-erectil"),
  name: "Disfunción Eréctil en León, Guanajuato — Diagnóstico y Tratamiento Integral",
  description:
    "Guía clínica completa sobre causas, diagnóstico y tratamiento de la disfunción eréctil en León, Guanajuato. Incluye información sobre tratamientos orales, inyecciones intracavernosas, ondas de choque y prótesis peneana. Dr. Alejandro Quiroz Compeán.",
  url: "https://urologiaroboticaleon.com/disfuncion-erectil",
  author: {
    "@type": "Physician",
    name: "Dr. Alejandro Quiroz Compeán",
    url: "https://urologiaroboticaleon.com",
  },
  medicalAudience: {
    "@type": "MedicalAudience",
    audienceType: "Patient",
  },
  about: {
    "@type": "MedicalCondition",
    name: "Disfunción Eréctil",
    alternateName: ["Impotencia sexual", "DE"],
  },
};

export default function DisfuncionErectilPage() {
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
      <DisfuncionErectilContent />
    </>
  );
}
