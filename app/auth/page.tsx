
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, ...form }),
      });
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        localStorage.setItem("autobi_user_id", String(data.user.id));
        if (data.user?.email) {
          localStorage.setItem("autobi_user_email", data.user.email);
        }
        if (data.token) {
          localStorage.setItem("autobi_access_token", data.token);
        }
        window.location.href = "/dashboard";
      }
    } catch (err) {
      setError("Impossible de joindre le serveur. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#f9fafb] flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-primary/15 selection:text-primary overflow-hidden">
      {/* Arrière-plan discret */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-primary/10 blur-[110px] rounded-full pointer-events-none" />

      {/* Barre haute : Retour accueil + Marque */}
      <div className="relative z-10 w-full max-w-[460px] flex items-center justify-between mb-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-gray-500 hover:text-dark-text transition-colors font-bold text-sm"
        >
          <span className="w-8 h-8 rounded-full bg-white border border-gray-200/80 flex items-center justify-center shadow-2xs group-hover:border-primary/40 transition-colors">
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          </span>
          <span>Retour à l'accueil</span>
        </Link>

        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white border border-gray-100 shadow-xs flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="AutoBI Logo"
              width={32}
              height={32}
              sizes="32px"
              className="object-contain"
            />
          </div>
          <span className="text-sm font-black tracking-tighter text-dark-text uppercase">
            AUTO<span className="text-primary">BI</span>
          </span>
        </Link>
      </div>

      {/* Carte principale */}
      <div className="relative z-10 w-full max-w-[460px] bg-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-emerald-500 to-primary" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-5 border border-primary/15 shadow-xs">
            <ShieldCheck size={30} className="text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-dark-text mb-2">
            {mode === "register" ? "Créer un compte" : "Bon retour !"}
          </h1>
          <p className="text-gray-500 font-medium text-sm leading-relaxed px-2">
            {mode === "register"
              ? "Commencez vos analyses intelligentes dès maintenant."
              : "Connectez-vous pour accéder à vos tableaux de bord."}
          </p>
        </div>

        {/* Badge 5 jetons */}
        {mode === "register" && (
          <div className="flex items-center justify-center gap-2 bg-emerald-50/90 text-emerald-800 text-xs font-extrabold py-3 px-4 rounded-2xl mb-7 border border-emerald-200/70">
            <CheckCircle2 size={16} className="text-primary shrink-0" />
            <span>5 jetons gratuits offerts à l'inscription</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
                  Prénom
                </label>
                <div className="relative group">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                    size={17}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Prénom"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full h-13 pl-11 pr-4 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
                  Nom
                </label>
                <div className="relative group">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                    size={17}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Nom"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full h-13 pl-11 pr-4 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
              Email professionnel
            </label>
            <div className="relative group">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                size={18}
              />
              <input
                required
                type="email"
                placeholder="nom@entreprise.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-13 pl-12 pr-4 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
              Mot de passe
            </label>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"
                size={18}
              />
              <input
                required
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full h-13 pl-12 pr-12 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-dark-text rounded-lg transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-200/80 flex items-start gap-2.5 animate-shake">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full h-13.5 mt-3 bg-primary hover:bg-primary-hover disabled:bg-gray-300 text-white font-black text-sm rounded-xl transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 flex items-center justify-center gap-2.5 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={19} />
                <span>{mode === "register" ? "Création du compte..." : "Connexion en cours..."}</span>
              </>
            ) : (
              <>
                <span>{mode === "register" ? "Créer mon compte" : "Me connecter"}</span>
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500 font-medium">
            {mode === "register" ? "Vous avez déjà un compte ?" : "Pas encore de compte ?"}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="ml-2 font-black text-primary hover:underline underline-offset-4 transition-all cursor-pointer"
            >
              {mode === "login" ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-shake {
          animation: shake 0.25s ease-in-out;
        }
      `}</style>
    </main>
  );
}
