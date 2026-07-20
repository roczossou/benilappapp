import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faEdit,
  faTrash,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { blogApi } from "../../services/endpoints";
import DataTable from "../../components/Common/DataTable";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const ArticlesList = () => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const { data, isLoading } = useApiQuery("admin-articles", () =>
    blogApi.getAdminArticles(),
  );
  const { mutate: deleteArticle, isPending } = useApiMutation(
    (id) => blogApi.deleteArticle(id),
    { invalidateKeys: ["admin-articles", "articles"], successMsg: "Article supprimé" },
  );

  const articles = data?.results || [];

  const columns = [
    {
      key: "featured_image",
      label: "",
      className: "w-14",
      render: (val) =>
        val ? (
          <img src={val} alt="" className="w-10 h-10 rounded-lg object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-[#202C3C] flex items-center justify-center text-[#7B899D] text-xs">
            No
          </div>
        ),
    },
    {
      key: "title",
      label: "Titre",
      render: (val) => <span className="font-medium text-white">{val}</span>,
    },
    { key: "category", label: "Catégorie", render: (val) => val?.name || "—" },
    { key: "author_name", label: "Auteur" },
    {
      key: "views_count",
      label: "Vues",
      render: (val) => <span className="text-[#7B899D]">{val || 0}</span>,
    },
    {
      key: "likes_count",
      label: "Likes",
      render: (val) => <span className="text-[#7B899D]">❤️ {val || 0}</span>,
    },
    {
      key: "is_published",
      label: "Statut",
      render: (val) => (
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${val ? "bg-green-400/10 text-green-400" : "bg-[#202C3C] text-[#7B899D]"}`}
        >
          {val ? "Publié" : "Brouillon"}
        </span>
      ),
    },
    {
      key: "published_at",
      label: "Date",
      render: (val) =>
        val ? format(new Date(val), "dd MMM yyyy", { locale: fr }) : "—",
    },
    {
      key: "id",
      label: "Actions",
      searchable: false,
      render: (val, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/admin/blog/articles/${val}/edit`)}
            className="p-1.5 rounded-lg text-[#7B899D] hover:bg-[#202C3C] hover:text-primary"
          >
            <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDeleteId(val)}
            className="p-1.5 rounded-lg text-[#7B899D] hover:bg-red-500/10 hover:text-red-400"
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
          <h1 className="text-2xl font-bold text-white">Articles</h1>
          <p className="text-sm text-[#7B899D] mt-1">
            {articles.length} article(s)
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/blog/articles/new")}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} />
          Nouvel article
        </button>
      </div>

      <DataTable
        columns={columns}
        data={articles}
        isLoading={isLoading}
        searchPlaceholder="Rechercher un article..."
        emptyMessage="Aucun article trouvé"
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          deleteArticle(deleteId);
          setDeleteId(null);
        }}
        title="Supprimer l'article"
        message="Cette action est irréversible. L'article sera définitivement supprimé."
        isLoading={isPending}
      />
    </div>
  );
};

export default ArticlesList;
