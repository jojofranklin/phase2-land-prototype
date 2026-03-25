import { useState, useRef } from 'react'
import { Search, SlidersHorizontal, X, Clock, ChevronDown, ArrowUpDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Users } from 'lucide-react'
import { cn } from '../lib/utils'
import { explorerRows, GROUPS } from '../data/mockData'
import PropertyTable from './PropertyTable'
import FiltersSlideout from './FiltersSlideout'
import PinnedPropertiesPanel from './PinnedPropertiesPanel'
import GroupsDropdown from './GroupsDropdown'

const RECENT_SEARCHES = [
  'Jett Lease Check',
  'Seminole Heirs Tract',
  'Caddo Title Sweep',
]

const TOTAL_PAGES = 10

export default function ExplorerView() {
  const [rows, setRows] = useState(explorerRows)
  const [selectedId, setSelectedId] = useState(null)
  const [searchFocused, setSearchFocused] = useState(false)
  const [activeFilters, setActiveFilters] = useState([])
  const [pinnedCollapsed, setPinnedCollapsed] = useState(false)
  const [allCollapsed, setAllCollapsed] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [showGroups, setShowGroups] = useState(false)
  const [selectedGroupIds, setSelectedGroupIds] = useState([])
  const [page, setPage] = useState(1)
  const [panelRow, setPanelRow] = useState(null)
  const searchRef = useRef(null)

  // Compute which row IDs are in any selected group
  const groupFilteredIds = selectedGroupIds.length > 0
    ? new Set(GROUPS.filter(g => selectedGroupIds.includes(g.id)).flatMap(g => g.rowIds))
    : null

  const visibleRows = groupFilteredIds ? rows.filter(r => groupFilteredIds.has(r.id)) : rows
  const pinned = visibleRows.filter(r => r.pinned)
  const unpinned = visibleRows.filter(r => !r.pinned)

  const handleGroupToggle = (group) => {
    setSelectedGroupIds(prev =>
      prev.includes(group.id) ? prev.filter(id => id !== group.id) : [...prev, group.id]
    )
  }

  const handleTogglePin = (id) => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, pinned: !r.pinned } : r))
  }

  const handleRowClick = (row) => {
    setSelectedId(row.id)
    setPanelRow(row)
  }

  const removeFilter = (id) => {
    setActiveFilters(prev => prev.filter(f => f.id !== id))
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#f8fafc]">
      {/* Search + Filters bar */}
      <div className="flex-shrink-0 px-6 pt-5 pb-4">
        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <button
              ref={searchRef}
              onClick={() => setSearchFocused(true)}
              className="w-full flex items-center gap-3 bg-white border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-left hover:border-[#00233a]/30 transition-colors shadow-sm"
            >
              <Search size={15} className="text-[#5a6b7b] shrink-0" />
              <span className="font-bold text-[#00233a] text-sm">Explorer:</span>
              <span className="text-sm text-[#9bb0c4] truncate">Search by Tract, Area, Person, Party, Company, Book/Page etc.</span>
            </button>

            {/* Search popover */}
            {searchFocused && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSearchFocused(false)} />
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#e2e8f0] rounded-xl shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-[#e2e8f0]">
                    <Search size={14} className="text-[#5a6b7b] shrink-0" />
                    <input
                      autoFocus
                      type="text"
                      placeholder="Search by Tract, Area, Person, Party, Company, Book/Page..."
                      className="flex-1 text-sm text-[#00233a] placeholder-[#9bb0c4] outline-none"
                    />
                    <button onClick={() => setSearchFocused(false)} className="p-1 rounded hover:bg-[#f0f4f8] transition-colors">
                      <X size={14} className="text-[#5a6b7b]" />
                    </button>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-bold text-[#5a6b7b] uppercase tracking-widest mb-1.5 px-2">Recent</p>
                    {RECENT_SEARCHES.map(s => (
                      <button
                        key={s}
                        onClick={() => setSearchFocused(false)}
                        className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#f0f4f8] transition-colors"
                      >
                        <Clock size={13} className="text-[#9bb0c4] shrink-0" />
                        <span className="text-sm text-[#00233a]">{s}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Groups button */}
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setShowGroups(v => !v)}
              className={cn(
                'flex items-center gap-2 h-10 px-4 rounded-xl border text-sm font-semibold transition-colors shadow-sm',
                selectedGroupIds.length > 0
                  ? 'bg-[#00233a] text-white border-[#00233a]'
                  : 'bg-white text-[#00233a] border-[#e2e8f0] hover:border-[#00233a]/30'
              )}
            >
              <Users size={14} />
              Groups
              {selectedGroupIds.length > 0 && (
                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none', selectedGroupIds.length > 0 ? 'bg-white text-[#00233a]' : 'bg-[#00233a] text-white')}>
                  {selectedGroupIds.length}
                </span>
              )}
            </button>
            {showGroups && (
              <GroupsDropdown
                selectedGroupIds={selectedGroupIds}
                onToggle={handleGroupToggle}
                onClose={() => setShowGroups(false)}
              />
            )}
          </div>

          {/* Filters button */}
          <button
            onClick={() => setShowFilters(true)}
            className={cn(
              'flex items-center gap-2 h-10 px-4 rounded-xl border text-sm font-semibold transition-colors shadow-sm flex-shrink-0',
              activeFilters.length > 0
                ? 'bg-[#00233a] text-white border-[#00233a]'
                : 'bg-white text-[#00233a] border-[#e2e8f0] hover:border-[#00233a]/30'
            )}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilters.length > 0 && (
              <span className="bg-white text-[#00233a] text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>

        {/* Active filters bar */}
        {(activeFilters.length > 0 || selectedGroupIds.length > 0) && (
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <button
              onClick={() => { setActiveFilters([]); setSelectedGroupIds([]) }}
              className="text-xs font-semibold text-[#5a6b7b] hover:text-[#f5543a] transition-colors flex-shrink-0"
            >
              Clear All
            </button>
            {/* Group tags */}
            {selectedGroupIds.map(gid => {
              const group = GROUPS.find(g => g.id === gid)
              if (!group) return null
              return (
                <span
                  key={gid}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#e2e8f0] rounded-full text-xs text-[#00233a] font-medium"
                >
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: group.color }} />
                  {group.name}
                  <button
                    onClick={() => handleGroupToggle(group)}
                    className="text-[#9bb0c4] hover:text-[#f5543a] transition-colors ml-0.5"
                  >
                    <X size={11} />
                  </button>
                </span>
              )
            })}
            {/* Filter tags */}
            {activeFilters.map(f => (
              <span
                key={f.id}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#e2e8f0] rounded-full text-xs text-[#00233a] font-medium"
              >
                {f.label}
                <button
                  onClick={() => removeFilter(f.id)}
                  className="text-[#9bb0c4] hover:text-[#f5543a] transition-colors ml-0.5"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-y-auto px-6 pb-6 flex flex-col gap-4">
        {/* Pinned section */}
        <div className="bg-white rounded-xl border border-[#e2e8f0] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e2e8f0] bg-[#fafbfc]">
            <button
              onClick={() => setPinnedCollapsed(v => !v)}
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <span className="text-xs font-bold text-[#5a6b7b] uppercase tracking-widest">
                Pinned ({pinned.length})
              </span>
              <ChevronDown size={13} className={cn('text-[#5a6b7b] transition-transform', pinnedCollapsed && '-rotate-90')} />
            </button>
            <button className="flex items-center gap-1.5 text-xs text-[#5a6b7b] hover:text-[#00233a] transition-colors">
              <ArrowUpDown size={11} />
              Sort
            </button>
          </div>
          {!pinnedCollapsed && (
            pinned.length === 0 ? (
              <div className="px-4 py-6 text-xs text-[#5a6b7b] text-center">No pinned records.</div>
            ) : (
              <PropertyTable
                rows={pinned}
                selectedId={selectedId}
                onRowClick={handleRowClick}
                onTogglePin={handleTogglePin}
              />
            )
          )}
        </div>

        {/* All records section */}
        <div className="bg-white rounded-xl border border-[#e2e8f0] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e2e8f0] bg-[#fafbfc] flex-shrink-0">
            <button
              onClick={() => setAllCollapsed(v => !v)}
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <span className="text-xs font-bold text-[#5a6b7b] uppercase tracking-widest">
                All (1000+)
              </span>
              <ChevronDown size={13} className={cn('text-[#5a6b7b] transition-transform', allCollapsed && '-rotate-90')} />
            </button>
            <button className="flex items-center gap-1.5 text-xs text-[#5a6b7b] hover:text-[#00233a] transition-colors">
              <ArrowUpDown size={11} />
              Sort
            </button>
          </div>
          {!allCollapsed && (
            <>
              <PropertyTable
                rows={unpinned}
                selectedId={selectedId}
                onRowClick={handleRowClick}
                onTogglePin={handleTogglePin}
              />

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-[#e2e8f0] flex-shrink-0">
                <span className="text-xs text-[#5a6b7b]">Page {page} of {TOTAL_PAGES}</span>
                <div className="flex items-center gap-0.5">
                  {[
                    { Icon: ChevronsLeft, action: () => setPage(1), disabled: page === 1 },
                    { Icon: ChevronLeft, action: () => setPage(p => Math.max(1, p - 1)), disabled: page === 1 },
                    { Icon: ChevronRight, action: () => setPage(p => Math.min(TOTAL_PAGES, p + 1)), disabled: page === TOTAL_PAGES },
                    { Icon: ChevronsRight, action: () => setPage(TOTAL_PAGES), disabled: page === TOTAL_PAGES },
                  ].map(({ Icon, action, disabled }, i) => (
                    <button
                      key={i}
                      onClick={action}
                      disabled={disabled}
                      className={cn(
                        'w-7 h-7 flex items-center justify-center rounded transition-colors',
                        disabled ? 'text-[#cbd5e1] cursor-not-allowed' : 'text-[#5a6b7b] hover:bg-[#f0f4f8] hover:text-[#00233a]'
                      )}
                    >
                      <Icon size={13} />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Filters slideout */}
      {showFilters && (
        <FiltersSlideout
          onClose={() => setShowFilters(false)}
          onApply={(filters) => setActiveFilters(filters)}
        />
      )}

      {/* Property detail panel */}
      {panelRow && (
        <PinnedPropertiesPanel
          rows={rows}
          initialRow={panelRow}
          onClose={() => { setPanelRow(null); setSelectedId(null) }}
        />
      )}
    </div>
  )
}
