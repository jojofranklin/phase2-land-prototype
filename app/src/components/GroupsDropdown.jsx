import { useState } from 'react'
import { Check, MessageSquare, Plus, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { GROUPS } from '../data/mockData'

function CreateGroupModal({ onClose, onCreate }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) { onCreate(name.trim()); onClose() }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-[340px] p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-[#00233a] text-sm">New Group</h3>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
            <X size={15} />
          </button>
        </div>
        <p className="text-xs text-[#5a6b7b] -mt-2">Name this group of properties. You can add properties to it from any table row.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            autoFocus
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. US-62 ROW Parcels"
            className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#00233a] placeholder-[#9bb0c4] outline-none focus:border-[#00233a] transition-colors"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-9 rounded-xl border border-[#e2e8f0] text-xs font-semibold text-[#5a6b7b] hover:bg-[#f0f4f8] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 h-9 rounded-xl bg-[#00233a] text-white text-xs font-semibold hover:bg-[#00233a]/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Create Group
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function GroupsDropdown({ selectedGroupIds, onToggle, onClose }) {
  const [showCreate, setShowCreate] = useState(false)

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute top-full right-0 mt-1.5 w-72 bg-white border border-[#e2e8f0] rounded-xl shadow-2xl z-50 overflow-hidden">
        <div className="px-3 py-2.5 border-b border-[#e2e8f0]">
          <p className="text-[10px] font-bold text-[#5a6b7b] uppercase tracking-widest">Groups from Chats</p>
        </div>
        <div className="py-1">
          {GROUPS.map(group => {
            const isSelected = selectedGroupIds.includes(group.id)
            return (
              <button
                key={group.id}
                onClick={() => onToggle(group)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[#f8fafc]',
                  isSelected && 'bg-[#f8fafc]'
                )}
              >
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: group.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#00233a] truncate">{group.name}</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MessageSquare size={10} className="text-[#9bb0c4]" />
                    <span className="text-[11px] text-[#9bb0c4] truncate">{group.chat}</span>
                  </div>
                </div>
                <span className="text-[11px] text-[#9bb0c4] flex-shrink-0">{group.rowIds.length} props</span>
                {isSelected && <Check size={13} className="text-[#00233a] flex-shrink-0" />}
              </button>
            )
          })}
        </div>
        <div className="border-t border-[#e2e8f0] flex items-center justify-between px-3 py-2 gap-2">
          {selectedGroupIds.length > 0 ? (
            <button
              onClick={() => { selectedGroupIds.forEach(id => onToggle(GROUPS.find(g => g.id === id))); onClose() }}
              className="text-xs text-[#5a6b7b] hover:text-[#f5543a] transition-colors font-medium"
            >
              Clear filter
            </button>
          ) : <span />}
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#00233a] hover:text-[#f5543a] transition-colors"
          >
            <Plus size={12} />
            New Group
          </button>
        </div>
      </div>

      {showCreate && (
        <CreateGroupModal
          onClose={() => setShowCreate(false)}
          onCreate={(name) => console.log('Created group:', name)}
        />
      )}
    </>
  )
}

