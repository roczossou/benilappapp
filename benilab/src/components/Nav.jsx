import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Style dynamique pour les liens
  const linkStyles = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-[#2D9BD2] font-semibold bg-[#202C3C]/50 lg:bg-transparent" // Style Actif
        : "text-[#DCE0E5] hover:text-[#2D9BD2] hover:bg-[#202C3C]" // Style Normal
    }`;

  // Liens de navigation centraux (desktop)
  const navLinks = [
    { name: "Accueil", path: "/", end: true },
    { name: "Projets", path: "/projets" },
    { name: "À Propos", path: "/a-propos" },
    { name: "Blog", path: "/blog" },
    { name: "Bénévolat", path: "/benevolat" },
    { name: "Contact", path: "/contact" },
  ];

  // Regroupés sous l'onglet "Plus" pour économiser de la place
  const moreLinks = [
    { name: "Services", path: "/services" },
    { name: "Pôles d'expertise", path: "/poles" },
    { name: "Programmes", path: "/programmes" },
    { name: "Formations", path: "/formations" },
  ];

  // Menu mobile : tout à plat, dans un ordre logique
  const mobileLinks = [
    navLinks[0],
    ...moreLinks,
    ...navLinks.slice(1),
  ];

  return (
    <>
      <header className="fixed bg-black top-0 left-0 right-0 z-50 border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 z-50">
              <div className="w-10 h-10 rounded-full bg-[#2D9BD2] flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">BL</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-base text-white">BENILAB</span>
                <span className="text-xs font-medium text-[#2D9BD2]">SERVICES</span>
              </div>
            </Link>

            {/* Navigation Desktop */}
            <nav className="hidden lg:flex items-center gap-0.5 min-w-max whitespace-nowrap">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.end}
                  className={linkStyles}
                >
                  <span className="flex items-center gap-1.5">
                    {link.name}
                  </span>
                </NavLink>
              ))}

              {/* Onglet "Plus" (regroupe Services, Pôles, Programmes, Formations) */}
              <div
                className="relative"
                onMouseEnter={() => setIsMoreOpen(true)}
                onMouseLeave={() => setIsMoreOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsMoreOpen((prev) => !prev)}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 text-[#DCE0E5] hover:text-[#2D9BD2] hover:bg-[#202C3C] flex items-center gap-1.5"
                  aria-haspopup="true"
                  aria-expanded={isMoreOpen}
                >
                  Plus
                  <svg
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isMoreOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>

                {isMoreOpen && (
                  <div className="absolute left-0 top-full pt-2 min-w-max">
                    <div className="bg-[#121A26] border border-[#243042] rounded-md shadow-lg py-1.5 flex flex-col min-w-[180px]">
                      {moreLinks.map((link) => (
                        <NavLink
                          key={link.path}
                          to={link.path}
                          end={link.end}
                          onClick={() => setIsMoreOpen(false)}
                          className={({ isActive }) =>
                            `px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                              isActive
                                ? "text-[#2D9BD2] font-semibold"
                                : "text-[#DCE0E5] hover:text-[#2D9BD2] hover:bg-[#202C3C]"
                            }`
                          }
                        >
                          {link.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Boutons Desktop (Connexion & Devis ou Profil) */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  {user?.is_staff && (
                    <Link
                      to="/admin"
                      className="text-[#2D9BD2] hover:text-[#2D9BD2]/80 text-sm font-medium px-3 transition-colors"
                    >
                      Admin
                    </Link>
                  )}
                  <span className="text-[#DCE0E5] text-sm font-medium">
                    {user?.first_name || user?.username}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-[#DCE0E5] hover:text-red-400 text-sm font-medium px-3 transition-colors"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/connexion"
                    className="text-[#DCE0E5] hover:text-[#2D9BD2] text-sm font-medium px-3 transition-colors"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/devis"
                    className="bg-[#2D9BD2] text-white text-xs font-semibold px-5 py-2 rounded-md hover:bg-[#2D9BD2]/90 transition-colors shadow-md"
                  >
                    Demander un Devis
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Toggler Button (Uniquement SVG) */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-[#DCE0E5] hover:text-white transition-colors z-50 focus:outline-none"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isOpen ? (
                // SVG Icône CROIX
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // SVG Icône MENU (Hamburger)
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-black transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ paddingTop: "5rem" }} // Aligne le menu mobile sous le header fixe
        >
          <nav className="flex flex-col px-6 gap-2 h-full overflow-y-auto pb-10">
            {mobileLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={() => setIsOpen(false)} // Ferme le menu au clic
                className={({ isActive }) =>
                  `text-lg py-4 border-b border-white/5 font-medium transition-colors ${
                    isActive ? "text-[#2D9BD2]" : "text-[#DCE0E5]"
                  }`
                }
              >
                <span className="flex items-center gap-2">{link.name}</span>
              </NavLink>
            ))}
            
            {/* Boutons Mobiles */}
            <div className="mt-8 flex flex-col gap-4">
              {isAuthenticated ? (
                <>
                  <div className="text-center py-3 text-[#2D9BD2] font-medium">
                    Connecté en tant que {user?.first_name || user?.username}
                  </div>
                  {user?.is_staff && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="text-center py-3 text-[#2D9BD2] border border-[#2D9BD2] rounded-md transition-colors hover:bg-[#202C3C]"
                    >
                      Dashboard Admin
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="text-center py-3 text-red-400 border border-red-400/30 rounded-md transition-colors hover:bg-red-400/10"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/connexion"
                    onClick={() => setIsOpen(false)}
                    className="text-center py-3 text-[#DCE0E5] border border-[#2D9BD2] rounded-md transition-colors hover:bg-[#202C3C]"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/devis"
                    onClick={() => setIsOpen(false)}
                    className="text-center py-3 bg-[#2D9BD2] text-white rounded-md font-bold transition-colors hover:bg-[#2D9BD2]/90 shadow-md"
                  >
                    Demander un Devis
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Spacer pour compenser le header fixe */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default Header;