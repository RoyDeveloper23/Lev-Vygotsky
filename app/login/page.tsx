"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/lib/auth-context";
import { Eye, EyeOff, Lock, User, AlertCircle, ArrowRight, Shield } from "lucide-react";

export default function LoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect
  useEffect(() => {
    if (isAuthenticated && user) {
      router.replace("/comunicados");
    }
  }, [isAuthenticated, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a brief network delay for realism
    await new Promise((r) => setTimeout(r, 700));

    const success = login(username.trim(), password);
    if (success) {
      router.push("/comunicados");
    } else {
      setError("Usuario o contraseña incorrectos. Verifica tus credenciales.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 px-4 py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-forest-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-forest-800 px-8 py-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="relative w-20 h-20">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  fill
                  className="object-contain rounded-full ring-4 ring-gold-500/40"
                />
              </div>
            </div>
            <h1
              className="text-xl font-bold text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Portal de Comunicados
            </h1>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">
              U.E.P. Lev Vygotski
            </p>
          </div>

          {/* Gold separator */}
          <div className="h-1 bg-gradient-to-r from-forest-700 via-gold-500 to-forest-700" />

          {/* Form */}
          <div className="px-8 py-8">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-4 h-4 text-forest-600" />
              <p className="text-sm text-gray-600">
                Acceso exclusivo para familias, docentes y personal autorizado.
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div>
                <label className="form-label" htmlFor="username">
                  Usuario
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ej. estudiante"
                    className="form-input pl-10"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="form-label" htmlFor="password">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tu contraseña"
                    className="form-input pl-10 pr-10"
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full flex items-center justify-center gap-2 bg-forest-700 hover:bg-forest-800
                           disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg
                           transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Verificando...
                  </>
                ) : (
                  <>
                    Ingresar
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Demo hint */}
            <div className="mt-6 bg-parchment rounded-xl p-4 border border-amber-100">
              <p className="text-[11px] font-bold text-amber-800 uppercase tracking-wide mb-2">
                Credenciales de demostración
              </p>
              <div className="space-y-1.5 text-xs text-amber-900">
                <div className="flex justify-between">
                  <span className="text-gray-500">Padre / Estudiante:</span>
                  <code className="font-mono bg-white px-2 py-0.5 rounded border border-amber-200">
                    estudiante / estudiante123
                  </code>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Admin / Docente:</span>
                  <code className="font-mono bg-white px-2 py-0.5 rounded border border-amber-200">
                    admin / admin123
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          ¿Problemas para acceder?{" "}
          <a
            href="mailto:[correo@colegio.edu.ec]"
            className="text-gold-400 hover:text-gold-300 underline transition-colors"
          >
            Contacta a secretaría
          </a>
        </p>
      </div>
    </div>
  );
}
