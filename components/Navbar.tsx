"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import logoColegio from "@/public/logo.png";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquare, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/admisiones", label: "Admisiones" },
  { href: "/info", label: "Información" },
  { href: "/unete", label: "Trabaja con Nosotros" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md border-b border-gray-100"
          : "bg-white border-b border-forest-100"
      }`}
    >
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo + Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 flex-shrink-0">
              <Image
                src={logoColegio}
                alt="Logo Lev Vygotski"
                fill
                className="object-contain rounded-full"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-[10px] uppercase tracking-widest text-forest-600 font-semibold leading-none">
                Unidad Educativa Particular
              </p>
              <p
                className="text-lg md:text-xl font-bold text-forest-800 leading-tight"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Lev Vygotski
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link px-4 py-2 text-sm font-semibold rounded transition-colors duration-150
                  ${
                    pathname === link.href
                      ? "text-forest-800 active"
                      : "text-gray-600 hover:text-forest-800"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side: Comunicados CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-2 bg-forest-700 text-white text-sm font-semibold
                         px-4 py-2 rounded-lg hover:bg-forest-800 transition-colors duration-150 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Comunicados</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-forest-800 hover:bg-forest-50 transition-colors"
              aria-label="Abrir menú"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1 pb-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors
                  ${
                    pathname === link.href
                      ? "bg-forest-50 text-forest-800"
                      : "text-gray-600 hover:bg-gray-50 hover:text-forest-800"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-2">
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 bg-forest-700 text-white text-sm font-semibold
                           px-4 py-3 rounded-lg hover:bg-forest-800 transition-colors w-full"
              >
                <MessageSquare className="w-4 h-4" />
                Comunicados
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
