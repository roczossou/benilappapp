import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { contactApi } from '../../services/endpoints'
import DataTable from '../../components/Common/DataTable'
import ConfirmDialog from '../../components/Common/ConfirmDialog'

const NewsletterList = () => {
  const [deleteId, setDeleteId] = useState(null)

  const { data, isLoading } = useApiQuery('newsletter', () => contactApi.getNewsletter())
  const { mutate: del, isPending } = useApiMutation((id) => contactApi.deleteNewsletter(id), { invalidateKeys: ['newsletter'], successMsg: 'Abonné supprimé' })

  const subscribers = data?.results || data || []

  const columns = [
    { key: 'email', label: 'Email', render: (val) => <span className="font-medium text-white flex items-center gap-2"><FontAwesomeIcon icon={faEnvelope} className="text-primary h-3.5 w-3.5" />{val}</span> },
    { key: 'prenom', label: 'Prénom', render: (val) => val || '—' },
    { key: 'is_active', label: 'Statut', render: (val) => <span className={`text-xs px-2 py-1 rounded-full ${val ? 'bg-green-400/10 text-green-400' : 'bg-[#202C3C] text-[#7B899D]'}`}>{val ? 'Actif' : 'Désabonné'}</span> },
    { key: 'created_at', label: 'Inscrit le', render: (val) => val ? format(new Date(val), 'dd MMM yyyy', { locale: fr }) : '—' },
    {
      key: 'id', label: 'Actions', searchable: false,
      render: (val) => (
        <button onClick={() => setDeleteId(val)} className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10">
          <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
        </button>
      )
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Newsletter</h1>
        <p className="text-sm text-[#7B899D] mt-1">{subscribers.filter(s => s.is_active).length} abonné(s) actif(s)</p>
      </div>
      <DataTable columns={columns} data={subscribers} isLoading={isLoading} searchPlaceholder="Rechercher un abonné..." emptyMessage="Aucun abonné" />
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer l'abonné" message="Cet email sera retiré de la liste." isLoading={isPending} />
    </div>
  )
}

export default NewsletterList