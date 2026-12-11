"use client";

import { useEffect, useRef } from "react";
import { trackEvent, CONVERSION_PENDIENTE } from "@/lib/analytics";

/**
 * Dispara el evento GA4 `conversion_contact` UNA sola vez, y solo cuando la visita viene de un
 * envío real del formulario (marca en sessionStorage puesta por /agendar). Este evento se importa
 * a Google Ads: contar visitas sueltas a /gracias inflaría las conversiones.
 */
export default function ConversionTracker() {
  const disparado = useRef(false);

  useEffect(() => {
    if (disparado.current) return;
    disparado.current = true;
    let vieneDelFormulario = true;
    try {
      vieneDelFormulario = sessionStorage.getItem(CONVERSION_PENDIENTE) === "1";
      sessionStorage.removeItem(CONVERSION_PENDIENTE);
    } catch {
      // Navegador sin sessionStorage: se cuenta, para no perder conversiones reales.
    }
    if (!vieneDelFormulario) return;
    trackEvent("conversion_contact", {
      event_category: "conversion",
      event_label: "formulario-agendar",
    });
  }, []);

  return null;
}
