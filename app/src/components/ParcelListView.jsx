import { useState } from 'react'
import { Pin } from 'lucide-react'
import { explorerRows } from '../data/mockData'
import PropertyTable from './PropertyTable'

export default function ParcelListView({ onRowClick }) {
  const [rows, setRows] = useState(explorerRows)
  const [selectedId, setSelectedId] = useState(null)

  const pinned = rows.filter(r => r.pinned)
  const unpinned = rows.filter(r => !r.pinned)

  const handleTogglePin = (id) => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, pinned: !r.pinned } : r))
  }

  const handleRowClick = (row) => {
    setSelectedId(row.id)
    onRowClick?.(row)
  }

  return (
    <div className="flex-1 overflow-auto bg-white">
      <table className="w-full text-sm border-collapse">
        <thead className="sticky top-0 z-10 bg-white border-b border-[#e2e8f0]">
          <tr>
            {['Job ID', 'Parcel #', 'Grantor → Grantee', 'Deed Type', 'Acreage', 'Recorded', 'Book/Page', 'County / Sec / Twp / Rng', ''].map(col => (
              <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pinned.length > 0 && (
            <>
              <tr>
                <td colSpan={9} className="px-4 py-2 bg-[#fafbfc] border-b border-[#e2e8f0]">
                  <div className="flex items-center gap-1.5">
                    <Pin size={11} className="text-[#f5543a] fill-[#f5543a]" />
                    <span className="text-[10px] font-bold text-[#5a6b7b] uppercase tracking-widest">Pinned</span>
                  </div>
                </td>
              </tr>
              {pinned.map(row => (
                <ListRow key={row.id} row={row} selected={selectedId === row.id} onClick={() => handleRowClick(row)} onTogglePin={() => handleTogglePin(row.id)} />
              ))}
              <tr><td colSpan={9} className="h-1 bg-[#fafbfc]" /></tr>
            </>
          )}
          <tr>
            <td colSpan={9} className="px-4 py-2 bg-[#fafbfc] border-b border-[#e2e8f0]">
              <span className="text-[10px] font-bold text-[#5a6b7b] uppercase tracking-widest">All Parcels</span>
            </td>
          </tr>
          {unpinned.map(row => (
            <ListRow key={row.id} row={row} selected={selectedId === row.id} onClick={() => handleRowClick(row)} onTogglePin={() => handleTogglePin(row.id)} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

const DEED_COLORS = {
  'Right of Way':  'bg-[#fff0ee] text-[#f5543a]',
  'Easement':      'bg-orange-50 text-orange-600',
  'Conveyance':    'bg-blue-50 text-blue-700',
  'BIA':           'bg-purple-50 text-purple-700',
  'Warranty Deed': 'bg-green-50 text-green-700',
}

import { cn } from '../lib/utils'

function ListRow({ row, selected, onClick, onTogglePin }) {
  return (
    <tr
      onClick={onClick}
      className={cn('border-b border-[#e2e8f0] cursor-pointer transition-colors', selected ? 'bg-[#f5543a]/5' : 'hover:bg-[#f8fafc]')}
    >
      <td className="px-4 py-3 text-sm font-semibold text-[#00233a] whitespace-nowrap">{row.jobId}</td>
      <td className="px-4 py-3 text-sm text-[#5a6b7b] whitespace-nowrap font-mono">{row.parcelNumber}</td>
      <td className="px-4 py-3 text-sm text-[#5a6b7b] max-w-[220px]">
        <span className="block truncate">{row.grantorGrantee}</span>
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', DEED_COLORS[row.deedType] || 'bg-[#f0f4f8] text-[#5a6b7b]')}>
          {row.deedType === 'Warranty Deed' ? 'Warr. Deed' : row.deedType}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-[#00233a] whitespace-nowrap">{row.acreage} ac</td>
      <td className="px-4 py-3 text-sm text-[#5a6b7b] whitespace-nowrap">{row.recordedDate}</td>
      <td className="px-4 py-3 text-sm text-[#00233a] whitespace-nowrap font-medium">{row.book}/{row.page}</td>
      <td className="px-4 py-3 text-xs text-[#5a6b7b] whitespace-nowrap">
        {row.county} / Sec {row.sec} / {row.township} / {row.range}
      </td>
      <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
        <button
          onClick={onTogglePin}
          className={cn('p-1 rounded transition-colors', row.pinned ? 'text-[#f5543a]' : 'text-[#e2e8f0] hover:text-[#5a6b7b]')}
        >
          <Pin size={14} className={row.pinned ? 'fill-[#f5543a]' : ''} />
        </button>
      </td>
    </tr>
  )
}
