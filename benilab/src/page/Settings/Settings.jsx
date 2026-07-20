import { useForm } from 'react-hook-form'
import { useAuthStore } from '../../stores/authStore'
import { userApi } from '../../services/endpoints'
import { useApiMutation } from '../../hooks/useApi'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSave, faUser, faLock } from '@fortawesome/free-solid-svg-icons'

const Settings = () => {
  const { user, setUser } = useAuthStore()
  const { register: regProfile, handleSubmit: handleProfile } = useForm({ defaultValues: user || {} })
  const { register: regPass, handleSubmit: handlePass, reset: resetPass } = useForm()

  const { mutate: saveProfile, isPending: savingProfile } = useApiMutation(
    (data) => userApi.updateUser(user?.id, data),
    { successMsg: 'Profil mis à jour', onSuccess: (res) => setUser(res.data) }
  )

  const { mutate: changePass, isPending: changingPass } = useApiMutation(
    (data) => userApi.updateUser(user?.id, data),
    { successMsg: 'Mot de passe mis à jour', onSuccess: () => resetPass() }
  )

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Paramètres</h1>
        <p className="text-sm text-[#7B899D] mt-1">Gérer votre profil et vos préférences</p>
      </div>

      {/* Profil */}
      <div className="card space-y-5">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <FontAwesomeIcon icon={faUser} className="text-primary" />
          Informations personnelles
        </h2>
        <form onSubmit={handleProfile(saveProfile)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Prénom</label>
              <input {...regProfile('first_name')} className="input" />
            </div>
            <div>
              <label className="label">Nom</label>
              <input {...regProfile('last_name')} className="input" />
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" {...regProfile('email')} className="input" />
            </div>
            <div>
              <label className="label">Téléphone</label>
              <input {...regProfile('phone')} className="input" placeholder="+229..." />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={savingProfile} className="btn-primary text-sm flex items-center gap-2">
              <FontAwesomeIcon icon={faSave} /> {savingProfile ? 'Enregistrement...' : 'Sauvegarder'}
            </button>
          </div>
        </form>
      </div>

      {/* Mot de passe */}
      <div className="card space-y-5">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <FontAwesomeIcon icon={faLock} className="text-primary" />
          Changer le mot de passe
        </h2>
        <form onSubmit={handlePass(changePass)} className="space-y-4">
          <div>
            <label className="label">Nouveau mot de passe</label>
            <input type="password" {...regPass('password')} className="input" placeholder="••••••••" />
          </div>
          <div>
            <label className="label">Confirmer le mot de passe</label>
            <input type="password" {...regPass('password2')} className="input" placeholder="••••••••" />
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={changingPass} className="btn-primary text-sm flex items-center gap-2">
              <FontAwesomeIcon icon={faLock} /> {changingPass ? 'Mise à jour...' : 'Changer le mot de passe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Settings