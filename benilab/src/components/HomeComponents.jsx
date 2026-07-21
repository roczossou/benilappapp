import React from 'react';
import { Link } from "react-router-dom";

// Section 1: Nos Pôles d'Expertise
export const ExpertiseSection = () => {
  const poles = [
    {
      id: "01",
      icon: (
        <svg className="lucide lucide-rocket h-6 w-6 text-[#2D9BD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" strokeWidth="2" />
        </svg>
      ),
      title: "Incubation de startups",
      description: "Accompagnement structuré des porteurs de projets innovants, de l'idée au lancement."
    },
    {
      id: "02",
      icon: (
        <svg className="lucide lucide-building-2 h-6 w-6 text-[#2D9BD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" strokeWidth="2" />
        </svg>
      ),
      title: "Coworking Space",
      description: "Espace de travail collaboratif équipé au cœur de Lokossa, ouvert à tous."
    },
    {
      id: "03",
      icon: (
        <svg className="lucide lucide-graduation-cap h-6 w-6 text-[#2D9BD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" strokeWidth="2" />
        </svg>
      ),
      title: "Formation numérique",
      description: "Programmes certifiants en dev web, marketing digital, design et IA."
    },
    {
      id: "04",
      icon: (
        <svg className="lucide lucide-chart-line h-6 w-6 text-[#2D9BD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3" strokeWidth="2" />
        </svg>
      ),
      title: "Consulting",
      description: "Audit, stratégie et accompagnement sur mesure pour votre transformation digitale."
    },
    {
      id: "05",
      icon: (
        <svg className="lucide lucide-lightbulb h-6 w-6 text-[#2D9BD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" strokeWidth="2" />
        </svg>
      ),
      title: "Startup Studio",
      description: "Nous co-créons des startups de A à Z : idéation, MVP, go-to-market."
    }
  ];

  return (
    <section className="py-20 bg-[#202C3C]/30 text-[#DCE0E5] font-sans" style={{ letterSpacing: '-0.16px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest text-[#2D9BD2] bg-[#2D9BD2]/10 rounded-full uppercase mb-4">
            Notre écosystème
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white font-heading" style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}>
            Nos Pôles d'Expertise
          </h2>
          <p className="text-[#7B899D] mt-4 text-lg max-w-xl mx-auto">
            5 pôles complémentaires pour accompagner chaque jeune, entrepreneur et organisation
            de la compétence numérique à l'impact économique.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {poles.map((pole, index) => (
            <div
              key={index}
              className="bg-[#0B1119] rounded-2xl p-6 border border-[#202C3C] shadow-sm group hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1B7EA0]/10 group-hover:scale-110 transition-transform">
                  {pole.icon}
                </div>
                <span className="text-3xl font-black text-[#2D9BD2]/15 font-mono">{pole.id}</span>
              </div>
              <h3 className="font-bold text-white text-lg mb-2 font-heading">{pole.title}</h3>
              <p className="text-[#7B899D] text-sm leading-relaxed mb-4">{pole.description}</p>
              <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2D9BD2] hover:gap-2 transition-all">
                En savoir plus
                <svg className="lucide lucide-arrow-right h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" />
                </svg>
              </Link>
            </div>
          ))}
        </div>

        {/* Bouton */}
        <div className="text-center mt-12">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-[#2D9BD2] bg-transparent h-11 text-base text-[#2D9BD2] hover:bg-[#2D9BD2] hover:text-white font-semibold rounded-xl px-8 transition-all">
            Découvrir nos 5 pôles
            <svg className="lucide lucide-chevron-right h-5 w-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" strokeWidth="2" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

// Section 2: Programmes Phares
export const FormationsSection = () => {
  const formations = [
    {
      level: "Entrepreneuriat",
      levelColor: "bg-orange-100 text-orange-700",
      title: "START — Immersion Entrepreneuriale",
      description: "Programme d'immersion de 3 mois pour les 18-35 ans : idéation, validation, pitch et lancement d'une activité génératrice de revenus.",
      tags: [{ icon: "", label: "présentiel" }, { icon: "", label: "3 mois" }, { icon: "", label: "18-35 ans" }],
      price: "Programme financé",
      gradient: "from-orange-500 to-amber-500"
    },
    {
      level: "Tech & IA",
      levelColor: "bg-blue-100 text-blue-700",
      title: "Nexora Academy — IA & Tech du Futur",
      description: "Maîtrisez l'intelligence artificielle, le machine learning et les outils no-code/low-code pour construire les solutions de demain.",
      tags: [{ icon: "", label: "hybride" }, { icon: "", label: "4 mois" }, { icon: "", label: "tous niveaux" }],
      price: "Programme financé",
      gradient: "from-blue-600 to-blue-500"
    },
    {
      level: "Freelance Digital",
      levelColor: "bg-green-100 text-green-700",
      title: "DigitalStartGo — Revenus Numériques",
      description: "Générez vos premiers revenus en ligne : marketing digital, création de contenu, freelance et e-commerce adapté au contexte africain.",
      tags: [{ icon: "", label: "en ligne" }, { icon: "", label: "6 semaines" }, { icon: "", label: "débutants" }],
      price: "Programme financé",
      gradient: "from-green-600 to-emerald-500"
    }
  ];

  return (
    <section className="py-20 bg-[#0B1119] text-[#DCE0E5] font-sans" style={{ letterSpacing: '-0.16px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest text-[#28BD5F] bg-[#28BD5F]/10 rounded-full uppercase mb-4">
            Nos Programmes Phares
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white font-heading" style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}>
            Les 7 Locomotives
          </h2>
          <p className="text-[#7B899D] mt-4 text-lg max-w-xl mx-auto">
            7 programmes complémentaires pour former, incuber et transformer les jeunes africains — de l'idée à l'impact.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {formations.map((formation, index) => (
            <div key={index} className="bg-[#0B1119] border border-[#202C3C] rounded-2xl overflow-hidden group hover:shadow-lg transition-all hover:-translate-y-1">
              {/* Image/Background */}
              <div className={`h-44 bg-gradient-to-br ${formation.gradient} flex items-center justify-center relative`}>
                <svg className="lucide lucide-graduation-cap h-16 w-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 7v14" strokeWidth="2" />
                  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" strokeWidth="2" />
                </svg>
                <div className="absolute top-3 left-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${formation.levelColor}`}>
                    {formation.level}
                  </span>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-5">
                <h3 className="font-bold text-white text-base leading-snug mb-2 font-heading group-hover:text-[#2D9BD2] transition-colors">
                  {formation.title}
                </h3>
                <p className="text-[#7B899D] text-sm line-clamp-2 mb-4">{formation.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {formation.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#202C3C] text-xs text-[#7B899D]">
                      <span>{tag.icon}</span> {tag.label}
                    </span>
                  ))}
                </div>

                {/* Prix et bouton */}
                <div className="flex items-center justify-between pt-3 border-t border-[#202C3C]">
                  <span className="text-xl font-bold text-[#2D9BD2] font-heading">{formation.price}</span>
                  <Link to="/contact" className="inline-flex items-center justify-center h-8 px-3 text-xs bg-[#2D9BD2] text-white hover:bg-[#2D9BD2]/90 font-semibold rounded-lg transition-colors">
                    S'inscrire
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton */}
        <div className="text-center mt-12">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 h-11 text-base bg-[#28BD5F] text-white hover:bg-[#28BD5F]/90 font-semibold rounded-xl px-8 transition-colors">
            <svg className="lucide lucide-graduation-cap h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" strokeWidth="2" />
            </svg>
            Voir tous les programmes
          </Link>
        </div>
      </div>
    </section>
  );
};

// Section 3: Ce Que Nous Avons Bâti (Projets)
export const ProjetsSection = () => {
  const projets = [
    {
      client: "AfriLaunch — Incubateur BENILAB",
      title: "Incubateur de Startups Numériques",
      description: "Accompagnement de la pré-incubation à la levée de fonds : 10 startups soutenues en 2026 pour créer de l'emploi local.",
      tags: ["Incubation", "Startup", "Entrepreneuriat"],
      gradient: "from-orange-500 to-amber-600",
      icon: "monitor"
    },
    {
      client: "Digital Booster — BENILAB Services",
      title: "Transformation Digitale des Entreprises",
      description: "Diagnostic, stratégie et déploiement d'outils digitaux pour PME et institutions béninoises. 15+ entreprises accompagnées.",
      tags: ["Conseil", "Digitalisation", "IA"],
      gradient: "from-blue-600 to-cyan-600",
      icon: "wifi"
    },
    {
      client: "Social Boost — Organisations",
      title: "Renforcement des Capacités ONG",
      description: "Formation et outillage numérique des ONG et associations pour maximiser leur impact territorial.",
      tags: ["ONG", "Formation", "Impact"],
      gradient: "from-green-600 to-emerald-600",
      icon: "book-open"
    }
  ];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'monitor':
        return (
          <svg className="lucide lucide-monitor h-20 w-20 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth="2" />
            <line x1="8" x2="16" y1="21" y2="21" strokeWidth="2" />
            <line x1="12" x2="12" y1="17" y2="21" strokeWidth="2" />
          </svg>
        );
      case 'wifi':
        return (
          <svg className="lucide lucide-wifi h-20 w-20 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 20h.01" strokeWidth="2" />
            <path d="M2 8.82a15 15 0 0 1 20 0" strokeWidth="2" />
            <path d="M5 12.859a10 10 0 0 1 14 0" strokeWidth="2" />
            <path d="M8.5 16.429a5 5 0 0 1 7 0" strokeWidth="2" />
          </svg>
        );
      case 'book-open':
        return (
          <svg className="lucide lucide-book-open h-20 w-20 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 7v14" strokeWidth="2" />
            <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" strokeWidth="2" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-[#202C3C]/20 text-[#DCE0E5] font-sans" style={{ letterSpacing: '-0.16px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest text-[#2D9BD2] bg-[#2D9BD2]/10 rounded-full uppercase mb-4">
            Notre impact
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white font-heading" style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}>
            Ce Que Nous Construisons
          </h2>
          <p className="text-[#7B899D] mt-4 text-lg max-w-xl mx-auto">
            Des programmes et services concrets qui transforment des vies et des organisations au Bénin.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projets.map((projet, index) => (
            <div key={index} className="bg-[#0B1119] border border-[#202C3C] rounded-2xl overflow-hidden group hover:shadow-lg transition-all hover:-translate-y-1">
              {/* Image/Background */}
              <div className={`h-48 bg-gradient-to-br ${projet.gradient} flex items-center justify-center`}>
                {getIcon(projet.icon)}
              </div>

              {/* Contenu */}
              <div className="p-5">
                <div className="text-xs text-[#7B899D] mb-1 font-medium uppercase tracking-wide">
                  {projet.client}
                </div>
                <h3 className="font-bold text-white text-base mb-2 font-heading group-hover:text-[#2D9BD2] transition-colors">
                  {projet.title}
                </h3>
                <p className="text-[#7B899D] text-sm leading-relaxed mb-4">
                  {projet.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {projet.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-[#202C3C] text-xs font-medium text-[#B6BEC9]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton */}
        <div className="text-center mt-12">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-[#2D9BD2] bg-transparent h-11 text-base text-[#2D9BD2] hover:bg-[#2D9BD2] hover:text-white font-semibold rounded-xl px-8 transition-all">
            En savoir plus sur l'impact
            <svg className="lucide lucide-arrow-right h-5 w-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

// Section 4: Ce que disent nos clients (Témoignages)
export const TemoignagesSection = () => {
  const testimonials = [
    {
      stars: 5,
      text: "Le programme START de BENILAB a totalement changé ma vision de l'entrepreneuriat. En 3 mois, j'ai lancé ma propre agence de communication digitale à Lokossa. C'est concret, humain et transformateur.",
      initial: "A",
      name: "Aïcha M.",
      role: "Fondatrice · Agence AIM Digital, Lokossa"
    },
    {
      stars: 5,
      text: "BENILAB a accompagné notre ONG dans sa transformation numérique avec une approche 'Diagnostic First' que nous n'avions jamais vue ailleurs. L'équipe comprend les réalités du terrain béninois.",
      initial: "K",
      name: "Kofi A.",
      role: "Directeur · ONG Développement Durable Mono"
    },
    {
      stars: 5,
      text: "Grâce à Nexora Academy, j'ai appris à utiliser l'IA pour automatiser mes processus métier. En 4 mois, j'ai augmenté ma productivité de 40%. BENILAB est en avance sur tout ce qui existe au Bénin.",
      initial: "S",
      name: "Serge D.",
      role: "Entrepreneur Tech · Promotion Nexora 2025"
    },
    {
      stars: 5,
      text: "DigitalStartGo m'a permis de générer mes premiers revenus en ligne sans quitter le Bénin. L'accompagnement est sérieux, les formateurs maîtrisent le marché africain. Je recommande vivement !",
      initial: "F",
      name: "Fatou K.",
      role: "Freelance · Créatrice de Contenu Digital"
    }
  ];

  return (
    <section className="py-20 bg-[#0B1119] text-[#DCE0E5] font-sans" style={{ letterSpacing: '-0.16px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-14">
          <div className="flex justify-center mb-3 gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="lucide lucide-star h-6 w-6 fill-yellow-400 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" strokeWidth="2" />
              </svg>
            ))}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white font-heading" style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}>
            Ce que disent nos bénéficiaires
          </h2>
          <p className="text-[#7B899D] mt-4 text-lg max-w-xl mx-auto">
            L'impact sur la vie de nos bénéficiaires est notre plus grande fierté.
          </p>
        </div>

        {/* Grille masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-2 xl:columns-4 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="break-inside-avoid bg-[#202C3C]/30 rounded-2xl p-6 border border-[#202C3C] hover:shadow-lg transition-all hover:-translate-y-1"
            >
              {/* Étoiles */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${i < testimonial.stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    fill={i < testimonial.stars ? '#EAB308' : 'none'}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" strokeWidth="2" />
                  </svg>
                ))}
              </div>

              {/* Citation */}
              <p className="text-white text-sm leading-relaxed mt-3 mb-4 italic">
                "{testimonial.text}"
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2D9BD2]/20 flex items-center justify-center flex-shrink-0 font-bold text-[#2D9BD2] text-sm">
                  {testimonial.initial}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-[#7B899D]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Export principal pour utiliser toutes les sections
export const AllSections = () => {
  return (
    <>
      <ExpertiseSection />
      <FormationsSection />
      <ProjetsSection />
      <TemoignagesSection />
    </>
  );
};