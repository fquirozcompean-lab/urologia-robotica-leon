import { WA_ANGELES, WA_MUGUERZA } from "@/lib/contactos";

// Tarjeta de contacto (vCard) del botón "Guardar contacto" de /citas. Se genera desde
// contactos.ts para no duplicar números; se prerenderiza como archivo estático.
export const dynamic = "force-static";

const tel = (wa: string) => "+52" + wa.slice(3);

const VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Quiroz Compeán;Alejandro;;Dr.;",
  "FN:Dr. Alejandro Quiroz Compeán",
  "TITLE:Urólogo oncólogo",
  "ORG:Urología Robótica León",
  `item1.TEL;TYPE=WORK,VOICE:${tel(WA_ANGELES)}`,
  "item1.X-ABLabel:Citas Hospital Ángeles",
  `item2.TEL;TYPE=WORK,VOICE:${tel(WA_MUGUERZA)}`,
  "item2.X-ABLabel:Citas Christus Muguerza",
  "item3.ADR;TYPE=WORK:;Consultorio 615\\, Torre II;Av. Cerro Gordo 311\\, Predio Cerro Gordo;León de los Aldama;Gto.;37150;México",
  "item3.X-ABLabel:Hospital Ángeles León",
  "item4.ADR;TYPE=WORK:;Consultorio 724;Blvd. Jorge Vértiz Campero 761;León de los Aldama;Gto.;37238;México",
  "item4.X-ABLabel:Christus Muguerza Altagracia",
  "URL:https://urologiaroboticaleon.com/citas",
  "NOTE:Urología y urología oncológica. Ángeles: lunes\\, martes y jueves. Muguerza: miércoles y viernes.",
  "END:VCARD",
  "",
].join("\r\n");

export function GET() {
  return new Response(VCARD, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="dr-alejandro-quiroz.vcf"',
    },
  });
}
