import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { projetApi } from "../../services/endpoints";
import { STATUT_PROJET } from "../../utils/constants";
import DataTable from "../../components/Common/DataTable";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const ProjetsList = () => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const { data, isLoading } = useApiQuery("admin-projets", () =>
    projetApi.getAdminProjets(),
  );
  const { mutate: del, isPending } = useApiMutation(
    (id) => projetApi.deleteProjet(id),
    { invalidateKeys: ["admin-projets", "projets"], successMsg: "Projet supprimé" },
  );

  const projets = data?.results || [];

  const columns = [
    {
      key: "image",
      label: "",
      className: "w-14",
      render: (val) =>
        val ? (
          <img src={val} alt="" className="w-10 h-10 rounded-lg object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-[#202C3C]" />
        ),
    },
    {
      key: "titre",
      label: "Titre",
      render: (val) => <span className="font-medium text-white">{val}</span>,
    },
    { key: "categorie", label: "Catégorie" },
    { key: "secteur", label: "Secteur" },
    {
      key: "statut",
      label: "Statut",
      render: (val) => {
        const colors = {
          developpe: "bg-green-400/10 text-green-400",
          incube: "bg-blue-400/10 text-blue-400",
          en_cours: "bg-yellow-400/10 text-yellow-400",
        };
        return (
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${colors[val] || ""}`}
          >
            {STATUT_PROJET[val] || val}
          </span>
        );
      },
    },
    {
      key: "id",
      label: "Actions",
      searchable: false,
      render: (val) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/admin/projets/${val}/edit`)}
            className="p-1.5 rounded-lg text-[#7B899D] hover:text-primary hover:bg-[#202C3C]"
          >
            <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDeleteId(val)}
            className="p-1.5 rounded-lg text-[#7B899D] hover:text-red-400 hover:bg-red-500/10"
          >
            <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projets</h1>
          <p className="text-sm text-[#7B899D] mt-1">
            {projets.length} projet(s)
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/projets/new")}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouveau projet
        </button>
      </div>
      <DataTable
        columns={columns}
        data={projets}
        isLoading={isLoading}
        searchPlaceholder="Rechercher un projet..."
        emptyMessage="Aucun projet"
      />
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          del(deleteId);
          setDeleteId(null);
        }}
        title="Supprimer le projet"
        message="Action irréversible."
        isLoading={isPending}
      />
    </div>
  );
};

export default ProjetsList;
