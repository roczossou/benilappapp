import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faNewspaper,
  faFolderOpen,
  faCog,
  faEnvelope,
  faUsers,
  faFileAlt,
  faGraduationCap,
  faHandsHelping,
} from "@fortawesome/free-solid-svg-icons";

const navigation = [
  { name: "Tableau de bord", href: "", icon: faHome },
  {
    name: "Blog",
    icon: faNewspaper,
    children: [
      { name: "Articles", href: "blog/articles" },
      { name: "Catégories", href: "blog/categories" },
      { name: "Tags", href: "blog/tags" },
    ],
  },
  {
    name: "Formations",
    icon: faGraduationCap,
    children: [
      { name: "Formations", href: "formations" },
      { name: "Inscriptions", href: "formations/inscriptions" },
    ],
  },
  { name: "Projets", href: "projets", icon: faFolderOpen },
  { name: "Services", href: "services", icon: faCog },
  {
    name: "Pages",
    icon: faFileAlt,
    children: [
      { name: "Pages statiques", href: "pages" },
      { name: "Partenaires", href: "pages/partners" },
      { name: "Pôles d'expertise", href: "pages/poles" },
    ],
  },
  {
    name: "Contact",
    icon: faEnvelope,
    children: [
      { name: "Messages", href: "contact/messages" },
      { name: "Demandes de devis", href: "contact/devis" },
      { name: "Newsletter", href: "contact/newsletter" },
    ],
  },
  { name: "Bénévolat", href: "benevolat", icon: faHandsHelping },
  { name: "Utilisateurs", href: "users", icon: faUsers },
  { name: "Paramètres", href: "settings", icon: faCog },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-[#0A0F17] border-r border-[#202C3C] flex flex-col  h-full z-20">
      <div className="p-5 border-b border-[#202C3C]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">BL</span>
          </div>
          <div>
            <h1 className="font-bold text-white">BENILAB</h1>
            <p className="text-xs text-primary">Administration</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <div key={item.name}>
            {item.children ? (
              <div className="space-y-1">
                <div className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-[#7B899D]">
                  <FontAwesomeIcon icon={item.icon} className="h-4 w-4" />
                  <span>{item.name}</span>
                </div>
                <div className="ml-8 space-y-1">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.href}
                      to={child.href}
                      className={({ isActive }) =>
                        `sidebar-link ${isActive ? "sidebar-link-active" : "sidebar-link-inactive"}`
                      }
                    >
                      <FontAwesomeIcon
                        icon={child.icon || faFileAlt}
                        className="h-4 w-4"
                      />
                      {child.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "sidebar-link-active" : "sidebar-link-inactive"}`
                }
              >
                <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                {item.name}
              </NavLink>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
