"use client";

import React, { useState } from "react";
import {
  Download,
  FileText,
  Calendar,
  ShoppingBag,
  Clock,
  BookOpen,
  Shirt,
  Search,
  Eye,
  CheckCircle2,
  ChevronRight,
  Info,
  Star,
} from "lucide-react";

/* ── Types ────────────────────────────────────────────────────── */
interface Documento {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  tamaño: string;
  fecha: string;
  paginas: string;
  icon: React.ReactNode;
  color: string;
  badge?: string;
}

/* ── Documents Data ───────────────────────────────────────────── */
const DOCUMENTOS: Documento[] = [
  {
    id: "calendario",
    titulo: "Calendario Escolar 2024–2025",
    descripcion:
      "Fechas importantes del año lectivo: inicio y fin de clases, períodos de evaluación, feriados, jornadas pedagógicas y eventos institucionales.",
    categoria: "Planificación",
    tamaño: "1.2 MB",
    fecha: "Ago 2024",
    paginas: "4 páginas",
    icon: <Calendar className="w-5 h-5" />,
    color: "bg-blue-500",
    badge: "Actualizado",
  },
  {
    id: "utiles",
    titulo: "Lista de Útiles Escolares 2024–2025",
    descripcion:
      "Listado completo de materiales por grado (Inicial, Básica Elemental, Media y Superior). Incluye marca y especificaciones recomendadas.",
    categoria: "Planificación",
    tamaño: "890 KB",
    fecha: "Ago 2024",
    paginas: "6 páginas",
    icon: <ShoppingBag className="w-5 h-5" />,
    color: "bg-amber-500",
    badge: "Nuevo",
  },
  {
    id: "horarios",
    titulo: "Horarios de Clases — Todos los Cursos",
    descripcion:
      "Distribución horaria semanal por curso y nivel. Incluye horarios de atención a padres por docente y horarios de inspectoría.",
    categoria: "Académico",
    tamaño: "750 KB",
    fecha: "Sep 2024",
    paginas: "8 páginas",
    icon: <Clock className="w-5 h-5" />,
    color: "bg-forest-600",
  },
  {
    id: "reglamento",
    titulo: "Reglamento Interno Institucional",
    descripcion:
      "Normativa de convivencia, derechos y obligaciones de estudiantes, representantes y docentes. Protocolo disciplinario y código de ética.",
    categoria: "Normativa",
    tamaño: "2.4 MB",
    fecha: "Sep 2024",
    paginas: "24 páginas",
    icon: <BookOpen className="w-5 h-5" />,
    color: "bg-red-600",
  },
  {
    id: "uniformes",
    titulo: "Guía de Uniformes y Presentación Personal",
    descripcion:
      "Especificaciones del uniforme diario, de educación física y de gala. Incluye tallas, colores oficiales y proveedores autorizados.",
    categoria: "Normativa",
    tamaño: "1.8 MB",
    fecha: "Ago 2024",
    paginas: "5 páginas",
    icon: <Shirt className="w-5 h-5" />,
    color: "bg-forest-700",
  },
  {
    id: "pei",
    titulo: "Proyecto Educativo Institucional (PEI)",
    descripcion:
      "Documento base que define la misión, visión, valores, objetivos estratégicos y modelo pedagógico de la institución.",
    categoria: "Institucional",
    tamaño: "3.1 MB",
    fecha: "Sep 2024",
    paginas: "32 páginas",
    icon: <Star className="w-5 h-5" />,
    color: "bg-gold-600",
  },
];

const CATEGORIAS = ["Todos", "Planificación", "Académico", "Normativa", "Institucional"];

/* ── Download Card ────────────────────────────────────────────── */
function DocCard({ doc }: { doc: Documento }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    // Simulate download of a PDF
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
    // In production: trigger real file download
    const link = document.createElement("a");
    link.href = "#"; // Replace with real path
    link.download = `${doc.id}.pdf`;
    // link.click(); // Disabled for demo
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md
                    transition-all duration-300 hover:-translate-y-0.5 overflow-hidden group">
      {/* Top color strip */}
      <div className={`h-1.5 ${doc.color} opacity-80`} />

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className={`w-12 h-12 ${doc.color} rounded-xl flex items-center justify-center flex-shrink-0
                        text-white shadow-sm group-hover:scale-105 transition-transform duration-200`}
          >
            {doc.icon}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-sm leading-tight">{doc.titulo}</h3>
              {doc.badge && (
                <span className="flex-shrink-0 text-[10px] font-bold bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full">
                  {doc.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-3">{doc.descripcion}</p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400 mb-4">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {doc.paginas}
              </span>
              <span>·</span>
              <span>{doc.tamaño}</span>
              <span>·</span>
              <span>
                <span className="text-[10px] font-semibold uppercase tracking-wide bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                  {doc.categoria}
                </span>
              </span>
              <span>·</span>
              <span>{doc.fecha}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleDownload}
                className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200 ${
                  downloaded
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-forest-700 hover:bg-forest-800 text-white shadow-sm"
                }`}
              >
                {downloaded ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Descargado
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" /> Descargar PDF
                  </>
                )}
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg
                           border border-gray-200 text-gray-600 hover:border-forest-300 hover:text-forest-700 transition-all"
              >
                <Eye className="w-3.5 h-3.5" /> Vista previa
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function InfoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");

  const filtered = DOCUMENTOS.filter((doc) => {
    const matchesSearch =
      doc.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      doc.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    const matchesCat =
      categoriaActiva === "Todos" || doc.categoria === categoriaActiva;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="hero-texture text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-4">
            <FileText className="w-4 h-4" />
            Zona de descargas
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-3 max-w-2xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Información y recursos{" "}
            <span className="text-gold-400">institucionales</span>
          </h1>
          <p className="text-gray-300 max-w-xl leading-relaxed">
            Accede y descarga los documentos oficiales de la Unidad Educativa Particular
            Lev Vygotski. Siempre actualizados para tu comodidad.
          </p>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Notice */}
        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 text-sm text-blue-800">
          <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
          <p>
            Los documentos son para uso exclusivo de la comunidad educativa. Para versiones
            físicas, acércate a la secretaría en horario de atención:{" "}
            <strong>Lun–Vie 07:30–16:00</strong>.
          </p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar documentos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-150 ${
                  categoriaActiva === cat
                    ? "bg-forest-700 text-white shadow-sm"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-forest-300 hover:text-forest-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center gap-2 mb-5">
          <p className="text-sm text-gray-500">
            <strong className="text-gray-800">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "documento" : "documentos"} disponibles
          </p>
          {busqueda && (
            <button
              onClick={() => setBusqueda("")}
              className="text-xs text-forest-600 hover:text-forest-800 underline"
            >
              Limpiar búsqueda
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filtered.map((doc) => (
              <DocCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <FileText className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm font-medium">
              No se encontraron documentos para "{busqueda}"
            </p>
            <button
              onClick={() => {
                setBusqueda("");
                setCategoriaActiva("Todos");
              }}
              className="mt-3 text-xs text-forest-600 hover:text-forest-800 underline"
            >
              Ver todos los documentos
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 bg-forest-800 rounded-2xl p-8 text-center text-white">
          <h2
            className="text-xl font-bold mb-2"
            style={{ fontFamily: "Georgia, serif" }}
          >
            ¿No encontraste lo que buscas?
          </h2>
          <p className="text-gray-300 text-sm mb-5 max-w-md mx-auto">
            Contáctate directamente con secretaría o visita nuestras instalaciones. Estamos
            disponibles para ayudarte.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:[correo@colegio.edu.ec]"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white
                         font-bold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Escribir a secretaría
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="tel:[Teléfono]"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60
                         text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Llamar ahora
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
