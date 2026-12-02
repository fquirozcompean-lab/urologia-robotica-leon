import type { Metadata } from 'next'
import HomeContent from './HomeContent'

export const metadata: Metadata = {
  title: "Urólogo en León | Urólogo Oncólogo — Dr. Alejandro Quiroz",
  description: "Urólogo en León, Gto. Próstata, cálculos, infecciones y cáncer urológico. Dr. Alejandro Quiroz, urólogo oncólogo certificado. Hospital Ángeles y Muguerza.",
  alternates: {
    canonical: "https://urologiaroboticaleon.com",
  },
  openGraph: {
    title: "Urólogo en León | Urólogo Oncólogo — Dr. Alejandro Quiroz",
    description: "Urología general y oncológica en León, Guanajuato. Consulta en Hospital Ángeles León y Christus Muguerza Altagracia.",
    url: "https://urologiaroboticaleon.com",
    siteName: "Urología Robótica León",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Dr. Alejandro Quiroz Compeán, urólogo en León, Guanajuato" }],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urólogo en León | Urólogo Oncólogo — Dr. Alejandro Quiroz",
    description: "Urología general y oncológica en León, Guanajuato.",
    images: ["/og-image.jpg"],
  },
}

export default function Home() {
  return <HomeContent />
}
