"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import logoColegio from "@/public/logo.png";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  FileCheck,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 text-gray-300">
      {/* Top gold line */}
      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 flex-shrink-0">
                <Image
                  src={logoColegio}
                  alt="Logo Lev Vygotski"
                  fill
                  className="object-contain rounded-full ring-2 ring-gold-500/40"
                />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold leading-none mb-0.5">
                  Unidad Educativa Particular
                </p>
                <p
                  className="text-lg font-bold text-white leading-tight"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Lev Vygotski
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mt-3 italic">
              "El buen aprendizaje es aquel que precede al desarrollo."
            </p>
            <p className="text-xs text-gray-500 mt-1">
              — Lev Vygotsky (1896–1934)
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-forest-800 flex items-center justify-center
                           hover:bg-gold-500 transition-colors duration-200"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-forest-800 flex items-center justify-center
                           hover:bg-gold-500 transition-colors duration-200"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Col 2 — Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-forest-700">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm leading-relaxed">
                  Flor de bastión, Guayaquil - Ecuador
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="tel:[Teléfono]"
                  className="text-sm hover:text-white transition-colors"
                >
                  +593 987 654 321
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="mailto:[correo@colegio.edu.ec]"
                  className="text-sm hover:text-white transition-colors"
                >
                  correo@levvygotsky.edu.ec
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm leading-relaxed">
                  Lun–Vie: 06:00–13:00
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3 — Quick links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-forest-700">
              Navegación
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Inicio" },
                { href: "/admisiones", label: "Admisiones" },
                { href: "/info", label: "Información y Descargas" },
                { href: "/unete", label: "Bolsa de Trabajo" },
                { href: "/login", label: "Portal de Comunicados" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm hover:text-white hover:pl-1 transition-all duration-150 flex items-center gap-1"
                  >
                    <span className="text-gold-500/60">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Legal / Registration */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-forest-700">
              Registro Oficial
            </h3>
            <div className="bg-forest-800/60 rounded-lg p-4 border border-forest-700">
              <div className="flex items-center gap-2 mb-1">
                <FileCheck className="w-5 h-5 text-gold-400" />
                <span className="text-xs font-bold text-gold-400 uppercase tracking-wide">
                  Autorización Ministerial
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed mb-2">
                Institución educativa legalmente reconocida por el Ministerio de
                Educación del Ecuador.
              </p>
              {/* <div className="space-y-1.5">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                    Código AMIE
                  </p>
                  <p className="text-sm font-bold text-white font-mono tracking-wider">
                    [00H00000]
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                    Resolución Ministerial
                  </p>
                  <p className="text-sm font-bold text-white font-mono">
                    [No. MINEDUC-XXXXXXX]
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                    RUC Institucional
                  </p>
                  <p className="text-sm font-bold text-white font-mono">
                    [XXXXXXXXXXX001]
                  </p>
                </div>
              </div> */}
              <a
                href="https://educacion.gob.ec"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-1 text-[11px] text-gold-400 hover:text-gold-300 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Verificar en portal oficial
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-forest-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © {year} Unidad Educativa Particular Lev Vygotski. Todos los
            derechos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <Link
              href="/info"
              className="hover:text-gray-300 transition-colors"
            >
              Reglamento Interno
            </Link>
            <span className="text-gray-700">|</span>
            <Link
              href="/info"
              className="hover:text-gray-300 transition-colors"
            >
              Política de Privacidad
            </Link>
            <span className="text-gray-700">|</span>
            <Link
              href="/admisiones"
              className="hover:text-gray-300 transition-colors"
            >
              Admisiones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
