import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTriangleExclamation, faXmark } from '@fortawesome/free-solid-svg-icons'

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Supprimer', isLoading }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#121A26] border border-[#243042] rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#7B899D] hover:text-white">
          <FontAwesomeIcon icon={faXmark} />
        </button>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-red-400 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-[#7B899D] mt-1">{message}</p>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button onClick={onClose} className="btn-secondary text-sm">Annuler</button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="btn-danger text-sm disabled:opacity-50"
          >
            {isLoading ? 'Suppression...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog