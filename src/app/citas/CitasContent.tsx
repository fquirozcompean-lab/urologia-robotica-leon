"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, UserPlus, CalendarDays, ShieldCheck } from "lucide-react";
import { trackCall, trackWhatsApp } from "@/lib/analytics";
import { SEDES, WA_DR, waUrl } from "@/lib/contactos";

// Datos de cada consultorio tal cual en Google Business (ver CLAUDE.md → Consultorios).
const CONSULTORIOS = [
  {
    sede: SEDES.angeles,
    num: "01",
    consultorio: "Consultorio 615, Torre II",
    direccion: "Av. Cerro Gordo 311, Predio Cerro Gordo, León",
    dias: "Lunes, martes y jueves",
    mapa: "https://maps.app.goo.gl/xX2Rgs1cjE4e4vAz8",
  },
  {
    sede: SEDES.muguerza,
    num: "02",
    consultorio: "Consultorio 724",
    direccion: "Blvd. Jorge Vértiz Campero 761, León",
    dias: "Miércoles y viernes",
    mapa: "https://maps.app.goo.gl/9GaeXhzTKwQ8ngZP6",
  },
];

// "5214791037564" → "+524791037564" para tel: y "479 103 7564" para mostrar.
const tel = (wa: string) => "+52" + wa.slice(3);
const telVisible = (wa: string) => { const n = wa.slice(3); return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`; };

export default function CitasContent() {
  return (
    <main className="bg-editorial px-4 py-8 md:py-14">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid md:grid-cols-[0.85fr_1.15fr]">
        {/* PERFIL */}
        <header className="bg-petroleo text-editorial p-6 md:p-10 flex flex-col">
          <div className="w-9 h-0.5 bg-dorado mb-4" />
          <p className="text-xs font-sans font-semibold uppercase tracking-widest text-quirurgico-claro mb-5">
            León, Guanajuato
          </p>
          <div className="flex md:block items-center gap-5">
            <div className="relative w-24 h-24 md:w-full md:h-auto md:aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-acero">
              <Image
                src="/images/foto-para-web.png"
                alt="Dr. Alejandro Quiroz Compeán, urólogo oncólogo"
                fill
                priority
                sizes="(max-width: 768px) 96px, 380px"
                className="object-cover object-[60%_20%]"
              />
            </div>
            <div className="md:mt-7">
              <p className="font-sans text-2xl md:text-4xl font-bold leading-tight">
                Dr. Alejandro Quiroz Compeán
              </p>
              <p className="mt-2 font-serif text-editorial/85 text-sm md:text-base">
                Urólogo · Urólogo oncólogo
              </p>
            </div>
          </div>
          <ul className="mt-6 space-y-1.5 border-t border-editorial/15 pt-5 text-sm font-serif text-editorial/85">
            <li>Alta especialidad en Urología Oncológica · INCan</li>
            <li>Cirugía robótica · Hospital Israelita Albert Einstein</li>
            <li>Certificado por el Consejo Nacional Mexicano de Urología</li>
          </ul>
          <a
            href="/dr-alejandro-quiroz.vcf"
            download
            className="mt-6 md:mt-auto inline-flex items-center justify-center gap-2 rounded-lg border border-editorial/40 px-4 py-3 font-sans text-sm font-semibold hover:bg-editorial/10 transition-colors"
          >
            <UserPlus size={18} aria-hidden="true" />
            Guardar contacto en mi teléfono
          </a>
        </header>

        {/* CITAS */}
        <div className="p-6 md:p-10">
          <p className="text-xs font-sans font-semibold uppercase tracking-widest text-gris-profundo">
            Consulta en dos hospitales
          </p>
          <h1 className="mt-2 font-sans text-3xl md:text-4xl font-bold text-petroleo">
            Agenda tu consulta
          </h1>
          <p className="mt-3 font-serif text-gris-profundo leading-relaxed">
            Elige dónde prefieres atenderte. La asistente del consultorio te ayuda a encontrar
            fecha por WhatsApp.
          </p>

          <div className="mt-8 space-y-6">
            {CONSULTORIOS.map((c) => (
              <section
                key={c.sede.id}
                aria-labelledby={`sede-${c.sede.id}`}
                className="border-b border-slate-200 pb-6 last:border-b-0"
              >
                <div className="flex gap-3">
                  <span className="font-sans text-xs font-bold text-dorado-oscuro pt-1.5" aria-hidden="true">
                    {c.num}
                  </span>
                  <div>
                    <h2 id={`sede-${c.sede.id}`} className="font-sans text-xl font-bold text-petroleo">
                      {c.sede.nombre}
                    </h2>
                    <p className="mt-1 font-serif text-sm text-gris-profundo leading-relaxed">
                      {c.consultorio} · {c.direccion}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-acero">
                      <CalendarDays size={15} aria-hidden="true" />
                      {c.dias}
                    </p>
                  </div>
                </div>
                <a
                  href={waUrl(
                    c.sede.whatsapp,
                    `Hola, me gustaría agendar una consulta con el Dr. Alejandro Quiroz en ${c.sede.nombre}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsApp("citas-tarjeta", c.sede.id)}
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-4 font-sans font-bold text-white hover:bg-whatsapp/85 transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Agendar por WhatsApp
                </a>
                <div className="mt-2 flex flex-wrap justify-between gap-x-4">
                  <a
                    href={`tel:${tel(c.sede.whatsapp)}`}
                    onClick={() => trackCall(c.sede.id)}
                    className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-acero hover:underline"
                  >
                    <Phone size={16} aria-hidden="true" />
                    Llamar · {telVisible(c.sede.whatsapp)}
                  </a>
                  <a
                    href={c.mapa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-acero hover:underline"
                  >
                    <MapPin size={16} aria-hidden="true" />
                    Cómo llegar
                  </a>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-6 rounded-xl border-l-4 border-dorado bg-editorial p-5">
            <h2 className="font-sans text-base font-bold text-petroleo">
              ¿Buscas una segunda opinión por cáncer?
            </h2>
            <p className="mt-1 font-serif text-sm text-gris-profundo leading-relaxed">
              Escribe directamente al Dr. Quiroz con tu diagnóstico y tus estudios.
            </p>
            <a
              href={waUrl(WA_DR, "Hola Dr. Quiroz, me gustaría una segunda opinión oncológica.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("citas-tarjeta-segunda-opinion", "dr-directo")}
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-acero hover:underline"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp del Dr. Quiroz →
            </a>
          </div>

          <p className="mt-6 font-serif text-sm text-gris-profundo">
            ¿Prefieres un formulario?{" "}
            <Link href="/agendar" className="font-sans font-semibold text-acero hover:underline">
              Agenda en línea →
            </Link>
          </p>

          <footer className="mt-8 border-t border-slate-200 pt-5 font-sans text-xs text-gris-profundo leading-relaxed">
            <p className="flex items-center gap-1.5">
              <ShieldCheck size={14} aria-hidden="true" />
              Céd. profesional 8860892 · Céd. de especialidad 12465195
            </p>
            <p className="mt-1">Aviso de publicidad COFEPRIS 2611072002A00152</p>
            <p className="mt-2 flex flex-wrap gap-x-4">
              <Link href="/" className="underline hover:text-petroleo">
                urologiaroboticaleon.com
              </Link>
              <Link href="/aviso-de-privacidad" className="underline hover:text-petroleo">
                Aviso de privacidad
              </Link>
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
