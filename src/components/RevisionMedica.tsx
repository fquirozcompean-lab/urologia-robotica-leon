"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { REVISIONES, mesAnio } from "@/lib/revision";

/**
 * Bloque de autoría y revisión médica (E-E-A-T) debajo del hero de cada página clínica.
 * La fecha sale de src/lib/revision.ts, la misma que usa `lastReviewed` en el schema.
 */
export default function RevisionMedica() {
  const ruta = usePathname();
  const fecha = REVISIONES[ruta];
  if (!fecha) return null;

  return (
    <div className="bg-editorial border-b border-slate-200">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-start gap-2.5 font-sans text-xs sm:text-sm text-gris-profundo leading-relaxed">
        <ShieldCheck className="text-acero shrink-0 mt-0.5" size={18} aria-hidden="true" />
        <p>
          Revisado médicamente por el{" "}
          <Link href="/sobre-mi" className="font-semibold text-acero hover:underline">
            Dr. Alejandro Quiroz Compeán
          </Link>
          , urólogo y urólogo oncólogo certificado por CONAMEU (INCan · Hospital Israelita Albert
          Einstein) · Céd. Prof. 8860892 · Céd. Esp. 12465195 ·{" "}
          <span className="whitespace-nowrap">Última actualización: {mesAnio(fecha)}</span>
        </p>
      </div>
    </div>
  );
}
