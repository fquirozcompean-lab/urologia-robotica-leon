import type { Metadata } from "next";
import { revisionSchema } from "@/lib/revision";
import SegundaOpinionContent from "./SegundaOpinionContent";

export const metadata: Metadata = {
  title:
    "Segunda Opinión en Cáncer Urológico en León | Próstata, Renal y Vejiga — Dr. Quiroz Compeán",
  description:
    "¿Tienes un diagnóstico de cáncer urológico? Revisamos tus estudios, te explicamos tus opciones y resolvemos tus dudas antes de decidir. Urólogo oncólogo en León.",
  keywords: [
    "segunda opinión cáncer próstata León",
    "segunda opinión urólogo oncólogo León",
    "segunda opinión cáncer renal",
    "segunda opinión cáncer vejiga",
    "segunda opinión tumor testicular León",
    "segunda opinión cáncer próstata Guanajuato",
    "urólogo oncólogo segunda opinión León",
    "confirmar diagnóstico cáncer próstata",
    "valoración oncológica León Guanajuato",
    "segunda opinión urológica León",
  ],
  openGraph: {
    title: "Segunda Opinión en Cáncer Urológico | Dr. Quiroz Compeán — León, Gto.",
    description:
      "Urólogo oncólogo formado en el Instituto Nacional de Ciencias Médicas y Nutrición Salvador Zubirán y en el Instituto Nacional de Cancerología, con posgrado en cirugía robótica en el Hospital Israelita Albert Einstein. Segunda opinión en cáncer de próstata, riñón, vejiga y testículo en León, Guanajuato.",
    url: "https://urologiaroboticaleon.com/segunda-opinion-oncologica",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Segunda Opinión en Cáncer Urológico — Dr. Quiroz Compeán León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Segunda Opinión en Cáncer Urológico | Dr. Quiroz Compeán",
    description:
      "Solicita una segunda opinión en cáncer de próstata, riñón o vejiga con urólogo oncólogo en León, Guanajuato.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://urologiaroboticaleon.com/segunda-opinion-oncologica",
  },
};

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  ...revisionSchema("/segunda-opinion-oncologica"),
  name: "Segunda Opinión en Cáncer Urológico",
  description:
    "Segunda opinión en cáncer de próstata, renal, vejiga y testicular: revisión de estudios y explicación de opciones con urólogo oncólogo formado en el Instituto Nacional de Ciencias Médicas y Nutrición Salvador Zubirán y en el Instituto Nacional de Cancerología. León, Guanajuato.",
  url: "https://urologiaroboticaleon.com/segunda-opinion-oncologica",
  about: {
    "@type": "MedicalCondition",
    name: "Cáncer urológico (próstata, renal, vejiga)",
  },
  author: {
    "@type": "Physician",
    name: "Dr. Alejandro Quiroz Compeán",
    medicalSpecialty: ["https://schema.org/Urologic", "https://schema.org/Oncologic"],
  },
  medicalAudience: {
    "@type": "MedicalAudience",
    audienceType: "Patient",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Pedir una segunda opinión ofende a mi médico actual?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Pedir una segunda opinión es una práctica normal y recomendada en medicina, especialmente en oncología. Un buen médico entiende que se trata de tu salud y tu tranquilidad. No tienes que informar a tu médico actual si no lo deseas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Necesito traer todos mis estudios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es lo ideal. Mientras más información tengas disponible — el antígeno prostático específico (PSA) si corresponde a tu caso, la biopsia y los estudios de imagen — más completa será la revisión. Si te falta algún estudio, durante la consulta se definirá qué información adicional se necesita.",
      },
    },
    {
      "@type": "Question",
      name: "¿Una segunda opinión puede cambiar mi diagnóstico o tratamiento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La valoración puede coincidir con la inicial o señalar aspectos que conviene revisar, y también puede ayudarte a evaluar tus opciones de tratamiento. No sustituye a tu médico ni busca contradecirlo: el objetivo es que entiendas tu caso antes de decidir.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo tengo para pedir una segunda opinión?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende de tu caso: en algunos cánceres urológicos hay margen para pedir una segunda opinión y en otros conviene actuar pronto. Consulta con tu médico tratante cuánto tiempo puedes esperar, para no retrasar tu atención. Si tienes dudas, escríbenos y te orientamos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Atienden pacientes de otras ciudades?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. El Dr. Quiroz recibe pacientes de León, el Bajío y otras regiones que buscan una opinión especializada en cáncer urológico.",
      },
    },
    {
      "@type": "Question",
      name: "¿La segunda opinión incluye revisar mis estudios de imagen y patología?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Revisamos tus estudios de imagen y sus reportes, además de tus reportes de patología y laboratorio. Revisar el reporte de patología no es lo mismo que volver a analizar el tejido: eso solo lo puede hacer un patólogo con las laminillas o los bloques de tu biopsia. Cuando hace falta, un patólogo oncólogo de confianza revisa las laminillas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué pasa si decido tratarme con el Dr. Quiroz después de la segunda opinión?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Si tras la consulta decides continuar tu tratamiento con el Dr. Quiroz, se te explicará el plan completo y los siguientes pasos. La decisión siempre es tuya.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo agendo una segunda opinión?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Puedes escribir por WhatsApp describiendo tu diagnóstico. Te indicaremos disponibilidad, sede y qué estudios traer a tu consulta.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta una segunda opinión oncológica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tiene el costo de una consulta especializada, que se te informa al agendar por WhatsApp. No implica ningún compromiso de continuar el tratamiento con el Dr. Quiroz: el objetivo es que salgas con la información necesaria para decidir con tranquilidad.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué preguntas conviene hacer en una segunda opinión?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cuál es tu estadio exacto y cómo se confirmó, qué opciones de tratamiento existen para tu caso (incluyendo vigilancia cuando aplica), los riesgos y efectos secundarios de cada una, cuál es la urgencia real para decidir, y qué experiencia tiene el equipo con casos como el tuyo. Puedes traerlas anotadas y las revisamos en la consulta.",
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
      name: "Segunda Opinión Oncológica",
      item: "https://urologiaroboticaleon.com/segunda-opinion-oncologica",
    },
  ],
};

export default function SegundaOpinionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SegundaOpinionContent />
    </>
  );
}
