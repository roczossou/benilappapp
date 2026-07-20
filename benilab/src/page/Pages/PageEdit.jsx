import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { pageApi } from "../../services/endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import LoadingSpinner from "../../components/Common/LoadingSpinner";
import SimpleMarkdownEditor from "../../components/Common/SimpleMarkdownEditor";

const PageEdit = () => {
  const navigate = useNavigate();
  const { id: slug } = useParams();
  const isEdit = !!slug;

  const { data: page, isLoading } = useApiQuery(
    ["page", slug],
    () => pageApi.getPage(slug),
    { enabled: isEdit }
  );

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (page) reset(page);
  }, [page, reset]);

  const { mutate: save, isPending } = useApiMutation(
    (data) =>
      isEdit ? pageApi.updatePage(slug, data) : pageApi.createPage(data),
    {
      invalidateKeys: ["pages"],
      successMsg: isEdit ? "Page mise à jour" : "Page créée",
      onSuccess: () => navigate("/admin/pages"),
    }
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
          onClick={() => navigate("/admin/pages")}
          className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-2xl font-bold text-white">
          {isEdit ? "Modifier la page" : "Nouvelle page"}
        </h1>
      </div>

      <form onSubmit={handleSubmit(save)} className="card space-y-5">
        <div>
          <label className="label">Titre *</label>
          <input
            {...register("titre", { required: "Titre requis" })}
            className="input"
            placeholder="Titre de la page"
          />
          {errors.titre && (
            <p className="text-red-500 text-xs mt-1">{errors.titre.message}</p>
          )}
        </div>

        <Controller
          name="contenu"
          control={control}
          rules={{ required: "Contenu requis" }}
          render={({ field }) => (
            <SimpleMarkdownEditor
              label="Contenu *"
              value={field.value}
              onChange={field.onChange}
              rows={15}
            />
          )}
        />

        <div>
          <label className="label">Meta description</label>
          <textarea
            {...register("meta_description")}
            rows={2}
            className="input resize-none"
            placeholder="Description pour le SEO..."
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register("is_published")} defaultChecked />
          <span className="text-sm text-[#DCE0E5]">Publiée</span>
        </label>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/pages")}
            className="btn-secondary text-sm"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="btn-primary text-sm flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faSave} />
            {isPending ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PageEdit;
