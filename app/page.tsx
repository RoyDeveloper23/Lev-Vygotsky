import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Users,
  Award,
  Star,
  Shield,
  GraduationCap,
  Heart,
  ChevronRight,
  CheckCircle2,
  FileCheck,
  Phone,
} from "lucide-react";

/* ── Hero Section ─────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative hero-texture text-white overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-forest-700/20 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold-500/10 -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs font-bold text-gold-300 uppercase tracking-widest">
              Educación Personalizada ·
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Formamos personas,{" "}
            <span className="text-gold-400">no solo estudiantes</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
            En la <strong className="text-white">U.E.P. Lev Vygotski</strong>{" "}
            creemos que cada niño aprende de forma única. Nuestra metodología
            participativa y el acompañamiento cercano a las familias hacen la
            diferencia. <em>Firmes hacia el futuro.</em>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/admisiones"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white
                         font-bold px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              Solicitar Admisión
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/info"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60
                         text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-base backdrop-blur-sm"
            >
              Conoce más
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-t border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "+25", label: "Años de trayectoria" },
              { value: "+550", label: "Estudiantes activos" },
              { value: "50", label: "Docentes especializados" },
              { value: "100%", label: "Educación de calidad" },
            ].map((s) => (
              <div key={s.label}>
                <p
                  className="text-2xl sm:text-3xl font-bold text-gold-400"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {s.value}
                </p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Values Section ───────────────────────────────────────────── */
function ValuesSection() {
  const values = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Metodología Activa",
      desc: "Aprendizaje significativo basado en la Zona de Desarrollo Próximo de Vygotsky: el conocimiento se construye con guía y colaboración.",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Comunidad Familiar",
      desc: "Las familias son parte activa del proceso educativo. Comunicación transparente y acompañamiento continuo.",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Excelencia Académica",
      desc: "Currículum alineado al Ministerio de Educación, con proyectos integradores y seguimiento personalizado.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Desarrollo Integral",
      desc: "Arte, deporte, valores y ciudadanía. Formamos seres humanos completos, no solo bachilleres.",
    },
  ];

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">
            Nuestra filosofía
          </p>
          <h2 className="section-title text-center">¿Por qué Lev Vygotski?</h2>
          <div className="ornament-divider mt-4 max-w-xs mx-auto">
            <span className="text-gold-500 text-lg">✦</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="card group hover:border-forest-200 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-forest-50 text-forest-700 rounded-xl flex items-center justify-center mb-4 group-hover:bg-forest-700 group-hover:text-white transition-colors duration-300">
                {v.icon}
              </div>
              <h3
                className="font-bold text-forest-800 mb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {v.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Team Section ─────────────────────────────────────────────── */
function TeamSection() {
  const team = [
    {
      name: "Celia Muñoz",
      role: "Rector/a General",
      specialty: "Pedagogía y Gestión Educativa",
      initials: "DIR",
      color: "bg-forest-800",
    },
    {
      name: "Carlos Ramírez",
      role: "Vicerrectora Académica",
      specialty: "Currículo e Innovación",
      initials: "VR",
      color: "bg-forest-700",
    },
    {
      name: "Indira Montenegro",
      role: "Docente — Matemáticas y Física",
      specialty: "Educación Básica Superior",
      initials: "MAT",
      color: "bg-forest-600",
    },
    {
      name: "María López",
      role: "Docente — Lenguaje y Literatura",
      specialty: "Básica Media y Superior",
      initials: "LIT",
      color: "bg-gold-600",
    },
    {
      name: "Gisella Toala",
      role: "Docente — Ciencias Naturales",
      specialty: "Básica Elemental y Media",
      initials: "CN",
      color: "bg-forest-500",
    },
    {
      name: "Pedro Sánchez",
      role: "Inspector/a General",
      specialty: "Convivencia y Disciplina",
      initials: "INS",
      color: "bg-gray-700",
    },
  ];

  return (
    <section className="py-20 bg-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">
            Quiénes nos guían
          </p>
          <h2 className="section-title text-center">Nuestro Equipo Docente</h2>
          <p className="section-subtitle text-center">
            Profesionales comprometidos con tu hijo/a y con la excelencia
            educativa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-start gap-4
                         hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Avatar placeholder */}
              <div
                className={`w-16 h-16 ${member.color} rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-sm`}
                style={{ fontFamily: "Georgia, serif" }}
              >
                {member.initials}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm leading-tight">
                  {member.name}
                </h3>
                <p className="text-forest-700 text-xs font-semibold mt-0.5">
                  {member.role}
                </p>
                <p className="text-gray-500 text-xs mt-1">{member.specialty}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8 italic">
          * Fotografías y datos se actualizarán con información real del equipo
          docente.
        </p>
      </div>
    </section>
  );
}

/* ── Validations Banner ────────────────────────────────────────── */
function ValidationsSection() {
  return (
    <section className="py-16 bg-forest-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-gold-400 mb-3">
            <Shield className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Respaldo Institucional
            </span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Institución legalmente reconocida
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-xl mx-auto">
            Nuestra institución cuenta con todos los avales y resoluciones
            emitidos por el Ministerio de Educación del Ecuador.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <FileCheck className="w-8 h-8" />,
              label: "Código AMIE",
              value: "[00H00000]",
              desc: "Código de identificación en el Archivo Maestro de Instituciones Educativas del MINEDUC.",
            },
            {
              icon: <Award className="w-8 h-8" />,
              label: "Resolución de Funcionamiento",
              value: "[No. MINEDUC-XXXXXXX]",
              desc: "Resolución ministerial que avala el funcionamiento legal de la institución.",
            },
            {
              icon: <CheckCircle2 className="w-8 h-8" />,
              label: "Acreditación Vigente",
              value: "Período [20XX–20XX]",
              desc: "Evaluación y seguimiento periódico por parte de los organismos de control educativo.",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-forest-900/60 rounded-xl p-6 border border-forest-700 text-center"
            >
              <div className="text-gold-400 flex justify-center mb-3">
                {item.icon}
              </div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">
                {item.label}
              </p>
              <p
                className="text-lg font-bold text-white font-mono mb-2"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                {item.value}
              </p>
              <p className="text-xs text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/admisiones"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white font-bold
                       px-8 py-3 rounded-lg transition-all duration-200 shadow-lg text-sm"
          >
            <Phone className="w-4 h-4" />
            Agenda una visita hoy
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── CTA Strip ────────────────────────────────────────────────── */
function CtaStrip() {
  return (
    <section className="py-14 bg-cream border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-2xl sm:text-3xl font-bold text-forest-800 mb-4"
          style={{ fontFamily: "Georgia, serif" }}
        >
          ¿Listo para ser parte de nuestra comunidad?
        </h2>
        <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
          Las inscripciones para el período académico{" "}
          <strong>[20XX–20XX]</strong> están abiertas. Cupos limitados.
          Comunícate con nosotros o llena el formulario de admisión en línea.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/admisiones" className="btn-primary text-base">
            Iniciar proceso de admisión
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/info" className="btn-outline text-base">
            Descargar información
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <TeamSection />
      <ValidationsSection />
      <CtaStrip />
    </>
  );
}
