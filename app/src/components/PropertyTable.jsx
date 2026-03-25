import { useRef, useEffect, useState } from 'react'
import { Pin, MoreHorizontal, MessageSquare, MapPin, FolderPlus, Flag, Copy, Users, ChevronLeft, Check } from 'lucide-react'
import { cn } from '../lib/utils'
import { GROUPS } from '../data/mockData'

export const DEED_BADGE_STYLES = {
  'Right of Way':  'bg-[#fff0ee] text-[#f5543a]',
  'Easement':      'bg-orange-50 text-orange-600',
  'Conveyance':    'bg-blue-50 text-blue-700',
  'BIA':           'bg-purple-50 text-purple-700',
  'Warranty Deed': 'bg-green-50 text-green-700',
}

export function DeedBadge({ type }) {
  const cls = DEED_BADGE_STYLES[type] || 'bg-[#f0f4f8] text-[#5a6b7b]'
  const label = type === 'Warranty Deed' ? 'Warr. Deed' : type
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap', cls)}>
      {label}
    </span>
  )
}

const OVERFLOW_ITEMS = [
  { id: 'chat',    label: 'Chat About This',       Icon: MessageSquare },
  { id: 'map',     label: 'View on Map',            Icon: MapPin },
  { id: 'project', label: 'Add to Project',         Icon: FolderPlus },
  { id: 'flag',    label: 'Flag for Errors',        Icon: Flag },
  { id: 'copy',    label: 'Copy Legal Description', Icon: Copy },
]

function useContainerWidth(ref) {
  const [width, setWidth] = useState(1200)
  useEffect(() => {
    if (!ref.current) return
    setWidth(ref.current.getBoundingClientRect().width)
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return width
}

function getLayout(width) {
  if (width >= 900) return 'full'
  if (width >= 600) return 'medium'
  if (width >= 400) return 'narrow'
  return 'card'
}

function OverflowMenu({ onClose }) {
  const [view, setView] = useState('main') // 'main' | 'groups'

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-[#e2e8f0] rounded-xl shadow-xl z-50 overflow-hidden">
        {view === 'main' ? (
          <>
            {OVERFLOW_ITEMS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={onClose}
                className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs text-[#00233a] hover:bg-[#f0f4f8] transition-colors"
              >
                <Icon size={13} className="text-[#5a6b7b] shrink-0" />
                {label}
              </button>
            ))}
            <div className="border-t border-[#e2e8f0] mt-1" />
            <button
              onClick={() => setView('groups')}
              className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs text-[#00233a] hover:bg-[#f0f4f8] transition-colors"
            >
              <Users size={13} className="text-[#5a6b7b] shrink-0" />
              Add to Group
              <span className="ml-auto text-[#9bb0c4]">›</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setView('main')}
              className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#5a6b7b] hover:bg-[#f0f4f8] transition-colors border-b border-[#e2e8f0]"
            >
              <ChevronLeft size={12} />
              Add to Group
            </button>
            {GROUPS.map(group => (
              <button
                key={group.id}
                onClick={onClose}
                className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs text-[#00233a] hover:bg-[#f0f4f8] transition-colors"
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: group.color }} />
                {group.name}
              </button>
            ))}
          </>
        )}
      </div>
    </>
  )
}

function RowActions({ row, onTogglePin, openMenuId, onMenuToggle }) {
  const isOpen = openMenuId === row.id
  return (
    <div className="flex items-center justify-end gap-0.5" onClick={e => e.stopPropagation()}>
      <button
        onClick={() => onTogglePin(row.id)}
        className={cn('p-1 rounded transition-colors', row.pinned ? 'text-[#f5543a]' : 'text-[#cbd5e1] hover:text-[#5a6b7b]')}
        title={row.pinned ? 'Unpin' : 'Pin'}
      >
        <Pin size={14} className={row.pinned ? 'fill-[#f5543a]' : ''} />
      </button>
      <div className="relative">
        <button
          onClick={() => onMenuToggle(row.id)}
          className="p-1 rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
        >
          <MoreHorizontal size={14} />
        </button>
        {isOpen && <OverflowMenu onClose={() => onMenuToggle(null)} />}
      </div>
    </div>
  )
}

// ── Card layout (very narrow) ─────────────────────────────────────────────────
function CardRow({ row, selected, onRowClick, onTogglePin, openMenuId, onMenuToggle }) {
  return (
    <div
      onClick={() => onRowClick(row)}
      className={cn(
        'px-4 py-3 border-b border-[#e2e8f0] cursor-pointer transition-colors',
        selected ? 'bg-[#f5543a]/5' : 'hover:bg-[#f8fafc]'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-sm text-[#00233a]">{row.jobId}</span>
            <span className="text-xs text-[#5a6b7b]">{row.parcelNumber}</span>
          </div>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <DeedBadge type={row.deedType} />
            {row.acreage && <span className="text-xs text-[#5a6b7b]">{row.acreage} ac</span>}
          </div>
        </div>
        <RowActions row={row} onTogglePin={onTogglePin} openMenuId={openMenuId} onMenuToggle={onMenuToggle} />
      </div>
    </div>
  )
}

// ── Table header ──────────────────────────────────────────────────────────────
function TableHead({ layout }) {
  return (
    <thead className="sticky top-0 z-10 bg-white border-b border-[#e2e8f0]">
      <tr>
        <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
          Job ID
        </th>
        <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
          Parcel #
        </th>
        {layout === 'full' && (
          <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider">
            Grantor → Grantee
          </th>
        )}
        <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
          Type
        </th>
        {(layout === 'full' || layout === 'medium') && (
          <>
            <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
              Acreage
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
              Recorded
            </th>
          </>
        )}
        {layout === 'full' && (
          <>
            <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider whitespace-nowrap">
              Book/Page
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider">
              County / Sec / Twp / Rng
            </th>
          </>
        )}
        <th className="px-4 py-3 text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider text-right whitespace-nowrap">
          Actions
        </th>
      </tr>
    </thead>
  )
}

// ── Table row ─────────────────────────────────────────────────────────────────
function TableBodyRow({ row, selected, layout, onRowClick, onTogglePin, openMenuId, onMenuToggle }) {
  return (
    <tr
      onClick={() => onRowClick(row)}
      className={cn(
        'border-b border-[#e2e8f0] cursor-pointer transition-colors',
        selected ? 'bg-[#f5543a]/5' : 'hover:bg-[#f8fafc]'
      )}
    >
      <td className="px-4 py-3 text-sm font-semibold text-[#00233a] whitespace-nowrap">{row.jobId}</td>
      <td className="px-4 py-3 text-sm text-[#5a6b7b] whitespace-nowrap font-mono">{row.parcelNumber}</td>
      {layout === 'full' && (
        <td className="px-4 py-3 text-sm text-[#5a6b7b] max-w-[220px]">
          <span className="block truncate">{row.grantorGrantee}</span>
        </td>
      )}
      <td className="px-4 py-3 whitespace-nowrap">
        <DeedBadge type={row.deedType} />
      </td>
      {(layout === 'full' || layout === 'medium') && (
        <>
          <td className="px-4 py-3 text-sm text-[#00233a] whitespace-nowrap">{row.acreage} ac</td>
          <td className="px-4 py-3 text-sm text-[#5a6b7b] whitespace-nowrap">{row.recordedDate}</td>
        </>
      )}
      {layout === 'full' && (
        <>
          <td className="px-4 py-3 text-sm text-[#00233a] whitespace-nowrap font-medium">{row.book}/{row.page}</td>
          <td className="px-4 py-3 text-xs text-[#5a6b7b] whitespace-nowrap">
            {row.county} / Sec {row.sec} / {row.township} / {row.range}
          </td>
        </>
      )}
      <td className="px-4 py-3">
        <RowActions row={row} onTogglePin={onTogglePin} openMenuId={openMenuId} onMenuToggle={onMenuToggle} />
      </td>
    </tr>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function PropertyTable({ rows, selectedId, onRowClick, onTogglePin, forceLayout }) {
  const containerRef = useRef(null)
  const autoWidth = useContainerWidth(containerRef)
  const [openMenuId, setOpenMenuId] = useState(null)

  const layout = forceLayout || getLayout(autoWidth)

  const commonProps = {
    onRowClick: (row) => onRowClick?.(row),
    onTogglePin: (id) => onTogglePin?.(id),
    openMenuId,
    onMenuToggle: (id) => setOpenMenuId(prev => prev === id ? null : id),
  }

  if (layout === 'card') {
    return (
      <div ref={containerRef} className="flex-1 overflow-auto bg-white">
        {rows.map(row => (
          <CardRow key={row.id} row={row} selected={selectedId === row.id} {...commonProps} />
        ))}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="flex-1 overflow-auto bg-white">
      <table className="w-full text-sm border-collapse">
        <TableHead layout={layout} />
        <tbody>
          {rows.map(row => (
            <TableBodyRow
              key={row.id}
              row={row}
              selected={selectedId === row.id}
              layout={layout}
              {...commonProps}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
