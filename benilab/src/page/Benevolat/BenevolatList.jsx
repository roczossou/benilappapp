import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { benevolatApi } from '../../services/endpoints'
import { STATUT_BENEVOLAT, STATUS_COLORS } from '../../utils/constants'
import DataTable from '../../components/Common/DataTable'
import Modal from '../../components/Common/Modal'
import ConfirmDialog from '../../components/Common/ConfirmDialog'

const BenevolatList = () => {
  const [viewItem, setViewItem] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const { data, isLoading } = useApiQuery('benevolat', () => benevolatApi.getCandidatures())
  const { mutate: updateStatus } = useApiMutation(({ id, status }) => benevolatApi.updateCandidature(id, { status }), { invalidateKeys: ['benevolat'], successMsg: 'Statut mis à jour' })
  const { mutate: del, isPending } = useApiMutation((id) => benevolatApi.deleteCandidature(id), { invalidateKeys: ['benevolat'], successMsg: 'Candidature supprimée' })
  const { mutate: markRead } = useApiMutation((id) => benevolatApi.updateCandidature(id, { is_read: true }), { invalidateKeys: ['benevolat'] })

  const candidatures = data?.results || data || []

  const openView = (row) => {
    setViewItem(row)
    if (!row.is_read) markRead(row.id)
  }

  const columns = [
    {
      key: 'prenom', label: 'Candidat',
      render: (val, row) => (
        <span className={`font-medium ${row.is_read ? 'text-[#DCE0E5]' : 'text-white'}`}>
          {!row.is_read && <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2 align-middle" />}
          {row.prenom} {row.nom}
        </span>
      )
    },
    { key: 'email', label: 'Email' },
    { key: 'telephone', label: 'Téléphone', render: (val) => val || '—' },
    { key: 'ville', label: 'Ville', render: (val) => val || '—' },
    {
      key: 'status', label: 'Statut',
      render: (val, row) => (
        <select value={val} onChange={(e) => updateStatus({ id: row.id, status: e.target.value })}
          className={`text-xs px-2 py-1 rounded-full font-medium bg-transparent border-0 cursor-pointer ${STATUS_COLORS[val] || ''}`}>
          {Object.entries(STATUT_BENEVOLAT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      )
    },
    { key: 'created_at', label: 'Date', render: (val) => val ? format(new Date(val), 'dd MMM yyyy', { locale: fr }) : '—' },
    {
      key: 'id', label: 'Actions', searchable: false,
      render: (val, row) => (
        <div className="flex gap-2">
          <button onClick={() => openView(row)} className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]">
            <FontAwesomeIcon icon={faEye} className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setDeleteId(val)} className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10">
            <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
          </button>
        </div>
      )
    },
  ]

  const list = (arr) => (arr && arr.length ? arr.join(', ') : '—')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Candidatures bénévoles</h1>
        <p className="text-sm text-[#7B899D] mt-1">{candidatures.filter(c => c.status === 'pending').length} en attente</p>
      </div>

      <DataTable columns={columns} data={candidatures} isLoading={isLoading} searchPlaceholder="Rechercher un candidat..." emptyMessage="Aucune candidature" />

      <Modal isOpen={!!viewItem} onClose={() => setViewItem(null)} title="Candidature bénévole" size="lg">
        {viewItem && (
          <div className="space-y-6 text-sm">
            {/* Informations personnelles */}
            <div>
              <h3 className="text-white font-semibold mb-3">👤 Informations personnelles</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[#7B899D] mb-1">Nom complet</p><p className="text-white font-medium">{viewItem.prenom} {viewItem.nom}</p></div>
                <div><p className="text-[#7B899D] mb-1">Email</p><p className="text-white break-all">{viewItem.email}</p></div>
                <div><p className="text-[#7B899D] mb-1">Téléphone</p><p className="text-white">{viewItem.telephone || '—'}</p></div>
                <div><p className="text-[#7B899D] mb-1">Date de naissance</p><p className="text-white">{viewItem.date_naissance || '—'}</p></div>
                <div><p className="text-[#7B899D] mb-1">Ville</p><p className="text-white">{viewItem.ville || '—'}</p></div>
                <div><p className="text-[#7B899D] mb-1">Code postal</p><p className="text-white">{viewItem.code_postal || '—'}</p></div>
                <div className="col-span-2"><p className="text-[#7B899D] mb-1">Adresse</p><p className="text-white">{viewItem.adresse || '—'}</p></div>
              </div>
            </div>

            {/* Disponibilités */}
            <div>
              <h3 className="text-white font-semibold mb-3">📅 Disponibilités</h3>
              <div className="grid grid-cols-1 gap-3">
                <div><p className="text-[#7B899D] mb-1">Jours disponibles</p><p className="text-white">{list(viewItem.jours_disponibles)}</p></div>
                <div><p className="text-[#7B899D] mb-1">Moments de la journée</p><p className="text-white">{list(viewItem.moments_journee)}</p></div>
                <div><p className="text-[#7B899D] mb-1">Heures par semaine</p><p className="text-white">{viewItem.heures_par_semaine || '—'}</p></div>
              </div>
            </div>

            {/* Domaines et compétences */}
            <div>
              <h3 className="text-white font-semibold mb-3">🌱 Domaines et compétences</h3>
              <div className="space-y-3">
                <div><p className="text-[#7B899D] mb-1">Domaines d'intérêt</p><p className="text-white">{list(viewItem.domaines_interet)}</p></div>
                <div><p className="text-[#7B899D] mb-1">Compétences</p><p className="text-white whitespace-pre-wrap">{viewItem.competences || '—'}</p></div>
                <div><p className="text-[#7B899D] mb-1">Langues</p><p className="text-white">{viewItem.langues || '—'}</p></div>
              </div>
            </div>

            {/* Motivation */}
            <div>
              <h3 className="text-white font-semibold mb-3">💬 Expérience et motivation</h3>
              <div className="space-y-3">
                <div><p className="text-[#7B899D] mb-1">A déjà fait du bénévolat</p><p className="text-white">{viewItem.a_deja_benevolee === true ? 'Oui' : viewItem.a_deja_benevolee === false ? 'Non' : '—'}</p></div>
                <div>
                  <p className="text-[#7B899D] mb-1">Motivation</p>
                  <div className="bg-[#0B1119] rounded-xl p-4 text-[#DCE0E5] whitespace-pre-wrap">{viewItem.motivation}</div>
                </div>
                <div><p className="text-[#7B899D] mb-1">Comment il/elle nous a connus</p><p className="text-white">{viewItem.comment_connu || '—'}</p></div>
              </div>
            </div>

            {/* Contact d'urgence */}
            <div>
              <h3 className="text-white font-semibold mb-3">🚨 Contact d'urgence</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[#7B899D] mb-1">Nom</p><p className="text-white">{viewItem.urgence_nom || '—'}</p></div>
                <div><p className="text-[#7B899D] mb-1">Téléphone</p><p className="text-white">{viewItem.urgence_telephone || '—'}</p></div>
              </div>
            </div>

            {/* Notes internes */}
            <div>
              <p className="text-[#7B899D] mb-1">Notes internes</p>
              <NotesEditor item={viewItem} />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer la candidature" message="Action irréversible." isLoading={isPending} />
    </div>
  )
}

const NotesEditor = ({ item }) => {
  const [notes, setNotes] = useState(item.notes || '')
  const { mutate: save, isPending } = useApiMutation((data) => benevolatApi.updateCandidature(item.id, data), { invalidateKeys: ['benevolat'], successMsg: 'Notes enregistrées' })

  return (
    <div className="space-y-2">
      <textarea
        className="input min-h-24"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Notes internes sur ce candidat..."
      />
      <button type="button" onClick={() => save({ notes })} disabled={isPending} className="btn-primary text-sm disabled:opacity-60">
        {isPending ? 'Enregistrement...' : 'Enregistrer les notes'}
      </button>
    </div>
  )
}

export default BenevolatList
