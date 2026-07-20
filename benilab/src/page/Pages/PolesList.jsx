import { useState } from "react";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { pageApi } from "../../services/endpoints";
import Modal from "../../components/Common/Modal";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

const PolesList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { data: items, isLoading } = useApiQuery("poles", () =>
    pageApi.getPoles()
  );
  const { register, handleSubmit, reset, setValue } = useForm();

  const { mutate: save, isPending: isSaving } = useApiMutation(
    (data) =>
      editItem
        ? pageApi.updatePole(editItem.id, data)
        : pageApi.createPole(data),
    {
      invalidateKeys: ["poles"],
      successMsg: editItem ? "Pôle mis à jour" : "Pôle créé",
      onSuccess: () => {
        setIsModalOpen(false);
        reset();
        setEditItem(null);
      },
    }
  );

  const { mutate: del, isPending: isDeleting } = useApiMutation(
    (id) => pageApi.deletePole(id),
    { invalidateKeys: ["poles"], successMsg: "Pôle supprimé" }
  );

  const openEdit = (item) => {
    setEditItem(item);
    // Convertir les tableaux JSON en strings pour le formulaire
    const formData = {
      ...item,
      caracteristiques: Array.isArray(item.caracteristiques) 
        ? item.caracteristiques.join("\n") 
        : item.caracteristiques,
      tags: Array.isArray(item.tags) 
        ? item.tags.join(", ") 
        : item.tags,
    };
    Object.entries(formData).forEach(([k, v]) => setValue(k, v));
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setEditItem(null);
    reset();
    setIsModalOpen(true);
  };

  const onSubmit = (data) => {
    // Convertir les strings en tableaux
    const payload = {
      ...data,
      caracteristiques: data.caracteristiques 
        ? data.caracteristiques.split("\n").filter(Boolean)
        : [],
      tags: data.tags 
        ? data.tags.split(",").map(t => t.trim()).filter(Boolean)
        : [],
      order: parseInt(data.order) || 0,
    };
    save(payload);
  };

  const poles = items?.results || items || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Pôles d'expertise</h1>
          <p className="text-sm text-[#7B899D] mt-1">{poles.length} pôle(s)</p>
        </div>
        <button
          onClick={openCreate}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FontAwesomeIcon icon={faPlus} /> Nouveau pôle
        </button>
      </div>

      <div className="card">
        {isLoading ? (
          <p className="text-center text-[#7B899D] py-8 text-sm">Chargement...</p>
        ) : (
          <div className="space-y-3">
            {poles.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#0B1119] hover:bg-[#202C3C]/30 transition-colors"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                  style={{
                    backgroundColor: item.couleur ? item.couleur + "20" : "#202C3C",
                    color: item.couleur || "#fff",
                  }}
                >
                  {item.numero}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{item.titre}</p>
                    {item.badge_texte && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: item.badge_couleur || "#202C3C",
                          color: "#fff",
                        }}
                      >
                        {item.badge_texte}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#7B899D] mt-0.5 truncate">
                    {item.cible}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      item.is_active
                        ? "bg-green-400/10 text-green-400"
                        : "bg-[#202C3C] text-[#7B899D]"
                    }`}
                  >
                    {item.is_active ? "Actif" : "Inactif"}
                  </span>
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
            {!poles.length && (
              <p className="text-center text-[#7B899D] text-sm py-8">
                Aucun pôle
              </p>
            )}
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editItem ? "Modifier le pôle" : "Nouveau pôle"}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Titre *</label>
              <input
                {...register("titre", { required: true })}
                className="input"
                placeholder="Titre du pôle"
              />
            </div>
            <div>
              <label className="label">Numéro</label>
              <input
                {...register("numero")}
                className="input"
                placeholder="01"
              />
            </div>
          </div>
          
          <div>
            <label className="label">Description</label>
            <textarea
              {...register("description")}
              rows={3}
              className="input resize-none"
            />
          </div>
          
          <div>
            <label className="label">Cible</label>
            <input
              {...register("cible")}
              className="input"
              placeholder="Cible du pôle"
            />
          </div>

          <div>
            <label className="label">Icône</label>
            <input
              {...register("icone")}
              className="input"
              placeholder="code-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Badge texte</label>
              <input
                {...register("badge_texte")}
                className="input"
                placeholder="Le + populaire"
              />
            </div>
            <div>
              <label className="label">Badge couleur</label>
              <input
                {...register("badge_couleur")}
                className="input"
                placeholder="#ff4757"
              />
            </div>
          </div>

          <div>
            <label className="label">Couleur</label>
            <input
              {...register("couleur")}
              className="input"
              placeholder="#primary ou #hex"
            />
          </div>

          <div>
            <label className="label">Caractéristiques (une par ligne)</label>
            <textarea
              {...register("caracteristiques")}
              rows={4}
              className="input resize-none"
              placeholder="Caractéristique 1\nCaractéristique 2\nCaractéristique 3"
            />
          </div>

          <div>
            <label className="label">Tags (séparés par des virgules)</label>
            <input
              {...register("tags")}
              className="input"
              placeholder="tag1, tag2, tag3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Ordre</label>
              <input
                type="number"
                {...register("order")}
                className="input"
                defaultValue={0}
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" {...register("is_active")} defaultChecked />
                <span className="text-sm text-[#DCE0E5]">Actif</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2 sticky bottom-0 bg-[#121A26] pb-2">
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
        title="Supprimer le pôle"
        message="Action irréversible."
        isLoading={isDeleting}
      />
    </div>
  );
};

export default PolesList;
