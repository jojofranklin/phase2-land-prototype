import { useEffect, useState } from 'react'
import { X, Plus, Maximize2, Minimize2 } from 'lucide-react'
import { cn } from '../lib/utils'

const IMPORT_HISTORY = [
  {
    id: 'h0',
    label: 'Comanche County Batch 4',
    sub: 'Processing · Just now',
    status: 'processing',
  },
  {
    id: 'h1',
    label: 'Comanche County Batch 3',
    sub: 'Complete · 2h ago · 124 parcels',
    status: 'complete',
  },
  {
    id: 'h2',
    label: 'US-62 Corridor Deeds',
    sub: 'Complete · 1d ago · 89 parcels',
    status: 'complete',
  },
  {
    id: 'h3',
    label: 'Fort Sill Adjacent',
    sub: 'Failed · 3d ago',
    status: 'failed',
  },
  {
    id: 'h4',
    label: 'Cache Road PDFs',
    sub: 'Complete · 1w ago · 42 parcels',
    status: 'complete',
  },
  {
    id: 'h5',
    label: 'Kiowa County Easements',
    sub: 'Complete · 2w ago · 31 parcels',
    status: 'complete',
  },
]

const FILTERS = ['All', 'Processing', 'Complete', 'Failed']

function StatusDot({ status }) {
  const colors = {
    processing: 'bg-[#16a3d6]',
    complete: 'bg-green-500',
    failed: 'bg-red-500',
  }
  return (
    <span
      className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0 mt-[3px]', colors[status] || 'bg-[#5a6b7b]')}
      style={status === 'processing' ? { animation: 'processingPulse 1s ease-in-out infinite' } : {}}
    />
  )
}

export default function ImportHistorySlideout({ onClose, onNewImport, onSelect }) {
  const [expanded, setExpanded] = useState(false)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const filtered = IMPORT_HISTORY.filter(item => {
    if (filter === 'Processing') return item.status === 'processing'
    if (filter === 'Complete') return item.status === 'complete'
    if (filter === 'Failed') return item.status === 'failed'
    return true
  })

  const panelWidth = expanded ? 'w-full max-w-2xl' : 'w-96'

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Panel */}
      <div className={cn('h-full bg-[#f8fafc] border-r border-[#e2e8f0] flex flex-col shadow-xl transition-all duration-300', panelWidth)}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0">
          <span className="font-semibold text-sm text-[#00233a]">Imports</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setExpanded(v => !v)}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
              title={expanded ? 'Collapse' : 'Expand'}
            >
              {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Filter chips — only in expanded mode */}
        {expanded && (
          <div className="flex items-center gap-1.5 px-3 py-2.5 border-b border-[#e2e8f0] flex-shrink-0">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-semibold transition-colors',
                  filter === f
                    ? 'bg-[#00233a] text-white'
                    : 'bg-[#f0f4f8] text-[#5a6b7b] hover:bg-[#e2e8f0]'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* New Import */}
        <div className="px-3 py-2 border-b border-[#e2e8f0] flex-shrink-0">
          <button
            onClick={onNewImport}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#f0f4f8] transition-colors text-[#00233a]"
          >
            <Plus size={15} />
            <span className="text-sm font-medium">New Import</span>
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto py-1">
          {filtered.map(item => (
            <button
              key={item.id}
              onClick={() => { onSelect?.(item); onClose() }}
              className="w-full text-left px-4 py-3 hover:bg-[#f0f4f8] transition-colors flex items-start gap-2.5"
            >
              <StatusDot status={item.status} />
              <div className="min-w-0">
                <div className="text-sm font-medium text-[#00233a] truncate">{item.label}</div>
                <div className="text-xs text-[#5a6b7b] mt-0.5 truncate">{item.sub}</div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-xs text-[#5a6b7b] text-center">No imports in this range.</div>
          )}
        </div>
      </div>

      {/* Backdrop */}
      <div className="flex-1 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
    </div>
  )
}
