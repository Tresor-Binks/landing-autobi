"use client";

import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart3, 
  Zap, 
  Brain, 
  FileDown, 
  MessageSquare, 
  Play, 
  ChevronDown, 
  X, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Loader2,
  MousePointerClick,
  Sparkles,
  Menu,
  Star,
  AlertCircle,
  Check,
  Building2,
  Briefcase,
  LineChart,
  PieChart,
  Database,
  FileSpreadsheet
} from 'lucide-react';

// --- UTILITAIRE D'ANIMATION AU SCROLL ---

const RevealOnScroll = ({ 
  children, 
  delay = 0, 
  className = "" 
}: { 
  children: React.ReactNode; 
  delay?: number; 
  className?: string; 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// --- COMPOSANTS INTERNES ---

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("autobi_user_id");
    setIsLoggedIn(!!userId);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAuthAction = () => {
    if (isLoggedIn) {
      localStorage.removeItem("autobi_user_id");
      localStorage.removeItem("autobi_user_email");
      setIsLoggedIn(false);
      window.location.href = "/";
    } else {
      window.location.href = "/auth";
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/90 backdrop-blur-xl border-b border-gray-200/70 shadow-sm h-18" 
          : "bg-white/60 backdrop-blur-md border-b border-transparent h-22"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shadow-lg shadow-primary/20 bg-white border border-gray-100 group-hover:scale-105 transition-transform">
            <Image 
              src="/logo.png" 
              alt="AutoBI Logo" 
              width={40} 
              height={40} 
              className="object-contain"
            />
          </div>
          <span className="text-2xl font-black tracking-tighter text-dark-text uppercase">
            AUTO<span className="text-primary">BI</span>
          </span>
        </Link>
        
        {/* Navigation Desktop */}
        <div className="hidden md:flex items-center gap-7 text-sm font-bold text-gray-500">
          <a href="#problem" className="hover:text-primary transition-colors py-2">
            Pourquoi AutoBI
          </a>
          <a href="#how-it-works" className="hover:text-primary transition-colors py-2">
            Comment ça marche
          </a>
          <a href="#features" className="hover:text-primary transition-colors py-2">
            Fonctionnalités
          </a>
          <a href="#audience" className="hover:text-primary transition-colors py-2">
            Pour qui ?
          </a>
          <a href="#pricing" className="hover:text-primary transition-colors py-2">
            Tarifs
          </a>
          <a href="#faq" className="hover:text-primary transition-colors py-2">
            FAQ
          </a>
        </div>

        {/* Actions Desktop */}
        <div className="hidden sm:flex items-center gap-3">
          <button 
            onClick={handleAuthAction}
            className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-dark-text transition-colors cursor-pointer"
          >
            {isLoggedIn ? "Déconnexion" : "Connexion"}
          </button>
          
          <a 
            href={isLoggedIn ? "/dashboard" : "/auth"}
            className="group px-6 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-95 flex items-center gap-2"
          >
            <span>{isLoggedIn ? "Mon Dashboard" : "Démarrer"}</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Bouton Menu Mobile */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-dark-text hover:bg-gray-100 rounded-xl transition-colors"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu Mobile Déroulant */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-6 space-y-4 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-3 text-base font-bold text-gray-600">
            <a href="#problem" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">Pourquoi AutoBI</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">Comment ça marche</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">Fonctionnalités</a>
            <a href="#audience" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">Pour qui ?</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">Tarifs</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary py-1">FAQ</a>
          </div>
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <button 
              onClick={handleAuthAction}
              className="w-full py-3 text-center font-bold text-gray-600 border border-gray-200 rounded-xl"
            >
              {isLoggedIn ? "Déconnexion" : "Connexion"}
            </button>
            <a 
              href={isLoggedIn ? "/dashboard" : "/auth"}
              className="w-full py-3 text-center bg-primary text-white font-bold rounded-xl shadow-md"
            >
              {isLoggedIn ? "Mon Dashboard" : "Démarrer gratuitement"}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`border rounded-2xl transition-all duration-300 mb-4 px-6 ${
        isOpen 
          ? "border-primary/30 bg-primary/[0.02] shadow-sm" 
          : "border-gray-100 bg-white hover:border-gray-200"
      }`}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
      >
        <span 
          className={`text-base md:text-lg font-bold transition-colors pr-4 ${
            isOpen ? 'text-primary' : 'text-dark-text group-hover:text-primary'
          }`}
        >
          {question}
        </span>

        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
          isOpen ? 'bg-primary text-white rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'
        }`}>
          <ChevronDown size={18} />
        </div>
      </button>

      <div 
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-gray-500 leading-relaxed text-sm md:text-base border-t border-gray-100/80 pt-4">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

// --- PAGE PRINCIPALE ---

export default function LandingPage() {
  const [loadingAmount, setLoadingAmount] = useState<number | null>(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const handlePayment = async (amount: number, description: string) => {
    if (loadingAmount !== null) return;

    const userId = localStorage.getItem('autobi_user_id');
    
    if (!userId) {
      window.location.href = '/auth';
      return;
    }

    setLoadingAmount(amount);

    try {
      const res = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, description, userId }),
      });

      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Erreur lors de l'initialisation du paiement.");
        setLoadingAmount(null);
      }
    } catch (error) {
      console.error("Erreur de paiement:", error);
      alert("Impossible de contacter le serveur de paiement.");
      setLoadingAmount(null);
    }
  };

  const handleStart = () => {
    const userId = localStorage.getItem("autobi_user_id");
    if (userId) {
      window.location.href = "/dashboard";
    } else {
      window.location.href = "/auth";
    }
  };

  return (
    <main className="bg-white text-dark-text antialiased selection:bg-primary/15 selection:text-primary overflow-x-hidden">
      
      <Navbar />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto text-center">
          
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <span className="px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-extrabold uppercase tracking-wider border border-primary/20 flex items-center gap-2 shadow-sm">
              <Sparkles size={14} className="animate-pulse" />
              La Business Intelligence intelligente pensée pour les PME
            </span>
          </div>

          {/* Titre Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-dark-text mb-8 leading-[1.08] animate-fade-in-up animation-delay-100">
            Transformez vos données brutes en <br className="hidden sm:block" />
            <span className="relative inline-block text-primary italic">
              décisions stratégiques
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/25" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
                <path d="M2 9.5C75 3.5 225 3.5 298 9.5" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>.
          </h1>

          {/* Sous-titre */}
          <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-8 leading-relaxed font-medium animate-fade-in-up animation-delay-200">
            Importez vos fichiers (<strong className="text-dark-text font-bold">Excel, CSV, JSON, Parquet, XML</strong>) et laissez l’IA générer automatiquement vos indicateurs clés (KPI), vos tableaux de bord interactifs et vos recommandations en moins de 30 secondes — sans compétence technique.
          </p>

          {/* Pills des formats supportés */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12 animate-fade-in-up animation-delay-200">
            {[
              { ext: ".xlsx / .xls", label: "Excel" },
              { ext: ".csv", label: "CSV" },
              { ext: ".json", label: "JSON" },
              { ext: ".tsv", label: "TSV" },
              { ext: ".parquet", label: "Parquet" },
              { ext: ".xml", label: "XML" },
            ].map((fmt) => (
              <span 
                key={fmt.ext} 
                className="px-3 py-1 rounded-lg bg-gray-50 border border-gray-200/80 text-xs font-bold text-gray-600 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                <span className="text-dark-text">{fmt.label}</span>
                <span className="text-gray-400 font-mono text-[11px]">{fmt.ext}</span>
              </span>
            ))}
          </div>

          {/* Boutons CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 animate-fade-in-up animation-delay-300">
            <button
              onClick={handleStart}
              className="group w-full sm:w-auto h-15 px-9 flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-2xl transition-all shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/35 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <span>Analyser mes données gratuitement</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setIsDemoOpen(true)}
              className="w-full sm:w-auto h-15 px-8 rounded-2xl border border-gray-200 bg-white/80 hover:bg-gray-50 hover:border-primary/40 text-dark-text font-bold transition-all flex items-center justify-center gap-3 group cursor-pointer shadow-sm"
            >
              <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Play size={15} fill="currentColor" className="ml-0.5" />
              </div>
              <span>Voir la démo vidéo</span>
            </button>
          </div>
          
        
        </div>
      </section>

      {/* ========================================================= */}
      {/* CHIFFRES CLÉS                                             */}
      {/* ========================================================= */}
      <section className="py-16 border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { val: "6 Formats", lab: "Compatibilité étendue", sub: "Excel, CSV, JSON, TSV, Parquet, XML" },
              { val: "< 30s", lab: "Analyse automatisée", sub: "Détection de tendances & anomalies" },
              { val: "Zéro Code", lab: "Alternative à Power BI", sub: "Aucune compétence technique requise" },
              { val: "5 Jetons", lab: "Offerts à l'inscription", sub: "Testez gratuitement sans engagement" }
            ].map((s, i) => (
              <RevealOnScroll key={i} delay={i * 100} className="text-center p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
                <p className="text-3xl md:text-4xl font-black text-primary mb-1 tracking-tight">
                  {s.val}
                </p>
                <p className="text-xs text-dark-text uppercase font-black tracking-widest mb-1">
                  {s.lab}
                </p>
                <p className="text-xs text-gray-400 font-medium">
                  {s.sub}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* LE PROBLÈME & OBJECTIF                                    */}
      {/* ========================================================= */}
      <section id="problem" className="py-28 md:py-36 bg-light-bg px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          <div className="flex-1">
            <RevealOnScroll>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-black uppercase tracking-wider border border-red-100 mb-6">
                Démocratiser la Business Intelligence
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight leading-[1.12]">
                Exploiter ses données ne devrait pas exiger{' '}
                <span className="text-red-500 italic">
                  un expert data.
                </span>
              </h2>
              <p className="text-gray-500 text-base md:text-lg mb-10 leading-relaxed">
                De nombreuses PME accumulent des fichiers Excel, CSV ou exports logiciels sans pouvoir les transformer rapidement en pilotage concret.
              </p>
            </RevealOnScroll>

            <div className="space-y-5">
              {[
                { 
                  t: "Outils BI trop complexes", 
                  d: "Des solutions comme Power BI exigent une formation poussée et des compétences techniques que les PME n'ont pas toujours en interne."
                },
                { 
                  t: "Tableaux bruts difficiles à lire", 
                  d: "Des centaines de lignes et de colonnes masquent les anomalies, les baisses de marge ou les produits les plus rentables."
                },
                { 
                  t: "Décisions prises à l'intuition", 
                  d: "Faute de temps pour croiser les chiffres manuellement, les dirigeants prennent des décisions stratégiques sans visibilité claire."
                }
              ].map((item, i) => (
                <RevealOnScroll key={i} delay={i * 120}>
                  <div className="p-7 bg-white rounded-3xl border border-gray-100 flex items-start gap-5 hover:shadow-xl hover:border-red-100 hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                      <AlertCircle size={22} />
                    </div>

                    <div>
                      <h4 className="font-black text-lg md:text-xl mb-1.5 text-dark-text">
                        {item.t}
                      </h4>
                      <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                        {item.d}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <RevealOnScroll delay={200} className="flex-1 w-full max-w-xl">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-red-500/10 to-primary/10 rounded-[2.5rem] blur-2xl"></div>
              <div className="relative aspect-square bg-white rounded-[2.5rem] p-4 shadow-2xl lg:rotate-2 hover:rotate-0 transition-transform duration-500 border border-gray-100 overflow-hidden group">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image 
                    src="/pb.png" 
                    alt="Difficulté d'analyse manuelle des fichiers de données" 
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-text/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-gray-100">
                    <p className="text-xs font-black uppercase tracking-wider text-primary mb-1">La mission AutoBI</p>
                    <p className="text-sm font-bold text-dark-text">Permettre à chaque PME de comprendre ses données pour prendre de meilleures décisions.</p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ========================================================= */}
      {/* COMMENT ÇA MARCHE                                         */}
      {/* ========================================================= */}
      <section id="how-it-works" className="py-28 md:py-36 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <RevealOnScroll>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-5">
              Rôle & Fonctionnement
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 tracking-tight">
              De vos fichiers bruts à vos KPI en 4 étapes.
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Importez vos données, l’intelligence artificielle s’occupe de l’analyse, de la détection d’anomalies et de la mise en forme visuelle.
            </p>
          </RevealOnScroll>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 -translate-y-1/2 pointer-events-none"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {[
              { 
                num: "01", 
                t: "Importation multi-format", 
                d: "Importez vos fichiers Excel (.xlsx, .xls), CSV, JSON, TSV, Parquet ou XML en un glisser-déposer.", 
                icon: <FileDown size={24} /> 
              },
              { 
                num: "02", 
                t: "Analyse IA automatique", 
                d: "L’IA examine vos données, détecte les tendances majeures, les anomalies et les informations clés.", 
                icon: <Brain size={24} /> 
              },
              { 
                num: "03", 
                t: "Tableaux de bord & KPI", 
                d: "Visualisez vos résultats sous forme de graphiques interactifs et d’indicateurs clés de performance.", 
                icon: <MousePointerClick size={24} /> 
              },
              { 
                num: "04", 
                t: "Dialogue & Décision", 
                d: "Posez vos questions à l’assistant IA pour approfondir vos résultats et exportez vos rapports.", 
                icon: <TrendingUp size={24} /> 
              }
            ].map((step, i) => (
              <RevealOnScroll key={i} delay={i * 120}>
                <div className="h-full relative p-9 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 hover:-translate-y-1.5 transition-all duration-300 group">
                  <div className="text-primary font-black text-5xl opacity-[0.07] absolute top-6 right-7 group-hover:opacity-15 group-hover:scale-110 transition-all">
                    {step.num}
                  </div>

                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-7 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                    {step.icon}
                  </div>

                  <span className="text-[11px] font-black uppercase tracking-widest text-primary/70 block mb-2">
                    Étape {step.num}
                  </span>

                  <h3 className="text-xl font-black mb-3 text-dark-text">
                    {step.t}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    {step.d}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FONCTIONNALITÉS & FORMATS ACCEPTÉS                        */}
      {/* ========================================================= */}
      <section id="features" className="py-28 md:py-36 bg-light-bg px-4">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white text-primary text-xs font-black uppercase tracking-wider border border-gray-200/70 mb-5">
              Ce que permet la plateforme
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 tracking-tight">
              Tout pour transformer vos données en levier de croissance.
            </h2>
            <p className="text-gray-500 text-lg">
              Une plateforme complète alliant moteur analytique Python et intelligence artificielle générative.
            </p>
          </RevealOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
            {[
              { 
                t: "Analyser les données", 
                d: "Examen automatique de vos fichiers importés pour détecter instantanément les tendances, corrélations et anomalies.", 
                icon: <Zap size={24} /> 
              },
              { 
                t: "Créer des tableaux de bord", 
                d: "Transformation immédiate des résultats en visualisations interactives accompagnées d'indicateurs clés de performance (KPI).", 
                icon: <BarChart3 size={24} /> 
              },
              { 
                t: "Générer des insights", 
                d: "Production d’interprétations claires et de recommandations concrètes et actionnables directement à partir de vos chiffres.", 
                icon: <Brain size={24} /> 
              },
              { 
                t: "Interagir avec l'IA", 
                d: "Posez des questions en langage naturel sur vos résultats pour approfondir votre compréhension et explorer des scénarios.", 
                icon: <MessageSquare size={24} /> 
              },
              { 
                t: "Faciliter la prise de décision", 
                d: "Aidez les dirigeants et responsables à mieux comprendre leur activité et à décider sur la base de faits concrets.", 
                icon: <FileDown size={24} /> 
              },
              { 
                t: "Confidentialité & Sécurité", 
                d: "Vos fichiers sont traités en mémoire vive sécurisée et supprimés immédiatement après la génération de votre analyse.", 
                icon: <ShieldCheck size={24} /> 
              }
            ].map((f, i) => (
              <RevealOnScroll key={i} delay={i * 80}>
                <div className="h-full bg-white p-9 rounded-[2rem] border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 group-hover:bg-primary/10 text-primary flex items-center justify-center mb-6 transition-colors">
                    {f.icon}
                  </div>

                  <h4 className="text-xl font-black mb-3 text-dark-text group-hover:text-primary transition-colors">
                    {f.t}
                  </h4>

                  <p className="text-gray-500 leading-relaxed text-sm">
                    {f.d}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Tableau récapitulatif des 6 formats de fichiers supportés */}
          <RevealOnScroll>
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-200/70 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-primary block mb-1">
                    Compatibilité Universelle
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-dark-text">
                    6 formats de fichiers pris en charge
                  </h3>
                </div>
                <p className="text-sm text-gray-500 max-w-md">
                  Des simples feuilles Excel aux fichiers analytiques volumineux Parquet, AutoBI s’adapte à vos outils existants.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Excel", ext: ".xlsx, .xls", use: "Tableaux et données structurées", icon: <FileSpreadsheet size={20} /> },
                  { name: "CSV", ext: ".csv", use: "Données tabulaires séparées par des délimiteurs", icon: <FileSpreadsheet size={20} /> },
                  { name: "JSON", ext: ".json", use: "Données structurées issues d'applications ou API", icon: <Database size={20} /> },
                  { name: "TSV", ext: ".tsv", use: "Données tabulaires séparées par des tabulations", icon: <FileSpreadsheet size={20} /> },
                  { name: "Parquet", ext: ".parquet", use: "Données volumineuses et analytiques haute performance", icon: <Database size={20} /> },
                  { name: "XML", ext: ".xml", use: "Données structurées et exports métiers au format XML", icon: <Database size={20} /> },
                ].map((format) => (
                  <div 
                    key={format.name} 
                    className="p-5 rounded-2xl bg-light-bg/70 border border-gray-100 hover:border-primary/30 transition-colors flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-primary border border-gray-100 flex items-center justify-center shrink-0 shadow-xs">
                      {format.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-black text-dark-text">{format.name}</span>
                        <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-xs font-bold">
                          {format.ext}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {format.use}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PUBLIC CIBLE (POUR QUI ?)                                 */}
      {/* ========================================================= */}
      <section id="audience" className="py-28 md:py-36 px-4 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-5">
              Public Cible
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 tracking-tight">
              Conçu pour les PME congolaises et leurs équipes.
            </h2>
            <p className="text-gray-500 text-lg">
              Que vous dirigiez une entreprise ou pilotiez un département, AutoBI transforme vos fichiers quotidiens en clarté opérationnelle.
            </p>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "PME et TPE",
                desc: "Accédez à la puissance de la Business Intelligence sans recruter une équipe data ni investir dans des licences coûteuses.",
                icon: <Building2 size={22} />
              },
              {
                title: "Entrepreneurs et dirigeants",
                desc: "Suivez la santé globale de votre activité en un coup d’œil et prenez des décisions stratégiques basées sur des données concrètes.",
                icon: <Briefcase size={22} />
              },
              {
                title: "Responsables administratifs & financiers",
                desc: "Analysez vos budgets, charges, trésorerie et marges en quelques secondes à partir de vos exports comptables.",
                icon: <LineChart size={22} />
              },
              {
                title: "Responsables commerciaux & marketing",
                desc: "Identifiez vos meilleurs produits, suivez l’évolution des ventes par zone et détectez les opportunités de croissance.",
                icon: <PieChart size={22} />
              },
              {
                title: "Analystes et gestionnaires de données",
                desc: "Accélérez l’exploration initiale de vos jeux de données (CSV, JSON, Parquet) et générez des synthèses visuelles instantanées.",
                icon: <Database size={22} />
              },
              {
                title: "Toute personne exploitant des données",
                desc: "Toute personne souhaitant tirer des informations utiles et compréhensibles de ses fichiers sans compétence technique.",
                icon: <Sparkles size={22} />
              }
            ].map((item, idx) => (
              <RevealOnScroll key={idx} delay={idx * 80}>
                <div className="h-full p-8 rounded-3xl bg-light-bg/60 border border-gray-100 hover:bg-white hover:shadow-lg hover:border-primary/25 transition-all duration-300">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-black text-dark-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* TARIFS                                                    */}
      {/* ========================================================= */}
      <section id="pricing" className="py-28 md:py-36 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <RevealOnScroll>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-5">
              Tarifs accessibles aux PME
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 tracking-tight">
              Tarification transparente.
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Paiement simple et rapide via Mobile Money — <strong className="text-dark-text">MTN Mobile Money</strong> et <strong className="text-dark-text">Airtel Money</strong> au Congo.
            </p>
          </RevealOnScroll>
        </div>
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1 : Pack Jetons */}
          <RevealOnScroll delay={100} className="flex">
            <div className="w-full p-10 md:p-12 rounded-[2.5rem] bg-light-bg border border-gray-200/70 flex flex-col justify-between hover:border-gray-300 transition-all">
              <div>
                <div className="flex justify-between items-center mb-8">
                  <span className="bg-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest text-gray-500 border border-gray-200">
                    Pay-as-you-go
                  </span>
                  <span className="text-xs font-bold text-gray-400">Sans engagement</span>
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-5xl md:text-6xl font-black tracking-tight text-dark-text">
                    3 000
                  </span>
                  <span className="text-xl font-bold text-gray-400 uppercase">
                    XAF
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-8">Recharge ponctuelle de crédits d'analyse.</p>

                <ul className="w-full space-y-4 mb-10 border-t border-gray-200/70 pt-8">
                  {[
                    "10 analyses IA multi-formats", 
                    "Tableaux de bord & KPI interactifs", 
                    "Génération automatique d'insights", 
                    "Export de rapports PDF"
                  ].map((item) => (
                    <li 
                      key={item} 
                      className="flex items-center gap-3 text-gray-700 font-medium text-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                        <Check size={13} strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button 
                  onClick={() => handlePayment(100, "10 Analyses - AutoBI")}
                  disabled={loadingAmount !== null}
                  className={`
                    w-full h-15 flex items-center justify-center gap-3
                    border-2 border-dark-text text-dark-text font-black rounded-2xl 
                    transition-all active:scale-95 cursor-pointer
                    ${loadingAmount === null 
                      ? 'hover:bg-dark-text hover:text-white' 
                      : 'opacity-50 cursor-not-allowed'
                    }
                  `}
                >
                  {loadingAmount === 100 ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Connexion...</span>
                    </>
                  ) : (
                    "Acheter 10 jetons"
                  )}
                </button>

                <p className="mt-4 text-xs text-gray-400 font-medium text-center">
                  Idéal pour tester et pour les besoins ponctuels
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 2 : Pro */}
          <RevealOnScroll delay={200} className="flex">
            <div className="w-full p-10 md:p-12 rounded-[2.5rem] bg-dark-text text-white flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-dark-text/20 border border-white/10">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/25 blur-3xl rounded-full pointer-events-none"></div>

              <div>
                <div className="flex justify-between items-center mb-8">
                  <span className="bg-white/10 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest text-primary border border-white/10">
                    Abonnement Pro
                  </span>
                  <span className="bg-primary text-white text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-primary/30">
                    Recommandé
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-5xl md:text-6xl font-black tracking-tight">
                    20 000
                  </span>
                  <span className="text-lg font-bold text-gray-400 uppercase">
                    XAF / mois
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-8">Le pilotage illimité pour les PME et équipes.</p>

                <ul className="w-full space-y-4 mb-10 border-t border-white/10 pt-8">
                  {[
                    "Analyses IA illimitées sur tous formats", 
                    "Assistant IA conversationnel illimité", 
                    "Tous les graphiques, KPI et exports PDF", 
                    "Support technique prioritaire 24/7"
                  ].map((item) => (
                    <li 
                      key={item} 
                      className="flex items-center gap-3 text-gray-200 font-medium text-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                        <Check size={13} strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button 
                  onClick={() => handlePayment(20000, "Plan Pro Mensuel - AutoBI")}
                  disabled={loadingAmount !== null}
                  className={`
                    w-full h-15 flex items-center justify-center gap-3
                    bg-primary hover:bg-primary-hover text-white font-black rounded-2xl 
                    transition-all active:scale-95 shadow-xl shadow-primary/30
                    cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed
                  `}
                >
                  {loadingAmount === 20000 ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Préparation du paiement...</span>
                    </>
                  ) : (
                    <>
                      <span>Devenir Pro</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <p className="mt-4 text-xs text-gray-400 font-medium text-center">
                  Paiement sécurisé via OpenPay Congo • MTN • Airtel
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ========================================================= */}
      {/* TÉMOIGNAGES                                               */}
      {/* ========================================================= */}
      <section className="py-28 md:py-36 bg-light-bg px-4">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white text-primary text-xs font-black uppercase tracking-wider border border-gray-200/70 mb-5">
              Retours d'expérience
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Adopté par les décideurs au Congo.
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                n: "Trésor M.", 
                r: "Analyste de données", 
                l: "Pointe-Noire", 
                initials: "TM",
                text: "AutoBI m'a fait gagner plus de 3 heures par semaine sur la préparation de mes rapports de ventes hebdomadaires." 
              },
              { 
                n: "Marie K.", 
                r: "Directrice Commerciale", 
                l: "Brazzaville", 
                initials: "MK",
                text: "Même sans maîtriser Power BI, j'obtiens des tableaux de bord propres et des insights clairs à partir de nos fichiers Excel." 
              },
              { 
                n: "David N.", 
                r: "Responsable Financier", 
                l: "Pointe-Noire", 
                initials: "DN",
                text: "L'assistant IA intégré est bluffant. Je pose mes questions directement sur nos bilans et j'obtiens des réponses précises." 
              }
            ].map((t, i) => (
              <RevealOnScroll key={i} delay={i * 120}>
                <div className="h-full bg-white p-9 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                  <div>
                    <div className="flex gap-1 text-amber-400 mb-6">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-8 leading-relaxed italic">
                      "{t.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 pt-6 border-t border-gray-100">
                    <div className="w-11 h-11 rounded-full bg-primary/10 text-primary font-black text-sm flex items-center justify-center">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-black text-dark-text text-sm">
                        {t.n}
                      </p>
                      <p className="text-xs text-gray-400 font-bold">
                        {t.r} • {t.l}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FAQ                                                       */}
      {/* ========================================================= */}
      <section id="faq" className="py-28 md:py-36 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <RevealOnScroll className="text-center mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-4">
              Support & Aide
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Questions fréquentes.
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <div>
              <FAQItem 
                question="Qu'est-ce qu'AutoBI exactement ?" 
                answer="AutoBI est une solution SaaS intelligente d'analyse et de visualisation de données conçue pour accompagner les entreprises — en particulier les PME congolaises — dans l'exploitation de leurs données sans avoir besoin d'outils complexes comme Power BI." 
              />

              <FAQItem 
                question="Quels formats de fichiers sont acceptés ?" 
                answer="AutoBI prend en charge 6 formats principaux : Excel (.xlsx, .xls), CSV (.csv), JSON (.json), TSV (.tsv), Parquet (.parquet) et XML (.xml)." 
              />

              <FAQItem 
                question="Ai-je besoin de compétences en analyse de données ?" 
                answer="Non. L'objectif d'AutoBI est de démocratiser la Business Intelligence : vous importez votre fichier et l'IA détecte automatiquement les tendances, les anomalies, génère des KPI et crée vos graphiques interactifs." 
              />

              <FAQItem 
                question="Comment fonctionne le système de jetons ?" 
                answer="Chaque analyse consomme des jetons selon la taille du fichier (1 jeton = 10 Ko). Vous recevez 5 jetons gratuits dès votre inscription pour tester la plateforme." 
              />

              <FAQItem 
                question="Mes données sont-elles sécurisées ?" 
                answer="Oui. Vos fichiers sont traités uniquement en mémoire vive (RAM) et supprimés immédiatement après la génération de votre rapport. Aucune donnée brute n'est conservée sur nos serveurs." 
              />

              <FAQItem 
                question="Comment payer via Mobile Money ?" 
                answer="Après avoir cliqué sur 'Acheter 10 jetons' ou 'Devenir Pro', vous êtes redirigé vers la passerelle sécurisée OpenPay Congo où vous pouvez régler instantanément avec MTN Mobile Money ou Airtel Money." 
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ========================================================= */}
      {/* CTA FINAL                                                 */}
      {/* ========================================================= */}
      <section className="px-4 pb-24">
        <RevealOnScroll>
          <div className="max-w-6xl mx-auto relative py-20 md:py-24 px-6 bg-primary rounded-[3rem] text-center text-white shadow-2xl shadow-primary/30 overflow-hidden">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-2xl pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
                Comprenez vos données, prenez de meilleures décisions.
              </h2>

              <p className="text-white/85 text-lg md:text-xl mb-10 font-medium">
                Créez votre compte gratuitement et obtenez 5 jetons offerts pour transformer vos premiers fichiers Excel, CSV ou JSON en tableaux de bord.
              </p>

              <button
                onClick={handleStart}
                className="group inline-flex h-16 px-10 bg-white text-primary font-black rounded-2xl items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-black/15 cursor-pointer"
              >
                <span>Démarrer maintenant — C'est gratuit</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* ========================================================= */}
      {/* FOOTER                                                    */}
      {/* ========================================================= */}
      <footer className="py-20 border-t border-gray-100 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100 shadow-sm">
                <Image src="/logo.png" alt="AutoBI Logo" width={36} height={36} className="object-contain" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase text-dark-text">
                AUTO<span className="text-primary">BI</span>
              </span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Solution SaaS intelligente d'analyse et de visualisation de données conçue pour démocratiser la Business Intelligence auprès des PME congolaises et africaines.
            </p>

            <p className="text-xs font-bold uppercase tracking-widest text-dark-text">
              © 2026 AutoBI • Pointe-Noire, Congo
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 w-full md:w-auto">
            
            <div>
              <p className="font-black mb-6 text-xs uppercase tracking-widest text-dark-text">
                Produit
              </p>

              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li>
                  <a href="#how-it-works" className="hover:text-primary transition-colors">
                    Comment ça marche
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-primary transition-colors">
                    Formats & Outils
                  </a>
                </li>
                <li>
                  <a href="#audience" className="hover:text-primary transition-colors">
                    Public cible
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-primary transition-colors">
                    Tarifs
                  </a>
                </li>
                <li>
                  <Link href="/roadmap" className="hover:text-primary transition-colors">
                    Roadmap
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-black mb-6 text-xs uppercase tracking-widest text-dark-text">
                Support
              </p>

              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li>
                  <a href="#faq" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="hover:text-primary transition-colors">
                    Mentions légales
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="p-6 bg-light-bg rounded-2xl border border-gray-100">
                <p className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-4">
                  Paiement Mobile Money
                </p>

                <div className="flex gap-3 items-center">
                  {/* Logo MTN */}
                  <div className="w-14 h-9 relative rounded-lg overflow-hidden bg-white border border-gray-200/70 shadow-sm">
                    <Image 
                      src="/mtn.png" 
                      alt="MTN Mobile Money" 
                      fill 
                      sizes="56px"
                      className="object-contain p-1.5"
                    />
                  </div>

                  {/* Logo Airtel */}
                  <div className="w-14 h-9 relative rounded-lg overflow-hidden bg-white border border-gray-200/70 shadow-sm">
                    <Image 
                      src="/airtel.png" 
                      alt="Airtel Money" 
                      fill 
                      sizes="56px"
                      className="object-contain p-1.5"
                    />
                  </div>
                </div>

                <p className="mt-4 text-[11px] text-gray-500 font-semibold leading-tight flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-primary shrink-0" />
                  Sécurisé via OpenPay Congo
                </p>
              </div>
            </div>

          </div>
        </div>
      </footer>

      {/* ========================================================= */}
      {/* MODALE VIDÉO - AUTOBI_DEMO.mp4                           */}
      {/* ========================================================= */}
      {isDemoOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsDemoOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsDemoOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-primary text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Fermer la démonstration"
            >
              <X size={20} />
            </button>

            <video
              src="/AUTOBI_DEMO.mp4"
              controls
              autoPlay
              playsInline
              className="w-full aspect-video object-contain"
            >
              Votre navigateur ne prend pas en charge la lecture des vidéos.
            </video>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* STYLES & KEYFRAMES ANIMATIONS                             */}
      {/* ========================================================= */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-float {
          animation: float 4.5s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 5.5s ease-in-out 1.5s infinite;
        }

        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.25s ease-out forwards;
        }

        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-400 { animation-delay: 400ms; }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

    </main>
  );
}