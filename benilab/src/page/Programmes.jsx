import React, { useState, useMemo } from "react";
import CTA from "../components/NewsletterSection";
import { useApiQuery } from "../hooks/useApi";
import { programmeApi } from "../services/endpoints";
import { Navigate, useNavigate } from "react-router-dom";

// `objectifs` / `prerequis` arrivent du backend sous forme de TextField (chaîne),
// mais les valeurs de repli locales sont des tableaux. On normalise dans les deux sens.
const toList = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value !== "string") return [];
  return value
    .split(/\r?\n|;|•/)
    .map((line) => line.replace(/^\s*[-*–]\s*/, "").trim())
    .filter(Boolean);
};
// hea
const ProgrammesPage = () => {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProgramme, setSelectedProgramme] = useState(null);
  const {
    data: programmes,
    isLoading,
    error,
  } = useApiQuery("formations", () => programmeApi.getProgrammes());

  const filters = useMemo(
    () => [
      "Tous",
      "Digital",
      "Business",
      "Startup",
      "Coding",
      "Tech",
      "Inclusion",
      "Excel & IA",
      "Agritech",
    ],
    [],
  );

  const categoryStyles = useMemo(
    () => ({
      Digital: {
        icon: "Monitor",
        gradient: "from-blue-600 to-cyan-500",
        badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
        phase: "Phase 01",
        phaseType: "Fondamentaux",
        description: "Maîtrisez les outils digitaux essentiels",
        objectives: [
          "Maîtrise des outils digitaux",
          "Marketing digital avancé",
          "Analyse de données",
          "Stratégie digitale",
        ],
      },
      Business: {
        icon: "TrendingUp",
        gradient: "from-emerald-600 to-teal-500",
        badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
        phase: "Phase 01",
        phaseType: "Gestion",
        description: "Fondamentaux du business et de la gestion",
        objectives: [
          "Comptabilité & finances pour non-financiers",
          "Stratégie marketing et commerciale",
          "Leadership & gestion d'équipe",
          "Business plan & pitch investisseurs",
        ],
      },
      Startup: {
        icon: "Rocket",
        gradient: "from-orange-600 to-amber-500",
        badgeColor: "bg-orange-100 text-orange-700 border-orange-200",
        phase: "Phase 02",
        phaseType: "Accélération",
        description: "Passez de l'idée au lancement",
        objectives: [
          "Lean startup & MVP",
          "Validation marché",
          "Stratégie de croissance",
          "Levée de fonds",
        ],
      },
      Coding: {
        icon: "Code",
        gradient: "from-indigo-600 to-purple-500",
        badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-200",
        phase: "Phase 02",
        phaseType: "Technique",
        description: "Développez vos compétences techniques",
        objectives: [
          "Développement web full-stack",
          "Bases de données",
          "APIs & services cloud",
          "Bonnes pratiques DevOps",
        ],
      },
      Tech: {
        icon: "Zap",
        gradient: "from-slate-700 to-slate-900",
        badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
        phase: "Phase 04",
        phaseType: "Expertise",
        description: "Expertise technique avancée",
        objectives: [
          "Architecture cloud",
          "Intelligence artificielle",
          "Cybersécurité",
          "Scalabilité",
        ],
      },
      Inclusion: {
        icon: "Users",
        gradient: "from-pink-600 to-rose-500",
        badgeColor: "bg-pink-100 text-pink-700 border-pink-200",
        phase: "Phase 01",
        phaseType: "Social",
        description: "Impact social et inclusion numérique",
        objectives: [
          "Inclusion numérique",
          "Accessibilité",
          "Médiation digitale",
          "Projets à impact",
        ],
      },
      "Excel & IA": {
        icon: "Spreadsheet",
        gradient: "from-green-600 to-lime-500",
        badgeColor: "bg-green-100 text-green-700 border-green-200",
        phase: "Phase 03",
        phaseType: "Productivité",
        description: "Boostez votre productivité",
        objectives: [
          "Excel avancé",
          "Power BI & visualisation",
          "IA générative",
          "Automatisation",
        ],
      },
      Agritech: {
        icon: "Leaf",
        gradient: "from-emerald-600 to-green-700",
        badgeColor: "bg-lime-100 text-lime-800 border-lime-200",
        phase: "Phase 03",
        phaseType: "Secteur",
        description: "Solutions tech pour l'agriculture",
        objectives: [
          "E-commerce agricole",
          "Digitalisation chaîne de valeur",
          "Accès aux marchés numériques",
          "Outils de gestion agricole",
        ],
      },
      Default: {
        icon: "Globe",
        gradient: "from-gray-600 to-gray-500",
        badgeColor: "bg-gray-100 text-gray-700 border-gray-200",
        phase: "Phase 01",
        phaseType: "Général",
        description: "Formation généraliste",
        objectives: [
          "Compétences transversales",
          "Adaptabilité",
          "Problématiques variées",
          "Développement personnel",
        ],
      },
    }),
    [],
  );

  const phases = useMemo(
    () => [
      {
        name: "PHASE 01",
        title: "Fondamentaux",
        count: "4 programmes",
        color: "bg-blue-500",
      },
      {
        name: "PHASE 02",
        title: "Accélération",
        count: "3 programmes",
        color: "bg-orange-500",
      },
      {
        name: "PHASE 03",
        title: "Productivité",
        count: "2 programmes",
        color: "bg-green-500",
      },
      {
        name: "PHASE 04",
        title: "Expertise",
        count: "1 programme",
        color: "bg-purple-500",
      },
    ],
    [],
  );

  const filteredProgrammes = useMemo(() => {
    if (!programmes) return [];

    return programmes?.results?.filter((programme) => {
      const matchesFilter =
        activeFilter === "Tous" || programme.categorie === activeFilter;
      const matchesSearch =
        programme.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        programme.description?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [programmes, activeFilter, searchTerm]);

  const getIcon = (iconName) => {
    const icons = {
      Monitor: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      TrendingUp: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"
          />
        </svg>
      ),
      Rocket: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09M9 12a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 01-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"
          />
        </svg>
      ),
      Code: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"
          />
        </svg>
      ),
      Users: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M16 3.128a4 4 0 010 7.744M22 21v-2a4 4 0 00-3-3.87"
          />
          <circle cx="9" cy="7" r="4" />
        </svg>
      ),
      Spreadsheet: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M6 22a2 2 0 01-2-2V4a2 2 0 012-2h8a2.4 2.4 0 011.704.706l3.588 3.588A2.4 2.4 0 0120 8v12a2 2 0 01-2 2zM14 2v5a1 1 0 001 1h5M8 13h2M14 13h2M8 17h2M14 17h2"
          />
        </svg>
      ),
      Leaf: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
          />
        </svg>
      ),
      Zap: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 14a1 1 0 01-.78-1.63l9.9-10.2a.5.5 0 01.86.46l-1.92 6.02A1 1 0 0013 10h7a1 1 0 01.78 1.63l-9.9 10.2a.5.5 0 01-.86-.46l1.92-6.02A1 1 0 0011 14z"
          />
        </svg>
      ),
      Globe: () => (
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="10" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 2a14.5 14.5 0 000 20 14.5 14.5 0 000-20M2 12h20"
          />
        </svg>
      ),
    };
    return icons[iconName] ? icons[iconName]() : icons.Globe();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fr-BJ", {
      style: "currency",
      currency: "XOF",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Loading state hea
  if (isLoading) {
    return (
      <>
        <div className="min-h-screen bg-[#0A1F29] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#2D9BD2] border-r-transparent"></div>
            <p className="mt-4 text-white">Chargement des programmes...</p>
          </div>
        </div>
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <div className="min-h-screen bg-[#0A1F29] flex items-center justify-center">
          <div className="text-center text-white">
            <p className="text-red-400">
              Erreur lors du chargement des programmes
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-[#2D9BD2] rounded-lg hover:bg-[#1C74A0] transition"
            >
              Réessayer
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-32 overflow-hidden"
        style={{
          backgroundColor: "#0A1F29",
          backgroundImage: `radial-gradient(80% 60% at 50% -20%, rgba(28, 116, 160, 0.2) 0%, transparent 60%),
                         radial-gradient(60% 50% at 80% 60%, rgba(249, 112, 21, 0.08) 0%, transparent 50%),
                         radial-gradient(50% 40% at 20% 80%, rgba(27, 157, 74, 0.06) 0%, transparent 50%)`,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-sm text-sm text-slate-300 mb-6">
            {programmes?.results?.length || 0} programmes actifs · Benilab
            Services
          </div>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Nos&nbsp;
            <span className="bg-gradient-to-r from-[#1C74A0] to-[#3B9DCE] bg-clip-text text-transparent">
              Programmes
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            De l'idéation au scale — {programmes?.results?.length || 0}{" "}
            programmes conçus pour accompagner chaque étape de votre parcours
            numérique et entrepreneurial.
          </p>

          {/* Phases Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {phases.map((phase, idx) => (
              <div
                key={idx}
                className="text-center p-3 rounded-xl bg-white/8 border border-white/15 backdrop-blur-sm transition-transform hover:scale-105"
              >
                <div
                  className={`w-2 h-2 ${phase.color} rounded-full mx-auto mb-2`}
                ></div>
                <div className="text-xs font-bold text-white/60 uppercase tracking-widest mb-0.5">
                  {phase.name}
                </div>
                <div className="text-xs font-semibold text-white">
                  {phase.title}
                </div>
                <div className="text-xs text-white/50 mt-0.5">
                  {phase.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="sticky top-16 lg:top-20 z-30 bg-[#0B1119] border-b border-[#243042] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7B899D]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-4.34-4.34M11 19a8 8 0 100-16 8 8 0 000 16z"
                />
              </svg>
              <input
                type="text"
                placeholder="Rechercher un programme..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-[#243042] rounded-xl bg-[#0B1119] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeFilter === filter
                      ? "bg-[#2D9BD2] text-white shadow-lg"
                      : "bg-[#202C3C] text-[#7B899D] hover:bg-[#2D3A4C] hover:text-[#DCE0E5]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="bg-gradient-to-b from-[#202C3C]/20 to-[#0B1119] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-[#DCE0E5]">
                Tous les programmes
              </h2>
              <p className="text-sm text-[#7B899D] mt-0.5">
                {filteredProgrammes.length} programme
                {filteredProgrammes.length !== 1 ? "s" : ""} trouvé
                {filteredProgrammes.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {filteredProgrammes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#7B899D]">
                Aucun programme ne correspond à vos critères.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProgrammes.map((programme, idx) => {
                const style =
                  categoryStyles[programme.categorie] || categoryStyles.Default;
                const phaseIconPaths = {
                  "Phase 01": "M16 7h6v6M22 7l-8.5 8.5-5-5L2 17",
                  "Phase 02":
                    "M4 14a1 1 0 01-.78-1.63l9.9-10.2a.5.5 0 01.86.46l-1.92 6.02A1 1 0 0013 10h7a1 1 0 01.78 1.63l-9.9 10.2a.5.5 0 01-.86-.46l1.92-6.02A1 1 0 0011 14z",
                  "Phase 03":
                    "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09M9 12a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 01-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",
                  "Phase 04": "M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16",
                };

                return (
                  <div
                    key={programme.id || idx}
                    onClick={() => setSelectedProgramme(programme)}
                    className="group bg-[#0B1119] border border-[#243042] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-[#2D9BD2]/50"
                  >
                    {/* Card Header */}
                    <div
                      className={`h-40 bg-gradient-to-br ${style.gradient} relative flex items-center justify-center overflow-hidden`}
                    >
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 2px 2px, white 1px, transparent 0px)",
                          backgroundSize: "24px 24px",
                        }}
                      ></div>

                      {/* Phase Icon Background */}
                      <svg
                        className="h-20 w-20 text-white/15 absolute"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d={
                            phaseIconPaths[style.phase] ||
                            phaseIconPaths["Phase 01"]
                          }
                        />
                      </svg>

                      {/* Main Icon */}
                      <div className="relative z-10 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto transition-transform group-hover:scale-110">
                          {getIcon(style.icon)}
                        </div>
                      </div>

                      {/* Phase Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/90 text-[#0B1119] shadow-sm">
                          {style.phase}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-[#DCE0E5] text-lg group-hover:text-[#2D9BD2] transition-colors line-clamp-1">
                          {programme.titre}
                        </h3>
                        <span
                          className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold border ${style.badgeColor}`}
                        >
                          {programme.categorie}
                        </span>
                      </div>

                      <div className="text-xs text-[#7B899D] mb-3">
                        {style.phaseType} ·{" "}
                        {programme.duree || "Durée variable"} ·{" "}
                        {programme.modalite || "Tous niveaux"}
                      </div>

                      <p className="text-sm text-[#7B899D] leading-relaxed mb-4 line-clamp-2">
                        {programme.description}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t border-[#243042]">
                        <div>
                          <div className="text-xs text-[#7B899D]">
                            À partir de
                          </div>
                          <div className="text-lg font-bold text-[#2D9BD2]">
                            {formatPrice(programme.prix)}
                          </div>
                        </div>
                        <button
                          className="px-4 py-2 text-sm font-semibold text-[#2D9BD2] border border-[#2D9BD2] rounded-lg hover:bg-[#2D9BD2] hover:text-white transition-all"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProgramme(programme);
                          }}
                        >
                          Détails
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedProgramme && (
        <ProgrammeModal
          programme={selectedProgramme}
          onClose={() => setSelectedProgramme(null)}
          getIcon={getIcon}
          categoryStyles={categoryStyles}
          formatPrice={formatPrice}
        />
      )}

      <CTA
        Title="Rejoignez l'écosystème Benilab"
        sub="Chaque programme est conçu pour vous donner des compétences concrètes et un réseau actif. Choisissez votre parcours et commencez aujourd'hui."
        btn1Text="S'inscrire maintenant"
        btn2Text="Voir les formations"
        btn1link="/connexion"
        btn2link="/formations"
      />

      <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes zoom-in-95 {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-in {
          animation-duration: 0.2s;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          animation-fill-mode: both;
        }
        .fade-in {
          animation-name: fade-in;
        }
        .zoom-in-95 {
          animation-name: zoom-in-95;
        }
      `}</style>
    </>
  );
};

export default ProgrammesPage;
// Modal component
const ProgrammeModal = ({
  programme,
  onClose,
  categoryStyles,
  formatPrice,
  getIcon,
}) => {
  const navigate = useNavigate();
  if (!programme) return null;

  const style = categoryStyles[programme.categorie] || categoryStyles.Default;
  const parsed = toList(programme.objectifs);
  const objectives = parsed.length ? parsed : style.objectives;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative max-w-2xl w-full bg-[#0B1119] border border-[#243042] rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#202C3C] text-[#7B899D] hover:text-white hover:bg-[#2D3A4C] transition-colors"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header with gradient */}
        <div
          className={`relative h-48 bg-gradient-to-br ${style.gradient} rounded-t-2xl overflow-hidden`}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0px)",
              backgroundSize: "24px 24px",
            }}
          ></div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-3">
                {getIcon(style.icon)}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-[#0B1119]">
                  {style.phase}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${style.badgeColor}`}
                >
                  {programme.categorie}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[calc(100vh-12rem)] overflow-y-auto">
          <h2 className="text-2xl font-bold text-[#DCE0E5] mb-2">
            {programme.titre}
          </h2>

          <div className="text-sm text-[#7B899D] mb-4">
            {style.phaseType} · {programme.duree || "3 semaines"} ·{" "}
            {programme.modalite || "Présentiel"}
          </div>

          <p className="text-[#DCE0E5] leading-relaxed mb-6">
            {programme.description || style.description}
          </p>

          {/* Programme objectives */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#2D9BD2] mb-3">
              Programme
            </h3>
            <ul className="space-y-2">
              {objectives.map(
                (objective, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[#7B899D]"
                  >
                    <svg
                      className="h-5 w-5 text-[#2D9BD2] flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{objective}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Target audience */}
          <div className="mb-6 p-4 bg-[#202C3C]/50 rounded-xl border border-[#243042]">
            <div className="flex items-center gap-2 mb-2">
              <svg
                className="h-5 w-5 text-[#2D9BD2]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <span className="text-sm font-semibold text-[#DCE0E5]">
                Cible :
              </span>
            </div>
            <p className="text-sm text-[#7B899D]">
              {programme.public_cible ||
                `Entrepreneurs, managers, porteurs de projets ${programme.categorie?.toLowerCase() || "business"}`}
            </p>
          </div>

          {/* Price and action */}
          <div className="flex items-center justify-between pt-4 border-t border-[#243042]">
            <div>
              <div className="text-xs text-[#7B899D]">Tarif</div>
              <div className="text-2xl font-bold text-[#2D9BD2]">
                {formatPrice(programme.prix)}
              </div>
            </div>
            <button
              className="px-6 py-3 bg-[#2D9BD2] text-white rounded-lg font-semibold hover:bg-[#1C74A0] transition-all transform hover:scale-105"
              onClick={() => navigate("/contact")}
            >
              S'inscrire à ce programme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
