import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { serviceApi } from '../../services/endpoints'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faSave, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons'
import LoadingSpinner from '../../components/Common/LoadingSpinner'

const ServiceEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const { data: service, isLoading } = useApiQuery(['service', id], () => serviceApi.getAdminService(id), { enabled: isEdit })
  const { register, handleSubmit, reset, control } = useForm({ defaultValues: { caracteristiques: [], technologies: [] } })
  const { fields: caracFields, append: addCarac, remove: removeCarac } = useFieldArray({ control, name: 'caracteristiques' })
  const { fields: techFields, append: addTech, remove: removeTech } = useFieldArray({ control, name: 'technologies' })

  useEffect(() => { if (service) reset(service) }, [service, reset])

  const { mutate: save, isPending } = useApiMutation(
    (data) => isEdit ? serviceApi.updateService(id, data) : serviceApi.createService(data),
    { invalidateKeys: ['admin-services'], successMsg: isEdit ? 'Mise à jour' : 'Service créé', onSuccess: () => navigate('/admin/services') }
  )

  if (isLoading) return <div className="flex justify-center py-16"><LoadingSpinner /></div>

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/services')} className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]">
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-2xl font-bold text-white">{isEdit ? 'Modifier le service' : 'Nouveau service'}</h1>
      </div>

      <form onSubmit={handleSubmit(save)} className="space-y-5">
        <div className="card space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="label">Titre *</label>
              <input {...register('titre', { required: true })} className="input" />
            </div>
            <div>
              <label className="label">Icône (emoji/nom)</label>
              <input {...register('icone')} className="input" placeholder="🚀 ou nom-icone" />
            </div>
            <div>
              <label className="label">Couleur</label>
              <input {...register('couleur')} className="input" placeholder="primary, secondary..." />
            </div>
            <div>
              <label className="label">Tarif min (FCFA)</label>
              <input type="number" {...register('tarif_min')} className="input" />
            </div>
            <div>
              <label className="label">Tarif max (FCFA)</label>
              <input type="number" {...register('tarif_max')} className="input" />
            </div>
          </div>
          <div>
            <label className="label">Description courte *</label>
            <textarea {...register('description_courte', { required: true })} rows={3} className="input resize-none" />
          </div>
          <div>
            <label className="label">Description longue</label>
            <textarea {...register('description_longue')} rows={6} className="input resize-none" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" {...register('is_active')} defaultChecked />
            <span className="text-sm text-[#DCE0E5]">Service actif</span>
          </label>
        </div>

        {/* Caractéristiques */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-white">Caractéristiques</h3>
            <button type="button" onClick={() => addCarac({ texte: '' })} className="btn-secondary text-xs flex items-center gap-1">
              <FontAwesomeIcon icon={faPlus} /> Ajouter
            </button>
          </div>
          {caracFields.map((field, i) => (
            <div key={field.id} className="flex gap-2">
              <input {...register(`caracteristiques.${i}.texte`)} className="input flex-1" placeholder="Caractéristique..." />
              <button type="button" onClick={() => removeCarac(i)} className="p-2 text-[#7B899D] hover:text-red-400">
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-white">Technologies</h3>
            <button type="button" onClick={() => addTech({ nom: '' })} className="btn-secondary text-xs flex items-center gap-1">
              <FontAwesomeIcon icon={faPlus} /> Ajouter
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {techFields.map((field, i) => (
              <div key={field.id} className="flex gap-1 items-center">
                <input {...register(`technologies.${i}.nom`)} className="input w-32 text-sm" placeholder="React, Django..." />
                <button type="button" onClick={() => removeTech(i)} className="text-[#7B899D] hover:text-red-400 p-1">
                  <FontAwesomeIcon icon={faTrash} className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/admin/services')} className="btn-secondary text-sm">Annuler</button>
          <button type="submit" disabled={isPending} className="btn-primary text-sm flex items-center gap-2">
            <FontAwesomeIcon icon={faSave} /> {isPending ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ServiceEdit