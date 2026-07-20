import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBell,
  faUserCircle,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useAuthStore } from "../stores/authStore";
import { useUIStore } from "../stores/uiStore";

const Header = () => {
  const { user, logout } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  return (<header className="bg-[#0B1119] border-b border-[#202C3C] px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]"
        >
          <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-4 ml-auto">
          <button className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C] relative">
            <FontAwesomeIcon icon={faBell} className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-[#202C3C]">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faUserCircle}
                className="h-5 w-5 text-primary"
              />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">
                {user?.first_name || user?.username || "Admin"}
              </p>
              <p className="text-xs text-[#7B899D]">
                {user?.role || "Administrateur"}
              </p>
            </div>
            <button
              onClick={logout}
              className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]"
              title="Déconnexion"
            >
              <FontAwesomeIcon icon={faSignOutAlt} className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
