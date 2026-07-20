import { Outlet } from "react-router-dom";
import { useUIStore } from "../stores/uiStore";
import Sidebar from "./AdminSideBar";
import Header from "./AdminHeader";
import "../styles/styles.css";
const Layout = () => {
  const { sidebarOpen } = useUIStore();

  return (
    <>
      <div className="flex h-screen bg-[#0B1119]">
        <Sidebar />

        <div
          className={` w-full flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarOpen ? "ml-0" : "ml-0"}`}
        >
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default Layout;
