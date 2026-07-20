import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { userApi } from '../../services/endpoints'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faSave } from '@fortawesome/free-solid-svg-icons'
import LoadingSpinner from '../../components/Common/LoadingSpinner'

const UserEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const { data: user, isLoading } = useApiQuery(['user', id], () => userApi.getUser(id), { enabled: isEdit })
  const { register, handleSubmit, reset } = useForm()

  useEffect(() => { if (user) reset(user) }, [user, reset])

  const { mutate: save, isPending } = useApiMutation(
    (data) => isEdit ? userApi.updateUser(id, data) : userApi.createUser(data),
    { invalidateKeys: ['users'], successMsg: isEdit ? 'Utilisateur mis à jour' : 'Utilisateur créé', onSuccess: () => navigate('/users') }
  )

  if (isLoading) return <div className="flex justify-center py-16"><LoadingSpinner /></div>

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/users')} className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C]">
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-2xl font-bold text-white">{isEdit ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}</h1>
      </div>

      <form onSubmit={handleSubmit(save)} className="card space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Prénom</label>
            <input {...register('first_name')} className="input" />
          </div>
          <div>
            <label className="label">Nom</label>
            <input {...register('last_name')} className="input" />
          </div>
          <div>
            <label className="label">Nom d'utilisateur *</label>
            <input {...register('username', { required: true })} className="input" />
          </div>
          <div>
            <label className="label">Email *</label>
            <input type="email" {...register('email', { required: true })} className="input" />
          </div>
          <div>
            <label className="label">Téléphone</label>
            <input {...register('phone')} className="input" placeholder="+229..." />
          </div>
          <div>
            <label className="label">Rôle</label>
            <select {...register('role')} className="input">
              <option value="client">Client</option>
              <option value="student">Étudiant</option>
              <option value="teacher">Formateur</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>
          {!isEdit && (
            <>
              <div>
                <label className="label">Mot de passe *</label>
                <input type="password" {...register('password')} className="input" />
              </div>
              <div>
                <label className="label">Confirmer le mot de passe</label>
                <input type="password" {...register('password2')} className="input" />
              </div>
            </>
          )}
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('is_active')} defaultChecked />
          <span className="text-sm text-[#DCE0E5]">Compte actif</span>
        </label>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/users')} className="btn-secondary text-sm">Annuler</button>
          <button type="submit" disabled={isPending} className="btn-primary text-sm flex items-center gap-2">
            <FontAwesomeIcon icon={faSave} /> {isPending ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default UserEdit