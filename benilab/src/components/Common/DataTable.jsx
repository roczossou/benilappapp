import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faSearch, faChevronLeft, faChevronRight,
} from '@fortawesome/free-solid-svg-icons'
import LoadingSpinner from './LoadingSpinner'

const DataTable = ({
  columns, data = [], isLoading, searchable = true,
  searchPlaceholder = 'Rechercher...', actions,
  emptyMessage = 'Aucune donnée disponible',
  pageSize = 10,
}) => {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = data.filter((row) =>
    !searchable || !search
      ? true
      : columns.some((col) =>
          col.searchable !== false &&
          String(row[col.key] ?? '').toLowerCase().includes(search.toLowerCase())
        )
  )

  const totalPages = Math.ceil(filtered.length / pageSize)
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="card">
      {(searchable || actions) && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          {searchable && (
            <div className="relative w-full sm:w-72">
              <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7B899D] h-4 w-4" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                placeholder={searchPlaceholder}
                className="input pl-9"
              />
            </div>
          )}
          {actions && <div className="flex gap-2">{actions}</div>}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#243042]">
              {columns.map((col) => (
                <th key={col.key} className={`py-3 px-4 text-left text-xs font-semibold text-[#7B899D] uppercase tracking-wider ${col.className || ''}`}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="py-16 text-center">
                  <LoadingSpinner text="Chargement..." />
                </td>
              </tr>
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-16 text-center text-[#7B899D]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row, i) => (
                <tr key={row.id || i} className="border-b border-[#243042]/50 hover:bg-[#202C3C]/30 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className={`py-3 px-4 text-[#DCE0E5] ${col.className || ''}`}>
                      {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#243042]">
          <p className="text-xs text-[#7B899D]">
            {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C] disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" />
            </button>
            <span className="text-sm text-[#DCE0E5]">{page} / {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg text-[#7B899D] hover:bg-[#202C3C] disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataTable