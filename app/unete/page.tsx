"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  FileUp,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Globe,
  Music,
  Calculator,
  Microscope,
  Palette,
  Users,
  Heart,
  ChevronRight,
  AlertCircle,
  Star,
} from "lucide-react";

/* ── Types ────────────────────────────────────────────────────── */
interface JobForm {
  nombre: string;
  correo: string;
  telefono: string;
  especialidad: string;
  nivel: string;
  experiencia: string;
  cvFile: string; // simulated filename
  mensaje: string;
}

const ESPECIALIDADES = [
  "Educación Básica — Primaria (1ro–4to)",
  "Educación Básica — Media (5to–7mo)",
  "Educación Básica Superior (8vo–10mo)",
  "Inicial y Parvularia",
  "Matemáticas y Física",
  "Lenguaje y Literatura",
  "Ciencias Naturales y Biología",
  "Ciencias Sociales e Historia",
  "Inglés como Lengua Extranjera",
  "Educación Física y Deporte",
  "Artes y Cultura",
  "Música",
  "Computación y Tecnología",
  "Psicología Educativa",
  "Inspectoría / Orientación",
  "Secretaría y Administración",
  "Otro",
];

const EXPERIENCIAS = [
  "Sin experiencia (recién graduado/a)",
  "1–2 años",
  "3–5 años",
  "6–10 años",
  "Más de 10 años",
];

/* ── Benefits ─────────────────────────────────────────────────── */
const BENEFICIOS = [
  {
    icon: <Heart className="w-5 h-5" />,
    title: "Ambiente humano",
    desc: "Institución pequeña y familiar donde cada docente es valorado.",
    color: "text-red-500 bg-red-50",
  },
  {
    icon: <Star className="w-5 h-5" />,
    title: "Crecimiento profesional",
    desc: "Capacitaciones continuas y apoyo a la formación docente.",
    color: "text-gold-600 bg-amber-50",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Equipo colaborativo",
    desc: "Trabajo en equipo pedagógico con comunicación horizontal.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Metodología innovadora",
    desc: "Aprendizaje activo basado en la pedagogía de Vygotsky.",
    color: "text-forest-700 bg-forest-50",
  },
];

/* ── Areas Grid ───────────────────────────────────────────────── */
const AREAS = [
  { icon: <BookOpen className="w-4 h-4" />, label: "Básica Primaria" },
  { icon: <Calculator className="w-4 h-4" />, label: "Matemáticas" },
  { icon: <Globe className="w-4 h-4" />, label: "Inglés" },
  { icon: <Microscope className="w-4 h-4" />, label: "Ciencias" },
  { icon: <Palette className="w-4 h-4" />, label: "Artes" },
  { icon: <Music className="w-4 h-4" />, label: "Música" },
];

/* ── Form ─────────────────────────────────────────────────────── */
function JobApplicationForm() {
  const [form, setForm] = useState<JobForm>({
    nombre: "",
    correo: "",
    telefono: "",
    especialidad: "",
    nivel: "",
    experiencia: "",
    cvFile: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState<Partial<JobForm>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const validate = (): boolean => {
    const e: Partial<JobForm> = {};
    if (!form.nombre.trim()) e.nombre = "Campo requerido";
    if (!form.correo.trim()) e.correo = "Campo requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Correo inválido";
    if (!form.telefono.trim()) e.telefono = "Campo requerido";
    if (!form.especialidad) e.especialidad = "Selecciona un área";
    if (!form.experiencia) e.experiencia = "Selecciona tu experiencia";
    if (!form.mensaje.trim()) e.mensaje = "Cuéntanos algo sobre ti";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof JobForm]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setForm((f) => ({ ...f, cvFile: file.name }));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === "application/pdf" || file.name.endsWith(".pdf"))) {
      setForm((f) => ({ ...f, cvFile: file.name }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-14 px-6">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5 ring-4 ring-green-100">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3
          className="text-2xl font-bold text-gray-900 mb-3"
          style={{ fontFamily: "Georgia, serif" }}
        >
          ¡Postulación recibida!
        </h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm leading-relaxed">
          Gracias, <strong className="text-gray-800">{form.nombre}</strong>. Hemos recibido tu
          postulación para el área de{" "}
          <strong className="text-gray-800">{form.especialidad}</strong>. Revisaremos tu información
          y nos pondremos en contacto contigo en los próximos días si tu perfil se ajusta a nuestras
          necesidades actuales.
        </p>
        <button
          onClick={() => {
            setForm({
              nombre: "", correo: "", telefono: "", especialidad: "",
              nivel: "", experiencia: "", cvFile: "", mensaje: "",
            });
            setSubmitted(false);
          }}
          className="btn-outline text-sm"
        >
          Enviar otra postulación
        </button>
      </div>
    );
  }

  const FieldError = ({ error }: { error?: string }) =>
    error ? (
      <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
        <AlertCircle className="w-3 h-3" /> {error}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Personal */}
      <div className="pb-5 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <User className="w-3.5 h-3.5" /> Datos personales
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="form-label" htmlFor="nombre">
              Nombre completo <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="nombre"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej. Carlos Mendoza Vargas"
                className={`form-input pl-9 ${errors.nombre ? "border-red-300" : ""}`}
              />
            </div>
            <FieldError error={errors.nombre} />
          </div>

          <div>
            <label className="form-label" htmlFor="correo">
              Correo electrónico <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="correo"
                name="correo"
                type="email"
                value={form.correo}
                onChange={handleChange}
                placeholder="correo@ejemplo.com"
                className={`form-input pl-9 ${errors.correo ? "border-red-300" : ""}`}
              />
            </div>
            <FieldError error={errors.correo} />
          </div>

          <div>
            <label className="form-label" htmlFor="telefono">
              Teléfono / WhatsApp <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={form.telefono}
                onChange={handleChange}
                placeholder="0991234567"
                className={`form-input pl-9 ${errors.telefono ? "border-red-300" : ""}`}
              />
            </div>
            <FieldError error={errors.telefono} />
          </div>
        </div>
      </div>

      {/* Professional */}
      <div className="pb-5 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <Briefcase className="w-3.5 h-3.5" /> Perfil profesional
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="form-label" htmlFor="especialidad">
              Especialidad / Área <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                id="especialidad"
                name="especialidad"
                value={form.especialidad}
                onChange={handleChange}
                className={`form-select pl-9 ${errors.especialidad ? "border-red-300" : ""}`}
              >
                <option value="">Selecciona tu área de enseñanza</option>
                {ESPECIALIDADES.map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
            </div>
            <FieldError error={errors.especialidad} />
          </div>

          <div className="sm:col-span-2">
            <label className="form-label" htmlFor="experiencia">
              Años de experiencia docente <span className="text-red-400">*</span>
            </label>
            <select
              id="experiencia"
              name="experiencia"
              value={form.experiencia}
              onChange={handleChange}
              className={`form-select ${errors.experiencia ? "border-red-300" : ""}`}
            >
              <option value="">Selecciona tu nivel de experiencia</option>
              {EXPERIENCIAS.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
            <FieldError error={errors.experiencia} />
          </div>
        </div>
      </div>

      {/* CV Upload */}
      <div className="pb-5 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <FileUp className="w-3.5 h-3.5" /> Hoja de vida (CV)
        </p>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
            dragging
              ? "border-forest-500 bg-forest-50"
              : form.cvFile
              ? "border-green-300 bg-green-50"
              : "border-gray-200 hover:border-forest-300 hover:bg-gray-50"
          }`}
        >
          <input
            type="file"
            id="cvFile"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {form.cvFile ? (
            <>
              <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-green-700">{form.cvFile}</p>
              <p className="text-xs text-green-600 mt-1">Archivo listo para enviar</p>
            </>
          ) : (
            <>
              <FileUp className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-600">
                Arrastra tu CV aquí o haz clic para seleccionar
              </p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC o DOCX — máximo 5 MB</p>
              <p className="text-xs text-gray-400">(opcional pero recomendado)</p>
            </>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="form-label" htmlFor="mensaje">
          Carta de presentación / Mensaje <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <textarea
            id="mensaje"
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Cuéntanos sobre tu experiencia docente, por qué te interesa unirte a nuestra institución y cuál es tu filosofía de enseñanza..."
            className={`form-textarea pl-9 ${errors.mensaje ? "border-red-300" : ""}`}
            rows={5}
          />
        </div>
        <FieldError error={errors.mensaje} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-forest-700 hover:bg-forest-800
                   disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl
                   transition-all duration-200 shadow-lg hover:shadow-xl text-base"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando postulación...
          </>
        ) : (
          <>
            Enviar mi postulación
            <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function UnetePage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="hero-texture text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Briefcase className="w-4 h-4" />
            Bolsa de trabajo
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-3 max-w-2xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Únete a nuestro equipo{" "}
            <span className="text-gold-400">docente</span>
          </h1>
          <p className="text-gray-300 max-w-xl leading-relaxed">
            En la U.E.P. Lev Vygotski buscamos profesionales apasionados por la educación,
            comprometidos con el aprendizaje colaborativo y el desarrollo integral del estudiante.
          </p>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-2 space-y-8">
            {/* Por qué unirte */}
            <div>
              <h2
                className="text-xl font-bold text-forest-800 mb-5"
                style={{ fontFamily: "Georgia, serif" }}
              >
                ¿Por qué trabajar con nosotros?
              </h2>
              <div className="space-y-4">
                {BENEFICIOS.map((b) => (
                  <div key={b.title} className="flex gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${b.color}`}
                    >
                      {b.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{b.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Áreas */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3
                className="font-bold text-forest-800 mb-4 text-sm"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Áreas con apertura frecuente
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {AREAS.map((a) => (
                  <div
                    key={a.label}
                    className="flex items-center gap-2 bg-forest-50 text-forest-800 text-xs font-semibold
                               px-3 py-2 rounded-lg"
                  >
                    <span className="text-forest-600">{a.icon}</span>
                    {a.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Perfil */}
            <div className="bg-parchment rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-amber-900 text-sm mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 text-gold-600" />
                Perfil que buscamos
              </h3>
              <ul className="space-y-1.5">
                {[
                  "Título universitario en Educación o afines",
                  "Registro SENESCYT vigente",
                  "Experiencia comprobable en aula",
                  "Manejo de metodologías activas",
                  "Disposición para trabajo colaborativo",
                  "Habilidades digitales básicas",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-amber-900">
                    <ChevronRight className="w-3 h-3 text-gold-600 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
              <div className="mb-6 pb-5 border-b border-gray-100">
                <h2
                  className="text-2xl font-bold text-forest-800"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Formulario de postulación
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Completa el formulario y tu hoja de vida será evaluada por nuestra área de
                  gestión del talento humano.
                </p>
              </div>
              <JobApplicationForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
