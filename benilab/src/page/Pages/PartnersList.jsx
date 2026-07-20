import { useState } from "react";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash, faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { pageApi } from "../../services/endpoints";
import Modal from "../../components/Common/Modal";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const PartnersList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { data: items, isLoading } = useApiQuery("partners", () =>
    pageApi.getPartners()
  );
  const { register, handleSubmit, reset, setValue } = useForm();

  const { mutate: save, isPending: isSaving } = useApiMutation(
    (data) =>
      editItem
        ? pageApi.updatePartner(editItem.id, data)
        : pageApi.createPartner(data),
    {
      invalidateKeys: ["partners"],
      successMsg: editItem ? "Partenaire mis à jour" : "Partenaire créé",
      onSuccess: () => {
        setIsModalOpen(false);
        reset();
        setEditItem(null);
      },
    }
  );

  const { mutate: del, isPending: isDeleting } = useApiMutation(
    (id) => pageApi.deletePartner(id),
    { invalidateKeys: ["partners"], successMsg: "Partenaire supprimé" }
  );

  const openEdit = (item) => {
    setEditItem(item);
    Object.entries(item).forEach(([k, v]) => setValue(k, v));
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setEditItem(null);
    reset();
    setIsModalOpen(true);
  };

  const partners = items?.results || items || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Partenaires</h1>
          <p className="text-sm text-[#7B899D] mt-1">{partners.length} partenaire(s)</p>
        </div>
        <button
          onClick={openCreate}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouveau partenaire
        </button>
      </div>

      <div className="card">
        {isLoading ? (
          <p className="text-center text-[#7B899D] py-8 text-sm">Chargement...</p>
        ) : (
          <div className="space-y-3">
            {partners.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#0B1119] hover:bg-[#202C3C]/30 transition-colors"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border"
                  style={{
                    backgroundColor: item.bg_color || "#202C3C",
                    borderColor: item.border_color || "#202C3C",
                  }}
                >
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <span
                      className="text-lg font-bold"
                      style={{ color: item.color || "#fff" }}
                    >
                      {item.name?.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{item.name}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      {item.url.substring(0, 40)}...
                      <FontAwesomeIcon icon={faExternalLinkAlt} className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]"
                  >
                    <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10"
                  >
                    <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {!partners.length && (
              <p className="text-center text-[#7B899D] text-sm py-8">
                Aucun partenaire
              </p>
            )}
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editItem ? "Modifier le partenaire" : "Nouveau partenaire"}
        size="md"
      >
        <form onSubmit={handleSubmit(save)} className="space-y-4">
          <div>
            <label className="label">Nom *</label>
            <input
              {...register("name", { required: true })}
              className="input"
              placeholder="Nom du partenaire"
            />
          </div>
          <div>
            <label className="label">URL</label>
            <input
              {...register("url")}
              className="input"
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label className="label">Logo</label>
            <input
              {...register("logo")}
              className="input"
              placeholder="URL du logo"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Couleur texte</label>
              <input
                {...register("text_color")}
                className="input"
                placeholder="#ffffff"
              />
            </div>
            <div>
              <label className="label">Couleur fond</label>
              <input
                {...register("bg_color")}
                className="input"
                placeholder="#202C3C"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Couleur bordure</label>
              <input
                {...register("border_color")}
                className="input"
                placeholder="#7B899D"
              />
            </div>
            <div>
              <label className="label">Couleur icône</label>
              <input
                {...register("color")}
                className="input"
                placeholder="primary"
              />
            </div>
          </div>
          <div>
            <label className="label">Ordre</label>
            <input
              type="number"
              {...register("order")}
              className="input"
              defaultValue={0}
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
              {isSaving ? "Enregistrement..." : "Enregistrer"}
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
        title="Supprimer le partenaire"
        message="Action irréversible."
        isLoading={isDeleting}
      />
    </div>
  );
};

export default PartnersList;
