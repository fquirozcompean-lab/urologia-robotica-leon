import type { Metadata } from "next";
import CitasContent from "./CitasContent";

// Destino del QR de las tarjetas de presentación (urologiaroboticaleon.com/citas?utm_source=tarjeta).
// No se indexa ni va en el sitemap: duplica /agendar y su público ya tiene la tarjeta en la mano.
// Los enlaces son <a href> normales: funcionan aunque el JavaScript no cargue.
export const metadata: Metadata = {
  title: "Agenda tu consulta | Dr. Alejandro Quiroz Compeán",
  description:
    "Agenda una consulta con el Dr. Alejandro Quiroz Compeán, urólogo oncólogo, en Hospital Ángeles León o Christus Muguerza Altagracia: WhatsApp, teléfono y ubicación.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://urologiaroboticaleon.com/citas" },
};

export default function CitasPage() {
  return <CitasContent />;
}
