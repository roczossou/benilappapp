import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { useAuthStore } from "./stores/authStore";

// --- IMPORTS FRONT-OFFICE (Client) ---
import MainLayout from "./components/MainLayout";
import HomePage from "./page/Home";
import ServicePage from "./page/Service";
import ProgrammesPage from "./page/Programmes";
import FormationsPage from "./page/Formations";
import PolesExpertisePage from "./page/PolesExpertise";
import ProjetsPage from "./page/Projects";
import LoginPage from "./page/Conexion";
import AProposPage from "./page/Apropos";
import ContactPage from "./page/Contact";
import BlogPage from "./page/BlogPage";
import BlogDetailPage from "./page/BlogDetailPage";
import DevisPage from "./page/Devis";
import BenevolatPage from "./page/Benevolat";

// --- IMPORTS BACK-OFFICE (Admin) ---
import AdminLayout from "./components/AdminLayout"; // Renommé pour éviter le conflit avec MainLayout
import Dashboard from "./page/Dashboard/Dashboard";
import ArticlesList from "./page/Blog/ArticlesList";
import ArticleEdit from "./page/Blog/ArticleEdit";
import CategoriesList from "./page/Blog/CategoriesList";
import TagsList from "./page/Blog/TagsList";
import FormationsList from "./page/Formations/FormationsList";
import FormationEdit from "./page/Formations/FormationEdit";
import InscriptionsList from "./page/Formations/InscriptionsList";
import ProjetsList from "./page/Projets/ProjetsList";
import ProjetEdit from "./page/Projets/ProjetEdit";
import ServicesList from "./page/Services/ServicesList";
import ServiceEdit from "./page/Services/ServiceEdit";
import PartnersList from "./page/Pages/PartnersList";
import PolesList from "./page/Pages/PolesList";
import PagesList from "./page/Pages/PagesList";
import PageEdit from "./page/Pages/PageEdit";
import BenevolatList from "./page/Benevolat/BenevolatList";
import MessagesList from "./page/Contact/MessagesList";
import DevisList from "./page/Contact/DevisList";
import NewsletterList from "./page/Contact/NewsletterList";
import UsersList from "./page/Users/UsersList";
import UserEdit from "./page/Users/UserEdit";
import Settings from "./page/Settings/Settings";

// Composant de protection des routes Admin
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = user?.is_staff || user?.role === 'admin';
  
  if (!isAuthenticated) {
    return <Navigate to="/connexion" replace />;
  }
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const router = createBrowserRouter([
  // --- ROUTES PUBLIQUES (FRONT-OFFICE) ---
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "services", element: <ServicePage /> },
      { path: "programmes", element: <ProgrammesPage /> },
      { path: "formations", element: <FormationsPage /> },
      { path: "poles", element: <PolesExpertisePage /> },
      { path: "projets", element: <ProjetsPage /> },
      { path: "connexion", element: <LoginPage /> },
      { path: "a-propos", element: <AProposPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "blog", element: <BlogPage /> },
      { path: "blog/:slug", element: <BlogDetailPage /> },
      { path: "devis", element: <DevisPage /> },
      { path: "benevolat", element: <BenevolatPage /> },
    ],
  },

  // --- ROUTES ADMINISTRATION (BACK-OFFICE) ---
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      // Blog
      { path: "blog/articles", element: <ArticlesList /> },
      { path: "blog/articles/new", element: <ArticleEdit /> },
      { path: "blog/articles/:id/edit", element: <ArticleEdit /> },
      { path: "blog/categories", element: <CategoriesList /> },
      { path: "blog/tags", element: <TagsList /> },
      // Formations
      { path: "formations", element: <FormationsList /> },
      { path: "formations/new", element: <FormationEdit /> },
      { path: "formations/:id/edit", element: <FormationEdit /> },
      { path: "formations/inscriptions", element: <InscriptionsList /> },
      // Projets
      { path: "projets", element: <ProjetsList /> },
      { path: "projets/new", element: <ProjetEdit /> },
      { path: "projets/:id/edit", element: <ProjetEdit /> },
      // Services
      { path: "services", element: <ServicesList /> },
      { path: "services/new", element: <ServiceEdit /> },
      { path: "services/:id/edit", element: <ServiceEdit /> },
      // Pages statiques / Contenu
      { path: "pages", element: <PagesList /> },
      { path: "pages/new", element: <PageEdit /> },
      { path: "pages/:id/edit", element: <PageEdit /> },
      { path: "pages/partners", element: <PartnersList /> },
      { path: "pages/poles", element: <PolesList /> },
      // Contact & Leads
      { path: "contact/messages", element: <MessagesList /> },
      { path: "contact/devis", element: <DevisList /> },
      { path: "contact/newsletter", element: <NewsletterList /> },
      // Bénévolat
      { path: "benevolat", element: <BenevolatList /> },
      // Utilisateurs & Paramètres
      { path: "users", element: <UsersList /> },
      { path: "users/:id/edit", element: <UserEdit /> },
      { path: "settings", element: <Settings /> },
    ],
  },

  // Redirection par défaut si la route n'existe pas
  { path: "*", element: <Navigate to="/" replace /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
