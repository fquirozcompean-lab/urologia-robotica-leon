import type { Metadata } from "next";
import { revisionSchema } from "@/lib/revision";
import HoLEPContent from "./HoLEPContent";

export const metadata: Metadata = {
  title: "HoLEP: Cirugía Láser de Próstata en León | Recuperación Rápida — Dr. Quiroz",
  description:
    "Cirugía láser HoLEP para próstata grande en León, Guanajuato. Hospitalización de 24-48 h, mínimo sangrado y costo desde $90,000 MXN. Dr. Alejandro Quiroz, urólogo certificado.",
  keywords: [
    "holep cirugia",
    "cirugía láser próstata León",
    "holep León",
    "enucleación prostática láser",
    "holep vs turp",
    "láser holmium próstata",
    "holep cirugia prostata",
    "holep próstata grande",
    "cirugía próstata láser holmium",
    "laser holmium prostata León",
    "holep cirugia recuperacion",
    "cirugia prostata grande León",
    "cuanto cuesta holep León",
    "costo cirugía láser próstata",
    "precio holep León",
    "ThuFLEP León",
    "enucleación prostática láser de tulio",
    "láser de tulio próstata León",
    "holep vs cirugia abierta",
    "cirugía láser próstata León Guanajuato",
  ],
  openGraph: {
    title: "HoLEP: Cirugía Láser de Próstata en León — Dr. Alejandro Quiroz",
    description:
      "Tratamiento avanzado con láser HoLEP para hiperplasia prostática. Recuperación rápida, mínimas complicaciones. León, Guanajuato.",
    url: "https://urologiaroboticaleon.com/holep-cirugia-laser",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HoLEP Cirugía Láser de Próstata — Dr. Quiroz León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HoLEP: Cirugía Láser de Próstata en León | Dr. Quiroz",
    description:
      "Cirugía láser HoLEP para próstata grande en León. Recuperación 24-48h, mínimo sangrado.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://urologiaroboticaleon.com/holep-cirugia-laser",
  },
};

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  ...revisionSchema("/holep-cirugia-laser"),
  name: "HoLEP: Cirugía Láser de Próstata en León, Guanajuato",
  description:
    "Información completa sobre cirugía láser HoLEP para hiperplasia prostática benigna. Dr. Alejandro Quiroz Compeán, urólogo certificado en León.",
  url: "https://urologiaroboticaleon.com/holep-cirugia-laser",
  about: {
    "@type": "MedicalTherapy",
    name: "Enucleación Prostática con Láser de Holmium (HoLEP)",
    alternateName: "HoLEP",
    bodyLocation: "Próstata",
    preparation: "Evaluación preoperatoria, estudios de laboratorio e imagen",
    followup: "Alta hospitalaria 24-48h, seguimiento ambulatorio",
    howPerformed:
      "El láser de holmium separa el adenoma prostático de la cápsula sin incisiones externas. Acceso endoscópico transuretral.",
  },
  author: {
    "@type": "Physician",
    name: "Dr. Alejandro Quiroz Compeán",
    medicalSpecialty: ["https://schema.org/Urologic", "https://schema.org/Oncologic"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX",
    },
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
      name: "¿HoLEP es mejor que TURP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Para próstatas grandes (>80g), HoLEP es superior a TURP: menor tasa de reoperación (<2% vs 10-15%), puede tratar cualquier tamaño y menor sangrado. Para próstatas pequeñas-medianas, ambas son efectivas, pero HoLEP ofrece recuperación más rápida y resultados más duraderos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo dura la cirugía?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Entre 60 y 120 minutos dependiendo del tamaño prostático. Próstatas 50-80g: ~60-90 min. Próstatas >100g: 90-120 min. Es más larga que TURP pero evita cirugía abierta en próstatas grandes.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo estaré hospitalizado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En general, 24 a 48 horas. La mayoría de pacientes se va a casa al segundo día — significativamente menos que cirugía abierta (5-7 días).",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuántos días tendré sonda?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En general, 1 a 2 días. Se retira antes del alta o al día siguiente en consulta — mucho menor que cirugía abierta (5-7 días) o TURP (2-3 días).",
      },
    },
    {
      "@type": "Question",
      name: "¿Tendré incontinencia urinaria después?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La incontinencia permanente es rara (<1%). En las primeras semanas puede haber urgencia urinaria y, en algunos pacientes, escapes leves al toser o hacer esfuerzo (incontinencia de esfuerzo temporal); en la mayoría mejora en semanas a pocos meses. Los ejercicios de Kegel ayudan. El esfínter urinario externo se preserva durante la cirugía.",
      },
    },
    {
      "@type": "Question",
      name: "¿Afectará mi función sexual?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Erección: se preserva en >90% si la función era normal antes. Eyaculación: aproximadamente 9 de cada 10 pacientes tienen eyaculación retrógrada tras HoLEP convencional (el semen va a la vejiga y no sale al exterior), según la información para pacientes de la British Association of Urological Surgeons (BAUS). No impide la erección ni el orgasmo, aunque algunos pacientes notan la sensación distinta. También ocurre con TURP y con la cirugía abierta.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuándo podré retomar actividad sexual?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Se recomienda esperar 4 semanas para permitir cicatrización completa. Después de ese tiempo la actividad sexual es completamente normal.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo hacerme HoLEP si tomo anticoagulantes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. HoLEP es especialmente ventajoso en pacientes anticoagulados (warfarina, apixaban, rivaroxaban) porque el láser minimiza el sangrado. Se coordina con cardiología para el manejo perioperatorio.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué tan grande puede ser la próstata para HoLEP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No hay límite superior. Se han tratado próstatas de más de 300 gramos con éxito. La enucleación endoscópica con láser, de holmio o de tulio, permite tratar próstatas muy grandes sin cirugía abierta.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuándo veré mejoría en síntomas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mejoría inmediata después de retirar la sonda (día 1-2). Puede haber urgencia y frecuencia inicial que mejoran en 2-4 semanas. Mejoría completa del flujo urinario: 1-3 meses. Son tiempos orientativos: cada paciente evoluciona distinto.",
      },
    },
    {
      "@type": "Question",
      name: "¿Necesitaré otra cirugía en el futuro?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HoLEP tiene una de las tasas de reoperación más bajas entre las técnicas: <2% a 10 años vs 10-15% de TURP. Esto es porque HoLEP elimina completamente el tejido obstructivo.",
      },
    },
    {
      "@type": "Question",
      name: "¿HoLEP puede detectar cáncer de próstata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. El tejido extraído se analiza en patología. En aproximadamente 5-15% de los casos se detecta cáncer no diagnosticado previamente; muchos de estos tumores son de bajo riesgo, aunque cada hallazgo requiere una valoración individualizada. Si se encuentra, se define el seguimiento o, si hace falta, un tratamiento oncológico posterior (cirugía robótica, radioterapia).",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta HoLEP en León?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La cirugía HoLEP con el Dr. Alejandro Quiroz tiene un costo desde $90,000 MXN. El monto final depende del tamaño de la próstata, los días de estancia y el hospital; en consulta se entrega una cotización personalizada que detalla honorarios médicos, hospital, anestesia, uso del láser y análisis patológico. Si tienes seguro de gastos médicos, hacemos el trámite con tu aseguradora.",
      },
    },
    {
      "@type": "Question",
      name: "¿Los seguros médicos cubren HoLEP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Muchos seguros de gastos médicos la cubren como tratamiento estándar del crecimiento prostático. Atendemos a pacientes de cualquier aseguradora: llenamos el informe médico y hacemos el trámite; según tu póliza, puede ser por pago directo (carta pase) o por reembolso. Sujeto a autorización y a las condiciones de cada póliza.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué diferencia HoLEP de otros láseres (GreenLight, Thulium)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La enucleación, ya sea con láser de holmio (HoLEP) o de tulio (ThuLEP o ThuFLEP), extrae el tejido obstructivo completo: permite analizar todo el tejido en patología y tratar próstatas de cualquier tamaño. La vaporización (GreenLight o tulio en modo de vaporización) destruye el tejido, deja menos muestra para patología y es más limitada en próstatas grandes. HoLEP es la técnica de enucleación con más seguimiento a largo plazo. El Dr. Quiroz realiza enucleación con láser de holmio y con láser de fibra de tulio.",
      },
    },
    {
      "@type": "Question",
      name: "¿HoLEP o Rezum: cuál me conviene?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende sobre todo del tamaño de la próstata y de tus prioridades. Rezum (vapor de agua) es una opción para próstatas chicas a medianas: es ambulatorio y en la mayoría de los pacientes preserva la eyaculación, aunque la mejoría tarda algunas semanas y la sonda se queda unos días. HoLEP sirve para próstatas de cualquier tamaño, sobre todo las grandes: retira todo el tejido que obstruye y tiene muy baja tasa de reoperación, pero la mayoría de los pacientes queda con eyaculación retrógrada. En consulta, con ultrasonido y uroflujometría, definimos cuál te conviene.",
      },
    },
    {
      "@type": "Question",
      name: "¿Tengo que venir a León para el procedimiento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, la cirugía se realiza en Hospital Ángeles León o en Hospital Christus Muguerza Altagracia. Para pacientes foráneos, la consulta inicial puede ser por videollamada; la cirugía es presencial y el seguimiento puede ser mixto. Estadía en León: 3-4 días.",
      },
    },
    {
      "@type": "Question",
      name: "¿Por qué elegir al Dr. Quiroz para HoLEP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Especialidad en Urología (INCMNSZ-UNAM), alta especialidad en Urología Oncológica (INCan) y posgrado en Cirugía Robótica (Hospital Israelita Albert Einstein, Brasil); certificado por el Consejo Nacional Mexicano de Urología. Es profesor titular de la residencia de Urología del Hospital General de León. Es coautor, con los residentes O. Varela Barraza y L. G. Sánchez Vázquez, de una serie de 177 pacientes operados con enucleación con láser de fibra de tulio (143 analizados), presentada en el Congreso de la Sociedad Mexicana de Urología 2026. Enfoque en preservación de función y seguimiento personalizado.",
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
      name: "Hiperplasia Prostática Benigna",
      item: "https://urologiaroboticaleon.com/hiperplasia-prostatica-benigna",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "HoLEP: Cirugía Láser de Próstata",
      item: "https://urologiaroboticaleon.com/holep-cirugia-laser",
    },
  ],
};

export default function HoLEPPage() {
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
      <HoLEPContent />
    </>
  );
}
