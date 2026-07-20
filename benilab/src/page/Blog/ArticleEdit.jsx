import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import SimpleMarkdownEditor from "../../components/Common/SimpleMarkdownEditor";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { blogApi } from "../../services/endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import LoadingSpinner from "../../components/Common/LoadingSpinner";
import toast from "react-hot-toast";

const ArticleEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: categories } = useApiQuery("categories", () =>
    blogApi.getCategories(),
  );
  const { data: tags } = useApiQuery("tags", () => blogApi.getTags());
  // Récupération article admin (avec tous les champs)
  const { data: article, isLoading } = useApiQuery(
    ["admin-article", id],
    () => blogApi.getAdminArticle(id),
    { enabled: isEdit },
  );

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (article) {
      reset({
        ...article,
        category: article.category?.id || "",
        tags: article.tags?.map((t) => t.id) || [],
      });
    }
  }, [article, reset]);

  const { mutate: save, isPending } = useApiMutation(
    (data) => {
      // 1. UTILISER L'OBJET NATIV FormData (Indispensable pour les fichiers)
      const formData = new FormData();

      Object.keys(data).forEach((key) => {
        // GESTION DE L'IMAGE
        if (key === "featured_image") {
          if (data[key] instanceof FileList && data[key].length > 0) {
            formData.append(key, data[key][0]); // On ajoute le fichier binaire
          }
        }

        // GESTION DES TAGS (L'erreur "Attendait une liste")
        else if (key === "tags" && Array.isArray(data[key])) {
          data[key].forEach((tagId) => {
            // On ajoute chaque ID un par un avec la même clé
            // Note: Si votre backend est en Laravel, utilisez "tags[]"
            formData.append("tags", tagId);
          });
        }

        // GESTION DES AUTRES CHAMPS (Titre, Contenu, Booléens)
        else if (data[key] !== null && data[key] !== undefined) {
          // Pour les checkbox (is_published), on envoie 1 ou 0 (mieux compris par les API)
          const value = typeof data[key] === 'boolean' ? (data[key] ? '1' : '0') : data[key];
          formData.append(key, value);
        }
      });

      return isEdit
        ? blogApi.updateArticle(id, formData)
        : blogApi.createArticle(formData);
    },
    {
      invalidateKeys: ["admin-articles", "articles"],
      successMsg: isEdit ? "Article mis à jour" : "Article créé",
      onSuccess: () => navigate("/admin/blog/articles"),
    }
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner text="Chargement..." />
      </div>
    );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/blog/articles")}
          className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isEdit ? "Modifier l'article" : "Nouvel article"}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(save)} className="card space-y-5">
        <div>
          <label className="label">Titre *</label>
          <input
            {...register("title", { required: "Titre requis" })}
            className="input"
            placeholder="Titre de l'article"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="label">Extrait *</label>
          <textarea
            {...register("excerpt", { required: "Extrait requis" })}
            rows={3}
            className="input resize-none"
            placeholder="Résumé court de l'article"
          />
        </div>

        <Controller
          name="content"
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

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Catégorie *</label>
            <select
              {...register("category", { required: true })}
              className="input"
            >
              <option value="">Sélectionner...</option>
              {categories?.results?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Tags</label>
            <select
              multiple
              {...register("tags")}
              className="input h-10 py-1"
            >
              {tags?.results?.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <p className="text-[10px] text-[#7B899D] mt-1">Maintenir Ctrl pour en sélectionner plusieurs</p>
          </div>
        </div>

        <div>
          <label className="label">Image à la une</label>
          <input
            type="file"
            accept="image/*"
            {...register("featured_image")}
            className="input file:mr-4 file:py-1 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white hover:file:opacity-80"
          />
          {isEdit && article?.featured_image && (
            <div className="mt-2">
              <p className="text-[10px] text-[#7B899D] mb-1">Image actuelle :</p>
              <img src={article.featured_image} alt="" className="w-20 h-20 rounded-lg object-cover border border-[#202C3C]" />
            </div>
          )}
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("is_published")}
              className="rounded"
            />
            <span className="text-sm text-[#DCE0E5]">Publié</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("is_featured")}
              className="rounded"
            />
            <span className="text-sm text-[#DCE0E5]">À la une</span>
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/admin/blog/articles")}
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

export default ArticleEdit;
