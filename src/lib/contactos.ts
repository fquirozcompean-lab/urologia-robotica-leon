// Números de contacto oficiales del sitio — NUNCA hardcodear números en
// componentes o páginas: importar siempre desde este archivo.
//
// Enrutamiento oficial (Julio 2026):
// - CTAs de sede específica → WhatsApp de la asistente de cada sede
// - CTAs de segunda opinión oncológica y resultado del cuestionario IPSS → WhatsApp del Dr. Quiroz
// - CTAs genéricos → modal SedeSelector → asistente de la sede elegida

export const WA_DR = "5214776330492"; // Dr. Quiroz — segunda opinión, inglés y resultado del IPSS
export const WA_ANGELES = "5214791037564"; // Asistente Hospital Ángeles León
export const WA_MUGUERZA = "5214772351442"; // Asistente Hospital Christus Muguerza
export const EMAIL_CONTACTO = "urologoquiroz@gmail.com";

// Enlaces "Pedir reseñas" de cada perfil de Google Business. Los QR impresos apuntan a
// /resena/angeles y /resena/muguerza (redirecciones en next.config.ts): si Google cambia
// un enlace, se actualiza aquí y los QR siguen funcionando.
export const RESENA_ANGELES = "https://g.page/r/CZ_5DgwkICgwEBM/review";
export const RESENA_MUGUERZA = "https://g.page/r/CWyF-9f5xcThEBM/review";

// Aseguradoras con las que trabaja el Dr. (decisión del Dr., dic 2026). Misma política en ambas
// sedes. Se muestran en la sección Ubicaciones del home y en paymentAccepted del schema.
export const ASEGURADORAS = [
  "GNP Seguros",
  "AXA Seguros",
  "MetLife México",
  "Seguros Monterrey New York Life",
  "Bupa",
  "Allianz",
  "Mapfre",
  "Seguros Atlas",
  "Seguros Inbursa",
  "BBVA Seguros",
  "Sofía Seguros",
  "Red Médica de la Universidad de Guanajuato",
] as const;

export const PAGO_ASEGURADORAS =
  "Efectivo, Tarjeta de crédito, Tarjeta de débito, Transferencia, Seguros de gastos médicos: " + ASEGURADORAS.join(", ");

export const SEDES = {
  angeles: {
    id: "angeles",
    nombre: "Hospital Ángeles León",
    dias: "Lun / Mar / Jue",
    zona: "Predio Cerro Gordo",
    whatsapp: WA_ANGELES,
  },
  muguerza: {
    id: "muguerza",
    nombre: "Hospital Christus Muguerza Altagracia",
    dias: "Mié / Vie",
    zona: "Blvd. Jorge Vértiz Campero 761",
    whatsapp: WA_MUGUERZA,
  },
} as const;

export function waUrl(telefono: string, mensaje: string): string {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}
