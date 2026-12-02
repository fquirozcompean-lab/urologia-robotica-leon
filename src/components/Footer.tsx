"use client";

import Link from 'next/link'
import WAButtonConSelector from '@/components/WAButtonConSelector'
import { trackDoctoralia } from '@/lib/analytics'

export default function Footer() {
  return (
    <footer className="bg-petroleo text-editorial py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">

          <div>
            <h3 className="text-editorial font-bold text-lg mb-4 font-sans">
              Dr. Alejandro Quiroz Compeán
            </h3>
            <p className="text-sm mb-2 font-serif text-editorial/80">Urólogo Oncólogo</p>
            <p className="text-sm mb-1 text-editorial/70">Cédula: 8860892</p>
            <p className="text-sm text-editorial/70">Especialidad: 12465195</p>
          </div>

          <div>
            <h3 className="text-editorial font-bold text-lg mb-4 font-sans">Especialidades</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/cancer-prostata" className="text-sm font-serif text-editorial/70 hover:text-quirurgico transition-colors">
                  Cáncer de Próstata
                </Link>
              </li>
              <li>
                <Link href="/holep-cirugia-laser" className="text-sm font-serif text-editorial/70 hover:text-quirurgico transition-colors">
                  HoLEP: Cirugía Láser de Próstata
                </Link>
              </li>
              <li>
                <Link href="/cancer-renal" className="text-sm font-serif text-editorial/70 hover:text-quirurgico transition-colors">
                  Cáncer Renal
                </Link>
              </li>
              <li>
                <Link href="/que-hace-un-urologo" className="text-sm font-serif text-editorial/70 hover:text-quirurgico transition-colors">
                  ¿Qué Hace un Urólogo?
                </Link>
              </li>
              <li>
                <Link href="/segunda-opinion-oncologica" className="text-sm font-serif text-dorado/90 hover:text-dorado transition-colors">
                  Segunda Opinión Oncológica
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-editorial font-bold text-lg mb-4 font-sans">Contacto</h3>
            <WAButtonConSelector
              mensaje="Hola Dr. Quiroz, quiero agendar una consulta."
              motivo="footer-general"
              variant="custom"
              className="text-editorial/80 hover:text-quirurgico text-sm mb-3 font-sans font-medium text-left block"
            >
              Agendar por WhatsApp →
            </WAButtonConSelector>
            <p className="text-sm font-serif mb-3">
              <Link
                href="/agendar"
                className="text-editorial/80 hover:text-quirurgico transition-colors"
              >
                Solicitar cita en línea →
              </Link>
            </p>
            <p className="text-sm font-serif mt-2">
              <a
                href="https://www.doctoralia.com.mx/z/oFar6h"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDoctoralia('footer')}
                className="text-editorial/65 text-sm hover:text-quirurgico transition-colors"
              >
                Ver perfil en Doctoralia →
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-editorial font-bold text-lg mb-4 font-sans">Días de consulta</h3>
            <p className="text-sm mb-2 font-serif">
              <strong className="text-editorial/90 font-sans">Lun / Mar / Jue:</strong><br />
              Hospital Ángeles León
            </p>
            <p className="text-sm font-serif">
              <strong className="text-editorial/90 font-sans">Mié / Vie:</strong><br />
              Hospital Muguerza Altagracia
            </p>
          </div>

          <div>
            <h3 className="text-editorial font-bold text-lg mb-4 font-sans">Síguenos</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/urologo.alejandroquiroz/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gris-profundo rounded-full flex items-center justify-center hover:bg-quirurgico transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/DrQuirozUrologoLeon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gris-profundo rounded-full flex items-center justify-center hover:bg-quirurgico transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
            <p className="text-xs text-editorial/60 mt-4 font-serif">
              Contenido educativo sobre salud urológica
            </p>
          </div>

        </div>

        <div className="border-t border-dorado/30 pt-8 text-center text-sm text-editorial/70 font-serif space-y-1">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Dr. Alejandro Quiroz Compeán. Todos los derechos reservados.</p>
          <p>Urología Oncológica y Cirugía Avanzada en León, Guanajuato</p>
          <p className="text-xs text-editorial/65 pt-1">
            Aviso de Publicidad COFEPRIS: 2611072002A00152
            <span className="mx-2">·</span>
            <Link
              href="/aviso-de-privacidad"
              className="hover:text-quirurgico transition-colors underline"
            >
              Aviso de Privacidad
            </Link>
            <span className="mx-2">·</span>
            <Link
              href="/en/international-patients"
              lang="en"
              className="hover:text-quirurgico transition-colors underline"
            >
              English
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
