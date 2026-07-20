import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faEdit, faTrash, faUserCircle } from '@fortawesome/free-solid-svg-icons'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { userApi } from '../../services/endpoints'
import { ROLES } from '../../utils/constants'
import DataTable from '../../components/Common/DataTable'
import ConfirmDialog from '../../components/Common/ConfirmDialog'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

const UsersList = () => {
  const navigate = useNavigate()
  const [deleteId, setDeleteId] = useState(null)

  const { data, isLoading } = useApiQuery('users', () => userApi.getUsers())
  const { mutate: del, isPending } = useApiMutation((id) => userApi.deleteUser(id), { invalidateKeys: ['users'], successMsg: 'Utilisateur supprimé' })

  const users = data?.results || data || []

  const columns = [
    {
      key: 'avatar', label: '', className: 'w-14',
      render: (val) => val
        ? <img src={val} alt="" className="w-9 h-9 rounded-full object-cover" />
        : <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center"><FontAwesomeIcon icon={faUserCircle} className="text-primary" /></div>
    },
    {
      key: 'username', label: 'Utilisateur',
      render: (val, row) => (
        <div>
          <p className="font-medium text-white">{row.first_name ? `${row.first_name} ${row.last_name}` : val}</p>
          <p className="text-xs text-[#7B899D]">{row.email}</p>
        </div>
      )
    },
    { key: 'role', label: 'Rôle', render: (val) => <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{ROLES[val] || val}</span> },
    { key: 'phone', label: 'Téléphone', render: (val) => val || '—' },
    {
      key: 'is_active', label: 'Statut',
      render: (val) => <span className={`text-xs px-2 py-1 rounded-full ${val ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>{val ? 'Actif' : 'Inactif'}</span>
    },
    { key: 'created_at', label: 'Créé le', render: (val) => val ? format(new Date(val), 'dd MMM yyyy', { locale: fr }) : '—' },
    {
      key: 'id', label: 'Actions', searchable: false,
      render: (val) => (
        <div className="flex gap-2">
          <button onClick={() => navigate(`/users/${val}/edit`)} className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]">
            <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setDeleteId(val)} className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10">
            <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
          </button>
        </div>
      )
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Utilisateurs</h1>
          <p className="text-sm text-[#7B899D] mt-1">{users.length} utilisateur(s)</p>
        </div>
        <button onClick={() => navigate('/users/new')} className="btn-primary flex items-center gap-2 text-sm">
          <FontAwesomeIcon icon={faPlus} /> Nouvel utilisateur
        </button>
      </div>
      <DataTable columns={columns} data={users} isLoading={isLoading} searchPlaceholder="Rechercher un utilisateur..." emptyMessage="Aucun utilisateur" />
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer l'utilisateur" message="Action irréversible." isLoading={isPending} />
    </div>
  )
}

export default UsersList