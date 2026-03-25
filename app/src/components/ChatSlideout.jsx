import { useEffect, useState } from 'react'
import { X, Search, Plus, Maximize2, Minimize2 } from 'lucide-react'
import { cn } from '../lib/utils'

const MOCK_CHATS = [
  { id: 'c0', title: 'New Chat', updated: 'Just now', active: true },
  { id: 'c1', title: 'BIA Deed Search', updated: '5h ago', active: false },
  { id: 'c2', title: 'Grantor lookup - Kimbell', updated: 'Yesterday', active: false },
  { id: 'c3', title: 'Section 6 parcel query', updated: '2d ago', active: false },
  { id: 'c4', title: 'Comanche County conveyances', updated: '4d ago', active: false },
  { id: 'c5', title: 'US-62 corridor deed search', updated: '1w ago', active: false },
  { id: 'c6', title: 'Chain of title — Parcel 15072', updated: '1w ago', active: false },
  { id: 'c7', title: 'Easement boundary dispute', updated: '2w ago', active: false },
  { id: 'c8', title: 'Fort Sill buffer zone query', updated: '2w ago', active: false },
  { id: 'c9', title: 'Warranty deed cross-reference', updated: '3w ago', active: false },
]

const FILTERS = ['All', 'Today', 'This Week', 'Older']

function ChatList({ chats, filter, onSelect, onClose }) {
  const filtered = chats.filter(c => {
    if (filter === 'Today') return ['Just now', '5h ago'].includes(c.updated)
    if (filter === 'This Week') return ['Just now', '5h ago', 'Yesterday', '2d ago', '4d ago'].includes(c.updated)
    if (filter === 'Older') return c.updated.includes('w ago')
    return true
  })
  return (
    <div className="flex-1 overflow-y-auto py-1">
      {filtered.map(chat => (
        <button
          key={chat.id}
          onClick={() => onSelect(chat)}
          className={cn('w-full text-left px-4 py-3 transition-colors', chat.active ? 'bg-[#f0f4f8]' : 'hover:bg-[#f0f4f8]')}
        >
          <div className="text-sm font-medium text-[#00233a]">{chat.title}</div>
          <div className="text-xs text-[#5a6b7b] mt-0.5">{chat.updated}</div>
        </button>
      ))}
      {filtered.length === 0 && (
        <div className="px-4 py-6 text-xs text-[#5a6b7b] text-center">No chats in this range.</div>
      )}
    </div>
  )
}

export default function ChatSlideout({ onClose, onSelect, onNavigate }) {
  const [expanded, setExpanded] = useState(false)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const visibleChats = query
    ? MOCK_CHATS.filter(c => c.title.toLowerCase().includes(query.toLowerCase()))
    : MOCK_CHATS

  const panelWidth = expanded ? 'w-full max-w-2xl' : 'w-96'

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className={cn('h-full bg-[#f8fafc] border-r border-[#e2e8f0] flex flex-col shadow-xl transition-all duration-300', panelWidth)}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0">
          <span className="font-semibold text-sm text-[#00233a]">Chats</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setExpanded(v => !v)}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
              title={expanded ? 'Collapse' : 'Expand'}
            >
              {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 py-3 border-b border-[#e2e8f0] flex-shrink-0">
          <div className="flex items-center gap-2 bg-white border border-[#e2e8f0] rounded-lg px-3 py-2">
            <Search size={13} className="text-[#5a6b7b] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search chats..."
              className="flex-1 bg-transparent text-xs text-[#00233a] placeholder-[#5a6b7b] outline-none"
            />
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

        {/* New Chat */}
        <div className="px-3 py-2 border-b border-[#e2e8f0] flex-shrink-0">
          <button onClick={() => { onNavigate?.(); onClose() }} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#f0f4f8] transition-colors text-[#00233a]">
            <Plus size={15} />
            <span className="text-sm font-medium">New Chat</span>
          </button>
        </div>

        {/* Chat list */}
        <ChatList
          chats={visibleChats}
          filter={expanded ? filter : 'All'}
          onSelect={(chat) => { onSelect?.(chat); onNavigate?.(); onClose() }}
        />
      </div>

      <div className="flex-1 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
    </div>
  )
}
