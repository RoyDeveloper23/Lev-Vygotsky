"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  MOCK_COMUNICADOS,
  CURSOS,
  type Comunicado,
} from "@/lib/comunicados-data";
import {
  LogOut,
  Bell,
  Plus,
  Send,
  BookOpen,
  Users,
  Calendar,
  ChevronRight,
  User,
  Shield,
  School,
  Megaphone,
  X,
  CheckCircle,
} from "lucide-react";

/* ── Comunicado Card ──────────────────────────────────────────── */
function ComunicadoCard({ c }: { c: Comunicado }) {
  const [expanded, setExpanded] = useState(false);
  const isGeneral = c.alcance === "general";
  const dateStr = new Date(c.fecha).toLocaleDateString("es-EC", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Color strip */}
      <div className={`h-1 ${isGeneral ? "bg-forest-600" : "bg-gold-500"}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3 flex-1">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                isGeneral ? "bg-forest-50 text-forest-700" : "bg-amber-50 text-amber-700"
              }`}
            >
              {isGeneral ? <Megaphone className="w-4 h-4" /> : <School className="w-4 h-4" />}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 text-sm leading-tight">{c.titulo}</h3>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-xs text-gray-400">{c.autor}</span>
                <span className="text-gray-300">·</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {dateStr}
                </span>
              </div>
            </div>
          </div>
          <span
            className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full flex-shrink-0 ${
              isGeneral
                ? "bg-forest-50 text-forest-700 border border-forest-100"
                : "bg-amber-50 text-amber-700 border border-amber-100"
            }`}
          >
            {isGeneral ? "General" : c.alcance}
          </span>
        </div>

        <p className={`text-sm text-gray-600 leading-relaxed ${expanded ? "" : "line-clamp-2"}`}>
          {c.cuerpo}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-900 mt-2 transition-colors"
        >
          {expanded ? "Ver menos" : "Leer completo"}
          <ChevronRight className={`w-3 h-3 transition-transform ${expanded ? "rotate-90" : ""}`} />
        </button>
      </div>
    </article>
  );
}

/* ── Student View ─────────────────────────────────────────────── */
function StudentView({ curso }: { curso: string }) {
  const [tab, setTab] = useState<"general" | "curso">("general");

  const generales = MOCK_COMUNICADOS.filter((c) => c.alcance === "general");
  const deCurso = MOCK_COMUNICADOS.filter((c) => c.alcance === curso);

  const items = tab === "general" ? generales : deCurso;

  return (
    <div>
      <div className="bg-forest-50 border border-forest-100 rounded-xl p-4 mb-6 flex items-center gap-3">
        <School className="w-5 h-5 text-forest-700 flex-shrink-0" />
        <div>
          <p className="text-xs text-forest-600 font-semibold uppercase tracking-wide">
            Visualizando comunicados para
          </p>
          <p className="text-sm font-bold text-forest-900">{curso}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab("general")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            tab === "general"
              ? "bg-forest-700 text-white shadow-sm"
              : "bg-white text-gray-600 border border-gray-200 hover:border-forest-300 hover:text-forest-700"
          }`}
        >
          <Megaphone className="w-4 h-4" />
          Generales
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
              tab === "general" ? "bg-white/20 text-white" : "bg-forest-50 text-forest-700"
            }`}
          >
            {generales.length}
          </span>
        </button>
        <button
          onClick={() => setTab("curso")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            tab === "curso"
              ? "bg-gold-500 text-white shadow-sm"
              : "bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-700"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Mi Curso
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
              tab === "curso" ? "bg-white/20 text-white" : "bg-amber-50 text-amber-700"
            }`}
          >
            {deCurso.length}
          </span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
          <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No hay comunicados en esta categoría aún.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((c) => (
            <ComunicadoCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Admin View ────────────────────────────────────────────────── */
function AdminView() {
  const [comunicados, setComunicados] = useState<Comunicado[]>(MOCK_COMUNICADOS);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filterAlcance, setFilterAlcance] = useState<"todos" | "general" | string>("todos");

  const [form, setForm] = useState({
    titulo: "",
    cuerpo: "",
    autor: "",
    alcance: "general",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titulo || !form.cuerpo || !form.autor) return;

    const nuevo: Comunicado = {
      id: Date.now().toString(),
      titulo: form.titulo,
      cuerpo: form.cuerpo,
      autor: form.autor,
      alcance: form.alcance,
      fecha: new Date().toISOString().split("T")[0],
    };

    setComunicados((prev) => [nuevo, ...prev]);
    setForm({ titulo: "", cuerpo: "", autor: "", alcance: "general" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  const alcances = ["todos", "general", ...CURSOS];
  const filtered =
    filterAlcance === "todos"
      ? comunicados
      : comunicados.filter((c) => c.alcance === filterAlcance);

  return (
    <div className="space-y-6">
      {/* Success toast */}
      {success && (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 rounded-xl px-5 py-4 shadow-sm">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <div>
            <p className="font-bold text-sm">¡Comunicado publicado exitosamente!</p>
            <p className="text-xs text-green-600">Ya es visible para los destinatarios correspondientes.</p>
          </div>
        </div>
      )}

      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">
            <strong className="text-gray-800">{filtered.length}</strong> comunicados publicados
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Filter */}
          <select
            value={filterAlcance}
            onChange={(e) => setFilterAlcance(e.target.value)}
            className="form-select text-sm py-2 w-auto min-w-[160px]"
          >
            <option value="todos">Todos los comunicados</option>
            <option value="general">Solo generales</option>
            {CURSOS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white text-sm
                       font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? "Cancelar" : "Nuevo comunicado"}
          </button>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl border-2 border-forest-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-100">
            <div className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Nuevo comunicado</h3>
              <p className="text-xs text-gray-400">Se publicará de inmediato</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="form-label">Título del comunicado *</label>
                <input
                  name="titulo"
                  value={form.titulo}
                  onChange={handleChange}
                  placeholder="Ej. Reunión de padres de familia — Octubre"
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="form-label">Autor / Remitente *</label>
                <input
                  name="autor"
                  value={form.autor}
                  onChange={handleChange}
                  placeholder="Ej. Dirección General, Prof. López"
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="form-label">Alcance *</label>
                <select
                  name="alcance"
                  value={form.alcance}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="general">🏫 General (todo el colegio)</option>
                  {CURSOS.map((c) => (
                    <option key={c} value={c}>
                      📚 {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="form-label">Contenido del comunicado *</label>
                <textarea
                  name="cuerpo"
                  value={form.cuerpo}
                  onChange={handleChange}
                  placeholder="Redacta aquí el contenido completo del comunicado..."
                  className="form-textarea"
                  rows={5}
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-semibold transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white
                           font-bold px-6 py-2.5 rounded-lg transition-colors shadow-sm text-sm"
              >
                <Send className="w-4 h-4" />
                Publicar comunicado
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
          <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No hay comunicados para este filtro.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((c) => (
            <ComunicadoCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function ComunicadosPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-forest-600/30 border-t-forest-600 rounded-full animate-spin" />
      </div>
    );
  }

  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-[calc(100vh-140px)] bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isAdmin ? "bg-forest-700" : "bg-gold-500"
                }`}
              >
                {isAdmin ? (
                  <Shield className="w-5 h-5 text-white" />
                ) : (
                  <User className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <h1
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {isAdmin ? "Panel de Comunicados — Administración" : "Mis Comunicados"}
                </h1>
                <p className="text-xs text-gray-400">
                  Bienvenido/a,{" "}
                  <strong className="text-gray-600">{user.displayName}</strong>
                  {user.curso && (
                    <span className="ml-1 text-gold-600 font-semibold">· {user.curso}</span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600
                         border border-gray-200 hover:border-red-200 px-4 py-2 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>

          {/* Role badge */}
          <div className="mt-3">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide
                          px-3 py-1 rounded-full ${
                            isAdmin
                              ? "bg-forest-50 text-forest-700 border border-forest-100"
                              : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}
            >
              {isAdmin ? (
                <>
                  <Shield className="w-3 h-3" /> Rol: Administrador / Docente
                </>
              ) : (
                <>
                  <Users className="w-3 h-3" /> Rol: Padre de Familia / Estudiante
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isAdmin ? (
          <AdminView />
        ) : (
          <StudentView curso={user.curso ?? "7mo de Básica"} />
        )}
      </div>
    </div>
  );
}
