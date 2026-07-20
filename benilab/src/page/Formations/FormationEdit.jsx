import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { formationApi } from "../../services/endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import LoadingSpinner from "../../components/Common/LoadingSpinner";

const FormationEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: formation, isLoading } = useApiQuery(
    ["formation", id],
    () => formationApi.getAdminFormation(id),
    { enabled: isEdit },
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (formation) reset(formation);
  }, [formation, reset]);

  const { mutate: save, isPending } = useApiMutation(
    (data) =>
      isEdit
        ? formationApi.updateFormation(id, data)
        : formationApi.createFormation(data),
    {
      invalidateKeys: ["formations"],
      successMsg: isEdit ? "Mise à jour" : "Formation créée",
      onSuccess: () => navigate("/admin/formations"),
    },
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner />
      </div>
    );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/formations")}
          className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-2xl font-bold text-white">
          {isEdit ? "Modifier la formation" : "Nouvelle formation"}
        </h1>
      </div>

      <form onSubmit={handleSubmit(save)} className="card space-y-5">
        <div>
          <label className="label">Titre *</label>
          <input
            {...register("titre", { required: true })}
            className="input"
            placeholder="Titre de la formation"
          />
        </div>

        <div>
          <label className="label">Description *</label>
          <textarea
            {...register("description", { required: true })}
            rows={5}
            className="input resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Durée</label>
            <input
              {...register("duree")}
              className="input"
              placeholder="ex: 3 jours"
            />
          </div>
          <div>
            <label className="label">Prix</label>
            <input
              {...register("prix")}
              className="input"
              placeholder="ex: 50 000 FCFA"
            />
          </div>
          <div>
            <label className="label">Places</label>
            <input type="number" {...register("places")} className="input" />
          </div>
          <div>
            <label className="label">Niveau</label>
            <select {...register("niveau")} className="input">
              <option value="debutant">Débutant</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="avance">Avancé</option>
            </select>
          </div>
          <div>
            <label className="label">Modalité</label>
            <select {...register("modalite")} className="input">
              <option value="presentiel">Présentiel</option>
              <option value="en_ligne">En ligne</option>
              <option value="hybride">Hybride</option>
            </select>
          </div>
          <div>
            <label className="label">Formateur (ID)</label>
            <input
              {...register("formateur")}
              className="input"
              placeholder="ID du formateur"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register("is_active")} defaultChecked />
          <span className="text-sm text-[#DCE0E5]">Formation active</span>
        </label>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/admin/formations")}
            className="btn-secondary text-sm"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="btn-primary text-sm flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faSave} />{" "}
            {isPending ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormationEdit;
