import React, { useState, useMemo } from "react";
import CTA from "../components/NewsletterSection";
import { formationApi } from "../services/endpoints";
import { useApiMutation, useApiQuery } from "../hooks/useApi";

const FormationsPage = () => {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState(null);

  // Utilisation de TON architecture avec la bonne clé de cache
  const { data: response, isLoading } = useApiQuery("formations", () =>
    formationApi.getFormations(),
  );

  // MAPPING COMPLET basé sur les catégories de ton fichier d'origine
  const getFormationStyle = (categorie) => {
    const styles = {
      Développement: {
        couleur: "from-orange-500 to-amber-400",
        badgeCouleur: "bg-orange-100 text-orange-700 border-orange-200",
        icon: "Code",
      },
      Réseaux: {
        couleur: "from-blue-600 to-blue-400",
        badgeCouleur: "bg-blue-100 text-blue-700 border-blue-200",
        icon: "Wifi",
      },
      Marketing: {
        couleur: "from-purple-600 to-violet-500",
        badgeCouleur: "bg-purple-100 text-purple-700 border-purple-200",
        icon: "TrendingUp",
      },
      Cybersécurité: {
        couleur: "from-red-600 to-rose-500",
        badgeCouleur: "bg-red-100 text-red-700 border-red-200",
        icon: "Shield",
      },
      Systèmes: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Digital: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Business: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Startup: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Coding: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Tech: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Inclusion: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      "Excel & IA": {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      Agritech: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
      SC: {
        couleur: "from-slate-600 to-slate-500",
        badgeCouleur: "bg-gray-100 text-gray-700 border-gray-200",
        icon: "Book",
      },
    };
    return styles[categorie] || styles["SC"];
  };

  const formations = useMemo(() => {
    if (!response || !response.results) return [];

    return response.results.map((item) => {
      const style = getFormationStyle(item.categorie);
      return {
        id: item.id,
        titre: item.titre,
        categorie: item.categorie || "SC",
        duree: item.duree ? `${item.duree} semaines` : "N/A",
        niveau:
          item.niveau === "intermediaire"
            ? "Intermédiaire"
            : item.niveau || "Débutant",
        places: item.places ? `${item.places} places` : "Places limitées",
        modalite: item.modalite || "presentiel",
        description: item.description,
        prix: item.prix ? `${item.prix} FCFA` : "Sur devis",
        formateur: "Équipe BeniLab",
        formateurInitiale: "É",
        couleur: style.couleur,
        badgeCouleur: style.badgeCouleur,
        icon: style.icon,
      };
    });
  }, [response]);

  const filters = [
    "Tous",
    "Développement",
    "Réseaux",
    "Bureautique",
    "Marketing",
    "Cybersécurité",
    "Digital",
    "Startup",
    "Tech",
    "Excel & IA",
    "Agritech",
  ];

  const filteredFormations = formations.filter((formation) => {
    const matchesFilter =
      activeFilter === "Tous" || formation.categorie === activeFilter;
    const matchesSearch =
      formation.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formation.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getIcon = (iconName) => {
    const icons = {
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
      Wifi: () => (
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
            d="M12 20h.01M2 8.82a15 15 0 0120 0M5 12.859a10 10 0 0114 0M8.5 16.429a5 5 0 017 0"
          />
        </svg>
      ),
      Shield: () => (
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
            d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 01-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 011-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 011.52 0C14.51 3.81 17 5 19 5a1 1 0 011 1zM9 12l2 2 4-4"
          />
        </svg>
      ),
      Book: () => (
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
            d="M12 7v14M3 18a1 1 0 01-1-1V4a1 1 0 011-1h5a4 4 0 014 4 4 4 0 014-4h5a1 1 0 011 1v13a1 1 0 01-1 1h-6a3 3 0 00-3 3 3 3 0 00-3-3z"
          />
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
    };
    const IconComponent = icons[iconName] || icons.Book;
    return <IconComponent />;
  };

  const getCategoryIcon = (categorie) => {
    const icons = {
      Développement: { icon: "Code", color: "text-orange-600" },
      Réseaux: { icon: "Wifi", color: "text-blue-600" },
      Bureautique: { icon: "Spreadsheet", color: "text-green-700" },
      Marketing: { icon: "TrendingUp", color: "text-purple-700" },
      Cybersécurité: { icon: "Shield", color: "text-red-600" },
      Digital: { icon: "Globe", color: "text-cyan-600" },
      Startup: { icon: "Rocket", color: "text-orange-600" },
      Tech: { icon: "Monitor", color: "text-cyan-600" },
      "Excel & IA": { icon: "Spreadsheet", color: "text-green-600" },
      Agritech: { icon: "Leaf", color: "text-lime-600" },
      Inclusion: { icon: "Users", color: "text-purple-600" },
      Systèmes: { icon: "Monitor", color: "text-gray-600" },
      Coding: { icon: "Code", color: "text-pink-600" },
    };
    return icons[categorie] || { icon: "Book", color: "text-gray-600" };
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // CORRECTION 1: Utilisation correcte du hook useApiMutation
  // Le hook doit être utilisé au niveau du composant, pas dans une fonction
  const { mutate: save, isPending: isSubmitting } = useApiMutation(
    formationApi.createInscription,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const inscriptionData = {
      ...formData,
      phone: formData.telephone,
      name: `${formData.nom} ${formData.prenom}`,
    };
    console.log(inscriptionData);

    // CORRECTION 2: Vérifier que selectedFormation existe avant d'appeler save
    if (!selectedFormation) return;

    // Préparer les données d'inscription

    // CORRECTION 3: Utiliser le mutate avec les bons paramètres
    // Le premier paramètre est la donnée à envoyer, pas l'ID de formation
    save(
      { formationId: selectedFormation.id, data: inscriptionData },
      {
        onError: (error) => {
          console.error("Erreur d'inscription:", error);
          setSubmitStatus({
            success: false,
            message: "Erreur lors de l'inscription. Veuillez réessayer.",
          });
        },
        onSuccess: () => {
          setSubmitStatus({
            success: true,
            message: "Inscription envoyée avec succès !",
          });

          // Fermer la modale après 2 secondes
          setTimeout(() => {
            setIsModalOpen(false);
            setSelectedFormation(null);
            setFormData({
              nom: "",
              prenom: "",
              email: "",
              telephone: "",
              message: "",
            });
            setSubmitStatus(null);
          }, 2000);
        },
      },
    );
  };

  const openModal = (formation) => {
    setSelectedFormation(formation);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFormation(null);
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      message: "",
    });
    setSubmitStatus(null);
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          backgroundColor: "#0A1F29",
          backgroundImage: `radial-gradient(80% 60% at 50% -20%, rgba(28, 116, 160, 0.2) 0%, transparent 60%),
                         radial-gradient(60% 50% at 80% 60%, rgba(249, 112, 21, 0.08) 0%, transparent 50%),
                         radial-gradient(50% 40% at 20% 80%, rgba(27, 157, 74, 0.06) 0%, transparent 50%)`,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <a
              href="#"
              className="hover:text-[#2D9BD2] transition-colors flex items-center gap-1"
            >
              Accueil
            </a>
            <svg
              className="h-4 w-4 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 18l6-6-6-6"
              />
            </svg>
            <span className="text-[#2D9BD2] font-medium">Nos Formations</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div>
              <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest text-[#2D9BD2] bg-[#2D9BD2]/15 rounded-full uppercase mb-5">
                Centre de Formation BENILAB
              </span>
              <h1 className="text-5xl sm:text-6xl font-bold text-white font-heading leading-tight mb-5">
                Nos&nbsp;
                <span className="bg-gradient-to-r from-[#F97015] to-[#F99E1F] bg-clip-text text-transparent">
                  Formations
                </span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Des formations IT pratiques et certifiantes, adaptées au marché
                africain. Dispensées par des experts certifiés à Lokossa, Bénin.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-xl bg-white/8 border border-white/10">
                  <div className="text-2xl font-bold text-[#2D9BD2]">10+</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Programmes
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-white/8 border border-white/10">
                  <div className="text-2xl font-bold text-[#2D9BD2]">100+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Diplômés</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-white/8 border border-white/10">
                  <div className="text-2xl font-bold text-[#2D9BD2]">95%</div>
                  <div className="text-xs text-slate-400 mt-0.5">Insertion</div>
                </div>
              </div>
            </div>

            {/* Right Column - Search Card */}
            <div className="lg:pl-8">
              <div className="bg-white/8 border border-white/15 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 font-heading">
                  Rechercher une formation
                </h3>
                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500"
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
                    placeholder="Ex: React, Cisco, Python, Excel..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] focus:border-[#2D9BD2] text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "React.js",
                    "Cisco CCNA",
                    "Python",
                    "Excel",
                    "Cybersécurité",
                  ].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchTerm(tag)}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-slate-300 hover:bg-[#2D9BD2]/30 hover:text-white transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 50L1440 50L1440 15C1200 50 960 0 720 15C480 30 240 0 0 15L0 50Z"
              fill="rgb(11, 17, 25)"
            />
          </svg>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="sticky top-16 lg:top-20 z-30 bg-[#0B1119] border-b border-[#243042] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <span className="flex items-center gap-1.5 text-sm font-medium text-[#7B899D] flex-shrink-0">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 20a1 1 0 01.553.895l2 1A1 1 0 0014 21v-7a2 2 0 01.517-1.341L21.74 4.67A1 1 0 0021 3H3a1 1 0 00-.742 1.67l7.225 7.989A2 2 0 0110 14z"
                />
              </svg>
              Filtrer :
            </span>
            {filters.map((filter) => {
              const categoryIcon = getCategoryIcon(filter);
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold flex-shrink-0 transition-all duration-200 ${
                    activeFilter === filter
                      ? "bg-[#2D9BD2] text-white shadow-md"
                      : "bg-[#202C3C] text-[#7B899D] hover:bg-[#202C3C]/80 hover:text-[#DCE0E5]"
                  }`}
                >
                  {filter !== "Tous" && (
                    <svg
                      className={`h-4 w-4 ${categoryIcon.color}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d={
                          filter === "Développement"
                            ? "M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"
                            : filter === "Réseaux"
                              ? "M12 20h.01M2 8.82a15 15 0 0120 0M5 12.859a10 10 0 0114 0M8.5 16.429a5 5 0 017 0"
                              : filter === "Bureautique"
                                ? "M6 22a2 2 0 01-2-2V4a2 2 0 012-2h8a2.4 2.4 0 011.704.706l3.588 3.588A2.4 2.4 0 0120 8v12a2 2 0 01-2 2zM14 2v5a1 1 0 001 1h5M8 13h2M14 13h2M8 17h2M14 17h2"
                                : filter === "Marketing"
                                  ? "M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"
                                  : filter === "Cybersécurité"
                                    ? "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 01-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 011-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 011.52 0C14.51 3.81 17 5 19 5a1 1 0 011 1zM9 12l2 2 4-4"
                                    : filter === "Digital"
                                      ? "M12 2a14.5 14.5 0 000 20 14.5 14.5 0 000-20M2 12h20"
                                      : filter === "Startup"
                                        ? "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09M9 12a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 01-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"
                                        : filter === "Tech"
                                          ? "M8 21h8M12 3v18M3 3h18"
                                          : filter === "Excel & IA"
                                            ? "M6 22a2 2 0 01-2-2V4a2 2 0 012-2h8a2.4 2.4 0 011.704.706l3.588 3.588A2.4 2.4 0 0120 8v12a2 2 0 01-2 2zM14 2v5a1 1 0 001 1h5M8 13h2M14 13h2M8 17h2M14 17h2"
                                            : filter === "Agritech"
                                              ? "M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
                                              : ""
                        }
                      />
                    </svg>
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formations Grid */}
      <section className="py-16 bg-[#202C3C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-[#DCE0E5] font-heading">
                Toutes les formations
              </h2>
              <p className="text-sm text-[#7B899D] mt-0.5">
                {filteredFormations.length} formations disponibles
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center text-white py-20">
              Chargement des données...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFormations.map((formation) => (
                <div
                  key={formation.id}
                  className="group bg-[#0B1119] border border-[#243042] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full"
                >
                  {/* Card Header with Gradient */}
                  <div
                    className={`h-44 bg-gradient-to-br ${formation.couleur} relative flex items-center justify-center overflow-hidden`}
                  >
                    <div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 2px 2px, white 1px, transparent 0px)",
                        backgroundSize: "24px 24px",
                      }}
                    ></div>
                    <svg
                      className="h-16 w-16 text-white/25 absolute"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d={
                          formation.categorie === "Développement"
                            ? "M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"
                            : formation.categorie === "Réseaux"
                              ? "M12 20h.01M2 8.82a15 15 0 0120 0M5 12.859a10 10 0 0114 0M8.5 16.429a5 5 0 017 0"
                              : formation.categorie === "Cybersécurité"
                                ? "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 01-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 011-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 011.52 0C14.51 3.81 17 5 19 5a1 1 0 011 1zM9 12l2 2 4-4"
                                : formation.categorie === "Marketing"
                                  ? "M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"
                                  : "M12 7v14M3 18a1 1 0 01-1-1V4a1 1 0 011-1h5a4 4 0 014 4 4 4 0 014-4h5a1 1 0 011 1v13a1 1 0 01-1 1h-6a3 3 0 00-3 3 3 3 0 00-3-3z"
                        }
                      />
                    </svg>
                    <div className="relative z-10 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto">
                        {getIcon(formation.icon)}
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${formation.badgeCouleur} bg-white/90`}
                      >
                        {formation.categorie}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 flex flex-col gap-1">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          formation.niveau === "Débutant"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : formation.niveau === "Intermédiaire"
                              ? "bg-orange-100 text-orange-700 border-orange-200"
                              : "bg-red-100 text-red-700 border-red-200"
                        } bg-white/90`}
                      >
                        {formation.niveau}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-[#DCE0E5] text-base leading-snug mb-2 font-heading group-hover:text-[#2D9BD2] transition-colors line-clamp-2">
                      {formation.titre}
                    </h3>
                    <p className="text-[#7B899D] text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                      {formation.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 7v14M3 18a1 1 0 01-1-1V4a1 1 0 011-1h5a4 4 0 014 4 4 4 0 014-4h5a1 1 0 011 1v13a1 1 0 01-1 1h-6a3 3 0 00-3 3 3 3 0 00-3-3z"
                          />
                        </svg>
                        {formation.modalite === "presentiel"
                          ? "Présentiel"
                          : formation.modalite}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#202C3C] text-xs font-medium text-[#B6BEC9]">
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 6v6l4 2"
                          />
                        </svg>
                        {formation.duree}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#202C3C] text-[#B6BEC9]">
                        <svg
                          className="h-3 w-3"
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
                        {formation.places}
                      </span>
                    </div>

                    {/* Formateur */}
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#243042]">
                      <div className="w-7 h-7 rounded-full bg-[#2D9BD2]/15 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#2D9BD2] font-bold text-xs">
                          {formation.formateurInitiale}
                        </span>
                      </div>
                      <span className="text-xs text-[#7B899D]">
                        {formation.formateur}
                      </span>
                    </div>

                    {/* Price and Button */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-[#7B899D] mb-0.5">
                          À partir de
                        </div>
                        <div className="text-xl font-bold text-[#2D9BD2] font-heading">
                          {formation.prix}
                        </div>
                      </div>
                      <button
                        onClick={() => openModal(formation)}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap h-8 text-xs bg-[#2D9BD2] text-white hover:bg-[#2D9BD2]/90 font-semibold rounded-xl px-4 transition-all"
                      >
                        S'inscrire
                        <svg
                          className="h-4 w-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 18l6-6-6-6"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose BENILAB Section */}
      <section className="py-16 bg-[#202C3C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#DCE0E5] font-heading">
              Pourquoi choisir BENILAB ?
            </h2>
            <p className="text-[#7B899D] mt-3">
              Un centre de formation pensé pour le marché africain.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "Award",
                title: "Certifications reconnues",
                desc: "Nos formations préparent aux certifications internationales Cisco, CompTIA, Microsoft.",
                color: "bg-amber-100",
                textColor: "text-amber-700",
              },
              {
                icon: "Check",
                title: "Formateurs certifiés",
                desc: "Tous nos formateurs sont des professionnels certifiés avec une expérience terrain.",
                color: "bg-green-100",
                textColor: "text-green-700",
              },
              {
                icon: "Play",
                title: "Pratique avant tout",
                desc: "80% de pratique sur des labs réels et des projets concrets tirés du terrain africain.",
                color: "bg-blue-100",
                textColor: "text-blue-600",
              },
              {
                icon: "Star",
                title: "Accompagnement emploi",
                desc: "Mise en relation avec notre réseau d'entreprises partenaires pour votre insertion professionnelle.",
                color: "bg-purple-100",
                textColor: "text-purple-700",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-[#202C3C]/30 rounded-2xl border border-[#243042] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${item.color} ${item.textColor} mb-4`}
                >
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={
                        item.icon === "Award"
                          ? "M15.477 12.89l1.515 8.526a.5.5 0 01-.81.47l-3.58-2.687a1 1 0 00-1.197 0l-3.586 2.686a.5.5 0 01-.81-.469l1.514-8.526M12 2a4 4 0 100 8 4 4 0 000-8z"
                          : item.icon === "Check"
                            ? "M21.801 10A10 10 0 1117 3.335M9 11l2 2L22 4"
                            : item.icon === "Play"
                              ? "M5 5a2 2 0 013.008-1.728l11.997 6.998a2 2 0 01.003 3.458l-12 7A2 2 0 015 19z"
                              : "M11.525 2.295a.53.53 0 01.95 0l2.31 4.679a2.123 2.123 0 001.595 1.16l5.166.756a.53.53 0 01.294.904l-3.736 3.638a2.123 2.123 0 00-.611 1.878l.882 5.14a.53.53 0 01-.771.56l-4.618-2.428a2.122 2.122 0 00-1.973 0L6.396 21.01a.53.53 0 01-.77-.56l.881-5.139a2.122 2.122 0 00-.611-1.879L2.16 9.795a.53.53 0 01.294-.906l5.165-.755a2.122 2.122 0 001.597-1.16z"
                      }
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#DCE0E5] mb-2 font-heading">
                  {item.title}
                </h3>
                <p className="text-[#7B899D] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        Title={"Vous ne trouvez pas la formation qu'il vous faut ?"}
        sub={
          "Contactez-nous pour une formation sur mesure adaptée à vos équipes et vos besoins spécifiques."
        }
        btn1Text={"Formation sur mesure"}
        btn2Text={"Demander un devis"}
        btn1link={"/formations"}
        btn2link={"/devis"}
      />

      {/* Modal d'inscription */}
      {isModalOpen && (
        <InscriptionModal
          isSubmitting={isSubmitting}
          getIcon={getIcon}
          handleInputChange={handleInputChange}
          closeModal={closeModal}
          selectedFormation={selectedFormation}
          formData={formData}
          submitStatus={submitStatus}
          handleSubmit={handleSubmit}
        />
      )}

      <style jsx>{`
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

export default FormationsPage;

// Modal d'inscription
const InscriptionModal = ({
  isSubmitting,
  selectedFormation,
  formData,
  submitStatus,
  closeModal,
  handleInputChange,
  handleSubmit,
  getIcon,
}) => {
  if (!selectedFormation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative max-w-2xl w-full bg-[#0B1119] border border-[#243042] rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={closeModal}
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

        {/* Header */}
        <div
          className={`relative h-32 bg-gradient-to-br ${selectedFormation.couleur} rounded-t-2xl overflow-hidden`}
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
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-2">
                {getIcon(selectedFormation.icon)}
              </div>
              <h2 className="text-xl font-bold text-white">
                S'inscrire à la formation
              </h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Formation Info */}
          <div className="mb-6 p-4 bg-[#202C3C]/30 rounded-xl border border-[#243042]">
            <h3 className="text-lg font-semibold text-[#DCE0E5] mb-2">
              {selectedFormation.titre}
            </h3>
            <div className="flex flex-wrap gap-3 text-sm">
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  selectedFormation.niveau === "Débutant"
                    ? "bg-green-100 text-green-700"
                    : selectedFormation.niveau === "Intermédiaire"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {selectedFormation.niveau}
              </span>
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                {selectedFormation.duree}
              </span>
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                {selectedFormation.prix}
              </span>
            </div>
          </div>

          {/* Formulaire d'inscription */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#DCE0E5] mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  placeholder="Ex: AGOSSOU"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-[#202C3C] border border-[#243042] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#DCE0E5] mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleInputChange}
                  placeholder="Ex: Fidèle"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-[#202C3C] border border-[#243042] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#DCE0E5] mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="votre@email.com"
                required
                className="w-full px-4 py-2 rounded-lg bg-[#202C3C] border border-[#243042] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#DCE0E5] mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                placeholder="+229 97 00 00 00"
                required
                className="w-full px-4 py-2 rounded-lg bg-[#202C3C] border border-[#243042] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#DCE0E5] mb-2">
                Message / Questions (optionnel)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="3"
                placeholder="Partagez vos objectifs ou questions sur la formation..."
                className="w-full px-4 py-2 rounded-lg bg-[#202C3C] border border-[#243042] text-[#DCE0E5] placeholder:text-[#7B899D] focus:outline-none focus:ring-2 focus:ring-[#2D9BD2] transition-all resize-none"
              ></textarea>
            </div>

            {/* Status message */}
            {submitStatus && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  submitStatus.success
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 px-4 py-2 text-sm font-semibold text-[#7B899D] border border-[#243042] rounded-lg hover:bg-[#202C3C] transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-[#2D9BD2] rounded-lg hover:bg-[#1C74A0] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></div>
                    Envoi en cours...
                  </>
                ) : (
                  "Envoyer l'inscription"
                )}
              </button>
            </div>

            <p className="text-xs text-[#7B899D] text-center mt-4">
              Nous vous contacterons sous 24h pour confirmer votre inscription.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
