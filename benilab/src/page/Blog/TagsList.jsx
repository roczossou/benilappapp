import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faEdit, faTrash, faTag } from '@fortawesome/free-solid-svg-icons'
import { useApiQuery, useApiMutation } from '../../hooks/useApi'
import { blogApi } from '../../services/endpoints'
import ConfirmDialog from '../../components/Common/ConfirmDialog'
import Modal from '../../components/Common/Modal'

const TagsList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const { data: tags, isLoading } = useApiQuery('tags', () => blogApi.getTags())
  const { register, handleSubmit, reset, setValue } = useForm()

  const { mutate: save } = useApiMutation(
    (data) => editItem ? blogApi.updateTag(editItem.id, data) : blogApi.createTag(data),
    { invalidateKeys: ['tags'], successMsg: 'Tag enregistré', onSuccess: () => { setIsModalOpen(false); reset() } }
  )
  const { mutate: del, isPending: isDeleting } = useApiMutation(
    (id) => blogApi.deleteTag(id),
    { invalidateKeys: ['tags'], successMsg: 'Tag supprimé' }
  )

  const openEdit = (item) => { setEditItem(item); setValue('name', item.name); setIsModalOpen(true) }
  const openNew = () => { setEditItem(null); reset(); setIsModalOpen(true) }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Tags</h1>
        <button onClick={openNew} className="btn-primary flex items-center gap-2 text-sm">
          <FontAwesomeIcon icon={faPlus} /> Nouveau tag
        </button>
      </div>

      <div className="card">
        {isLoading ? (
          <p className="text-[#7B899D] text-center py-8 text-sm">Chargement...</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {tags?.results?.map((tag) => (
              <div key={tag.id} className="flex items-center gap-2 px-3 py-1.5 bg-[#202C3C] rounded-full">
                <FontAwesomeIcon icon={faTag} className="h-3 w-3 text-primary" />
                <span className="text-sm text-white">{tag.name}</span>
                <button onClick={() => openEdit(tag)} className="text-[#7B899D] hover:text-primary ml-1">
                  <FontAwesomeIcon icon={faEdit} className="h-3 w-3" />
                </button>
                <button onClick={() => setDeleteId(tag.id)} className="text-[#7B899D] hover:text-red-400">
                  <FontAwesomeIcon icon={faTrash} className="h-3 w-3" />
                </button>
              </div>
            ))}
            {!tags?.results?.length && <p className="text-[#7B899D] text-sm">Aucun tag</p>}
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editItem ? 'Modifier le tag' : 'Nouveau tag'} size="sm">
        <form onSubmit={handleSubmit(save)} className="space-y-4">
          <div>
            <label className="label">Nom *</label>
            <input {...register('name', { required: true })} className="input" placeholder="Nom du tag" />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary text-sm flex-1">Annuler</button>
            <button type="submit" className="btn-primary text-sm flex-1">Enregistrer</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { del(deleteId); setDeleteId(null) }} title="Supprimer le tag" message="Action irréversible." isLoading={isDeleting} />
    </div>
  )
}

export default TagsList