import { useState } from "react";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { blogApi } from "../../services/endpoints";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import Modal from "../../components/Common/Modal";

const CategoriesList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { data: categories, isLoading } = useApiQuery("categories", () =>
    blogApi.getCategories(),
  );
  const { register, handleSubmit, reset, setValue } = useForm();

  const { mutate: save, isPending: isSaving } = useApiMutation(
    (data) =>
      editItem
        ? blogApi.updateCategory(editItem.id, data)
        : blogApi.createCategory(data),
    {
      invalidateKeys: ["categories"],
      successMsg: editItem ? "Mise à jour" : "Catégorie créée",
      onSuccess: () => {
        setIsModalOpen(false);
        reset();
      },
    },
  );
  const { mutate: del, isPending: isDeleting } = useApiMutation(
    (id) => blogApi.deleteCategory(id),
    { invalidateKeys: ["categories"], successMsg: "Catégorie supprimée" },
  );

  const openEdit = (item) => {
    setEditItem(item);
    setValue("name", item.name);
    setValue("description", item.description);
    setIsModalOpen(true);
  };

  const openNew = () => {
    setEditItem(null);
    reset();
    setIsModalOpen(true);
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Catégories</h1>
        <button
          onClick={openNew}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouvelle catégorie
        </button>
      </div>

      <div className="card">
        <div className="space-y-2">
          {isLoading ? (
            <p className="text-[#7B899D] text-sm text-center py-8">
              Chargement...
            </p>
          ) : categories.results?.length === 0 ? (
            <p className="text-[#7B899D] text-sm text-center py-8">
              Aucune catégorie
            </p>
          ) : (
            categories.results?.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#0B1119] hover:bg-[#202C3C]/30 transition-colors"
              >
                <div>
                  <p className="font-medium text-white text-sm">{cat.name}</p>
                  <p className="text-xs text-[#7B899D]">/{cat.slug}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(cat)}
                    className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]"
                  >
                    <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteId(cat.id)}
                    className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10"
                  >
                    <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editItem ? "Modifier la catégorie" : "Nouvelle catégorie"}
        size="sm"
      >
        <form onSubmit={handleSubmit(save)} className="space-y-4">
          <div>
            <label className="label">Nom *</label>
            <input
              {...register("name", { required: true })}
              className="input"
              placeholder="Nom de la catégorie"
            />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea
              {...register("description")}
              rows={3}
              className="input resize-none"
              placeholder="Description optionnelle"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary text-sm flex-1"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="btn-primary text-sm flex-1"
            >
              {isSaving ? "Sauvegarde..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          del(deleteId);
          setDeleteId(null);
        }}
        title="Supprimer la catégorie"
        message="Cette action est irréversible."
        isLoading={isDeleting}
      />
    </div>
  );
};

export default CategoriesList;
