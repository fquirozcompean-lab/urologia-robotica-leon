// src/app/layout.tsx
import type { Metadata } from "next";
import { PAGO_ASEGURADORAS } from "@/lib/contactos";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urologiaroboticaleon.com"),
  verification: {
    google: "uHJCLoFt5l687JtukoNWbLvkfsziurjH7E2BmYZDc0E",
  },
  title:
    "Dr. Alejandro Quiroz Compeán | Urólogo Oncólogo y Cirujano Robótico en León, Guanajuato",
  description:
    "Atención integral en urología oncológica y cirugía robótica avanzada. Especialista en cáncer de próstata, riñón y vejiga en León, Gto.",
  keywords: [
    "urología robótica León",
    "urólogo en León",
    "Dr. Alejandro Quiroz Compeán",
    "cirugía robótica próstata",
    "cáncer de próstata",
    "urología oncológica León",
    "urólogo oncológico en León",
    "cirugía mínimamente invasiva urológica",
    "tratamiento de hiperplasia prostática",
    "prostatectomía robótica",
    "prostatectomía laparoscópica",
    "nefrectomía robótica",
    "cistectomía robótica",
    "cirugía del cáncer renal",
    "urólogo especializado en cáncer de próstata",
    "experto en cirugía robótica de próstata",
    "urólogo certificado en León Guanajuato",
    "consulta urológica con robot Da Vinci",
    "urólogo recomendado en León Gto",
    "hospital Ángeles León urólogo",
    "hospital Muguerza León urólogo",
    "cirujano robótico en Guanajuato",
  ],
  openGraph: {
    title: "Dr. Alejandro Quiroz Compeán | Urología Robótica León, Guanajuato",
    description:
      "Cirugía robótica y urología oncológica de alto nivel con atención personalizada y tecnología avanzada.",
    url: "https://urologiaroboticaleon.com",
    siteName: "Urología Robótica León",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Alejandro Quiroz Compeán | Urología Robótica León",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Alejandro Quiroz Compeán | Urología Robótica León",
    description:
      "Atención integral en cirugía robótica y urología oncológica. León, Guanajuato.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon-512.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${jakarta.variable} ${lora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // Un solo @graph: el Dr. (#dr-quiroz) y un MedicalClinic por perfil de Google
            // Business, ligados por @id. Nombre, dirección y teléfono copiados TAL CUAL de cada
            // perfil (consistencia NAP para el mapa). Sin horarios: decisión del Dr.
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Physician", "Person"],
                  "@id": "https://urologiaroboticaleon.com/#dr-quiroz",
                  name: "Dr. Alejandro Quiroz Compeán",
                  jobTitle: "Urólogo oncólogo",
                  image: "https://urologiaroboticaleon.com/foto-dr-alejandro.jpg",
                  description:
                    "Urólogo en León, Guanajuato, con alta especialidad en Urología Oncológica (INCan) y formación en cirugía robótica (Hospital Israelita Albert Einstein, São Paulo). Certificado por el Consejo Nacional Mexicano de Urología.",
                  url: "https://urologiaroboticaleon.com",
                  telephone: "+52-477-633-0492",
                  medicalSpecialty: ["https://schema.org/Urologic", "https://schema.org/Oncologic"],
                  isAcceptingNewPatients: true,
                  knowsAbout: [
                    "Urología",
                    "Urología oncológica",
                    "Cáncer de próstata",
                    "Cáncer renal",
                    "Cáncer de vejiga",
                    "Crecimiento prostático",
                    "Enucleación prostática con láser",
                    "Cálculos renales",
                    "Cirugía robótica",
                  ],
                  hasCredential: [
                    {
                      "@type": "EducationalOccupationalCredential",
                      credentialCategory: "Cédula profesional",
                      identifier: "8860892",
                    },
                    {
                      "@type": "EducationalOccupationalCredential",
                      credentialCategory: "Cédula de especialidad en Urología",
                      identifier: "12465195",
                    },
                    {
                      "@type": "EducationalOccupationalCredential",
                      credentialCategory: "Certificación de especialidad",
                      name: "Certificación en Urología",
                      recognizedBy: {
                        "@type": "Organization",
                        name: "Consejo Nacional Mexicano de Urología",
                      },
                    },
                  ],
                  alumniOf: [
                    {
                      "@type": "EducationalOrganization",
                      name: "Universidad Nacional Autónoma de México",
                    },
                    {
                      "@type": "Hospital",
                      name: "Instituto Nacional de Ciencias Médicas y Nutrición Salvador Zubirán",
                    },
                    { "@type": "Hospital", name: "Instituto Nacional de Cancerología" },
                    { "@type": "Hospital", name: "Hospital Israelita Albert Einstein" },
                  ],
                  workLocation: [
                    { "@id": "https://urologiaroboticaleon.com/#clinica-angeles" },
                    { "@id": "https://urologiaroboticaleon.com/#clinica-muguerza" },
                  ],
                  // Dirección principal = perfil de Google Business de Ángeles.
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Av. Cerro Gordo 311, Consultorio 615, Torre II, Predio Cerro Gordo",
                    addressLocality: "León de los Aldama",
                    addressRegion: "Guanajuato",
                    postalCode: "37150",
                    addressCountry: "MX",
                  },
                  sameAs: [
                    "https://www.doctoralia.com.mx/z/oFar6h",
                    "https://www.instagram.com/urologo.alejandroquiroz/",
                    "https://www.facebook.com/DrQuirozUrologoLeon",
                    "https://hospitalangeles.com/medico/alejandro-quiroz-compean",
                    "https://www.researchgate.net/profile/Alejandro-Quiroz-Compean",
                    "https://www.linkedin.com/in/alejandro-quiroz-compean-9955ba61",
                  ],
                },
                {
                  "@type": "MedicalClinic",
                  "@id": "https://urologiaroboticaleon.com/#clinica-angeles",
                  name: "Dr. Alejandro Quiroz Compean, Urólogo — Hospital Ángeles León",
                  image: "https://urologiaroboticaleon.com/og-image.jpg",
                  description:
                    "Consulta de urología y urología oncológica en Hospital Ángeles León (lunes, martes y jueves). Cáncer de próstata, crecimiento prostático y HoLEP, cálculos, cáncer renal y de vejiga.",
                  url: "https://urologiaroboticaleon.com",
                  telephone: "+52-477-633-0492",
                  priceRange: "$$",
                  currenciesAccepted: "MXN",
                  paymentAccepted: PAGO_ASEGURADORAS,
                  medicalSpecialty: ["https://schema.org/Urologic", "https://schema.org/Oncologic"],
                  isAcceptingNewPatients: true,
                  employee: { "@id": "https://urologiaroboticaleon.com/#dr-quiroz" },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Av. Cerro Gordo 311, Consultorio 615, Torre II, Predio Cerro Gordo",
                    addressLocality: "León de los Aldama",
                    addressRegion: "Guanajuato",
                    postalCode: "37150",
                    addressCountry: "MX",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 21.1567369,
                    longitude: -101.7001176,
                  },
                  hasMap: "https://maps.app.goo.gl/xX2Rgs1cjE4e4vAz8",
                  areaServed: {
                    "@type": "City",
                    name: "León",
                    containedInPlace: { "@type": "State", name: "Guanajuato" },
                  },
                },
                {
                  "@type": "MedicalClinic",
                  "@id": "https://urologiaroboticaleon.com/#clinica-muguerza",
                  name: "Dr. Alejandro Quiroz Compeán - Urólogo Oncólogo (Christus Muguerza)",
                  image: "https://urologiaroboticaleon.com/og-image.jpg",
                  description:
                    "Consulta de urología y urología oncológica en Hospital Christus Muguerza Altagracia (miércoles y viernes). Cáncer de próstata, crecimiento prostático y HoLEP, cálculos, cáncer renal y de vejiga.",
                  url: "https://urologiaroboticaleon.com",
                  telephone: "+52-477-633-0492",
                  priceRange: "$$",
                  currenciesAccepted: "MXN",
                  paymentAccepted: PAGO_ASEGURADORAS,
                  medicalSpecialty: ["https://schema.org/Urologic", "https://schema.org/Oncologic"],
                  isAcceptingNewPatients: true,
                  employee: { "@id": "https://urologiaroboticaleon.com/#dr-quiroz" },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Blvd. Jorge Vértiz Campero 761, Consultorio 724",
                    addressLocality: "León de los Aldama",
                    addressRegion: "Guanajuato",
                    postalCode: "37238",
                    addressCountry: "MX",
                  },
                  // Pin del perfil de Google Business (enlace de Maps de la sede).
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 21.1346192,
                    longitude: -101.6233592,
                  },
                  hasMap: "https://maps.app.goo.gl/9GaeXhzTKwQ8ngZP6",
                  areaServed: {
                    "@type": "City",
                    name: "León",
                    containedInPlace: { "@type": "State", name: "Guanajuato" },
                  },
                },
              ],
            }),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FFEFH848TS"
          strategy="afterInteractive"
        />
        <Script id="ga-setup" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FFEFH848TS', { page_path: window.location.pathname });
            // Etiqueta base de Google Ads (dic 2026). Usa el mismo gtag.js de GA4: no duplicar el cargador.
            gtag('config', 'AW-18356232377');
          `}
        </Script>
      </head>
      <body className="antialiased bg-white text-gris-profundo font-sans">
        <Navbar />
        <div className="pt-16">
          {children}
        </div>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
