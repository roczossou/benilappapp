import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { formationApi } from "../../services/endpoints";
import { NIVEAU_FORMATION, MODALITE_FORMATION } from "../../utils/constants";
import DataTable from "../../components/Common/DataTable";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const FormationsList = () => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const { data, isLoading } = useApiQuery("admin-formations", () =>
    formationApi.getAdminFormations(),
  );
  const { mutate: del, isPending } = useApiMutation(
    (id) => formationApi.deleteFormation(id),
    { invalidateKeys: ["admin-formations", "formations"], successMsg: "Formation supprimée" },
  );

  const formations = data?.results || [];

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
    {
      key: "niveau",
      label: "Niveau",
      render: (val) => NIVEAU_FORMATION[val] || val,
    },
    {
      key: "modalite",
      label: "Modalité",
      render: (val) => MODALITE_FORMATION[val] || val,
    },
    { key: "duree", label: "Durée" },
    { key: "prix", label: "Prix" },
    { key: "places", label: "Places" },
    {
      key: "is_active",
      label: "Statut",
      render: (val) => (
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${val ? "bg-green-400/10 text-green-400" : "bg-[#202C3C] text-[#7B899D]"}`}
        >
          {val ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "id",
      label: "Actions",
      searchable: false,
      render: (val) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/admin/formations/${val}/edit`)}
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
          <h1 className="text-2xl font-bold text-white">Formations</h1>
          <p className="text-sm text-[#7B899D] mt-1">
            {formations.length} formation(s)
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/formations/new")}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouvelle formation
        </button>
      </div>

      <DataTable
        columns={columns}
        data={formations}
        isLoading={isLoading}
        searchPlaceholder="Rechercher une formation..."
        emptyMessage="Aucune formation"
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          del(deleteId);
          setDeleteId(null);
        }}
        title="Supprimer la formation"
        message="Cette action est irréversible."
        isLoading={isPending}
      />
    </div>
  );
};

export default FormationsList;
