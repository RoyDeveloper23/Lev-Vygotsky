"use client";

import React, { useState } from "react";
import {
  User,
  Phone,
  Mail,
  GraduationCap,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  MessageSquare,
  MapPin,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

/* ── Types ────────────────────────────────────────────────────── */
interface FormData {
  nombreRepresentante: string;
  telefono: string;
  correo: string;
  nombreEstudiante: string;
  grado: string;
  fecha: string;
  hora: string;
  mensaje: string;
}

const GRADOS = [
  "Inicial 1 (3 años)",
  "Inicial 2 (4 años)",
  "1ro de Básica",
  "2do de Básica",
  "3ro de Básica",
  "4to de Básica",
  "5to de Básica",
  "6to de Básica",
  "7mo de Básica",
  "8vo de Básica",
  "9no de Básica",
  "10mo de Básica",
];

const HORARIOS = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

const PASOS = [
  {
    num: "01",
    title: "Agenda tu visita",
    desc: "Llena el formulario y elige un horario disponible para conocer nuestras instalaciones.",
  },
  {
    num: "02",
    title: "Entrevista familiar",
    desc: "Un directivo recibirá a la familia y al estudiante para conocer sus necesidades.",
  },
  {
    num: "03",
    title: "Documentación",
    desc: "Presentar documentos requeridos: partida de nacimiento, libreta anterior, foto.",
  },
  {
    num: "04",
    title: "Matrícula",
    desc: "Una vez aprobada la admisión, se procede con el proceso de matrícula oficial.",
  },
];

/* ── Form Component ───────────────────────────────────────────── */
function AdmisionForm() {
  const [form, setForm] = useState<FormData>({
    nombreRepresentante: "",
    telefono: "",
    correo: "",
    nombreEstudiante: "",
    grado: "",
    fecha: "",
    hora: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.nombreRepresentante.trim())
      newErrors.nombreRepresentante = "Campo requerido";
    if (!form.telefono.trim()) newErrors.telefono = "Campo requerido";
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.telefono))
      newErrors.telefono = "Teléfono inválido";
    if (!form.correo.trim()) newErrors.correo = "Campo requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo))
      newErrors.correo = "Correo inválido";
    if (!form.nombreEstudiante.trim())
      newErrors.nombreEstudiante = "Campo requerido";
    if (!form.grado) newErrors.grado = "Selecciona un grado";
    if (!form.fecha) newErrors.fecha = "Selecciona una fecha";
    if (!form.hora) newErrors.hora = "Selecciona un horario";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      nombreRepresentante: "",
      telefono: "",
      correo: "",
      nombreEstudiante: "",
      grado: "",
      fecha: "",
      hora: "",
      mensaje: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  // Get tomorrow's date as min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  if (submitted) {
    return (
      <div className="text-center py-14 px-6">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3
          className="text-2xl font-bold text-gray-900 mb-3"
          style={{ fontFamily: "Georgia, serif" }}
        >
          ¡Solicitud enviada con éxito!
        </h3>
        <p className="text-gray-500 mb-2 max-w-md mx-auto text-sm leading-relaxed">
          Hemos recibido la solicitud de visita para{" "}
          <strong className="text-gray-800">{form.nombreEstudiante}</strong>.
          Nos comunicaremos con{" "}
          <strong className="text-gray-800">{form.nombreRepresentante}</strong>{" "}
          en las próximas 24 horas para confirmar la cita del{" "}
          <strong className="text-gray-800">
            {new Date(form.fecha + "T12:00:00").toLocaleDateString("es-EC", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </strong>{" "}
          a las <strong className="text-gray-800">{form.hora}</strong>.
        </p>
        <div className="bg-parchment border border-amber-100 rounded-xl p-4 max-w-sm mx-auto mt-5 mb-7 text-xs text-amber-900">
          <p className="font-semibold mb-1">¿Necesitas comunicarte antes?</p>
          <p>
            Llámanos al <strong>[Teléfono]</strong> o escríbenos al{" "}
            <strong>[correo@colegio.edu.ec]</strong>
          </p>
        </div>
        <button onClick={handleReset} className="btn-outline text-sm">
          Agendar otra visita
        </button>
      </div>
    );
  }

  const Field = ({
    label,
    name,
    error,
    children,
  }: {
    label: string;
    name: string;
    error?: string;
    children: React.ReactNode;
  }) => (
    <div>
      <label className="form-label" htmlFor={name}>
        {label} <span className="text-red-400">*</span>
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Representante */}
      <div className="pb-4 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <User className="w-3.5 h-3.5" /> Datos del representante
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Nombre completo del representante"
            name="nombreRepresentante"
            error={errors.nombreRepresentante}
          >
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="nombreRepresentante"
                name="nombreRepresentante"
                value={form.nombreRepresentante}
                onChange={handleChange}
                placeholder="Ej. María González"
                className={`form-input pl-9 ${errors.nombreRepresentante ? "border-red-300 focus:ring-red-400" : ""}`}
              />
            </div>
          </Field>

          <Field
            label="Teléfono / WhatsApp"
            name="telefono"
            error={errors.telefono}
          >
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={form.telefono}
                onChange={handleChange}
                placeholder="Ej. 0991234567"
                className={`form-input pl-9 ${errors.telefono ? "border-red-300 focus:ring-red-400" : ""}`}
              />
            </div>
          </Field>

          <Field label="Correo electrónico" name="correo" error={errors.correo}>
            <div className="relative sm:col-span-2">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="correo"
                name="correo"
                type="email"
                value={form.correo}
                onChange={handleChange}
                placeholder="Ej. maria@gmail.com"
                className={`form-input pl-9 ${errors.correo ? "border-red-300 focus:ring-red-400" : ""}`}
              />
            </div>
          </Field>
        </div>
      </div>

      {/* Estudiante */}
      <div className="pb-4 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <GraduationCap className="w-3.5 h-3.5" /> Datos del estudiante
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Nombre completo del estudiante"
            name="nombreEstudiante"
            error={errors.nombreEstudiante}
          >
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="nombreEstudiante"
                name="nombreEstudiante"
                value={form.nombreEstudiante}
                onChange={handleChange}
                placeholder="Ej. Sebastián González"
                className={`form-input pl-9 ${errors.nombreEstudiante ? "border-red-300 focus:ring-red-400" : ""}`}
              />
            </div>
          </Field>

          <Field label="Grado al que postula" name="grado" error={errors.grado}>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                id="grado"
                name="grado"
                value={form.grado}
                onChange={handleChange}
                className={`form-select pl-9 ${errors.grado ? "border-red-300 focus:ring-red-400" : ""}`}
              >
                <option value="">Selecciona el grado</option>
                {GRADOS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </Field>
        </div>
      </div>

      {/* Visita */}
      <div className="pb-4 border-b border-gray-100">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600 mb-4 flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5" /> Fecha y hora de la visita
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Fecha preferida" name="fecha" error={errors.fecha}>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="fecha"
                name="fecha"
                type="date"
                min={minDate}
                value={form.fecha}
                onChange={handleChange}
                className={`form-input pl-9 ${errors.fecha ? "border-red-300 focus:ring-red-400" : ""}`}
              />
            </div>
          </Field>

          <Field label="Horario preferido" name="hora" error={errors.hora}>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                id="hora"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                className={`form-select pl-9 ${errors.hora ? "border-red-300 focus:ring-red-400" : ""}`}
              >
                <option value="">Selecciona un horario</option>
                {HORARIOS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          </Field>
        </div>
      </div>

      {/* Mensaje opcional */}
      <div>
        <label className="form-label" htmlFor="mensaje">
          Mensaje o comentarios adicionales{" "}
          <span className="text-gray-400 font-normal">(opcional)</span>
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <textarea
            id="mensaje"
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Cuéntanos las necesidades especiales de tu hijo/a o cualquier pregunta..."
            className="form-textarea pl-9"
            rows={3}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-forest-700 hover:bg-forest-800
                   disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl
                   transition-all duration-200 shadow-lg hover:shadow-xl text-base mt-2"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando solicitud...
          </>
        ) : (
          <>
            Agendar mi visita
            <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>

      <p className="text-xs text-center text-gray-400">
        Tus datos están seguros y no serán compartidos con terceros.
      </p>
    </form>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function AdmisionesPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="hero-texture text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-4">
            <GraduationCap className="w-4 h-4" />
            Proceso de admisión
          </div>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 max-w-2xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Bienvenido a nuestra{" "}
            <span className="text-gold-400">familia educativa</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            Agendando una visita podrás conocer nuestras instalaciones, el
            equipo docente y resolver todas tus dudas. El proceso es sencillo y
            personalizado.
          </p>
        </div>
      </section>

      {/* Gold bar */}
      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Sidebar: steps + info */}
          <aside className="lg:col-span-2 space-y-8">
            {/* Proceso */}
            <div>
              <h2
                className="text-xl font-bold text-forest-800 mb-6"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Proceso de admisión
              </h2>
              <div className="space-y-4">
                {PASOS.map((paso, i) => (
                  <div key={paso.num} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-forest-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {paso.num}
                      </div>
                      {i < PASOS.length - 1 && (
                        <div className="w-px flex-1 bg-forest-200 my-1 min-h-[24px]" />
                      )}
                    </div>
                    <div className="pb-4">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {paso.title}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">
                        {paso.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documentos */}
            <div className="bg-parchment rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-amber-900 text-sm mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gold-600" />
                Documentos requeridos
              </h3>
              <ul className="space-y-1.5">
                {[
                  "Partida de nacimiento (original)",
                  "Cédula del representante legal",
                  "Libreta de calificaciones del año anterior",
                  "Certificado de conducta",
                  "Fotografía tamaño carnet (2 copias)",
                  "Ficha médica actualizada",
                ].map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2 text-xs text-amber-900"
                  >
                    <ChevronRight className="w-3 h-3 text-gold-600 mt-0.5 flex-shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-forest-800 rounded-xl p-5 text-white">
              <h3 className="font-bold text-sm mb-3">¿Prefieres llamarnos?</h3>
              <div className="space-y-2">
                <a
                  href="tel:[Teléfono]"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  +593 987 654 321
                </a>
                <a
                  href="mailto:[correo@colegio.edu.ec]"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-gold-400" />
                  correo@levvygotsky.edu.ec
                </a>
                <p className="flex items-start gap-2 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                  Flor de bastión, Guayaquil - Ecuador
                </p>
              </div>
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
                  Agenda tu visita
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Completa el formulario y te contactaremos para confirmar tu
                  cita.
                </p>
              </div>
              <AdmisionForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
