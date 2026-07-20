import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { contactApi } from '../../services/endpoints'
import { STATUT_DEVIS, BUDGET_DEVIS, DELAI_DEVIS, STATUS_COLORS } from '../../utils/constants'
import DataTable from '../../components/Common/DataTable'
import Modal from '../../components/Common/Modal'
import ConfirmDialog from '../../components/Common/ConfirmDialog'

const DevisList = () => {
  const [viewItem, setViewItem] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const { data, isLoading } = useApiQuery('devis', () => contactApi.getDevis())
  const { mutate: updateStatus } = useApiMutation(({ id, status }) => contactApi.updateDevisStatus(id, status), { invalidateKeys: ['devis'], successMsg: 'Statut mis à jour' })
  const { mutate: del, isPending } = useApiMutation((id) => contactApi.deleteDevis(id), { invalidateKeys: ['devis'], successMsg: 'Devis supprimé' })

  const devis = data?.results || []

  const columns = [
    { key: 'nom', label: 'Nom', render: (val) => <span className="font-medium text-white">{val}</span> },
    { key: 'email', label: 'Email' },
    { key: 'service', label: 'Service' },
    { key: 'budget', label: 'Budget', render: (val) => <span className="text-xs">{BUDGET_DEVIS[val]}</span> },
    {
      key: 'status', label: 'Statut',
      render: (val, row) => (
        <select value={val} onChange={(e) => updateStatus({ id: row.id, status: e.target.value })}
          className={`text-xs px-2 py-1 rounded-full font-medium bg-transparent border-0 cursor-pointer ${STATUS_COLORS[val] || ''}`}>
          {Object.entries(STATUT_DEVIS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      )
    },
    { key: 'created_at', label: 'Date', render: (val) => val ? format(new Date(val), 'dd MMM yyyy', { locale: fr }) : '—' },
    {
      key: 'id', label: 'Actions', searchable: false,
      render: (val, row) => (
        <div className="flex gap-2">
          <button onClick={() => setViewItem(row)} className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]">
            <FontAwesomeIcon icon={faEye} className="h-3.5 w-3.5" />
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
      <div>
        <h1 className="text-2xl font-bold text-white">Demandes de devis</h1>
        <p className="text-sm text-[#7B899D] mt-1">{devis.filter(d => d.status === 'pending').length} en attente</p>
      </div>

      <DataTable columns={columns} data={devis} isLoading={isLoading} searchPlaceholder="Rechercher..." emptyMessage="Aucun devis" />

      <Modal isOpen={!!viewItem} onClose={() => setViewItem(null)} title="Détail du devis" size="md">
        {viewItem && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-[#7B899D] mb-1">Nom</p><p className="text-white font-medium">{viewItem.nom}</p></div>
              <div><p className="text-[#7B899D] mb-1">Email</p><p className="text-white">{viewItem.email}</p></div>
              {viewItem.telephone && <div><p className="text-[#7B899D] mb-1">Téléphone</p><p className="text-white">{viewItem.telephone}</p></div>}
              {viewItem.entreprise && <div><p className="text-[#7B899D] mb-1">Entreprise</p><p className="text-white">{viewItem.entreprise}</p></div>}
              <div><p className="text-[#7B899D] mb-1">Service</p><p className="text-white">{viewItem.service || '—'}</p></div>
              <div><p className="text-[#7B899D] mb-1">Budget</p><p className="text-white">{BUDGET_DEVIS[viewItem.budget]}</p></div>
              <div><p className="text-[#7B899D] mb-1">Délai</p><p className="text-white">{DELAI_DEVIS[viewItem.delai]}</p></div>
            </div>
            <div>
              <p className="text-[#7B899D] mb-2">Description du projet</p>
              <div className="bg-[#0B1119] rounded-xl p-4 text-[#DCE0E5] whitespace-pre-wrap">{viewItem.description}</div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer le devis" message="Action irréversible." isLoading={isPending} />
    </div>
  )
}

export default DevisList