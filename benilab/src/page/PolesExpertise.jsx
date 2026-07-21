import CTA from "../components/NewsletterSection";
import { Link } from "react-router-dom";
import { useApiQuery } from "../hooks/useApi";
import { pageApi } from "../services/endpoints";
import LoadingSpinner from "../components/Common/LoadingSpinner";

const PolesHeroSection = ({ poles = [] }) => {
  return (
    <section className="bg-[#0A1F29] relative py-24 lg:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-sm text-sm text-slate-300 mb-6">
          {poles.length} pôles d'expertise · BENILAB Écosystème
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
          Nos{" "}
          <span className="bg-linear-to-r from-[#1C74A0] to-[#3B9DCE] bg-clip-text text-transparent">
            Pôles
          </span>
           <span className="text-[#FA802E]"> d'Expertise</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
          {poles.length} pôles d'expertise pour votre transformation numérique.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {poles.map((pole, idx) => (
            <a
              key={pole.id}
              href={`#${pole.slug}`}
              className="px-4 py-2 bg-white/8 border border-white/15 rounded-full text-sm text-slate-300 hover:bg-white/15 hover:text-white transition-all duration-200"
            >
              <span className="text-[#2D9BD2] font-bold mr-1">
                {pole.numero}
              </span>
              &nbsp;{pole.titre.split(" ")[0]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Barre de statistiques statique
const StatsBar = () => {
  return (
    <div className="bg-[#2D9BD2]/90 py-4">
      <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-8 text-white text-sm font-semibold">
        <span>7 Programmes phares</span>
        <span>·</span>
        <span>300+ Jeunes ciblés (2026)</span>
        <span>·</span>
        <span>10+ Startups à incuber</span>
        <span>·</span>
        <span>Vision 2033</span>
      </div>
    </div>
  );
};




// Icône helper
const getIcon = (iconName) => {
  const icons = {
    rocket: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" strokeWidth="2" />
      </svg>
    ),
    building: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" strokeWidth="2" />
      </svg>
    ),
    graduation: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" strokeWidth="2" />
      </svg>
    ),
    briefcase: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M2 7h20M2 11h20M2 15h20M2 19h20" strokeWidth="2" />
      </svg>
    ),
    lightbulb: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" strokeWidth="2" />
      </svg>
    ),
  };
  return icons[iconName] || icons.rocket;
};

// Section d'un pole dynamique
const PoleSection = ({ pole, isReversed }) => {
  const caracteristiques = pole.caracteristiques || [];
  const tags = pole.tags || [];

  return (
    <div id={pole.slug} className="scroll-mt-24 mt-24">
      <div className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
        <div className={isReversed ? "lg:order-2" : ""}>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl font-black opacity-15 font-mono" style={{ color: pole.couleur }}>
              {pole.numero}
            </span>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border"
              style={{
                backgroundColor: `${pole.badge_couleur}20`,
                borderColor: `${pole.badge_couleur}40`,
                color: pole.badge_couleur
              }}
            >
              {pole.badge_texte}
            </div>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            {pole.titre}
          </h2>
          <p className="text-[#7B899D] leading-relaxed mb-6">
            {pole.description}
          </p>
          <ul className="space-y-3 mb-6">
            {caracteristiques.slice(0, 5).map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[#28BD5F] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M21.801 10A10 10 0 1 1 17 3.335M9 11l3 3L22 4" strokeWidth="2" />
                </svg>
                <span className="text-white text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: `${pole.badge_couleur}10`,
                  borderColor: `${pole.badge_couleur}30`,
                  color: pole.badge_couleur
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div
              className="rounded-xl px-4 py-3 border"
              style={{
                backgroundColor: `${pole.badge_couleur}10`,
                borderColor: `${pole.badge_couleur}30`
              }}
            >
              <p className="text-xs text-[#7B899D] font-medium">Cible</p>
              <p className="text-sm font-semibold" style={{ color: pole.badge_couleur }}>
                {pole.cible}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-9 px-4 py-2 bg-[#2D9BD2] text-white hover:bg-[#2D9BD2]/90 font-semibold rounded-md gap-2 text-sm"
            >
              Nous Contacter
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" />
              </svg>
            </Link>
          </div>
        </div>
        <div className={isReversed ? "lg:order-1" : ""}>
          <div
            className="relative rounded-3xl p-1 shadow-xl"
            style={{ background: `linear-gradient(to bottom right, ${pole.couleur}, ${pole.couleur}aa)` }}
          >
            <div className="bg-[#0B1119] rounded-[calc(1.5rem-4px)] p-8">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                style={{ background: `linear-gradient(to bottom right, ${pole.couleur}, ${pole.couleur}aa)` }}
              >
                {getIcon(pole.icone)}
              </div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-6xl font-black opacity-10 font-mono text-white">
                  {pole.numero}
                </span>
                <h3 className="text-xl font-bold text-white">
                  {pole.titre}
                </h3>
              </div>
              <div className="space-y-2 mb-6">
                {caracteristiques.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-[#7B899D]">
                    <svg className="h-4 w-4 text-[#2D9BD2] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="m9 18 6-6-6-6" strokeWidth="2" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-xs font-medium border"
                    style={{
                      backgroundColor: `${pole.badge_couleur}10`,
                      borderColor: `${pole.badge_couleur}30`,
                      color: pole.badge_couleur
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-[#202C3C] mt-24" />
    </div>
  );
};

// Composant principal exporté - DYNAMIQUE
export const PolesExpertisePage = () => {
  const { data: response, isLoading, error } = useApiQuery("poles", () =>
    pageApi.getPoles()
  );

  const poles = response?.results || response || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B1119] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B1119] flex items-center justify-center text-white">
        Erreur lors du chargement des pôles.
      </div>
    );
  }

  return (
    <>
      <PolesHeroSection poles={poles} />
      <StatsBar />
      <div className="bg-[#0B1119] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {poles.map((pole, idx) => (
            <PoleSection key={pole.id} pole={pole} isReversed={idx % 2 !== 0} />
          ))}
        </div>
      </div>
      <CTA
        headTitle={"Prêt à rejoindre l'écosystème Benilab ?"}
        Title={"Chaque service rendu est un pas vers votre croissance."}
        sub={
          "Contactez notre équipe pour un diagnostic gratuit. Nous étudions votre besoin et vous proposons une solution sur mesure."
        }
        btn1Text={"Démarrer un projet"}
        btn2Text={"Nous Contacter"}
        btn1link={"/projets"}
        btn2link={"/contact"}
      />
    </>
  );
};

export default PolesExpertisePage;
