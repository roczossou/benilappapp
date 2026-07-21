import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const SOCIALS = [
  {
    name: "Facebook",
    href: "https://facebook.com/",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    path: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.846-10.405a1.44 1.44 0 1 1-2.881 0 1.44 1.44 0 0 1 2.881 0z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "X",
    href: "https://twitter.com/",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
];

const Footer = () => {
  return (
      <>
             <footer className="text-slate-300 bg-[#081525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Logo et infos */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <img src={logo} alt="Bénilab Services" className="h-11 w-auto" />
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                Écosystème africain d'innovation, d'entrepreneuriat et de formation numérique —
                construit depuis Lokossa, Mono, Bénin, avec une vision continentale 2033.
              </p>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5 text-sm text-slate-400">
                  <svg
                    className="lucide lucide-map-pin h-4 w-4 text-[#2D9BD2] mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                      strokeWidth="2"
                    ></path>
                    <circle cx="12" cy="10" r="3" strokeWidth="2"></circle>
                  </svg>
                  <span>Lokossa, Mono, Bénin</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm text-slate-400">
                  <svg
                    className="lucide lucide-phone h-4 w-4 text-[#2D9BD2] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                      strokeWidth="2"
                    ></path>
                  </svg>
                  <a
                    href="tel:+22995000000"
                    className="hover:text-[#2D9BD2] transition-colors"
                  >
                    +229 95 00 00 00
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-sm text-slate-400">
                  <svg
                    className="lucide lucide-mail h-4 w-4 text-[#2D9BD2] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"
                      strokeWidth="2"
                    ></path>
                    <rect
                      x="2"
                      y="4"
                      width="20"
                      height="16"
                      rx="2"
                      strokeWidth="2"
                    ></rect>
                  </svg>
                  <a
                    href="mailto:contact@benilab.bj"
                    className="hover:text-[#2D9BD2] transition-colors"
                  >
                    contact@benilab.bj
                  </a>
                </li>
              </ul>
              <div className="flex items-center gap-2 mt-6">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#2D9BD2]/20 hover:text-[#2D9BD2] text-slate-400 flex items-center justify-center transition-all duration-200"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 font-heading">
                Services
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/services" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    BE MEDIA AI — Marketing & IA
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Digital Booster — Transformation
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Développement Web & Mobile
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Conseil & Stratégie Digitale
                  </Link>
                </li>
                <li>
                  <Link to="/projets" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Portfolio Projets
                  </Link>
                </li>
              </ul>
            </div>

            {/* Programmes */}
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 font-heading">
                Programmes
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/programmes" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    START — Entrepreneuriat
                  </Link>
                </li>
                <li>
                  <Link to="/programmes" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Nexora Academy — IA & Tech
                  </Link>
                </li>
                <li>
                  <Link to="/programmes" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    SheTech — Femmes & Tech
                  </Link>
                </li>
                <li>
                  <Link to="/programmes" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    AfriLaunch — Incubateur
                  </Link>
                </li>
                <li>
                  <Link to="/formations" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Toutes les formations
                  </Link>
                </li>
                <li>
                  <Link to="/benevolat" className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2D9BD2] transition-colors duration-150 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>{" "}
                    Formulaire bénévole
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 font-heading">
                Newsletter
              </h3>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                Recevez nos actualités sur les programmes, opportunités et formations
                de l'écosystème BENILAB.
              </p>
              <form className="space-y-2">
                <input
                  className="flex h-9 w-full rounded-md border border-white/10 px-3 py-1 text-sm bg-white/8 text-white placeholder:text-slate-500 focus:border-[#2D9BD2] focus:ring-[#2D9BD2] shadow-sm"
                  placeholder="votre@email.com"
                  required
                  type="email"
                />
                <button
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm transition-colors h-9 px-4 py-2 w-full bg-[#2D9BD2] text-white hover:bg-[#2D9BD2]/90 font-semibold gap-2"
                  type="submit"
                >
                  <svg
                    className="lucide lucide-send h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zM21.854 2.147l-10.94 10.939"
                      strokeWidth="2"
                    ></path>
                  </svg>
                  S'abonner
                </button>
              </form>
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <svg
                    className="lucide lucide-shield h-3.5 w-3.5 text-[#2D9BD2]/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                      strokeWidth="2"
                    ></path>
                  </svg>
                  <span>Soutenu par Enabel & GIZ</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <svg
                    className="lucide lucide-award h-3.5 w-3.5 text-[#2D9BD2]/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526M12 2a6 6 0 0 0-6 6c0 1.5.5 3 2 4"
                      strokeWidth="2"
                    ></path>
                    <circle cx="12" cy="8" r="6" strokeWidth="2"></circle>
                  </svg>
                  <span>Partenaire Orange Corners</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <svg
                    className="lucide lucide-circle-check h-3.5 w-3.5 text-[#2D9BD2]/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="2"></circle>
                    <path d="m9 12 2 2 4-4" strokeWidth="2"></path>
                  </svg>
                  <span>IYBA-SEED · PNUD · Union Européenne</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              ©&nbsp;2026&nbsp;
              <span className="text-[#2D9BD2] font-semibold">
                BENILAB TECH HUB & SERVICES SARL
              </span>
              &nbsp;— Lokossa, Mono, Bénin
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/contact"
                className="hover:text-slate-300 transition-colors"
              >
                Mentions légales
              </Link>
              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
              <Link
                to="/contact"
                className="hover:text-slate-300 transition-colors"
              >
                Politique de confidentialité
              </Link>
              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
              <Link
                to="/connexion"
                className="hover:text-slate-300 transition-colors"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>
      </>
  );
};

export default Footer;
