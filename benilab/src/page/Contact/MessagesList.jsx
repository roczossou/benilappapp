import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faTrash, faEnvelopeOpen, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { contactApi } from '../../services/endpoints'
import { SUJET_CONTACT } from '../../utils/constants'
import DataTable from '../../components/Common/DataTable'
import Modal from '../../components/Common/Modal'
import ConfirmDialog from '../../components/Common/ConfirmDialog'

const MessagesList = () => {
  const [viewMsg, setViewMsg] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const { data, isLoading } = useApiQuery('messages', () => contactApi.getMessages())
  const { mutate: markRead } = useApiMutation((id) => contactApi.markAsRead(id), { invalidateKeys: ['messages'] })
  const { mutate: del, isPending } = useApiMutation((id) => contactApi.deleteMessage(id), { invalidateKeys: ['messages'], successMsg: 'Message supprimé' })

  const messages = data?.results || []

  const columns = [
    {
      key: 'is_read', label: '', className: 'w-8',
      render: (val) => <FontAwesomeIcon icon={val ? faEnvelopeOpen : faEnvelope} className={val ? 'text-[#7B899D]' : 'text-primary'} />
    },
    { key: 'nom', label: 'Nom', render: (val, row) => <span className={`font-medium ${!row.is_read ? 'text-white' : 'text-[#DCE0E5]'}`}>{val}</span> },
    { key: 'email', label: 'Email' },
    { key: 'sujet', label: 'Sujet', render: (val) => SUJET_CONTACT[val] || val },
    { key: 'message', label: 'Aperçu', render: (val) => <span className="text-[#7B899D] truncate max-w-xs block">{val?.substring(0, 60)}…</span> },
    {
      key: 'created_at', label: 'Date',
      render: (val) => val ? format(new Date(val), 'dd MMM yyyy HH:mm', { locale: fr }) : '—'
    },
    {
      key: 'id', label: 'Actions', searchable: false,
      render: (val, row) => (
        <div className="flex gap-2">
          <button onClick={() => { setViewMsg(row); if (!row.is_read) markRead(val) }} className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]">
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
        <h1 className="text-2xl font-bold text-white">Messages</h1>
        <p className="text-sm text-[#7B899D] mt-1">{messages.filter(m => !m.is_read).length} non lu(s)</p>
      </div>

      <DataTable columns={columns} data={messages} isLoading={isLoading} searchPlaceholder="Rechercher..." emptyMessage="Aucun message" />

      <Modal isOpen={!!viewMsg} onClose={() => setViewMsg(null)} title="Détail du message" size="md">
        {viewMsg && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-[#7B899D] mb-1">De</p><p className="text-white font-medium">{viewMsg.nom}</p></div>
              <div><p className="text-[#7B899D] mb-1">Email</p><p className="text-white">{viewMsg.email}</p></div>
              {viewMsg.telephone && <div><p className="text-[#7B899D] mb-1">Téléphone</p><p className="text-white">{viewMsg.telephone}</p></div>}
              <div><p className="text-[#7B899D] mb-1">Sujet</p><p className="text-white">{SUJET_CONTACT[viewMsg.sujet]}</p></div>
            </div>
            <div>
              <p className="text-[#7B899D] text-sm mb-2">Message</p>
              <div className="bg-[#0B1119] rounded-xl p-4 text-sm text-[#DCE0E5] whitespace-pre-wrap">{viewMsg.message}</div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer le message" message="Action irréversible." isLoading={isPending} />
    </div>
  )
}

export default MessagesList