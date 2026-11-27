"use client";

import React, { useEffect, useState } from "react";
import {
  Mail,
  Lock,
  User,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface AuthOverlayProps {
  onAuthenticated?: () => void;
}

export default function AuthOverlay({
  onAuthenticated,
}: AuthOverlayProps) {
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

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("autobi_user_id");

    if (userId) {
      setIsAuthenticated(true);
      onAuthenticated?.();
    }
  }, [onAuthenticated]);

  if (isAuthenticated) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode,
          ...form,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error ||
            data.detail ||
            "Une erreur est survenue."
        );
        return;
      }

      if (!data.user?.id) {
        setError("Impossible de récupérer les informations du compte.");
        return;
      }

      localStorage.setItem(
        "autobi_user_id",
        String(data.user.id)
      );

      if (data.user.email) {
        localStorage.setItem(
          "autobi_user_email",
          data.user.email
        );
      }

      if (data.token) {
        localStorage.setItem(
          "autobi_access_token",
          data.token
        );
      }

      setIsAuthenticated(true);
      onAuthenticated?.();
    } catch (error) {
      console.error("Erreur authentification :", error);

      setError(
        "Impossible de joindre le serveur. Vérifiez votre connexion."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      {/* Fond sombre + flou */}
      <div className="absolute inset-0 bg-dark-text/60 backdrop-blur-md" />

      {/* Carte d'authentification */}
      <div className="relative z-10 w-full max-w-[460px] max-h-[94vh] overflow-y-auto bg-white rounded-[2.25rem] p-7 sm:p-10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] border border-gray-100 animate-scale-in">
        {/* Barre supérieure dégradée */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-emerald-500 to-primary" />

        {/* En-tête */}
        <div className="text-center mb-7">
          <div className="relative inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-5 border border-primary/15 shadow-sm">
            <ShieldCheck size={30} className="text-primary" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-white" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-dark-text mb-2">
            {mode === "register"
              ? "Créer votre espace AutoBI"
              : "Bon retour sur AutoBI"}
          </h1>

          <p className="text-gray-500 font-medium text-sm leading-relaxed px-1">
            {mode === "register"
              ? "Analysez vos fichiers de données et générez vos tableaux de bord en quelques secondes."
              : "Connectez-vous pour accéder à vos analyses et tableaux de bord."}
          </p>
        </div>

        {/* Badge inscription */}
        {mode === "register" && (
          <div className="flex items-center justify-center gap-2 bg-emerald-50/90 text-emerald-800 text-xs font-extrabold py-3 px-4 rounded-2xl mb-6 border border-emerald-200/70">
            <CheckCircle2 size={16} className="text-primary shrink-0" />
            <span>5 jetons gratuits offerts dès l'inscription</span>
          </div>
        )}

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    placeholder="Ex. Trésor"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        firstName: e.target.value,
                      })
                    }
                    className="w-full h-12.5 pl-11 pr-4 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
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
                    placeholder="Ex. Makosso"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        lastName: e.target.value,
                      })
                    }
                    className="w-full h-12.5 pl-11 pr-4 bg-gray-50/90 hover:bg-gray-50 border border-gray-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all font-medium text-sm text-dark-text placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
              Adresse email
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
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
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
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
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

          {/* Message d'erreur */}
          {error && (
            <div className="p-3.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-200/80 flex items-start gap-2.5 animate-shake">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Bouton principal */}
          <button
            type="submit"
            disabled={loading}
            className="group w-full h-13.5 mt-2 bg-primary hover:bg-primary-hover disabled:bg-gray-300 text-white font-black text-sm rounded-xl transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 flex items-center justify-center gap-2.5 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={19} />
                <span>
                  {mode === "register"
                    ? "Création du compte..."
                    : "Connexion en cours..."}
                </span>
              </>
            ) : (
              <>
                <span>
                  {mode === "register"
                    ? "Créer mon compte"
                    : "Me connecter"}
                </span>
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Bascule Connexion / Inscription */}
        <div className="mt-7 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500 font-medium">
            {mode === "register"
              ? "Vous avez déjà un compte ?"
              : "Pas encore de compte ?"}

            <button
              type="button"
              onClick={() => {
                setMode(
                  mode === "login"
                    ? "register"
                    : "login"
                );
                setError("");
              }}
              className="ml-2 font-black text-primary hover:underline underline-offset-4 cursor-pointer"
            >
              {mode === "login"
                ? "Créer un compte"
                : "Se connecter"}
            </button>
          </p>
        </div>

        {/* Mention sécurité */}
        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-gray-400 font-medium">
          <Sparkles size={12} className="text-primary" />
          <span>Données traitées en mémoire et supprimées après analyse</span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-shake {
          animation: shake 0.25s ease-in-out;
        }
      `}</style>
    </div>
  );
}
