import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faEdit, faTrash, faGripLines } from '@fortawesome/free-solid-svg-icons'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { serviceApi } from '../../services/endpoints'
import ConfirmDialog from '../../components/Common/ConfirmDialog'

const ServicesList = () => {
  const navigate = useNavigate()
  const [deleteId, setDeleteId] = useState(null)

  const { data: services, isLoading } = useApiQuery('admin-services', () => serviceApi.getAdminServices())
  const { mutate: del, isPending } = useApiMutation(
    (id) => serviceApi.deleteService(id),
    { invalidateKeys: ['admin-services'], successMsg: 'Service supprimé' }
  )

  const servicesList = services?.results || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Services</h1>
          <p className="text-sm text-[#7B899D] mt-1">{servicesList.length} service(s)</p>
        </div>
        <button onClick={() => navigate('/admin/services/new')} className="btn-primary flex items-center gap-2 text-sm">
          <FontAwesomeIcon icon={faPlus} /> Nouveau service
        </button>
      </div>

      <div className="card">
        {isLoading ? (
          <p className="text-center text-[#7B899D] py-8 text-sm">Chargement...</p>
        ) : (
          <div className="space-y-3">
            {servicesList.map((svc) => (
              <div key={svc.id} className="flex items-center gap-4 p-4 rounded-xl bg-[#0B1119] hover:bg-[#202C3C]/30 transition-colors">
                <FontAwesomeIcon icon={faGripLines} className="text-[#7B899D] h-4 w-4 cursor-grab" />
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${svc.couleur || 'primary'}/10 flex-shrink-0`}>
                  <span className="text-lg">{svc.icone}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{svc.titre}</p>
                  <p className="text-xs text-[#7B899D] truncate">{svc.description_courte}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7B899D]">
                  {svc.tarif_min && svc.tarif_max && (
                    <span className="text-xs bg-[#202C3C] px-2 py-1 rounded">{svc.tarif_min.toLocaleString()} – {svc.tarif_max.toLocaleString()} FCFA</span>
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${svc.is_active ? 'bg-green-400/10 text-green-400' : 'bg-[#202C3C] text-[#7B899D]'}`}>
                    {svc.is_active ? 'Actif' : 'Inactif'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => navigate(`/admin/services/${svc.id}/edit`)} className="p-1.5 rounded text-[#7B899D] hover:text-primary hover:bg-[#202C3C]">
                    <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => setDeleteId(svc.id)} className="p-1.5 rounded text-[#7B899D] hover:text-red-400 hover:bg-red-500/10">
                    <FontAwesomeIcon icon={faTrash} className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {!services?.results?.length && <p className="text-center text-[#7B899D] text-sm py-8">Aucun service</p>}
          </div>
        )}
      </div>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer le service" message="Action irréversible." isLoading={isPending} />
    </div>
  )
}

export default ServicesList