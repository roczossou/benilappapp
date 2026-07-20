import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash, faEye } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { pageApi } from "../../services/endpoints";
import DataTable from "../../components/Common/DataTable";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const PagesList = () => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const { data, isLoading } = useApiQuery("pages", () => pageApi.getPages());
  const { mutate: del, isPending } = useApiMutation(
    (id) => pageApi.deletePage(id),
    { invalidateKeys: ["pages"], successMsg: "Page supprimée" }
  );

  const pages = data?.results || [];

  const columns = [
    {
      key: "titre",
      label: "Titre",
      render: (val) => <span className="font-medium text-white">{val}</span>,
    },
    {
      key: "slug",
      label: "Slug",
      render: (val) => <span className="text-[#7B899D]">{val}</span>,
    },
    {
      key: "is_published",
      label: "Statut",
      render: (val) => (
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            val
              ? "bg-green-400/10 text-green-400"
              : "bg-[#202C3C] text-[#7B899D]"
          }`}
        >
          {val ? "Publiée" : "Brouillon"}
        </span>
      ),
    },
    {
      key: "id",
      label: "Actions",
      searchable: false,
      render: (val, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/admin/pages/${row.slug}/edit`)}
            className="p-1.5 rounded-lg text-[#7B899D] hover:text-primary hover:bg-[#202C3C]"
          >
            <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDeleteId(row.slug)}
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
          <h1 className="text-2xl font-bold text-white">Pages statiques</h1>
          <p className="text-sm text-[#7B899D] mt-1">{pages.length} page(s)</p>
        </div>
        <button
          onClick={() => navigate("/admin/pages/new")}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouvelle page
        </button>
      </div>

      <DataTable
        columns={columns}
        data={pages}
        isLoading={isLoading}
        searchPlaceholder="Rechercher une page..."
        emptyMessage="Aucune page"
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          del(deleteId);
          setDeleteId(null);
        }}
        title="Supprimer la page"
        message="Action irréversible."
        isLoading={isPending}
      />
    </div>
  );
};

export default PagesList;
