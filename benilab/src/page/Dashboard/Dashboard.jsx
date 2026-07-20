import { useApiQuery } from "../../hooks/useApi";
import {
  blogApi,
  formationApi,
  projetApi,
  contactApi,
} from "../../services/endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faNewspaper,
  faGraduationCap,
  faFolderOpen,
  faEnvelope,
  faFileInvoice,
  faUsers,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import LoadingSpinner from "../../components/Common/LoadingSpinner";

const StatCard = ({ label, value, icon, color, trend }) => (
  <div className="card flex items-center gap-4">
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
    >
      <FontAwesomeIcon icon={icon} className="h-5 w-5 text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-[#7B899D] font-medium">{label}</p>
      <p className="text-2xl font-bold text-white mt-0.5">{value ?? "—"}</p>
    </div>
    {trend !== undefined && (
      <span className="text-xs text-green-400 flex items-center gap-1">
        <FontAwesomeIcon icon={faArrowUp} className="h-3 w-3" />
        {trend}
      </span>
    )}
  </div>
);

const Dashboard = () => {
  const { data: articles, isLoading: l1 } = useApiQuery("admin-articles", () =>
    blogApi.getAdminArticles(),
  );
  const { data: formations, isLoading: l2 } = useApiQuery("admin-formations", () =>
    formationApi.getAdminFormations(),
  );
  const { data: projets, isLoading: l3 } = useApiQuery("admin-projets", () =>
    projetApi.getAdminProjets(),
  );
  const { data: messages, isLoading: l4 } = useApiQuery("messages", () =>
    contactApi.getMessages(),
  );
  const { data: devis, isLoading: l5 } = useApiQuery("devis", () =>
    contactApi.getDevis(),
  );

  const isLoading = l1 || l2 || l3 || l4 || l5;

  const stats = [
    {
      label: "Articles",
      value: articles?.count,
      icon: faNewspaper,
      color: "bg-primary",
    },
    {
      label: "Formations",
      value: formations?.count,
      icon: faGraduationCap,
      color: "bg-secondary",
    },
    {
      label: "Projets",
      value: projets?.count,
      icon: faFolderOpen,
      color: "bg-accent",
    },
    {
      label: "Messages non lus",
      value: messages?.results?.filter((m) => !m.is_read).length,
      icon: faEnvelope,
      color: "bg-purple-600",
    },
    {
      label: "Devis en attente",
      value: devis?.results?.filter((d) => d.status === "pending").length,
      icon: faFileInvoice,
      color: "bg-yellow-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Tableau de bord</h1>
        <p className="text-sm text-[#7B899D] mt-1">
          {format(new Date(), "EEEE d MMMM yyyy", { locale: fr })}
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner text="Chargement des statistiques..." />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Derniers messages */}
            <div className="card">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="text-primary" />
                Derniers messages
              </h2>
              <div className="space-y-3">
                {messages?.results?.slice(0, 5).map((msg) => (
                  <div
                    key={msg.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-[#0B1119]"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                      {msg.nom?.[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-sm text-white truncate">
                          {msg.nom}
                        </p>
                        {!msg.is_read && (
                          <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#7B899D] truncate">
                        {msg.message}
                      </p>
                    </div>
                  </div>
                ))}
                {!messages?.results?.length && (
                  <p className="text-sm text-[#7B899D] text-center py-4">
                    Aucun message
                  </p>
                )}
              </div>
            </div>

            {/* Derniers devis */}
            <div className="card">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faFileInvoice} className="text-accent" />
                Dernières demandes de devis
              </h2>
              <div className="space-y-3">
                {devis?.results?.slice(0, 5).map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-[#0B1119]"
                  >
                    <div>
                      <p className="font-medium text-sm text-white">{d.nom}</p>
                      <p className="text-xs text-[#7B899D]">
                        {d.service || "Service non précisé"}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        d.status === "pending"
                          ? "bg-yellow-400/10 text-yellow-400"
                          : d.status === "accepted"
                            ? "bg-green-400/10 text-green-400"
                            : "bg-[#202C3C] text-[#7B899D]"
                      }`}
                    >
                      {d.status === "pending"
                        ? "En attente"
                        : d.status === "accepted"
                          ? "Accepté"
                          : d.status}
                    </span>
                  </div>
                ))}
                {!devis?.results?.length && (
                  <p className="text-sm text-[#7B899D] text-center py-4">
                    Aucun devis
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
