import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { projetApi } from '../../services/endpoints'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faSave } from '@fortawesome/free-solid-svg-icons'
import LoadingSpinner from '../../components/Common/LoadingSpinner'

const ProjetEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const { data: projet, isLoading } = useApiQuery(['projet', id], () => projetApi.getAdminProjet(id), { enabled: isEdit })
  const { register, handleSubmit, reset } = useForm()

  useEffect(() => { if (projet) reset(projet) }, [projet, reset])

  const { mutate: save, isPending } = useApiMutation(
    (data) => isEdit ? projetApi.updateProjet(id, data) : projetApi.createProjet(data),
    { invalidateKeys: ['projets'], successMsg: isEdit ? 'Mise à jour' : 'Projet créé', onSuccess: () => navigate('/admin/projets') }
  )

  if (isLoading) return <div className="flex justify-center py-16"><LoadingSpinner /></div>

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/projets')} className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]">
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-2xl font-bold text-white">{isEdit ? 'Modifier le projet' : 'Nouveau projet'}</h1>
      </div>

      <form onSubmit={handleSubmit(save)} className="card space-y-5">
        <div>
          <label className="label">Titre *</label>
          <input {...register('titre', { required: true })} className="input" />
        </div>
        <div>
          <label className="label">Description *</label>
          <textarea {...register('description', { required: true })} rows={5} className="input resize-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Catégorie</label>
            <input {...register('categorie')} className="input" placeholder="ex: Web, Mobile..." />
          </div>
          <div>
            <label className="label">Sous-catégorie</label>
            <input {...register('sous_categorie')} className="input" />
          </div>
          <div>
            <label className="label">Secteur</label>
            <input {...register('secteur')} className="input" placeholder="ex: Fintech, Agri..." />
          </div>
          <div>
            <label className="label">Statut</label>
            <select {...register('statut')} className="input">
              <option value="en_cours">En cours</option>
              <option value="developpe">Développé</option>
              <option value="incube">Incubé</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="label">URL du projet</label>
            <input type="url" {...register('url')} className="input" placeholder="https://..." />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/admin/projets')} className="btn-secondary text-sm">Annuler</button>
          <button type="submit" disabled={isPending} className="btn-primary text-sm flex items-center gap-2">
            <FontAwesomeIcon icon={faSave} /> {isPending ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProjetEdit